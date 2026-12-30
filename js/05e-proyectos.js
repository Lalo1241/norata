/* El modo proyectos: «Tus proyectos hoy» arriba del Resumen */
/* ================= El modo proyectos =================
   Norata para quien la quiere para avanzar lo suyo. La regla que lo ordena
   todo: **haces una cosa → tu proyecto avanza → tú creces**, y las tres se ven
   en la misma tarjeta. Al abrir hay UNA cosa que hacer, no una lista: la
   primera versión (27 dic 2026) era una lista de proyectos y Eduardo, al
   probarla en su teléfono, dijo que la app no lograba su objetivo, que los
   rombos no le decían nada y que no le convencía quitar las habilidades.

   Las habilidades son la consecuencia, no otra lista que atender: cada etapa
   marcada suma a la que entrena el proyecto, y con el modo puesto no bajan.
   No salen la racha del Resumen ni la expedición, y el nivel no cierra nada.
   **Nada se borra**: los puntos se siguen contando y el tablero de siempre se
   queda guardado como estaba (el modo tiene su propia ranura,
   `ranuraTablero`). Apagarlo devuelve la app de antes.

   Aquí vive el interruptor y la sección de arriba. Lo demás es una pregunta a
   `modoProyectos()` en la función que ya decidía cada cosa.

   Se guarda CON SU HORA, y al fusionar gana la más nueva (js/10-fusion.js):
   `settings` viaja entero desde el dispositivo que guardó después, y un «sí» a
   secas lo apagaría otro que aún no se ha enterado. Al Pomodoro ya le pasó. */
function modoProyectos() {
  const m = state.settings && state.settings.modoProyectos;
  return !!(m && m.on);
}

function setModoProyectos(on) {
  state.settings = state.settings || {};
  state.settings.modoProyectos = { on: !!on, t: Date.now() };
  // Deshacer un paso del otro tablero lo escribiría encima de este
  dashUndo = [];
  dashEditing = false;
  if (!on) sembrarLoApuntado();
  save();
  aplicarModulos();
  renderModulos();
  renderSummary();
  toast(on ? tx("Modo proyectos encendido") : tx("Modo proyectos apagado: todo sigue donde estaba"), on ? "hecho" : "deshecho");
}

/* Lo que no sale en el tablero con el modo puesto. «Tus cifras» también: sin
   expedición ni racha se queda en cuentas que ya se leen en otro lado. */
const PROY_FUERA = ["racha", "expedicion", "cifras"];
/* Y lo que llega escondido y se puede traer desde Acomodar: todo esto ya lo
   dice la sección de arriba, o no cambia lo que haces hoy. */
const PROY_ESCONDIDAS = ["proyectos", "listos", "invertido"];

/* Un acomodo por forma de pantalla y no tres: lo que va primero ya lo decide
   la sección de arriba. Se escriben igual que los demás (js/05-resumen.js). */
const PROY_ACOMODO = {
  nombre: "Mi día",
  sub: "Lo de hoy, lo que estás practicando y lo urgente"
};
const PROY_ACOMODOS = {
  telefono: { order: ["misiones", "niveles", "atencion"] },
  tableta: { cols: [["misiones"], ["niveles", "atencion"]] },
  laptop: { cols: [["misiones"], ["niveles", "atencion"]] },
  escritorio: { cols: [["misiones"], ["niveles"], ["atencion"]] }
};

/* Lo que da una etapa a la habilidad que entrena su proyecto: casi un tramo
   de 25 minutos (17). Hasta aquí marcar una etapa no movía nada más, y todo
   el XP llegaba al cerrar el proyecto, semanas después. */
const XP_ETAPA = 15;

/* La etapa que se puede marcar ya, desde fuera de su ficha. Con el plan
   vencido o con un costo por pagar no hay: ahí lo que toca es decidir, y se
   decide dentro. */
function etapaDeHoy(p) {
  const st = perkStatus(p);
  if (st !== "active" && !(st === "available" && !(p.cost > 0))) return null;
  return (p.steps || []).find(s => !s.done) || null;
}
function etapasPorHacer(p) { return etapaDeHoy(p) ? p.steps.filter(s => !s.done) : []; }
function etapasHechasHoy(p) {
  return (p.steps || []).filter(s => s.done && s.at && todayKey(new Date(s.at)) === todayKey())
    .sort((a, b) => String(a.at).localeCompare(String(b.at)));
}

/* ---- El momento de una etapa (0.7.226) ----
   «Al terminar de comer, 25 minutos de la portada». Decidir antes cuándo y
   cuánto quita la decisión de encima en el rato en que cuesta empezar; es la
   idea del «Después de» de una misión (js/08-formularios.js), en una etapa.

     - Las tres partes son opcionales: el momento (`ancla`, escrito por la
       persona), los minutos y una hora para recordarla.
     - **Va EN la etapa y con su hora (`t`)**, y al fusionar gana el más nuevo
       (js/10-fusion.js): un dispositivo que guardó después sin saber de él lo
       borraría. Por eso quitarlo deja `{t}` y no nada.
     - **Solo avisa la etapa que toca.** Las de después llevan el suyo escrito y
       empiezan a sonar cuando les llega el turno. */
