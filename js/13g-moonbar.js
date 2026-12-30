/* Las conexiones con Moonbar y con Claude: su clave, su resumen y la bandeja */
/* ================= Moonbar =================
   Moonbar es el widget de escritorio de Eduardo. No entra a la cuenta: con una
   clave que se crea y se quita en Ajustes → Conexiones lee un resumen, y deja en
   una bandeja lo que se marca y el tiempo que mide.

     - **Lo arma la app y lo guarda el servidor.** Qué toca cada día lo deciden
       las mismas funciones que usan las pantallas y los widgets de Android; el
       servidor solo lo entrega a quien traiga la clave (`supabase/moonbar.sql`).
     - **Se sube al terminar cada sincronía** (`syncRun`, js/10-sincronia.js), y
       solo si la cuenta tiene clave y algo cambió. Van siete días y no uno
       porque Moonbar tiene que cambiar de día sin que nadie abra Norata.
     - **Quien sabe si hay clave es el servidor**, no un ajuste guardado aquí:
       `settings` viaja entero entre dispositivos y uno rezagado la borraría.
     - **Armarlo no escribe nada**: ni `jDatos()` ni `ramasDe()`, que siembran.
     - **La bandeja la vacía la app, en cada sincronía**, y todo entra por las
       puertas de siempre: `logMission`, `togglePerkStep` y el registro del
       Pomodoro. El servidor nunca toca el progreso.
     - **Nada entra dos veces.** Cada marca trae su `id`, y los ya aplicados van
       en `ui.moonbarVistas`, dentro del progreso; el servidor las da por
       aplicadas cuando ese progreso ya está en la cuenta. Y si dos dispositivos
       recogen la misma a la vez, los dos le ponen la misma identidad y la
       fusión (js/10-fusion.js) ve una sola.

   La forma de lo que va y viene es un contrato con otro programa y está escrita
   en `supabase/moonbar.md`. Quitar o renombrar un campo lo rompe: se sube `v`.

   ================= Claude (0.7.228) =================
   Es la segunda conexión y va por lo mismo, con su clave aparte y un resumen más
   largo: más etapas y la bitácora. Habla con Norata por `supabase/functions/claude`,
   que deja lo suyo en la misma bandeja. Además de marcar puede AGREGAR —un
   proyecto, etapas, el momento de una etapa, una misión, la nota del día— y cada
   cosa tiene su puerta en `CLAUDE_HACE`. Borrar y renombrar no existen: si Claude
   entiende mal, lo que deja de más se quita con un toque. */
const MOONBAR_DIAS = 7;

const CONEXIONES = {
  moonbar: { nombre: "Moonbar", resumen: () => moonbarResumen(),
    que: "Muestra en tu computadora tus misiones y las etapas de tus proyectos de los próximos 7 días. Lo que marques ahí y el tiempo que midas se guardan aquí la próxima vez que abras Norata.",
    otra: "La clave de ahora deja de funcionar y habrá que pegar la nueva en Moonbar.",
    quitar: "Moonbar deja de ver tus misiones y tus proyectos al instante." },
  claude: { nombre: "Claude", resumen: () => claudeResumen(), url: SB_URL + "/functions/v1/claude",
    que: "Ve tus misiones, tus proyectos y tu bitácora. Pídele que te diga cómo vas, que arme un plan o que agregue un proyecto. Lo que haga se guarda aquí la próxima vez que abras Norata.",
    otra: "La clave de ahora deja de funcionar y habrá que quitar el conector en Claude y agregarlo con la nueva.",
    quitar: "Claude deja de ver tus misiones, tus proyectos y tu bitácora al instante." }
};

/* undefined: sin preguntar · false: el servidor aún no trae `moonbar.sql` ·
   {moonbar, claude}: las que haya, cada una {pista, creada, usada} */
let moonbarClaves;
let moonbarNueva = null;    // {quien, clave}: la recién creada, solo mientras está a la vista
let moonbarSubido = {};
let moonbarBandeja = [];    // {id, quien}: lo que el servidor tenía pendiente en la última vuelta

function moonbarColor(c) { return /^#[0-9a-f]{6}$/i.test(c || "") ? c.toLowerCase() : null; }

function moonbarResumen(cuantas = MOONBAR_DIAS) {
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
        etapas: etapasHechasHoy(p).map(s => [s, hoy]).concat(sig.slice(0, cuantas).map(s => [s, null]))
          .map(([s, hecha]) => {
            const m = momentoDe(s) || {};
            return { id: s.id, nombre: s.name || "", hecha, momento: m.ancla || null, minutos: m.min || null, hora: m.hora || null };
          })
      };
    })
  };
}

