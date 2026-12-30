/* Lo que la app le manda a Moonbar y lo que recoge de su bandeja
   (js/13g-moonbar.js), con las funciones de verdad. Es un contrato con otro programa: si esto
   falla, o se corrige la app o se sube la `v` y se avisa en supabase/moonbar.md.
   Uso: node herramientas/comprobar-moonbar.js */
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const HOY = "2026-12-29"; // martes
const m = (id, cadence, mas) => Object.assign({ id, name: "Misión " + id, cadence, color: "#5fe0b0", log: {} }, mas);
const p = (id, branch, pasos, mas) => Object.assign({ id, branch, name: "Proyecto " + id, st: "active", color: "#8ecdf5",
  steps: pasos.map((at, i) => ({ id: id + i, name: "Etapa " + i, done: !!at, at: at || undefined })) }, mas);
const ctx = {
  console, tx: s => s, T: (s, ...v) => s.reduce((a, x, i) => a + x + (i < v.length ? v[i] : ""), ""), icon: () => "",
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
const recoge = (estado, marcas) => { ctx.state = estado; ctx.avisos = []; vm.runInContext("moonbarBandeja = " + JSON.stringify(marcas.map(x => x.id)), ctx); const hubo = ctx.aplicarMoonbar(copia(marcas)); return hubo; };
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
console.log("Moonbar, el resumen y la bandeja: bien");