const MOMENTOS_SUGERIDOS = ["Con el primer café", "Al terminar de comer", "Al llegar a casa", "Después de cenar"];
function momentoDe(s) {
  const m = (s && s.momento) || {}, min = Math.round(Number(m.min)) || 0;
  const r = { ancla: String(m.ancla || "").trim(), min: min > 0 && min <= 180 ? min : 0, hora: /^([01]\d|2[0-3]):[0-5]\d$/.test(m.hora || "") ? m.hora : "" };
  return r.ancla || r.min || r.hora ? r : null;
}
/* Cuándo, sin los minutos: lo que se escribió o, si solo hay hora, la hora. */
function cuandoTxt(m) { return !m ? "" : m.ancla || (m.hora ? jH12(amMin(m.hora)) : ""); }
function momentoTxt(m) {
  const junto = t => t.replace(/ /g, "\u00a0");   // «45 min» no se parte en dos renglones
  return [m.ancla, m.hora && junto(jH12(amMin(m.hora))), m.min && junto(T`${m.min} min`)].filter(Boolean).join(" · ");
}

/* Lo que se recuerda hoy y los días que siguen, para los avisos del teléfono
   (`etapasAgenda`) y los de la web (`amRevisarWeb`). `yaHoy`: ya le diste sus
   minutos DESDE que le toca a ella, o en eso estás; hoy no suena más. */
function etapasConHora() {
  if (!modoProyectos()) return [];
  const j = state.jornada || {}, hoy = todayKey();
  return proyectosVivos().map(p => ({ p, s: etapaDeHoy(p) })).map(x => Object.assign(x, { m: momentoDe(x.s) }))
    .filter(x => x.m && x.m.hora).map(x => {
      const antes = etapasHechasHoy(x.p).pop(), desde = antes ? hhmmNow(new Date(antes.at)) : "";
      const min = (j.registro || []).reduce((a, r) => a + (r.ref && r.ref.id === x.p.id && r.fecha === hoy && (r.hora || "") >= desde ? r.min || 0 : 0), 0);
      const corre = j.run && j.run.fase !== "listo" && j.run.ref && j.run.ref.id === x.p.id;
      return Object.assign(x, { yaHoy: !!corre || min >= (x.m.min || 1) });
    });
}

/* Tocar el recordatorio abre la app por el Pomodoro: el teléfono solo sabe ir
   ahí. Si es por una etapa, se va a su tarjeta. El aviso dura una hora. */
function llegoPorUnaEtapa() {
  const j = state.jornada || {}, ahora = amMin(hhmmNow().replace(/(..)(..)/, "$1:$2"));
  if (j.run && j.run.fase !== "listo") return false;
  const x = etapasConHora().filter(x => !x.yaHoy && ahora >= amMin(x.m.hora) && ahora - amMin(x.m.hora) <= 60)
    .sort((a, b) => b.m.hora.localeCompare(a.m.hora))[0];
  const b = x && jBloqueEn(ahora);
  if (!x || (b && !b.descanso && b.ini > amMin(x.m.hora))) return false;   // lo último que avisó fue la rutina
  state.ui.proyArriba = x.p.id;
  save();
  return true;
}

let mmMin = 25;
function elegirMinutosDeMomento(n) {
  mmMin = n;
  document.querySelectorAll("#mm-min button").forEach(b => {
    const si = Number(b.dataset.min) === n;
    b.classList.toggle("on", si);
    b.setAttribute("aria-checked", si);
  });
}
async function elegirMomento(id, sid) {
  const etapa = () => ((state.perks.find(x => x.id === id) || {}).steps || []).find(x => x.id === sid);
  const s = etapa();
  if (!s) return;
  const m = momentoDe(s), c = moduloUsable("jornada") ? jDatos().cfg : {}, mio = c.preset === "libre" ? 25 : c.foco || 25;
  mmMin = (m && m.min) || mio;
  const mins = [...new Set([10, 25, 45, 60, mio, mmMin])].sort((a, b) => a - b);
  const pon = v => `document.getElementById('mm-ancla').value='${enJS(v)}'`;
  const espera = askHtml(`<div class="np"><b class="np-t">${tx("¿Cuándo la vas a hacer?")}</b>
    <p class="mm-etapa">${escapeHtml(s.name)}</p>
    <label class="field"><span>${tx("En qué momento")}</span><input type="text" id="mm-ancla" maxlength="50" autocomplete="off" value="${escapeAttr((m && m.ancla) || "")}" placeholder="${escapeAttr(tx("Algo que ya haces a diario"))}"></label>
    <div class="ancla-sug">${MOMENTOS_SUGERIDOS.map(a => `<button type="button" class="ancla-chip" onclick="${escapeAttr(pon(tx(a)))}">${escapeHtml(tx(a))}</button>`).join("")}</div>
    <div class="field"><span class="lbl" id="mm-min-t">${tx("Cuántos minutos")}</span><div class="seg" id="mm-min" role="radiogroup" aria-labelledby="mm-min-t">${mins.map(n =>
      `<button type="button" role="radio" data-min="${n}" onclick="elegirMinutosDeMomento(${n})">${n}</button>`).join("")}</div></div>
    <label class="msf-hora"><span>${tx("Recordarme a las")}</span><input type="time" id="mm-hora" value="${(m && m.hora) || ""}"></label>
    <p class="msf-nota">${tx("Si le pones hora, te avisa cada día hasta que la hagas.")}${window.norataAvisos ? "" : " " + tx("En la web avisa mientras Norata esté abierta.")}</p>
    ${m ? `<button type="button" class="fa-enlace" onclick="mmMin=0;['mm-ancla','mm-hora'].forEach(i=>document.getElementById(i).value='');document.getElementById('modal-ok').click()">${tx("Quitar el momento")}</button>` : ""}</div>`, tx("Guardar"));
  elegirMinutosDeMomento(mmMin);
  if (!await espera) return;
  const lee = i => { const e = document.getElementById(i); return e ? e.value.trim() : ""; };
  const nuevo = mmMin ? { ancla: lee("mm-ancla"), min: mmMin, hora: lee("mm-hora"), t: Date.now() } : { t: Date.now() };
  const ya = etapa();   // con la hoja abierta pudo entrar la sincronía, y `s` ya sería de otro estado
  if (!ya) return;
  ya.momento = nuevo;
  save();
  if (nuevo.hora) pedirPermisoDeAvisos();
  if (currentPerkId === id) renderPerkDetail();
  pintarProyectosHoy();
}
/* El renglón de la tarjeta: lo decidido, que se toca para cambiarlo, o la
   invitación a decidirlo. Los minutos ya los dice el botón de enfocarse. */