/* Lo de Moonbar y además lo que Claude necesita para proponer y para contar cómo
   va. Son 30 días CON algo apuntado, no los últimos 30 del calendario. */
function claudeResumen() {
  const dias = bitacora();
  return Object.assign(moonbarResumen(40), {
    pausados: state.perks.filter(p => esNodoEnProyecto(p) && perkStatus(p) === "paused").map(p => ({ id: p.id, nombre: p.name || "" })),
    bitacora: Object.keys(dias).sort().reverse().slice(0, 30).map(fecha => {
      const d = dias[fecha];
      return { fecha, etapas: d.etapas.map(e => ({ nombre: e.name || "", proyecto: e.de || "" })), minutos: d.min, misiones: d.misiones, nota: d.nota };
    })
  });
}

async function moonbarRpc(cual, datos) {
  const r = await sbDatos("/rpc/moonbar_" + cual, { method: "POST", body: JSON.stringify(datos || {}) });
  if (r.status === 404) moonbarClaves = false;
  if (!r.ok) throw sbError(r);
  return r.body;
}

async function moonbarConectado() {
  // La clave solo se crea con el modo proyectos: quien nunca lo tocó no pregunta.
  // Y viendo el ejemplo, lo que hay en `state` no es de nadie.
  if (modoEjemplo || !state.settings.modoProyectos) return false;
  // En cada sincronía: se crean y se quitan también desde otro dispositivo
  moonbarClaves = await moonbarRpc("claves");
  return Object.keys(moonbarClaves).length > 0;
}

/* Callada: si falla, cada quien ve lo último que se subió y la siguiente
   sincronía lo vuelve a intentar. */
async function subirMoonbar() {
  if (modoEjemplo || !state.settings.modoProyectos) return;
  for (const quien of Object.keys(CONEXIONES).filter(q => (moonbarClaves || {})[q])) {
    try {
      const resumen = CONEXIONES[quien].resumen(), txt = JSON.stringify(resumen), vistas = (state.ui || {}).moonbarVistas || [];
      const aplicadas = moonbarBandeja.filter(x => x.quien === quien && vistas.includes(x.id)).map(x => x.id);
      if (txt === moonbarSubido[quien] && !aplicadas.length) continue;
      // `false`: la clave se quitó desde otro dispositivo
      if (await moonbarRpc("subir", { p_resumen: resumen, p_aplicadas: aplicadas, p_quien: quien }) === false) delete moonbarClaves[quien];
      else { moonbarSubido[quien] = txt; moonbarBandeja = moonbarBandeja.filter(x => x.quien !== quien); }
    } catch (e) { /* la próxima sincronía */ }
  }
}

/* ---- La bandeja ----
   Contesta si cambió algo del progreso, que entonces hay que subirlo. */
async function recogerMoonbar() {
  try {
    if (!await moonbarConectado()) return false;
    const marcas = await moonbarRpc("bandeja", { p_todo: true });
    moonbarBandeja = marcas.map(ev => ({ id: ev.id, quien: ev.quien }));
    return aplicarMoonbar(marcas);
  } catch (e) { return false; /* siguen en la bandeja */ }
}

function aplicarMoonbar(marcas) {
  const ui = state.ui = state.ui || {}, hoy = todayKey(), dia = ev => ev.dia || todayKey(new Date(ev.cuando));
  // De las que ya no están pendientes no hace falta acordarse
  const vistas = (ui.moonbarVistas || []).filter(id => moonbarBandeja.some(x => x.id === id));
  // Una de mañana espera en la bandeja a que sea mañana
  const nuevas = marcas.filter(ev => !vistas.includes(ev.id) && dia(ev) <= hoy);
  if (!nuevas.length) return false;
  let n = 0, deClaude = false;
  nuevas.forEach(ev => {
    // Antes de aplicarla: una que fallara a la mitad se repetiría en cada sincronía
    vistas.push(ev.id);
    ui.moonbarVistas = vistas;
    try { if (aplicarMarcaMoonbar(ev, dia(ev))) { if (ev.quien === "claude") deClaude = true; else n++; } } catch (e) { Promise.reject(e); /* a los reportes de fallos, sin parar a las demás */ }
  });
  save();
  if (!n && !deClaude) return true;
  if (activeMainView === "summary") renderSummary();
  else if (activeMainView === "jornada") renderJornada();
  else if (deClaude && activeMainView === "missions") renderMissions();
  else if (deClaude && activeMainView === "tree") renderTree();
  const avisa = t => enTurno(() => toast(t, "hecho"), { ligera: true });
  if (n) avisa(n === 1 ? tx("Se guardó 1 apunte de Moonbar") : T`Se guardaron ${n} apuntes de Moonbar`);
  if (deClaude) avisa(tx("Se guardó lo que le pediste a Claude"));
  checkStreakMilestone();
  revisarNivelExpedicion();
  return true;
}

