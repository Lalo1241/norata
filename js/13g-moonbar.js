/* La conexión con Moonbar: la clave y el resumen de 7 días */
/* ================= Moonbar =================
   Moonbar es el widget de escritorio de Eduardo. No entra a la cuenta: lee un
   resumen con una clave que se crea y se quita en Ajustes → Conexiones.

     - **Lo arma la app y lo guarda el servidor.** Qué toca cada día lo deciden
       las mismas funciones que usan las pantallas y los widgets de Android; el
       servidor solo lo entrega a quien traiga la clave (`supabase/moonbar.sql`).
     - **Se sube al terminar cada sincronía** (`syncRun`, js/10-sincronia.js), y
       solo si la cuenta tiene clave y algo cambió. Van siete días y no uno
       porque Moonbar tiene que cambiar de día sin que nadie abra Norata.
     - **Quien sabe si hay clave es el servidor**, no un ajuste guardado aquí:
       `settings` viaja entero entre dispositivos y uno rezagado la borraría.
     - **Armarlo no escribe nada**: ni `jDatos()` ni `ramasDe()`, que siembran.

   La forma de lo que se sube es un contrato con otro programa y está escrita en
   `supabase/moonbar.md`. Quitar o renombrar un campo lo rompe: se sube `v`. */
const MOONBAR_DIAS = 7;

/* undefined: sin preguntar · false: el servidor aún no trae `moonbar.sql` ·
   null: sin clave · {pista, creada, usada}: con clave */
let moonbarClave;
let moonbarNueva = "";      // la clave recién creada, solo mientras está a la vista
let moonbarSubido = "";

