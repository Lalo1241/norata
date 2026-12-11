/**
 * La hoja de Google de la que Framer sincroniza el changelog del sitio.
 *
 * Este archivo NO corre aquí: es la copia versionada de lo que está pegado en
 * Extensiones → Apps Script de esa hoja. Si se cambia, se vuelve a pegar allá.
 *
 * Por qué un script y no =IMPORTDATA(): esa fórmula solo se refresca con la
 * hoja abierta, y Framer la lee cerrada. Un activador por tiempo corre igual
 * con todo cerrado.
 */
const CSV = "https://mi.norata.app/novedades/framer.csv";

/**
 * Se corre UNA vez a mano: deja el activador y hace la primera carga.
 *
 * Cada 15 minutos y no cada hora (3 oct 2026): Eduardo aprobó, le dio Sync a
 * Framer y el sitio volvió a publicar lo viejo, porque la hoja todavía no
 * había tomado el CSV nuevo. El script no falló —doce corridas, doce
 * completadas—: llegó tarde. Con una hora de margen eso pasa casi siempre.
 */
function instalar() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "sincronizar")
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("sincronizar").timeBased().everyMinutes(15).create();
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty("huella");
  props.deleteProperty("fallos");
  sincronizar();
}

/** El CSV, con tres intentos: un corte de red de un momento no pierde la corrida. */
function bajar() {
  let fallo = "";
  for (let i = 0; i < 3; i++) {
    try {
      // El `?x=` es para que la caché de GitHub Pages no conteste con el de hace un rato.
      const r = UrlFetchApp.fetch(CSV + "?x=" + Date.now(), { muteHttpExceptions: true });
      if (r.getResponseCode() === 200) return r.getContentText("UTF-8");
      fallo = "El CSV contestó " + r.getResponseCode();
    } catch (e) {
      fallo = String(e);
    }
    Utilities.sleep(4000 * (i + 1));
  }
  throw new Error(fallo);
}

/**
 * Cuántas corridas seguidas tienen que fallar para que Google mande el correo.
 *
 * 11 dic 2026: llegaban unos cuatro correos por semana de «We're sorry, a
 * server error occurred». Corriendo cada 15 minutos son 672 corridas a la
 * semana, así que eso es menos de un 1%, y la siguiente corrida lo arreglaba
 * sola: la hoja nunca se quedó atrasada. Era Google tropezando, no el script.
 * Un aviso que salta por algo que se cura solo enseña a ignorar el aviso, y el
 * día que se rompa de verdad nadie lo lee. Con 4 seguidas (una hora sin poder
 * sincronizar) el correo vuelve a significar algo.
 */
const FALLOS_PARA_AVISAR = 4;

/**
 * Lo que dispara el activador. Envuelve el trabajo para que un tropiezo suelto
 * de Google no mande correo, y para que dos corridas no se pisen.
 */
function sincronizar() {
  // Una corrida que se atora (la del 10 dic tardó 8 minutos) no puede dejar
  // que la siguiente borre la hoja mientras la primera todavía la escribe.
  // Si hay otra en curso, esta se salta: la próxima en 15 minutos lo hace.
  const candado = LockService.getScriptLock();
  if (!candado.tryLock(1000)) return;
  const props = PropertiesService.getScriptProperties();
  try {
    sincronizarYa(props);
    props.deleteProperty("fallos");
  } catch (e) {
    const fallos = Number(props.getProperty("fallos") || 0) + 1;
    props.setProperty("fallos", String(fallos));
    console.warn("Corrida fallida " + fallos + " de " + FALLOS_PARA_AVISAR + ": " + e);
    // Solo se relanza (y solo entonces Google manda el correo) cuando ya no
    // es un tropiezo suelto.
    if (fallos >= FALLOS_PARA_AVISAR) throw e;
  } finally {
    candado.releaseLock();
  }
}

function sincronizarYa(props) {
  const texto = bajar();
  // Si es el mismo de la última vez, no se toca la hoja: corriendo cada 15
  // minutos, borrarla y reescribirla sin motivo es abrir 96 veces al día una
  // ventana en la que Framer podría leerla vacía.
  const huella = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8));
  if (props.getProperty("huella") === huella) return;

  const filas = Utilities.parseCsv(texto);
  // Todo lo que pueda salir mal sale ANTES de borrar: una página de error o un
  // archivo a medias no puede dejar el changelog del sitio en blanco.
  if (filas.length < 2 || filas[0][0] !== "Slug") throw new Error("Eso no es el CSV de novedades");
  const ancho = filas[0].length;
  if (filas.some((f) => f.length !== ancho)) throw new Error("El CSV trae filas de distinto ancho");

  const libro = SpreadsheetApp.getActiveSpreadsheet();
  // La PRIMERA pestaña, se llame como se llame: Framer se conectó a ella antes
  // de que este script existiera (se configuró con la hoja llena a mano), y
  // buscándola por nombre se habría creado otra al lado que Framer no mira.
  const hoja = libro.getSheets()[0];
  hoja.clearContents();
  // La versión es TEXTO: sin esto Google lee «0.8» y «1.0» como números y la
  // 1.0 llega a Framer como «1».
  const col = filas[0].indexOf("Versión") + 1;
  if (col) hoja.getRange(1, col, hoja.getMaxRows(), 1).setNumberFormat("@");
  hoja.getRange(1, 1, filas.length, ancho).setValues(filas);
  hoja.setFrozenRows(1);
  // Solo al final: si algo de arriba falla, la próxima corrida lo reintenta.
  props.setProperty("huella", huella);
}