function momentoHTML(p, s, foco) {
  const m = momentoDe(s), txt = m && momentoTxt(foco ? Object.assign({}, m, { min: 0 }) : m);
  return `<button type="button" class="ph-cuando${txt ? "" : " vacio"}" onclick="elegirMomento('${enJS(p.id)}','${enJS(s.id)}')"${
    txt ? ` aria-label="${escapeAttr(T`Cambiar cuándo: ${momentoTxt(m)}`)}"` : ""}>${icon("reloj", 15)}<span>${txt ? escapeHtml(txt) : tx("Elegir cuándo")}</span></button>`;
}

/* Qué nodos salen: todo lo que está en curso y, en un proyecto sin nada en
   curso, el primero que se puede empezar. Así cada proyecto vivo tiene su
   renglón, y uno con veinte nodos abiertos no se come la pantalla. */
function proyectosDeHoy(ramas) {
  return (ramas || ramasDe("perks")).filter(esRamaDeProyecto).flatMap(b => {
    const ns = talentosDeRama(b);
    const enCurso = ns.filter(p => perkStatus(p) === "due").concat(ns.filter(p => perkStatus(p) === "active"));
    if (enCurso.length) return enCurso;
    const abiertos = ns.filter(p => perkStatus(p) === "available");
    const primero = abiertos.find(etapaDeHoy) || abiertos[0];
    return primero ? [primero] : [];
  });
}
/* Los mismos, sin escribir nada: `ramasDe` apunta las ramas que no conocía, y
   lo que se manda fuera —los widgets y Moonbar— no puede guardar al armarse. */
function proyectosVivos() {
  if (!moduloUsable("tree")) return [];
  return proyectosDeHoy([...new Set(((state.ui || {}).ramasTalentos || []).concat(state.perks.map(p => p.branch || "General")))]);
}

function minutosDeNodo(id) {
  return ((state.jornada && state.jornada.registro) || [])
    .reduce((a, r) => a + (r.ref && r.ref.id === id ? r.min || 0 : 0), 0);
}

/* Qué se dice cuando no hay una etapa que hacer. Lo usan la tarjeta y los widgets. */
function sinEtapaTxt(p) {
  const st = perkStatus(p);
  return st === "due" ? tx("Se cumplió su plazo: decide si lo lograste")
    : st === "available" && p.cost > 0 ? tx("Ábrelo para comenzar")
    : tipoDe(p) !== "meta" || (p.puente && p.puente.mision) ? tx("Ábrelo para avanzar")
    : (p.steps || []).length ? tx("Hiciste todas sus etapas. ¿Qué sigue?") : tx("¿Qué es lo primero que harías?");
}

/* El que va arriba: el que elegiste o, si no has elegido, el último que
   moviste. Retomar cuesta menos que arrancar otro. */
function proyectoDeArriba(ns) {
  const elegido = (state.ui || {}).proyArriba;
  return ns.find(p => p.id === elegido)
    || ns.slice().sort((a, b) => String(b.lastActivity || "").localeCompare(String(a.lastActivity || "")))[0];
}

/* El símbolo de un proyecto es el SUYO —el que elegiste al crearlo— dentro de
   un aro que se llena con sus etapas. El rombo de los nodos dice de qué tipo
   es, y aquí todos son del mismo: no decía nada. Lo lleno y la barra de la
   habilidad arrancan de lo último que se pintó, para que se vea crecer. */
const proyAntes = {};
function aroDeProyecto(p, tam) {
  const pct = perkProgress(p) / 100, de = proyAntes[p.id] === undefined ? pct : proyAntes[p.id];
  const espera = ["locked", "paused", "dropped"].includes(perkStatus(p));
  proyAntes[p.id] = pct;
  return `<span class="ph-aro${espera ? " espera" : ""}" style="${tonos("mc", p.color || "#5fe0b0")}">
    ${animRing(tam, tam > 50 ? 5 : 3.5, pct, trazo(p.color || "#5fe0b0"), de, "var(--carril)")}<i>${icon(p.icon || "flag", Math.round(tam * 0.44))}</i></span>`;
}

function habilidadDeHoyHTML(p) {
  const s = p.skillId && state.skills.find(x => x.id === p.skillId);
  if (!s || !moduloUsable("home")) return "";
  const li = levelInfo(s.xp), de = proyAntes[s.id] === undefined ? li.pct : proyAntes[s.id];
  proyAntes[s.id] = li.pct;
  return `<button type="button" class="ph-hab" style="${tonos("mc", s.color)}" onclick="openDetail('${enJS(s.id)}')">
    ${icon(s.icon, 18)}<span>${T`Sube tu habilidad <b>${escapeHtml(s.name)}</b> · nivel ${li.level}`}</span>
    <i style="--de:${Math.min(de, li.pct)}%;--a:${li.pct}%"></i></button>`;
}

