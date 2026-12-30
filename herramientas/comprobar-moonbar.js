/* Lo que la app les manda a Moonbar y a Claude y lo que recoge de su bandeja
   (js/13g-moonbar.js), con las funciones de verdad. Es un contrato con otro programa: si esto
   falla, o se corrige la app o se sube la `v` y se avisa en supabase/moonbar.md.
   Uso: node herramientas/comprobar-moonbar.js */
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const HOY = "2026-12-29"; // martes
const m = (id, cadence, mas) => Object.assign({ id, name: "Misión " + id, cadence, color: "#5fe0b0", log: {} }, mas);
const p = (id, branch, pasos, mas) => Object.assign({ id, branch, name: "Proyecto " + id, st: "active", color: "#8ecdf5",
  steps: pasos.map((at, i) => ({ id: id + i, name: "Etapa " + i, done: !!at, at: at || undefined })) }, mas);
const ctx = {
  console, SB_URL: "https://ejemplo.test", tx: s => s, T: (s, ...v) => s.reduce((a, x, i) => a + x + (i < v.length ? v[i] : ""), ""), icon: () => "",
  todayKey: d => d ? d.toISOString().slice(0, 10) : HOY,
  addDaysKey: (k, n) => new Date(Date.parse(k) + n * 864e5).toISOString().slice(0, 10), weekdayOfKey: k => new Date(k).getUTCDay(),
  userTZ: () => "America/Mexico_City", moduloUsable: () => ctx.ramas, perkStatus: x => x.st, tipoDe: () => "meta", ramas: true,
  talentosDeRama: b => ctx.state.perks.filter(x => x.branch === b), esRamaDeProyecto: b => b !== "Talento",
  state: {
    settings: {}, ui: {}, jornada: {}, skills: [{ id: "h1", name: "Dibujo" }],
    missions: [
      m("diaria", "daily", { skillId: "h1", target: 3, log: { [HOY]: ["08:00"] }, avisos: ["09:00"] }), m("martes", "weekly", { days: [2] }), m("una", "once"),
      m("hecha", "once", { archived: true, completedAt: HOY, log: { [HOY]: ["07:00"] } }), m("guardada", "daily", { archived: true }),
      m("mes", "monthly", { diaMes: "ult" }), m("apartada", "daily", { tablero: "ideas" }), m("rara", "daily", { color: "red;x", name: undefined })
    ],
    perks: [
      p("a", "A", ["2026-12-20T18:00:00Z", HOY + "T18:00:00Z", 0, 0, 0, 0, 0, 0, 0, 0, 0], { endDate: "2027-01-15", lastActivity: "2026-12-20" }),
      p("b", "B", [0], { lastActivity: "2026-12-28" }), p("c", "C", [0], { st: "due" }), p("t", "Talento", [0])
    ]
  }
};
Object.assign(ctx.state.perks[0].steps[2], { momento: { ancla: "Al terminar de comer", min: 25, hora: "15:00", t: 1 } });
Object.assign(ctx.state.perks[0].steps[3], { momento: { t: 2 } });
vm.createContext(ctx);
/* De 04-misiones solo las funciones: el resto del archivo toca la página al cargar. */
const lee = f => fs.readFileSync(path.join(__dirname, `../js/${f}.js`), "utf8").replace(/\r/g, "");
const saca1 = (f, ...n) => vm.runInContext(n.map(x => (lee(f).match(new RegExp(`^(?:function ${x}\\(.*(?: \\}$|\\n[\\s\\S]*?^\\}$)|const ${x} = .*$)`, "m")) || assert.fail(x))[0]).join("\n"), ctx);
vm.runInContext("const mesDeClave = (key) => key.slice(0, 8); function ordenarMisiones(l) { return l; }", ctx);
saca1("04-misiones", "missionScheduledOn", "diasDeEseMes", "diaMesDe", "tocaEnElMes", "misionTocaEl", "missionCount", "missionTarget", "missionDone");
for (const f of ["05e-proyectos", "13g-moonbar"]) vm.runInContext(lee(f), ctx);
const antes = JSON.stringify(ctx.state), saca = () => JSON.parse(JSON.stringify(ctx.moonbarResumen()));
const r = saca(), ids = (d, x = r) => x.dias[d].misiones.map(q => q.id).sort().join();

