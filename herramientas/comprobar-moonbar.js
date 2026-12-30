/* Lo que la app le manda a Moonbar (js/13g-moonbar.js), con las funciones de
   verdad de misiones y proyectos. Es un contrato con otro programa: si esto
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
vm.createContext(ctx);
/* De 04-misiones solo las funciones: el resto del archivo toca la página al cargar. */
const lee = f => fs.readFileSync(path.join(__dirname, `../js/${f}.js`), "utf8").replace(/\r/g, "");
vm.runInContext("const mesDeClave = (key) => key.slice(0, 8);\n" + ["missionScheduledOn", "diasDeEseMes", "diaMesDe", "tocaEnElMes", "misionTocaEl", "missionCount", "missionTarget", "missionDone"]
  .map(n => (lee("04-misiones").match(new RegExp(`^function ${n}\\(.*(?: \\}$|\\n[\\s\\S]*?^\\}$)`, "m")) || assert.fail(n))[0]).join("\n") + "\nfunction ordenarMisiones(l) { return l; }", ctx);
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
assert.deepEqual([r.proyectos[2].etapas, r.proyectos[2].nota], [[], "Se cumplió su plazo: decide si lo lograste"]);
assert.equal(JSON.stringify(ctx.state), antes, "armarlo no escribe nada");

ctx.ramas = false;
assert.deepEqual(saca().proyectos, [], "con Ramas apagado no hay proyectos");
Object.assign(ctx.state, { missions: [], perks: [], skills: [] }); ctx.ramas = true;
const v = saca();
assert.ok(v.dias.length === 7 && v.dias.every(d => !d.misiones.length) && !v.proyectos.length, "una cuenta vacía manda la semana vacía");

/* El ejemplo del documento tiene los mismos campos que lo que se manda. */
const ejemplo = JSON.parse(/```json\n(\{\n  "v": 1[\s\S]*?)\n```/.exec(fs.readFileSync(path.join(__dirname, "../supabase/moonbar.md"), "utf8").replace(/\r/g, ""))[1]);
const { actualizado, ...app } = ejemplo;
assert.ok(actualizado, "lo pone el servidor");
for (const [k, lista] of [["dias", "misiones"], ["proyectos", "etapas"]]) {
  assert.deepEqual(Object.keys(app[k][0]), Object.keys(r[k][0]), k);
  assert.deepEqual(Object.keys(app[k][0][lista][0]).sort(), Object.keys(r[k].find(q => q[lista].length)[lista][0]).sort(), lista);
}
assert.deepEqual(Object.keys(app).sort(), Object.keys(r).sort());
console.log("El resumen de Moonbar: bien");