/* La tarjeta de arriba: UNA cosa. Sin etapa escrita no hay nada que empezar,
   así que ahí la pregunta es cuál sigue, y se contesta sin salir.

   **Cada texto lleva su rótulo** —Tu proyecto, Ahora, Después—, una línea los
   une y los botones van DENTRO de «Ahora», que es a lo que se refieren. Sin ellos eran dos títulos seguidos, «Renovar la cocina» y «Ordenar
   alacena», y Eduardo no supo cuál era el proyecto y cuál lo que tocaba hacer
   (28 dic 2026). */
function ahoraHTML(p) {
  const st = perkStatus(p), sig = etapaDeHoy(p), pasos = p.steps || [], min = minutosDeNodo(p.id), id = enJS(p.id);
  const cobra = st === "available" && p.cost > 0;
  const pregunta = !sig && st !== "due" && !cobra && tipoDe(p) === "meta" && !(p.puente && p.puente.mision);
  const hechas = pasos.filter(s => s.done).length, luego = sig && pasos.filter(s => !s.done)[1];
  const meta = sig ? [hechas ? T`${hechas} de ${pasos.length} etapas hechas`
      : pasos.length === 1 ? tx("1 etapa por delante") : T`${pasos.length} etapas por delante`]
    : pasos.length || tipoDe(p) === "acumular" ? [lecturaDeAvance(p)] : [];
  if (min) meta.push(T`${jHorasTxt(min)} de foco`);
  const paso = sig ? escapeHtml(sig.name) : sinEtapaTxt(p);
  // Con el Pomodoro apagado en Ajustes no hay a dónde ir a enfocarse
  const foco = sig && moduloUsable("jornada"), c = foco ? jDatos().cfg : null, run = foco && jDatos().run;
  // Con su tramo corriendo, el botón ya no empieza nada: lleva al reloj
  const corre = run && run.ref && run.ref.id === p.id && run.fase !== "listo";
  const suyos = (momentoDe(sig) || {}).min || 0, deLuego = cuandoTxt(momentoDe(luego));
  const botones = pregunta ? `<form class="ph-sigue" onsubmit="event.preventDefault();siguienteEtapa('${id}',this.paso.value)">
      <input type="text" name="paso" maxlength="80" autocomplete="off" aria-label="${escapeAttr(tx("Siguiente etapa"))}" placeholder="${escapeAttr(tx("Algo que quepa en media hora"))}">
      <button class="btn btn-primary">${tx("Agregar")}</button></form>
      ${pasos.length ? `<div class="ph-dos"><button type="button" class="btn btn-soft" onclick="openPerk('${id}')">${tx("Dar por terminado")}</button></div>` : ""}`
    : `${foco ? `<button type="button" class="btn btn-primary btn-block" onclick="enfocarNodo('${id}'${suyos ? "," + suyos : ""})">${
        corre ? tx("Ir al reloj") : icon("play", 18)}${corre ? "" : c.preset === "libre" && !suyos ? tx("Empezar con reloj") : T`Dedicarle ${suyos || c.foco} min`}</button>` : ""}
      <div class="ph-dos">${foco && !corre ? `<button type="button" class="btn btn-linea" onclick="enfocarNodo('${id}',5)">${tx("Solo 5 min")}</button>` : ""}
      ${sig ? `<button type="button" class="btn ${foco ? "btn-soft" : "btn-primary"}" onclick="marcarEtapaDeHoy('${id}','${enJS(sig.id)}')">${tx("Marcar hecha")}</button>`
        : `<button type="button" class="btn btn-primary" onclick="openPerk('${id}')">${tx("Abrir")}</button>`}</div>`;
  return `<section class="panel ph-ahora" data-nodo="${escapeAttr(p.id)}" tabindex="-1">
    <h3>${tx("Tu proyecto de hoy")}</h3>
    <button type="button" class="ph-cab" onclick="openPerk('${id}')">${aroDeProyecto(p, 48)}
      <span><b>${escapeHtml(p.name)}</b><span>${meta.join(" · ")}</span></span></button>
    <ol class="ph-ruta" style="${tonos("mc", p.color || "#5fe0b0")}">
      <li class="va"><small style="color:${tinta(p.color || "#5fe0b0")}">${tx("Ahora")}</small><p class="ph-paso">${paso}</p>
        ${sig ? momentoHTML(p, sig, foco) : ""}${botones}</li>
      ${luego ? `<li><small>${tx("Después")}</small><p>${escapeHtml(luego.name)}${deLuego ? `<span> · ${escapeHtml(deLuego)}</span>` : ""}</p></li>`
        : sig ? `<li><button type="button" class="ph-mas" onclick="agregarEtapaDeHoy('${id}')">+ ${tx("Agregar la que sigue")}</button></li>` : ""}
    </ol>
    ${habilidadDeHoyHTML(p)}
  </section>`;
}

/* Los demás son para elegir, no para hacer: un toque sube uno arriba. */
function otroProyectoHTML(p) {
  const sig = etapaDeHoy(p), cuando = cuandoTxt(momentoDe(sig));
  return `<button type="button" class="ph-fila" onclick="subirProyecto('${enJS(p.id)}')">${aroDeProyecto(p, 42)}
    <span><b>${escapeHtml(p.name)}</b><span>${cuando ? `${escapeHtml(cuando)}: ${escapeHtml(sig.name)}` : sig ? T`Sigue: ${escapeHtml(sig.name)}`
      : perkStatus(p) === "due" ? tx("Se cumplió su plazo") : tx("Falta elegir qué sigue")}</span></span>
    <em>${tx("Elegir")}</em></button>`;
}