assert.deepEqual(Object.keys(r), ["v", "zona", "hoy", "dias", "proyectos"]);
assert.deepEqual(r.dias.map(d => d.fecha), ["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"]);
assert.equal(ids(0), "diaria,hecha,martes,rara,una", "hoy: lo que toca y lo ya cumplido; ni guardadas ni apartadas");
assert.equal(ids(1), "diaria,rara,una");
assert.equal(ids(2), "diaria,mes,rara,una", "la mensual, desde su día");
assert.deepEqual(r.dias[0].misiones.find(q => q.id === "diaria"),
  { id: "diaria", nombre: "Misión diaria", color: "#5fe0b0", cadencia: "diaria", veces: 3, hechas: 1, horas: ["09:00"], habilidad: "Dibujo" });
assert.equal(r.dias[1].misiones.find(q => q.id === "diaria").hechas, 0);
assert.equal(r.dias[0].misiones.find(q => q.id === "rara").color, null, "un color que no es hexadecimal no sale");
assert.deepEqual(r.proyectos.map(q => [q.id, q.principal]), [["b", true], ["a", false], ["c", false]], "el de arriba primero; los talentos no salen");
const a = r.proyectos[1];
assert.deepEqual([a.hechas, a.total, a.limite, a.nota], [2, 11, "2027-01-15", null]);
assert.deepEqual(a.etapas.map(e => e.id + (e.hecha || "")), ["a1" + HOY, "a2", "a3", "a4", "a5", "a6", "a7", "a8"], "la hecha hoy y las siete que siguen");
assert.deepEqual(a.etapas[1], { id: "a2", nombre: "Etapa 2", hecha: null, momento: "Al terminar de comer", minutos: 25, hora: "15:00" });
assert.deepEqual(a.etapas[2], { id: "a3", nombre: "Etapa 3", hecha: null, momento: null, minutos: null, hora: null }, "sin momento, o quitado");
assert.deepEqual([r.proyectos[2].etapas, r.proyectos[2].nota], [[], "Se cumplió su plazo: decide si lo lograste"]);
assert.equal(JSON.stringify(ctx.state), antes, "armarlo no escribe nada");

ctx.ramas = false;
assert.deepEqual(saca().proyectos, [], "con Ramas apagado no hay proyectos");
Object.assign(ctx.state, { missions: [], perks: [], skills: [] }); ctx.ramas = true;
const v = saca();
assert.ok(v.dias.length === 7 && v.dias.every(d => !d.misiones.length) && !v.proyectos.length, "una cuenta vacía manda la semana vacía");

/* El ejemplo del documento tiene los mismos campos que lo que se manda. */
const ejemplo = JSON.parse(/```json\n(\{\n  "v": 1[\s\S]*?)\n```/.exec(fs.readFileSync(path.join(__dirname, "../supabase/moonbar.md"), "utf8").replace(/\r/g, ""))[1]);
const { actualizado, pendientes, ...app } = ejemplo;
assert.ok(actualizado && pendientes, "los pone el servidor");
for (const [k, lista] of [["dias", "misiones"], ["proyectos", "etapas"]]) {
  assert.deepEqual(Object.keys(app[k][0]), Object.keys(r[k][0]), k);
  assert.deepEqual(Object.keys(app[k][0][lista][0]).sort(), Object.keys(r[k].find(q => q[lista].length)[lista][0]).sort(), lista);
}
assert.deepEqual(Object.keys(app).sort(), Object.keys(r).sort());