/* Lo que ya no existe, o ya estaba así, no cambia nada y contesta `false`. */
function aplicarMarcaMoonbar(ev, dia) {
  const t = new Date(ev.cuando), hora = hhmmNow(t), id = "mb" + ev.id;
  /* La fusión reconoce un movimiento de XP por su instante, así que dos marcas
     del mismo no pueden compartirlo: detrás va su orden de llegada. */
  const at = t.toISOString().slice(0, 23) + String(ev.orden % 1000).padStart(3, "0") + "Z";
  if (ev.tipo === "etapa") return etapaDeFuera(ev.proyecto, ev.etapa, ev.hecha, dia, at);
  if (ev.tipo === "tiempo") {
    const ref = ev.mision ? { t: "mision", id: ev.mision } : ev.proyecto ? { t: "proyecto", id: ev.proyecto } : null;
    jTiempoDeFuera(id, ref, ev.nombre, ev.min, { dia, hora, at });
    return true;
  }
  if (Object.prototype.hasOwnProperty.call(CLAUDE_HACE, ev.tipo)) return CLAUDE_HACE[ev.tipo](ev.datos || {}, ev, { id, dia, at, t: t.getTime() });
  const m = state.missions.find(x => x.id === ev.mision);
  // Una de una sola vez ya cumplida otro día no se cumple otra vez
  if (!m || (ev.hecha && m.archived)) return false;
  const antes = missionCount(m, dia);
  if (!ev.hecha && dia === todayKey(t)) {
    // Quitarla no deshace una que se marcó después
    const ultima = horaDeMarca([].concat((m.log || {})[dia] || []).pop());
    if (ultima && ultima.replace(":", "") > hora) return false;
  }
  logMission(m.id, ev.hecha ? 1 : -1, { silencioso: true, mudo: true, dia, hora, marca: id, at });
  return missionCount(m, dia) !== antes;
}

/* ---- Lo que Claude puede agregar ----
   El servidor revisa el tamaño y poco más, así que aquí se mira campo por campo:
   lo que no tenga la forma de lo que se escribe en un formulario no entra. Los
   `id` salen del de la marca: dos dispositivos que la apliquen a la vez crean el
   mismo proyecto, no dos. */