/* ---- Regresar sin culpa (0.7.227) ----
   Un proyecto quieto varios días no se marca en rojo: se pregunta cómo quieres
   seguir, con tres salidas a la mano —una etapa más chica, pausarlo o soltarlo—.
   Por eso con el modo puesto no existe «Estancado» (`saludDeNodo`).

     - **Se pregunta por UNO a la vez**, y antes por el de arriba. Quien vuelve
       de dos semanas fuera los tiene todos quietos, y una lista de atrasos es
       lo que hace cerrar la app (`ATENCION_TOPE`, js/05-resumen.js).
     - Dedicarle tiempo también es moverlo, y `lastActivity` no se entera del
       Pomodoro ni de la misión conectada: por eso se miran los tres.
     - «Seguir igual» calla la pregunta otros tantos días (`sigueEl`). */
const VARIOS_DIAS = 5;
function diasQuieto(p) {
  const m = p.puente && p.puente.mision && state.missions.find(x => x.id === p.puente.mision);
  const ult = ((state.jornada || {}).registro || []).filter(r => r.ref && r.ref.id === p.id).map(r => r.fecha)
    .concat(Object.keys((m && m.log) || {}), p.lastActivity, p.startDate, p.createdAt).filter(Boolean).sort().pop();
  return ult ? daysBetween(ult, todayKey()) : 0;
}
function proyectoPorDecidir(ns, arriba) {
  const run = (state.jornada || {}).run, quietos = ns.filter(p => {
    const st = perkStatus(p);
    return (st === "active" || (st === "available" && !(p.cost > 0))) && diasQuieto(p) >= VARIOS_DIAS
      && !(p.sigueEl && daysBetween(p.sigueEl, todayKey()) < VARIOS_DIAS)
      && !(run && run.ref && run.ref.id === p.id && run.fase !== "listo");
  });
  return quietos.includes(arriba) ? arriba : quietos.sort((a, b) => diasQuieto(b) - diasQuieto(a))[0] || null;
}
function vueltaHTML(p) {
  const fila = (ic, t, nota, fn) => `<button type="button" class="ph-fila" onclick="${fn}('${enJS(p.id)}')">${icon(ic, 18)}<span><b>${t}</b><span>${nota}</span></span></button>`;
  return `<section class="panel ph-vuelta"><h3>${tx("¿Cómo quieres seguir?")}</h3>
    <button type="button" class="ph-cab" onclick="openPerk('${enJS(p.id)}')">${aroDeProyecto(p, 42)}
      <span><b>${escapeHtml(p.name)}</b><span>${T`Van ${diasQuieto(p)} días desde la última vez`}</span></span></button>
    <div class="ph-salidas">
    ${etapaDeHoy(p) ? fila("plant", tx("Con una etapa más chica"), tx("Algo de 5 o 10 minutos para empezar"), "etapaMasChica") : ""}
    ${fila("luna", tx("Pausar"), tx("Sale de aquí hasta que lo retomes"), "pausarNodo")}
    ${fila("puerta", tx("Soltar"), tx("Queda guardado por si un día vuelves"), "soltarNodo")}</div>
    <button type="button" class="ph-mas" onclick="seguirIgual('${enJS(p.id)}')">${tx("Seguir igual")}</button></section>`;
}
async function etapaMasChica(id) {
  siguienteEtapa(id, await askText(tx("¿Qué es lo más chico que harías hoy?"), "", tx("Agregar"), tx("Por ejemplo: abrirlo y ver dónde te quedaste."), 80) || "", true);
}
function seguirIgual(id) {
  const p = state.perks.find(x => x.id === id);
  if (!p) return;
  p.sigueEl = todayKey();
  save();
  pintarProyectosHoy();
  const el = document.querySelector("#proyectos-hoy .ph-ahora");
  if (el) el.focus({ preventScroll: true });
}

/* ---- El cierre del día y la bitácora (0.7.227) ----
   Al terminar se ve lo que hiciste y se deja una nota para mañana, que es lo
   primero que sale al abrir al día siguiente: así mañana no se empieza de cero.

     - **Lo hecho se CUENTA, no se guarda**: sale de las etapas, del Pomodoro y
       de las misiones. Un día sin cerrar también está en la bitácora.
     - Solo se guarda la nota, por día y con su hora:
       `state.bitacora["2026-12-29"] = { nota, t }`. Al fusionar gana la más
       nueva de cada día (js/10-fusion.js).
     - Antes de las 5 se cierra AYER, si algo hiciste y no lo cerraste: a quien
       trabaja de noche el día no se le acaba a las doce. */