/* ---- La bandeja ---- */
Object.assign(ctx, {
  document: { querySelector: () => null }, activeMainView: "tree", currentPerkId: null, SCHEMA: 3, COLECCIONES: ["skills", "missions", "perks"], J_REG_MAX: 2000,
  save() {}, renderTree() {}, repintarTrasMision() {}, checkStreakMilestone() {}, revisarNivelExpedicion() {}, diasPospuesta: () => 0, migrar: x => x,
  avisos: [], toast: x => ctx.avisos.push(x), enTurno: f => f(), sacudirPantalla: () => assert.fail("entra callada"), uid: () => assert.fail("sin identidad propia, dos dispositivos la contarían dos veces"),
  stamp: () => "SIN SU HORA", hhmmNow: d => d.toISOString().slice(11, 16).replace(":", ""),
  jDatos: () => { const j = ctx.state.jornada; j.registro = j.registro || []; return j; }
});
saca1("01-base", "MAX_LEVEL", "horaDeMarca"); saca1("07-lienzo", "clamp"); saca1("02-progreso", "xpForLevel", "totalXpForLevel", "levelInfo");
saca1("04-misiones", "logMission"); saca1("03-talentos", "perkProgress", "togglePerkStep", "etapaDeFuera"); saca1("06-detalle", "TOPE_MIN_DIA", "minutosHoy", "minutosHoyGlobal", "addXp", "removeXp");
saca1("09d-jornada", "jXp", "jNivelPractica", "jFuente", "jColeccion", "jRef", "jEfecto", "jTiempoDeFuera"); vm.runInContext(lee("10-fusion"), ctx);
const copia = x => JSON.parse(JSON.stringify(x)), AYER = "2026-12-28";
const mundo = () => copia({
  settings: { modoProyectos: { on: true, t: 1 } }, ui: {}, jornada: {}, skills: [{ id: "h1", name: "Dibujo", xp: 0, log: [] }, { id: "h2", name: "Cocina", xp: 0, log: [] }],
  missions: [m("agua", "daily", { target: 3 }), m("leer", "daily", { skillId: "h1", xp: 10 }), m("taller", "once"), m("yaera", "once", { archived: true, completedAt: AYER, log: { [AYER]: ["x@0900"] } })],
  perks: [p("libro", "B", [0, 0], { skillId: "h2", history: [] })]
});
let orden = 0;
const ev = (tipo, hora, mas, dia = HOY) => Object.assign({ id: "id-" + ++orden, orden, tipo, cuando: dia + "T" + hora + ":00.000+00:00", dia }, mas);
const recoge = (estado, marcas) => { ctx.state = estado; ctx.avisos = []; vm.runInContext("moonbarBandeja = " + JSON.stringify(marcas.map(x => ({ id: x.id, quien: x.quien || "moonbar" }))), ctx); const hubo = ctx.aplicarMoonbar(copia(marcas)); return hubo; };
const mision = (id, hora, hecha = true, dia) => ev("mision", hora, { mision: id, hecha }, dia), etapa = (id, hora, hecha = true) => ev("etapa", hora, { proyecto: "libro", etapa: id, hecha });
const hab = (e, id) => e.skills.find(s => s.id === id), log = (e, id, dia = HOY) => e.missions.find(x => x.id === id).log[dia] || [];

const lote = [mision("agua", "08:00"), mision("agua", "08:00"), mision("leer", "23:50", true, AYER), mision("taller", "10:00"), etapa("libro0", "11:00"),
  ev("tiempo", "12:00", { proyecto: "libro", min: 25 }), ev("tiempo", "12:00", { mision: "leer", min: 30 }), ev("tiempo", "13:00", { min: 40, nombre: "Cotización" }), mision("noexiste", "14:00"), mision("yaera", "14:00")];