const claudeTxt = (v, max) => limpiarLibre(typeof v === "string" ? v : "").replace(/\s+/g, " ").slice(0, max);
function claudeMomento(d, t) {
  const m = momentoDe({ momento: { ancla: claudeTxt(d.momento, 50), min: d.minutos, hora: String(d.hora || "") } });
  return m && Object.assign(m, { t });
}
function claudeEtapas(lista, id, t) {
  return (Array.isArray(lista) ? lista : []).slice(0, 30).map((e, i) => {
    const name = claudeTxt((e || {}).nombre, 80), momento = name && claudeMomento(e, t);
    return name && Object.assign({ id: id + "-" + i, name, done: false, at: null }, momento ? { momento } : {});
  }).filter(Boolean);
}
const CLAUDE_HACE = {
  proyecto(d, ev, { id, at, t }) {
    const name = claudeTxt(d.nombre, 60), steps = claudeEtapas(d.etapas, id, t);
    if (!name || state.perks.some(p => p.id === id)) return false;
    const { rama, tope } = ramaDeProyectoNuevo();
    if (tope) {
      enTurno(() => toast(T`Falta lugar para «${name}»: tu plan llegó a su tope`, "atencion"), { ligera: true });
      return false;
    }
    const dias = /^\d{4}-\d\d-\d\d$/.test(d.limite) ? daysBetween(todayKey(), d.limite) : 0;
    const p = altaDeProyecto(rama, { id, name, steps, planDays: dias > 0 ? dias : 0 });
    p.history[0].at = at;
    return true;
  },
  etapas(d, ev, { id, at, t }) {
    const p = state.perks.find(x => x.id === ev.proyecto), nuevas = claudeEtapas(d.etapas, id, t);
    if (!p || p.completedAt || !nuevas.length) return false;
    empezarSinPlan(p);
    p.steps = p.steps || [];
    if (p.steps.some(s => s.id === nuevas[0].id)) return false;
    const i = d.antes === true ? p.steps.findIndex(s => !s.done) : -1;
    p.steps.splice(i < 0 ? p.steps.length : i, 0, ...nuevas);
    p.lastActivity = todayKey();
    p.history = nuevas.map(s => ({ date: todayKey(), at, event: `Etapa añadida: ${s.name}` })).reverse().concat(p.history || []);
    return true;
  },
  momento(d, ev, { t }) {
    const s = ((state.perks.find(x => x.id === ev.proyecto) || {}).steps || []).find(x => x.id === ev.etapa);
    // Lo que se decidió después en Norata se queda
    if (!s || s.done || ((s.momento || {}).t || 0) > t) return false;
    s.momento = claudeMomento(d, t) || { t };
    return true;
  },
  mision_nueva(d, ev, { id }) {
    const name = claudeTxt(d.nombre, 60), hora = String(d.hora || ""), ancla = claudeTxt(d.despues_de, 40);
    const dias = [...new Set(Array.isArray(d.dias) ? d.dias : [])].filter(x => MF_TODOS.includes(x)).sort((a, b) => a - b);
    let cadence = { diaria: "daily", semanal: "weekly", mensual: "monthly", una_vez: "once" }[d.cadencia];
    if (!name || !cadence || (cadence === "weekly" && !dias.length) || state.missions.some(m => m.id === id)) return false;
    if (dias.length === 7) cadence = "daily";
    const p = mfPredecir(name);    // el símbolo, el color y la habilidad, como al escribirla a mano
    state.missions.push(Object.assign({
      id, name, desc: "", icon: p.icon || iconoDeEstreno(state.missions.length, 7, 2), color: p.color || COLORS[state.missions.length % COLORS.length],
      cadence, days: cadence === "weekly" ? dias : [], target: cadence === "once" ? 1 : clamp(Math.round(Number(d.veces)) || 1, 1, 20),
      skillId: p.skill || null, xp: 15, log: {}, archived: false, completedAt: null, createdAt: todayKey()
    }, ancla && { ancla }, cadence === "monthly" && { diaMes: clamp(Math.round(Number(d.dia_del_mes)) || 1, 1, 31) },
      /^([01]\d|2[0-3]):[0-5]\d$/.test(hora) && { avisos: [hora] }));
    return true;
  },
  /* Se suma a la que ya escribió la persona: es suya, y Claude solo agrega. */
  nota(d, ev, { dia }) {
    const previa = ((state.bitacora || {})[dia] || {}).nota || "", nueva = claudeTxt(d.texto, NOTA_MAX);
    const nota = (previa ? previa + "\n" + nueva : nueva).slice(0, NOTA_MAX);
    if (!nueva || nota === previa) return false;
    state.bitacora = Object.assign({}, state.bitacora, { [dia]: { nota, t: Date.now() } });
    return true;
  }
};

/* Con el modo proyectos, que es para quien se hizo; y siempre que haya una
   clave viva, para que nunca falte dónde quitarla. */
function moonbarVisible() {
  return syncReady() && moonbarClaves !== false && (modoProyectos() || Object.keys(moonbarClaves || {}).length > 0);
}

/* ---- El panel de Ajustes → Conexiones ---- */
async function renderPanelMoonbar() {
  pintarConexiones();
  try { moonbarClaves = await moonbarRpc("claves"); pintarConexiones(); }
  catch (e) { if (!moonbarClaves) pintarConexiones(tx("Revisa la conexión e inténtalo otra vez.")); }
}

function pintarConexiones(fallo) { Object.keys(CONEXIONES).forEach(q => pintarConexion(q, fallo)); }