const NOTA_MAX = 300;
function bitacora() {
  const dias = {}, de = d => dias[d] || (dias[d] = { etapas: [], min: 0, misiones: [], nota: "" });
  state.perks.forEach(p => (p.steps || []).forEach(s => {
    if (s.done && s.at) de(todayKey(new Date(s.at))).etapas.push({ name: s.name, de: p.name });
  }));
  ((state.jornada || {}).registro || []).forEach(r => {
    if (r.min > 0 && !r.abandono && r.tipo !== "sueno" && r.tipo !== "respiro") de(r.fecha).min += r.min;
  });
  (state.missions || []).forEach(m => Object.keys(m.log || {}).forEach(d => { if (missionDone(m, d)) de(d).misiones.push(m.name); }));
  Object.entries(state.bitacora || {}).forEach(([d, c]) => { if (c && c.nota) de(d).nota = c.nota; });
  return dias;
}
function diaDeCierre(dias) {
  const ayer = addDaysKey(todayKey(), -1);
  return hourNow() < 5 && dias[ayer] && !(state.bitacora || {})[ayer] ? ayer : todayKey();
}
/* La última nota que dejaste, hasta que la leas o cierres otro día. */
function notaDeAntes() {
  const b = state.bitacora || {}, d = Object.keys(b).sort().pop();
  return d && d < todayKey() && hourNow() >= 5 && b[d] && b[d].nota && !b[d].leida ? { d, nota: b[d].nota } : null;
}
function fechaDeBitacora(d) { return keyToDate(d).toLocaleDateString(localeActual(), { weekday: "long", day: "numeric", month: "long" }); }
function cuentaDelDia(h) {
  const n = h.etapas.length, m = h.misiones.length;
  return [n && (n === 1 ? tx("1 etapa") : T`${n} etapas`), h.min && T`${jHorasTxt(h.min)} de foco`, m && (m === 1 ? tx("1 misión") : T`${m} misiones`)].filter(Boolean).join(" · ");
}
function hechoHTML(h) {
  const li = (ic, t) => `<li>${icon(ic, 15)}<span>${t}</span></li>`;
  const filas = h.etapas.map(e => li("check", `${escapeHtml(e.name)} <small>${escapeHtml(e.de)}</small>`))
    .concat(h.min ? li("reloj", T`${jHorasTxt(h.min)} de foco`) : [], h.misiones.length ? li("target", h.misiones.map(escapeHtml).join(", ")) : []);
  return filas.length ? `<ul class="cd-hecho">${filas.join("")}</ul>` : "";
}
function notaDeAntesHTML() {
  const n = notaDeAntes();
  return n ? `<div class="pista-ramas ph-pista"><span><b>${daysBetween(n.d, todayKey()) === 1 ? tx("Tu nota de ayer") : T`Tu nota del ${fechaDeBitacora(n.d)}`}</b> ${escapeHtml(n.nota)}</span>
    <button type="button" onclick="notaLeida('${enJS(n.d)}')">${tx("Entendido")}</button></div>` : "";
}
function notaLeida(d) {
  const c = (state.bitacora || {})[d];
  if (!c) return;
  Object.assign(c, { leida: true, t: Date.now() });
  save();
  pintarProyectosHoy();
}
function cierreHTML() {
  const dias = bitacora(), d = diaDeCierre(dias), c = (state.bitacora || {})[d], cuenta = dias[d] ? cuentaDelDia(dias[d]) : "";
  if (!Object.keys(dias).length && !state.perks.some(esNodoEnProyecto)) return "";
  return `<section class="panel ph-cierre"><div>
      <h3>${c ? tx("Día cerrado") : d === todayKey() ? tx("Cierre del día") : tx("Cierre de ayer")}</h3>
      ${cuenta || !c ? `<p>${cuenta || tx("Al terminar, deja aquí una nota para mañana.")}</p>` : ""}
      ${c && c.nota ? `<p class="cd-nota"><b>${tx("Para mañana:")}</b> ${escapeHtml(c.nota)}</p>` : ""}</div>
    <div class="ph-dos">${Object.keys(dias).length ? `<button type="button" class="btn btn-linea" onclick="verBitacora()">${tx("Ver bitácora")}</button>` : ""}
      <button type="button" class="btn btn-soft" onclick="cerrarElDia()">${c ? tx("Editar nota") : tx("Cerrar el día")}</button></div></section>`;
}
async function cerrarElDia() {
  const dias = bitacora(), d = diaDeCierre(dias), c = (state.bitacora || {})[d], hecho = dias[d] ? hechoHTML(dias[d]) : "";
  const espera = askHtml(`<div class="np"><b class="np-t">${d === todayKey() ? tx("Cierre del día") : tx("Cierre de ayer")}</b>
    ${hecho || `<p class="mm-etapa">${tx("Hoy no hay nada apuntado. Con tu nota para mañana basta.")}</p>`}
    <label class="field"><span>${tx("Una nota para mañana")}</span><textarea id="cd-nota" rows="3" maxlength="${NOTA_MAX}" placeholder="${escapeAttr(tx("Por dónde quieres empezar"))}"
      oninput="document.getElementById('cd-cuenta').textContent=this.value.length+' / ${NOTA_MAX}'">${escapeHtml((c && c.nota) || "")}</textarea>
      <span class="modal-cuenta" id="cd-cuenta">${((c && c.nota) || "").length} / ${NOTA_MAX}</span></label></div>`, c ? tx("Guardar") : tx("Cerrar el día"));
  if (!await espera) return;
  const nota = limpiarLibre((document.getElementById("cd-nota") || {}).value).slice(0, NOTA_MAX);
  state.bitacora = Object.assign({}, state.bitacora, { [d]: { nota, t: Date.now() } });
  save();
  pintarProyectosHoy();
}
/* shortcut: los últimos 30 días con algo; si un día se queda corto, pedir más de aquí. */
function verBitacora() {
  const dias = bitacora(), hoy = todayKey();
  const ks = Object.keys(dias).filter(k => k <= hoy).sort().reverse().slice(0, 30);
  askBase(`<div class="np"><b class="np-t">${tx("Bitácora")}</b>${ks.map(k => `<section class="cd-dia">
    <h4>${k === hoy ? tx("Hoy") : daysBetween(k, hoy) === 1 ? tx("Ayer") : fechaDeBitacora(k)}</h4>${hechoHTML(dias[k])}
    ${dias[k].nota ? `<p class="cd-nota">${escapeHtml(dias[k].nota)}</p>` : ""}</section>`).join("")}</div>`, true, tx("Cerrar"), false, false, null, { soloOk: true });
}