const uno = mundo();
assert.equal(recoge(uno, lote), true);
assert.deepEqual(log(uno, "agua").map(x => x.slice(-5)), ["@0800", "@0800"], "cada toque cuenta uno");
assert.deepEqual([log(uno, "leer", AYER).length, log(uno, "leer").length, hab(uno, "h1").xp, hab(uno, "h1").log[0].date], [1, 0, 10, AYER], "la de anoche es de ayer");
assert.equal(uno.missions[2].completedAt, HOY); assert.equal(log(uno, "yaera").length, 0, "la que ya se cumplió no se cumple otra vez");
assert.deepEqual([uno.perks[0].steps[0].done, hab(uno, "h2").xp], [true, 15 + 17], "la etapa y sus 25 minutos");
assert.deepEqual(uno.jornada.registro.map(x => [x.nombre, x.min, x.fecha, x.hora]), [["Cotización", 40, HOY, "1300"], ["Misión leer", 30, HOY, "1200"], ["Proyecto libro", 25, HOY, "1200"]]);
assert.deepEqual(ctx.avisos, ["Se guardaron 8 apuntes de Moonbar"]);
const foto = copia(uno); assert.ok(!JSON.stringify(foto).includes("SIN SU HORA"));
assert.equal(recoge(uno, lote), false); assert.deepEqual(copia(uno), foto, "recogida otra vez no cambia nada");

/* Dos dispositivos la recogen a la vez: juntarlos da lo mismo que uno solo. */
const otroDisp = mundo(); recoge(otroDisp, lote);
for (const nuevo of [true, false]) {
  const j = copia(ctx.fusionarEstados(copia(uno), copia(otroDisp), nuevo));
  assert.deepEqual([j.skills.map(s => s.xp), j.missions.map(x => x.log), j.jornada.registro.length], [foto.skills.map(s => s.xp), foto.missions.map(x => x.log), 3], "dos veces la misma es una");
  assert.deepEqual(new Set(j.ui.moonbarVistas), new Set(lote.map(x => x.id)));
}
/* …y el tiempo apuntado en el que guardó antes no se pierde. */
const pc = mundo(), tel = mundo(); recoge(pc, [ev("tiempo", "09:00", { min: 20 })]); recoge(tel, [ev("tiempo", "10:00", { min: 30 })]);
assert.deepEqual(copia(ctx.fusionarEstados(pc, tel, true)).jornada.registro.map(x => x.min), [30, 20]);
assert.deepEqual(copia(ctx.fusionarEstados(pc, mundo(), true)).jornada.registro.map(x => x.min), [20], "aunque el otro no tenga ninguno");

/* Quitar: devuelve justo lo que dio, y no deshace lo que se marcó después en Norata. */
const quita = mundo(); recoge(quita, [mision("leer", "09:00"), etapa("libro0", "09:01"), mision("leer", "09:05", false), etapa("libro0", "09:06", false)]);
const quita2 = mundo(); recoge(quita2, [mision("leer", "09:00"), etapa("libro0", "09:01")]); Object.assign(quita2.missions[1].log, { [HOY]: ["x@1200"] }); quita2.perks[0].steps[0].at = HOY + "T12:00:00.000Z";
assert.deepEqual([log(quita, "leer").length, hab(quita, "h1").xp, hab(quita, "h2").xp, quita.perks[0].steps[0].done], [0, 0, 0, false]);
recoge(quita2, [mision("leer", "10:00", false), etapa("libro0", "10:00", false)]);
assert.deepEqual([log(quita2, "leer").length, quita2.perks[0].steps[0].done, ctx.avisos.length], [1, true, 0]);

/* Una de mañana espera; una que revienta no detiene a las demás ni se repite. */
const v2 = mundo(), manana = mision("agua", "08:00", true, "2026-12-30");
assert.equal(recoge(v2, [manana]), false); assert.ok(!(v2.ui.moonbarVistas || []).length);
let fallos = 0; process.on("unhandledRejection", () => fallos++);
assert.equal(recoge(v2, [Object.assign(mision("agua", "08:00"), { cuando: "roto" }), mision("agua", "08:00")]), true); assert.equal(log(v2, "agua").length, 1);
setTimeout(() => assert.equal(fallos, 1, "y el fallo se reporta"), 5);
/* El tope de práctica es del día en que pasó. */
const tope = mundo(); recoge(tope, [ev("tiempo", "20:00", { proyecto: "libro", min: 700 }, AYER), ev("tiempo", "21:00", { proyecto: "libro", min: 100 }, AYER), ev("tiempo", "09:00", { proyecto: "libro", min: 25 })]);
assert.deepEqual(hab(tope, "h2").log.map(x => [x.date, x.min]), [[HOY, 25], [AYER, 20], [AYER, 700]]);

