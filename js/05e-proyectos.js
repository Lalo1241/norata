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
  const botones = pregunta ? `<form class="ph-sigue" onsubmit="event.preventDefault();siguienteEtapa('${id}',this.paso.value)">
      <input type="text" name="paso" maxlength="80" autocomplete="off" aria-label="${escapeAttr(tx("Siguiente etapa"))}" placeholder="${escapeAttr(tx("Algo que quepa en media hora"))}">
      <button class="btn btn-primary">${tx("Agregar")}</button></form>
      ${pasos.length ? `<div class="ph-dos"><button type="button" class="btn btn-soft" onclick="openPerk('${id}')">${tx("Dar por terminado")}</button></div>` : ""}`
    : `${foco ? `<button type="button" class="btn btn-primary btn-block" onclick="enfocarNodo('${id}')">${
        corre ? tx("Ir al reloj") : icon("play", 18)}${corre ? "" : c.preset === "libre" ? tx("Empezar con reloj") : T`Dedicarle ${c.foco} min`}</button>` : ""}
      <div class="ph-dos">${foco && !corre ? `<button type="button" class="btn btn-linea" onclick="enfocarNodo('${id}',5)">${tx("Solo 5 min")}</button>` : ""}
      ${sig ? `<button type="button" class="btn ${foco ? "btn-soft" : "btn-primary"}" onclick="marcarEtapaDeHoy('${id}','${enJS(sig.id)}')">${tx("Marcar hecha")}</button>`
        : `<button type="button" class="btn btn-primary" onclick="openPerk('${id}')">${tx("Abrir")}</button>`}</div>`;
  return `<section class="panel ph-ahora" data-nodo="${escapeAttr(p.id)}" tabindex="-1">
    <h3>${tx("Tu proyecto de hoy")}</h3>
    <button type="button" class="ph-cab" onclick="openPerk('${id}')">${aroDeProyecto(p, 48)}
      <span><b>${escapeHtml(p.name)}</b><span>${meta.join(" · ")}</span></span></button>
    <ol class="ph-ruta" style="${tonos("mc", p.color || "#5fe0b0")}">
      <li class="va"><small style="color:${tinta(p.color || "#5fe0b0")}">${tx("Ahora")}</small><p class="ph-paso">${paso}</p>
        ${botones}</li>
      ${luego ? `<li><small>${tx("Después")}</small><p>${escapeHtml(luego.name)}</p></li>`
        : sig ? `<li><button type="button" class="ph-mas" onclick="agregarEtapaDeHoy('${id}')">+ ${tx("Agregar la que sigue")}</button></li>` : ""}
    </ol>
    ${habilidadDeHoyHTML(p)}
  </section>`;
}

/* Los demás son para elegir, no para hacer: un toque sube uno arriba. */
function otroProyectoHTML(p) {
  const sig = etapaDeHoy(p);
  return `<button type="button" class="ph-fila" onclick="subirProyecto('${enJS(p.id)}')">${aroDeProyecto(p, 42)}
    <span><b>${escapeHtml(p.name)}</b><span>${sig ? T`Sigue: ${escapeHtml(sig.name)}`
      : perkStatus(p) === "due" ? tx("Se cumplió su plazo") : tx("Falta elegir qué sigue")}</span></span>
    <em>${tx("Elegir")}</em></button>`;
}

function pintarProyectosHoy() {
  const el = document.getElementById("proyectos-hoy");
  if (!el) return;
  if (!modoProyectos() || !moduloUsable("tree")) { el.innerHTML = ""; return; }
  const ns = proyectosDeHoy();
  if (!ns.length) {
    el.innerHTML = `<section class="panel ph-ahora"><h3>${tx("Empieza por aquí")}</h3>
      <p class="ph-paso">${tx("¿Qué quieres sacar adelante?")}</p>
      <p class="settings-note">${tx("Escribe un proyecto tuyo y lo primero que harías. Con eso basta para empezar.")}</p>
      <button type="button" class="btn btn-primary btn-block" onclick="agregarProyecto()">${tx("Agregar un proyecto")}</button></section>`;
    return;
  }
  const p = proyectoDeArriba(ns), otros = ns.filter(x => x !== p);
  el.innerHTML = ahoraHTML(p) + `<section class="panel ph-otros">
    ${otros.length ? `<h3>${tx("Tus otros proyectos")}</h3>${otros.map(otroProyectoHTML).join("")}` : ""}
    <button type="button" class="ph-mas" onclick="agregarProyecto()">+ ${tx("Agregar un proyecto")}</button></section>`;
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

function siguienteEtapa(id, texto) {
  const p = state.perks.find(x => x.id === id), name = texto.trim();
  if (!p || !name) return;
  empezarSinPlan(p);
  p.steps = (p.steps || []).concat({ id: uid(), name, done: false, at: null });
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

async function agregarProyecto() {
  const ramas = ramasDe("perks");
  let rama = tx("Mis proyectos");
  // Una rama de talento con ese nombre no sale en el Resumen: el proyecto se perdería de vista
  if (ramas.includes(rama) && !esRamaDeProyecto(rama)) rama = ramas.find(esRamaDeProyecto) || rama + " 2";
  // Sin sitio para otra rama, el proyecto entra en una de proyectos que ya tengas
  if (!ramas.includes(rama) && !cabeUnoMas("ramas", ramas.length)) rama = ramas.find(esRamaDeProyecto);
  if (!rama) { topeAlcanzado("ramas"); return; }
  if (!cabeUnoMas("talentos", talentosDeRama(rama).length)) { topeAlcanzado("talentos"); return; }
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
  const p = {
    id: uid(), name, branch: rama, desc: "", tipo: "meta", cost: 0, planDays: 0,
    steps: paso ? [{ id: uid(), name: paso, done: false, at: null }] : [],
    skillId: hab || null, xpReward: 100, requiere: [], modo: "todos", icon: npIcono, color: colorNuevoProyecto(),
    status: null, startDate: null, endDate: null, completedAt: null, investedTotal: 0, progress: 0,
    createdAt: todayKey(), lastActivity: todayKey(), history: []
  };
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
  state.ui.proyArriba = p.id;
  save();
  renderSummary();
  window.scrollTo(0, 0);
}

/* Enfocar es EMPEZAR, no elegir: un toque y el tramo corre, ligado al nodo.
   Con un tramo vivo no se pisa —sería tirar un rato de foco de verdad—: se
   enseña y se dice. Uno que solo espera a que toques Iniciar sí cede.
   `min` es «Solo 5 min»: empezar es lo que cuesta, y cinco caben siempre.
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