function pintarProyectosHoy() {
  const el = document.getElementById("proyectos-hoy");
  if (!el) return;
  if (!modoProyectos() || !moduloUsable("tree")) { el.innerHTML = ""; return; }
  const ns = proyectosDeHoy(), pausados = state.perks.filter(p => esNodoEnProyecto(p) && perkStatus(p) === "paused");
  // Lo pausado sale de aquí, pero no de la vista: sin este renglón nadie se acuerda de retomarlo
  const enPausa = pausados.length ? `<button type="button" class="ph-mas" onclick="${pausados.length === 1 ? `openPerk('${enJS(pausados[0].id)}')` : "showView('tree')"}">${
    pausados.length === 1 ? tx("1 en pausa") : T`${pausados.length} en pausa`}</button>` : "";
  if (!ns.length) {
    el.innerHTML = notaDeAntesHTML() + `<section class="panel ph-ahora ph-sola"><h3>${tx("Empieza por aquí")}</h3>
      <p class="ph-paso">${tx("¿Qué quieres sacar adelante?")}</p>
      <p class="settings-note">${tx("Escribe un proyecto tuyo y lo primero que harías. Con eso basta para empezar.")}</p>
      <button type="button" class="btn btn-primary btn-block" onclick="agregarProyecto()">${tx("Agregar un proyecto")}</button>${enPausa}</section>` + cierreHTML();
    return;
  }
  const p = proyectoDeArriba(ns), otros = ns.filter(x => x !== p), decide = proyectoPorDecidir(ns, p);
  el.innerHTML = notaDeAntesHTML() + ahoraHTML(p) + (decide ? vueltaHTML(decide) : "") + `<section class="panel ph-otros">
    ${otros.length ? `<h3>${tx("Tus otros proyectos")}</h3>${otros.map(otroProyectoHTML).join("")}` : ""}
    <button type="button" class="ph-mas" onclick="agregarProyecto()">+ ${tx("Agregar un proyecto")}</button>${enPausa}</section>` + cierreHTML();
  playRings(el);
}

function subirProyecto(id) {
  state.ui.proyArriba = id;
  save();
  pintarProyectosHoy();
  const el = document.querySelector("#proyectos-hoy .ph-ahora");
  if (!el) return;
  el.focus({ preventScroll: true });
  el.scrollIntoView({ block: "nearest" });
}

/* Marcar desde el Resumen quita la etapa de la vista y pone la siguiente, así
   que el toque sin querer necesita su «Deshacer»: en la lista de una rama la
   etapa se queda ahí tachada y se desmarca en el mismo sitio; aquí ya no está. */
function marcarEtapaDeHoy(id, sid) {
  const p = state.perks.find(x => x.id === id), s = p && (p.steps || []).find(x => x.id === sid);
  if (!s) return;
  state.ui.proyArriba = id;
  marcarEtapaDesdeLista(id, sid, s.done ? null
    : { label: tx("Deshacer"), onclick: `marcarEtapaDeHoy('${enJS(id)}','${enJS(sid)}')` });
  renderSummary();
  const el = document.querySelector("#proyectos-hoy .ph-ahora");
  if (el) el.focus({ preventScroll: true });
}

/* `chica` va ANTES de la que tocaba y trae sus minutos: es para empezar hoy. */
function siguienteEtapa(id, texto, chica) {
  const p = state.perks.find(x => x.id === id), name = texto.trim();
  if (!p || !name) return;
  empezarSinPlan(p);
  p.steps = p.steps || [];
  const s = { id: uid(), name, done: false, at: null }, i = chica ? p.steps.findIndex(x => !x.done) : -1;
  if (chica) s.momento = { min: 10, t: Date.now() };
  p.steps.splice(i < 0 ? p.steps.length : i, 0, s);
  p.lastActivity = todayKey();
  p.history.unshift({ date: todayKey(), at: stamp(), event: `Etapa añadida: ${name}` });
  state.ui.proyArriba = id;
  save();
  renderSummary();
}

async function agregarEtapaDeHoy(id) {
  siguienteEtapa(id, await askText(tx("¿Qué sigue después?"), "", tx("Agregar"), tx("Algo que quepa en media hora"), 80) || "");
}

/* ---- Agregar un proyecto: dos preguntas ----
   El camino de siempre pide una rama, un nodo con su tipo y luego sus etapas.
   Con tantos pasos, los ejemplos del principio se quedan y lo propio no llega
   a entrar. Una app llena de cosas de nadie no mueve a nadie. */
let npIcono = "flag";
function elegirIconoProyecto(n) { npIcono = n; renderIconGrid("np-icono", n, "elegirIconoProyecto", colorNuevoProyecto()); }
function colorNuevoProyecto() { return COLORS[state.perks.filter(esNodoEnProyecto).length % COLORS.length]; }

/* Las tuyas y, si caben más, las del catálogo: empezando en limpio no hay
   ninguna, y sin esto el proyecto no tendría a qué sumarle. */
function opcionesDeHabilidad() {
  const grupo = (t, ops) => ops.length ? `<optgroup label="${escapeAttr(t)}">${ops.map(([v, n]) => `<option value="${escapeAttr(v)}">${escapeHtml(n)}</option>`).join("")}</optgroup>` : "";
  const libres = cabeUnoMas("skills", state.skills.length) ? SKILL_CATALOG.filter(c => !yaTengo(c.n)) : [];
  return grupo(tx("Tus habilidades"), state.skills.map(s => [s.id, s.name]))
    + [...new Set(libres.map(c => c.c))].map(cat => grupo(tx(cat), libres.filter(c => c.c === cat).map(c => ["+" + c.n, tx(c.n)]))).join("");
}

