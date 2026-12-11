/**
 * La hoja de Google de la que Framer sincroniza el changelog del sitio.
 *
 * Este archivo NO corre aquí: es la copia versionada del proyecto «Código Sync
 * Framer» de Apps Script, en norata.app@gmail.com. Si se cambia, se vuelve a
 * pegar allá.
 *
 * Es un proyecto SUELTO, no pegado a la hoja: abre la hoja por su ID. Pegarlo
 * desde Extensiones → Apps Script falla con «No se encontró la página» cuando
 * el navegador tiene varias cuentas de Google abiertas (11 dic 2026), y uno
 * suelto no depende de eso. Lo que se pierde es el menú dentro de la hoja.
 *
 * Por qué un script y no =IMPORTDATA(): esa fórmula solo se refresca con la
 * hoja abierta, y Framer la lee cerrada. Un activador por tiempo corre igual
 * con todo cerrado.
 */
const CSV = "https://mi.norata.app/novedades/framer.csv";
/** «Norata · Novedades», en el Drive de norata.app@gmail.com. */
const HOJA_ID = "1wmLllEUYhu4FoXmzTVTCiePsatDT1JQQbOMQ1-wmaWI";

/**
 * Se corre UNA vez a mano: deja el activador y hace la primera carga.
 *
 * Una vez al día, y no cada 15 minutos (11 dic 2026). Cada 15 minutos eran
 * 672 corridas a la semana para algo que cambia cuando Eduardo aprueba una
 * novedad, y con Norata en pausa no cambiaba nunca. El motivo de los 15
 * minutos (3 oct 2026: aprobó, le dio Sync a Framer y el sitio sacó lo viejo
 * porque la hoja aún no se había enterado) lo cubre ahora `actualizarAhora`:
 * se ejecuta desde el editor antes del Sync de Framer y listo. La corrida
 * diaria queda de red por si se olvida.
 *
 * La hoja vive en norata.app@gmail.com desde el 11 dic 2026. Estuvo en la
 * cuenta de BAP Corporativo por error, y Norata no tiene nada que ver con BAP:
 * nada de Norata se crea con el conector de Google de esa cuenta.
 */
function instalar() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === "sincronizar")
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("sincronizar").timeBased().everyDays(1).atHour(4).create();
  const props = PropertiesService.getScriptProperties();
  props.deleteProperty("huella");
  props.deleteProperty("fallos");
  sincronizar();
}

/**
 * Para no esperar a la corrida del día: se elige en el editor y se le da
 * Ejecutar. A mano sí se quiere ver el error al momento, sin esperar a que se
 * repita, así que no pasa por el contador de fallos.
 */
function actualizarAhora() {
  sincronizarYa(PropertiesService.getScriptProperties());
  console.log("La hoja ya tiene las novedades de mi.norata.app.");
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
 * día que se rompa de verdad nadie lo lee. Ahora corre una vez al día, así que
 * avisa al segundo día seguido sin poder sincronizar.
 */
const FALLOS_PARA_AVISAR = 2;

/**
 * Lo que dispara el activador. Envuelve el trabajo para que un tropiezo suelto
 * de Google no mande correo, y para que dos corridas no se pisen.
 */
function sincronizar() {
  // Una corrida que se atora (la del 10 dic tardó 8 minutos) no puede dejar
  // que la siguiente borre la hoja mientras la primera todavía la escribe.
  // Si hay otra en curso, esta se salta: la siguiente lo hace.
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
  // Si es el mismo de la última vez, no se toca la hoja: borrarla y
  // reescribirla sin motivo abre una ventana en la que Framer podría leerla
  // vacía.
  const huella = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8));
  if (props.getProperty("huella") === huella) return;

  const filas = Utilities.parseCsv(texto);
  // Todo lo que pueda salir mal sale ANTES de borrar: una página de error o un
  // archivo a medias no puede dejar el changelog del sitio en blanco.
  if (filas.length < 2 || filas[0][0] !== "Slug") throw new Error("Eso no es el CSV de novedades");
  const ancho = filas[0].length;
  if (filas.some((f) => f.length !== ancho)) throw new Error("El CSV trae filas de distinto ancho");

  const libro = SpreadsheetApp.openById(HOJA_ID);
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