function pintarConexion(quien, fallo) {
  const el = document.getElementById("panel-" + quien), C = CONEXIONES[quien], c = (moonbarClaves || {})[quien];
  if (!el) return;
  const caja = (id, rotulo, valor, ayuda) => `<label class="field"><span>${rotulo}</span>
      <input type="text" id="${id}" readonly autocomplete="off" spellcheck="false" value="${escapeAttr(valor)}" onfocus="this.select()">
      <div class="field-hint">${ayuda}</div></label>`;
  const copiar = (id, clase, rotulo, listo) => `<button type="button" class="btn ${clase} btn-block" onclick="moonbarCopiar('${id}', '${enJS(listo)}')">${rotulo}</button>`;
  const estado = fallo ? `<p class="settings-note">${escapeHtml(fallo)}</p>`
    : !moonbarClaves ? `<p class="settings-note">${tx("Un momento…")}</p>`
    : !c ? `<button type="button" class="btn btn-soft btn-block" onclick="moonbarCrear('${quien}')">${tx("Crear clave")}</button>`
    // Recién creada solo hay una cosa que hacer: llevarla a donde se usa
    : moonbarNueva && moonbarNueva.quien === quien ? (C.url
      ? caja("dir-" + quien, tx("1. La dirección"), C.url, tx("En Claude, ve a Conectores, agrega uno personalizado y pégala."))
        + copiar("dir-" + quien, "btn-linea", tx("Copiar dirección"), tx("Dirección copiada")) + `<div style="height:20px"></div>` : "")
      + caja("clave-" + quien, C.url ? tx("2. Tu clave") : tx("Tu clave"), moonbarNueva.clave, C.url
        ? tx("Ahí mismo elige clave de API y pégala. Cópiala ahora: después ya no se puede ver.")
        : tx("Cópiala ahora y pégala en Moonbar: después ya no se puede ver."))
      + copiar("clave-" + quien, "btn-primary", tx("Copiar clave"), tx("Clave copiada"))
    : `<div class="msf-opc" style="cursor:default; font-weight:600"><span class="msf-icq2">${icon("key", 17)}</span>
        <span class="msf-opc-tx">${T`Clave terminada en ${escapeHtml(c.pista)}`}<small style="font-weight:400">${c.usada
          ? T`${C.nombre} la usó por última vez el ${syncFecha(c.usada)}` : T`Creada el ${syncFecha(c.creada)}, sin usar todavía`}</small></span></div>
      <div class="stack" style="margin-top:12px">
        <button type="button" class="btn btn-aviso btn-block" onclick="moonbarCrear('${quien}')">${tx("Crear otra clave")}</button>
        <button type="button" class="btn btn-danger-ghost btn-block" onclick="moonbarQuitar('${quien}')">${tx("Quitar clave")}</button>
      </div>`;
  el.innerHTML = `<h3>${C.nombre}</h3>
    <p class="settings-note">${tx(C.que)}</p>${estado}`;
}

async function moonbarCrear(quien) {
  if (moonbarClaves[quien] && !await ask(tx(CONEXIONES[quien].otra), tx("Crear otra clave"), true)) return;
  try {
    const clave = await moonbarRpc("clave_crear", { p_quien: quien });
    moonbarNueva = { quien, clave };
    moonbarClaves = Object.assign({}, moonbarClaves, { [quien]: { pista: clave.slice(-4), creada: new Date().toISOString(), usada: null } });
    delete moonbarSubido[quien];
    subirMoonbar();
  } catch (e) { toast(tx("Revisa la conexión e inténtalo otra vez."), "atencion"); }
  pintarConexiones();
}

async function moonbarQuitar(quien) {
  if (!await ask(tx(CONEXIONES[quien].quitar), tx("Quitar clave"), true)) return;
  try {
    await syncRun({ silent: true }); // lo que quede en la bandeja se borra con ella
    await moonbarRpc("clave_quitar", { p_quien: quien });
    delete moonbarClaves[quien]; moonbarNueva = null;
    toast(tx("Clave quitada"), "deshecho");
  } catch (e) { toast(tx("Revisa la conexión e inténtalo otra vez."), "atencion"); }
  pintarConexiones();
}

async function moonbarCopiar(id, listo) {
  const caja = document.getElementById(id);
  let bien = true;
  try { await navigator.clipboard.writeText(caja.value); }
  catch (e) { caja.focus(); caja.select(); bien = document.execCommand("copy"); }
  toast(bien ? listo : tx("Selecciona el texto y cópialo a mano"), bien ? "hecho" : "atencion");
}