function moonbarColor(c) { return /^#[0-9a-f]{6}$/i.test(c || "") ? c.toLowerCase() : null; }

function moonbarResumen() {
  const hoy = todayKey(), CAD = { once: "una_vez", weekly: "semanal", monthly: "mensual" };
  const misiones = dia => ordenarMisiones(state.missions.filter(m => misionTocaEl(m, dia))).map(m => {
    const s = state.skills.find(x => x.id === m.skillId);
    return {
      id: m.id, nombre: m.name || "", color: moonbarColor(m.color), cadencia: CAD[m.cadence] || "diaria",
      veces: missionTarget(m), hechas: missionCount(m, dia), horas: m.avisos || [], habilidad: s ? s.name || "" : ""
    };
  });
  const vivos = proyectosVivos(), arriba = proyectoDeArriba(vivos);
  return {
    v: 1, zona: userTZ(), hoy,
    dias: Array.from({ length: MOONBAR_DIAS }, (_, i) => addDaysKey(hoy, i)).map(fecha => ({ fecha, misiones: misiones(fecha) })),
    /* Una etapa no tiene día, así que no se reparten en la semana: van las de
       hoy ya hechas y las siguientes siete, que es una al día. */
    proyectos: vivos.slice().sort((a, b) => (b === arriba) - (a === arriba)).map(p => {
      const st = p.steps || [], sig = etapasPorHacer(p);
      return {
        id: p.id, nombre: p.name || "", rama: p.branch || "General", color: moonbarColor(p.color), principal: p === arriba,
        hechas: st.filter(s => s.done).length, total: st.length, limite: p.endDate || null, nota: sig.length ? null : sinEtapaTxt(p),
        etapas: etapasHechasHoy(p).map(s => [s, hoy]).concat(sig.slice(0, MOONBAR_DIAS).map(s => [s, null]))
          .map(([s, hecha]) => ({ id: s.id, nombre: s.name || "", hecha }))
      };
    })
  };
}

async function moonbarRpc(cual, datos) {
  const r = await sbDatos("/rpc/moonbar_" + cual, { method: "POST", body: JSON.stringify(datos || {}) });
  if (r.status === 404) moonbarClave = false;
  if (!r.ok) throw sbError(r);
  return r.body;
}

/* Callada: si falla, Moonbar enseña lo último que se subió y la siguiente
   sincronía lo vuelve a intentar. */
async function subirMoonbar() {
  try {
    // La clave solo se crea con el modo proyectos: quien nunca lo tocó no pregunta.
    // Y viendo el ejemplo, lo que hay en `state` no es de nadie.
    if (modoEjemplo || !state.settings.modoProyectos) return;
    // En cada sincronía mientras no haya: se pudo crear desde otro dispositivo
    if (!moonbarClave) moonbarClave = await moonbarRpc("clave_mia");
    if (!moonbarClave) return;
    const resumen = moonbarResumen(), txt = JSON.stringify(resumen);
    if (txt === moonbarSubido) return;
    // `false`: la clave se quitó desde otro dispositivo
    if (await moonbarRpc("subir", { p_resumen: resumen }) === false) moonbarClave = null;
    else moonbarSubido = txt;
  } catch (e) { /* la próxima sincronía */ }
}

/* Con el modo proyectos, que es para quien se hizo; y siempre que haya una
   clave viva, para que nunca falte dónde quitarla. */
function moonbarVisible() {
  return syncReady() && moonbarClave !== false && (modoProyectos() || !!moonbarClave);
}

/* ---- El panel de Ajustes → Conexiones ---- */
async function renderPanelMoonbar() {
  pintarMoonbar();
  try { moonbarClave = await moonbarRpc("clave_mia"); pintarMoonbar(); }
  catch (e) { if (!moonbarClave) pintarMoonbar(tx("Revisa la conexión e inténtalo otra vez.")); }
}

function pintarMoonbar(fallo) {
  const el = document.getElementById("panel-moonbar"), c = moonbarClave;
  if (!el) return;
  const estado = fallo ? `<p class="settings-note">${escapeHtml(fallo)}</p>`
    : c === undefined ? `<p class="settings-note">${tx("Un momento…")}</p>`
    : !c ? `<button type="button" class="btn btn-primary btn-block" onclick="moonbarCrear()">${tx("Crear clave")}</button>`
    // Recién creada solo hay una cosa que hacer: copiarla
    : moonbarNueva ? `<label class="field"><span>${tx("Tu clave")}</span>
        <input type="text" id="moonbar-clave" readonly autocomplete="off" spellcheck="false" value="${escapeAttr(moonbarNueva)}" onfocus="this.select()">
        <div class="field-hint">${tx("Cópiala ahora y pégala en Moonbar: después ya no se puede ver.")}</div></label>
      <button type="button" class="btn btn-primary btn-block" onclick="moonbarCopiar()">${tx("Copiar clave")}</button>`
    : `<div class="msf-opc" style="cursor:default; font-weight:600"><span class="msf-icq2">${icon("key", 17)}</span>
        <span class="msf-opc-tx">${T`Clave terminada en ${escapeHtml(c.pista)}`}<small style="font-weight:400">${c.usada
          ? T`Moonbar la usó por última vez el ${syncFecha(c.usada)}` : T`Creada el ${syncFecha(c.creada)}, sin usar todavía`}</small></span></div>
      <div class="stack" style="margin-top:12px">
        <button type="button" class="btn btn-aviso btn-block" onclick="moonbarCrear()">${tx("Crear otra clave")}</button>
        <button type="button" class="btn btn-danger-ghost btn-block" onclick="moonbarQuitar()">${tx("Quitar clave")}</button>
      </div>`;
  el.innerHTML = `<h3>Moonbar</h3>
    <p class="settings-note">${tx("Muestra en tu computadora tus misiones y las etapas de tus proyectos de los próximos 7 días. Con su clave solo puede leerlas, y se actualizan cada vez que Norata se sincroniza.")}</p>${estado}`;
}

async function moonbarCrear() {
  if (moonbarClave && !await ask(tx("La clave de ahora deja de funcionar y habrá que pegar la nueva en Moonbar."), tx("Crear otra clave"), true)) return;
  try {
    moonbarNueva = await moonbarRpc("clave_crear");
    moonbarClave = { pista: moonbarNueva.slice(-4), creada: new Date().toISOString(), usada: null };
    moonbarSubido = "";
    subirMoonbar();
  } catch (e) { toast(tx("Revisa la conexión e inténtalo otra vez."), "atencion"); }
  pintarMoonbar();
}

async function moonbarQuitar() {
  if (!await ask(tx("Moonbar deja de ver tus misiones y tus proyectos al instante."), tx("Quitar clave"), true)) return;
  try {
    await moonbarRpc("clave_quitar");
    moonbarClave = null; moonbarNueva = "";
    toast(tx("Clave quitada"), "deshecho");
  } catch (e) { toast(tx("Revisa la conexión e inténtalo otra vez."), "atencion"); }
  pintarMoonbar();
}

async function moonbarCopiar() {
  const caja = document.getElementById("moonbar-clave");
  let bien = true;
  try { await navigator.clipboard.writeText(moonbarNueva); }
  catch (e) { caja.focus(); caja.select(); bien = document.execCommand("copy"); }
  toast(bien ? tx("Clave copiada") : tx("Selecciona la clave y cópiala a mano"), bien ? "hecho" : "atencion");
}