/* ---- Claude ---- */
saca1("01-base", "MOTIVO_MAX", "limpiarLibre", "daysBetween"); saca1("03-talentos", "empezarSinPlan"); saca1("08b-mision", "MF_TODOS");
Object.assign(ctx, { COLORS: ["#5fe0b0"], cabe: true, cabeUnoMas: () => ctx.cabe, fijarPosiciones() {}, iconoDeEstreno: () => "star", mfPredecir: () => ({ icon: "book", skill: "h1" }), hourNow: () => 12,
  ramasDe: () => [...new Set((ctx.state.ui.ramasTalentos || []).concat(ctx.state.perks.map(x => x.branch)))], ponerClaseDeRama() {}, renderMissions() {}, esNodoEnProyecto: x => ctx.esRamaDeProyecto(x.branch) });
ctx.state = mundo(); ctx.state.perks.push(p("quieto", "B", [0], { st: "paused" })); ctx.state.perks[0].steps = Array.from({ length: 50 }, (_, i) => ({ id: "s" + i, name: "Etapa " + i, done: false }));
ctx.state.bitacora = { [AYER]: { nota: "Sigue con la portada", t: 1 } };
const foto2 = JSON.stringify(ctx.state), rc = copia(ctx.claudeResumen());
assert.equal(JSON.stringify(ctx.state), foto2, "armar el de Claude tampoco escribe");
assert.deepEqual([rc.proyectos[0].etapas.length, copia(ctx.moonbarResumen()).proyectos[0].etapas.length, "bitacora" in copia(ctx.moonbarResumen())], [40, 7, false], "Moonbar sigue recibiendo lo suyo");
assert.deepEqual(rc.pausados, [{ id: "quieto", nombre: "Proyecto quieto" }]);
assert.deepEqual(rc.bitacora, [{ fecha: AYER, etapas: [], minutos: 0, misiones: ["Misión yaera"], nota: "Sigue con la portada" }]);