/* En qué rama entra un proyecto nuevo, o qué tope del plan lo impide. */
function ramaDeProyectoNuevo() {
  const ramas = ramasDe("perks");
  let rama = tx("Mis proyectos");
  // Una rama de talento con ese nombre no sale en el Resumen: el proyecto se perdería de vista
  if (ramas.includes(rama) && !esRamaDeProyecto(rama)) rama = ramas.find(esRamaDeProyecto) || rama + " 2";
  // Sin sitio para otra rama, el proyecto entra en una de proyectos que ya tengas
  if (!ramas.includes(rama) && !cabeUnoMas("ramas", ramas.length)) rama = ramas.find(esRamaDeProyecto);
  if (!rama) return { tope: "ramas" };
  return cabeUnoMas("talentos", talentosDeRama(rama).length) ? { rama } : { tope: "talentos" };
}

/* El alta, para el formulario y para lo que llega de Claude (js/13g-moonbar.js). */
function altaDeProyecto(rama, datos) {
  const p = Object.assign({
    id: datos.id || uid(), name: "", branch: rama, desc: "", tipo: "meta", cost: 0, planDays: 0, steps: [],
    skillId: null, xpReward: 100, requiere: [], modo: "todos", icon: iconoDeEstreno(state.perks.length, 5, 0), color: colorNuevoProyecto(),
    status: null, startDate: null, endDate: null, completedAt: null, investedTotal: 0, progress: 0,
    createdAt: todayKey(), lastActivity: todayKey(), history: []
  }, datos);
  empezarSinPlan(p);
  fijarPosiciones(rama);
  const hermanos = talentosDeRama(rama).filter(n => typeof n.x === "number");
  if (hermanos.length) { p.x = Math.min(...hermanos.map(n => n.x)); p.y = Math.max(...hermanos.map(n => n.y)) + 126; }
  if (!ramasDe("perks").includes(rama)) {
    state.ui.ramasTalentos = [...ramasDe("perks"), rama];
    ponerClaseDeRama(rama, "proyecto");
    state.ui.ramaVista = Object.assign({}, state.ui.ramaVista, { [rama]: "lista" });
  }
  state.perks.push(p);
  return p;
}

async function agregarProyecto() {
  const { rama, tope } = ramaDeProyectoNuevo();
  if (tope) { topeAlcanzado(tope); return; }
  npIcono = iconoDeEstreno(state.perks.length, 5, 0);
  const espera = askHtml(`<div class="np"><b class="np-t">${tx("Un proyecto tuyo")}</b>
    <label class="field"><span>${tx("¿Qué quieres terminar?")}</span><input type="text" id="np-nombre" maxlength="60" autocomplete="off"></label>
    <label class="field"><span>${tx("¿Qué es lo primero que harías?")}</span><input type="text" id="np-paso" maxlength="80" autocomplete="off" placeholder="${escapeAttr(tx("Algo que quepa en media hora"))}"></label>
    <label class="field"><span>${tx("¿Qué practicas con esto?")}</span><select id="np-hab"><option value="">${tx("Nada en especial")}</option>${opcionesDeHabilidad()}</select></label>
    <div class="field"><span class="lbl">${tx("Su símbolo")}</span><div id="np-icono" class="icon-pick"></div></div></div>`, tx("Agregar"));
  elegirIconoProyecto(npIcono);
  setTimeout(() => document.getElementById("np-nombre").focus(), 0);
  if (!await espera) return;
  const lee = i => { const e = document.getElementById(i); return e ? e.value.trim() : ""; };
  const name = lee("np-nombre"), paso = lee("np-paso");
  if (!name) { toast(tx("Ponle un nombre"), "atencion"); return; }
  let hab = lee("np-hab");
  if (hab.startsWith("+")) {
    const c = SKILL_CATALOG.find(x => x.n === hab.slice(1)), s = nuevaHabilidad(tx(c.n), tx(c.c), c.i, c.k);
    state.skills.push(s);
    hab = s.id;
  }
  state.ui.proyArriba = altaDeProyecto(rama, {
    name, icon: npIcono, skillId: hab || null, steps: paso ? [{ id: uid(), name: paso, done: false, at: null }] : []
  }).id;
  save();
  renderSummary();
  window.scrollTo(0, 0);
}

/* Enfocar es EMPEZAR, no elegir: un toque y el tramo corre, ligado al nodo.
   Con un tramo vivo no se pisa —sería tirar un rato de foco de verdad—: se
   enseña y se dice. Uno que solo espera a que toques Iniciar sí cede.
   `min` son los de la etapa o «Solo 5 min»: empezar es lo que cuesta, y cinco
   caben siempre.
   Y se baja hasta el reloj: en el teléfono queda debajo de medio Pomodoro, y
   tocar «Dedicarle» sin verlo correr parece que no hizo nada. */
function enfocarNodo(id, min) {
  irAModulo("jornada");
  const j = jDatos(), mismo = j.run && j.run.ref && j.run.ref.id === id;
  if (j.run && j.run.fase === "listo" && !mismo) j.run = null;
  if (j.run && j.run.fase !== "listo") {
    if (!mismo) toast(tx("Ya tienes un tramo en curso. Termínalo y vuelve a intentarlo."), "atencion");
  } else {
    jEleccion = { t: "proyecto", id };
    jIniciar({ min });
    renderJornada();
  }
  const reloj = document.querySelector("#jornada-content .jor-reloj, #jornada-content .jor-lite");
  if (reloj) reloj.scrollIntoView({ block: "center" });
}