const cl = (tipo, hora, datos, mas) => ev(tipo, hora, Object.assign({ quien: "claude", datos }, mas));
const plan = [
  cl("proyecto", "10:00", { nombre: "  Mudanza <b>\nfinal ", etapas: [{ nombre: "Cotizar", momento: "Al terminar de comer", minutos: 25, hora: "15:00" }, { nombre: "" }, null, { nombre: "Empacar", minutos: 999, hora: "99:99" }], limite: "2027-01-08" }),
  cl("etapas", "10:01", { etapas: [{ nombre: "Abrir la caja", minutos: 10 }, { nombre: "Leer el manual" }], antes: true }, { proyecto: "libro" }), cl("etapas", "10:02", { etapas: [{ nombre: "Al final" }] }, { proyecto: "libro" }),
  cl("momento", "10:03", { momento: "Antes de dormir", minutos: 45 }, { proyecto: "libro", etapa: "libro1" }),
  cl("mision_nueva", "10:04", { nombre: "Regar", cadencia: "semanal", dias: [6, 1, 1, 9, "2"], hora: "08:30", despues_de: "servirme el café" }), cl("mision_nueva", "10:05", { nombre: "Renta", cadencia: "mensual", dia_del_mes: 31, veces: 50 }),
  cl("mision_nueva", "10:06", { nombre: "Pagar", cadencia: "una_vez", veces: 4 }), cl("nota", "10:07", { texto: "Empieza por la caja" }), mision("agua", "10:08")
];
const c1 = mundo(); c1.bitacora = { [HOY]: { nota: "Lo mío", t: 1, leida: true } };
assert.equal(recoge(c1, plan), true); assert.deepEqual(ctx.avisos, ["Se guardó 1 apunte de Moonbar", "Se guardó lo que le pediste a Claude"]);
const mud = copia(c1.perks[1]);
assert.deepEqual([mud.name, mud.branch, mud.status, mud.endDate, mud.planDays, mud.history.length], ["Mudanza b final", "Mis proyectos", "active", "2027-01-08", 10, 1]);
assert.deepEqual(mud.steps.map(s => [s.name, s.momento ? [s.momento.ancla, s.momento.min, s.momento.hora] : 0]), [["Cotizar", ["Al terminar de comer", 25, "15:00"]], ["Empacar", 0]], "lo vacío y lo que no tiene forma no entra");
assert.deepEqual(c1.perks[0].steps.map(s => s.name), ["Abrir la caja", "Leer el manual", "Etapa 0", "Etapa 1", "Al final"]); assert.equal(c1.perks[0].steps[3].momento.min, 45);
assert.deepEqual(copia(c1.missions.slice(-3)).map(x => [x.name, x.cadence, x.days, x.target, x.diaMes, x.avisos, x.ancla, x.skillId]), [["Regar", "weekly", [1, 6], 1, undefined, ["08:30"], "servirme el café", "h1"], ["Renta", "monthly", [], 20, 31, undefined, undefined, "h1"], ["Pagar", "once", [], 1, undefined, undefined, undefined, "h1"]]);
assert.equal(c1.bitacora[HOY].nota, "Lo mío\nEmpieza por la caja", "se suma a la de la persona"); assert.ok(!c1.bitacora[HOY].leida);
const f1 = copia(c1); assert.equal(recoge(c1, plan), false); assert.deepEqual(copia(c1), f1, "recogida otra vez no cambia nada");
delete c1.ui.moonbarVistas; recoge(c1, plan.filter(x => ["proyecto", "etapas", "mision_nueva"].includes(x.tipo))); assert.deepEqual([c1.perks.length, c1.perks[0].steps.length, c1.missions.length], [2, 5, 7], "ni aunque se olvide de que ya la vio");
/* Dos dispositivos a la vez: un proyecto, una misión y una nota, no dos. */
const c2 = mundo(); c2.bitacora = { [HOY]: { nota: "Lo mío", t: 1 } }; recoge(c2, plan);
for (const nuevo of [true, false]) {
  const j = copia(ctx.fusionarEstados(copia(f1), copia(c2), nuevo));
  assert.deepEqual([j.perks.length, j.perks.find(x => x.name === "Mudanza b final").steps.length, j.perks.find(x => x.id === "libro").steps.length, j.missions.length, j.bitacora[HOY].nota], [2, 2, 5, 7, "Lo mío\nEmpieza por la caja"]);
}
/* Lo decidido después en Norata se queda, lo que ya no está no revive y el tope del plan se dice. */
const c3 = mundo(); c3.perks[0].steps[0].momento = { min: 60, t: Date.parse(HOY + "T12:00:00Z") }; ctx.cabe = false; c3.perks[0].branch = "Talento";
recoge(c3, [cl("momento", "10:00", { minutos: 5 }, { proyecto: "libro", etapa: "libro0" }), cl("etapas", "10:00", { etapas: [{ nombre: "x" }] }, { proyecto: "nada" }), cl("proyecto", "10:00", { nombre: "Otro", etapas: [{ nombre: "x" }] }),
  cl("mision_nueva", "10:00", { nombre: "x", cadencia: "anual" }), cl("mision_nueva", "10:00", { nombre: "x", cadencia: "semanal", dias: [] }), cl("nota", "10:00", {}), cl("proyecto", "10:00", null)]);
assert.deepEqual([c3.perks[0].steps[0].momento.min, c3.perks.length, c3.missions.length, c3.bitacora, ctx.avisos], [60, 1, 4, undefined, ["Falta lugar para «Otro»: tu plan llegó a su tope"]]);
recoge(c3, [cl("momento", "13:00", {}, { proyecto: "libro", etapa: "libro0" })]); assert.deepEqual(Object.keys(c3.perks[0].steps[0].momento), ["t"], "sin nada, se quita");
console.log("Moonbar y Claude, el resumen y la bandeja: bien");
