/* Qué proyectos salen en el Resumen y cuál va arriba (js/05e-proyectos.js).
   Uso: node herramientas/comprobar-proyectos.js */
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");

const n = (id, branch, st, pasos, mas) => Object.assign({ id, branch, st, steps: (pasos || []).map((done, i) => ({ id: id + i, name: id + i, done })) }, mas);
const nodos = [
  n("a1", "A", "active", [true, false]), n("a2", "A", "available", [false]), n("a3", "A", "due", [false]), // en curso: los dos, el vencido antes
  n("b1", "B", "available"), n("b2", "B", "available", [false]),                                        // nada en curso: uno, el que tiene etapa
  n("c1", "C", "available", [false], { cost: 500 }),                                                    // con costo no se marca desde fuera
  n("d1", "D", "locked", [false]), n("d2", "D", "completed", [true]),                                   // nada abierto
  n("t1", "T", "active", [false])                                                                       // talento: no sale
];
const ctx = {
  state: { settings: {}, perks: nodos, jornada: { registro: [{ min: 25, ref: { t: "proyecto", id: "a1" } }, { min: 5, ref: { t: "proyecto", id: "b1" } }, { min: 9 }, { min: 10, ref: { t: "proyecto", id: "a1" } }] } },
  perkStatus: p => p.st, ramasDe: () => ["A", "B", "C", "D", "T"], esRamaDeProyecto: b => b !== "T", talentosDeRama: b => nodos.filter(p => p.branch === b)
};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "../js/05e-proyectos.js"), "utf8"), ctx);
const ids = x => Array.from(x, p => p.id).join();

assert.equal(ids(ctx.proyectosDeHoy()), "a3,a1,b2,c1");
assert.equal(ctx.etapaDeHoy(nodos[0]).id, "a11");
assert.equal(ctx.etapaDeHoy(nodos[2]), null, "con el plan vencido se decide en la ficha");
assert.equal(ctx.etapaDeHoy(nodos[5]), null, "con un costo por pagar se decide en la ficha");
nodos[0].lastActivity = "2026-12-20"; nodos[4].lastActivity = "2026-12-26";
assert.equal(ctx.proyectoDeArriba(ctx.proyectosDeHoy()).id, "b2", "sin elegir, el último que se movió");
ctx.state.ui = { proyArriba: "a1" };
assert.equal(ctx.proyectoDeArriba(ctx.proyectosDeHoy()).id, "a1", "el elegido gana");
ctx.state.ui.proyArriba = "borrado";
assert.equal(ctx.proyectoDeArriba(ctx.proyectosDeHoy()).id, "b2", "si el elegido ya no está, el último que se movió");
assert.equal(ctx.minutosDeNodo("a1"), 35);
assert.equal(ctx.modoProyectos(), false, "nace apagado");
ctx.state.jornada = undefined;
assert.equal(ctx.minutosDeNodo("a1"), 0);
console.log("Tus proyectos hoy: bien");

/* El momento de una etapa: qué se da por bueno, cuándo deja de avisar y quién
   gana entre dos dispositivos (js/10-fusion.js). */
const mom = momento => ctx.momentoDe({ momento });
assert.deepEqual({ ...mom({ ancla: " Al comer ", min: 25, hora: "15:00", t: 1 }) }, { ancla: "Al comer", min: 25, hora: "15:00" });
for (const malo of [undefined, null, {}, { t: 4 }, { min: -5 }, { min: "x" }, { min: 900 }, { hora: "25:00" }, { ancla: "  " }]) assert.equal(mom(malo), null);
const hoy = "2026-12-29";
Object.assign(ctx, { moduloUsable: () => true, todayKey: () => hoy, hhmmNow: d => d ? "1200" : "1502" });
ctx.state.settings.modoProyectos = { on: true };
nodos[0].steps[1].momento = { ancla: "Al comer", min: 25, hora: "15:00", t: 1 };
nodos[4].steps[0].momento = { min: 10, t: 1 };
const conHora = (registro, run) => { ctx.state.jornada = { registro, run }; return Array.from(ctx.etapasConHora(), x => x.p.id + ":" + x.yaHoy).join(); };
const foco = (min, fecha, hora) => ({ min, fecha, hora, ref: { t: "proyecto", id: "a1" } });
assert.equal(conHora([]), "a1:false", "solo la etapa que toca y con hora");
assert.equal(conHora([foco(20, hoy, "1300")]), "a1:false", "le faltan cinco");
assert.equal(conHora([foco(20, hoy, "1300"), foco(5, hoy, "1400")]), "a1:true");
assert.equal(conHora([foco(60, "2026-12-28", "1300")]), "a1:false", "lo de ayer no cuenta");
assert.equal(conHora([], { fase: "foco", ref: { id: "a1" } }), "a1:true", "en eso estás");
Object.assign(nodos[0].steps[0], { at: hoy + "T18:00:00Z" });
assert.equal(conHora([foco(60, hoy, "1100")]), "a1:false", "esos minutos fueron para la etapa de antes");
ctx.state.settings.modoProyectos = { on: false };
assert.equal(conHora([]), "", "apagado no avisa");
const fus = fs.readFileSync(path.join(__dirname, "../js/10-fusion.js"), "utf8").replace(/\r/g, "");
vm.runInContext(/^function fusionarEtapas\([\s\S]*?^\}$/m.exec(fus)[0], ctx);
const junta = (a, b) => (ctx.fusionarEtapas([{ id: "x", name: "x", momento: a }], [{ id: "x", name: "x", momento: b }], [])[0].momento || {});
assert.equal(junta({ min: 10, t: 5 }, undefined).min, 10, "un dispositivo que no sabe de él no lo borra");
assert.equal(junta({ min: 10, t: 5 }, { min: 45, t: 7 }).min, 45);
assert.equal(junta({ min: 45, t: 7 }, { min: 10, t: 5 }).min, 45);
assert.equal(junta({ min: 10, t: 5 }, { t: 9 }).min, undefined, "quitarlo también viaja");
console.log("El momento de una etapa: bien");

/* Regresar sin culpa: por cuál se pregunta, uno a la vez, y qué cuenta como moverlo. */
let hora = 22;
const masDias = (d, x) => new Date(Date.parse(d + "T00:00:00Z") + x * 864e5).toISOString().slice(0, 10), hace = x => masDias(hoy, -x);
Object.assign(ctx, {
  addDaysKey: masDias, daysBetween: (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5), hourNow: () => hora,
  todayKey: d => d ? d.toISOString().slice(0, 10) : hoy, missionDone: (m, d) => (m.log[d] || []).length >= m.target,
  uid: () => "nueva", stamp: () => hoy, empezarSinPlan: () => {}, save: () => {}, renderSummary: () => {}
});
ctx.state.missions = [{ id: "m1", name: "Leer", target: 2, log: { [hace(1)]: ["a", "b"], [hace(3)]: ["a"] } }];
ctx.state.jornada = { registro: [] };
const q = (id, dias, mas) => Object.assign({ id, st: "active", steps: [{ id: id + "0", name: id, done: false }], history: [], lastActivity: hace(dias) }, mas);
const porCual = (...l) => (ctx.proyectoPorDecidir(l, l[0]) || {}).id;
assert.equal(porCual(q("x", 4), q("y", 0)), undefined, "cuatro días todavía no son varios");
assert.equal(porCual(q("x", 5), q("y", 30)), "x", "antes el de arriba");
assert.equal(porCual(q("x", 0), q("y", 9), q("z", 30)), "z", "de los demás, el más quieto, y solo uno");
assert.equal(porCual(q("x", 9, { sigueEl: hace(4) })), undefined, "«Seguir igual» lo calla");
assert.equal(porCual(q("x", 9, { sigueEl: hace(5) })), "x", "y luego vuelve a preguntar");
assert.equal(porCual(q("x", 9, { st: "due" }), q("y", 9, { st: "available", cost: 5 })), undefined, "con su plazo o su costo se decide en la ficha");
assert.equal(porCual(q("x", 9, { puente: { mision: "m1" } })), undefined, "su misión lo movió ayer");
ctx.state.jornada = { registro: [{ min: 5, fecha: hace(2), ref: { id: "x" } }] };
assert.equal(porCual(q("x", 9)), undefined, "dedicarle tiempo también es moverlo");
ctx.state.jornada = { registro: [], run: { fase: "foco", ref: { id: "x" } } };
assert.equal(porCual(q("x", 9)), undefined, "en eso estás");
const chico = q("x", 9, { steps: [{ id: "h", name: "h", done: true }, { id: "s", name: "s", done: false }] });
ctx.state.perks = [chico];
ctx.siguienteEtapa("x", " Abrirlo ", true);
assert.equal(chico.steps.map(s => s.name).join(), "h,Abrirlo,s", "la chica va antes de la que tocaba");
assert.equal(ctx.momentoDe(ctx.etapaDeHoy(chico)).min, 10);
ctx.siguienteEtapa("x", "Al final");
assert.equal(chico.steps[3].name, "Al final");
assert.equal(chico.lastActivity, hoy);
console.log("Regresar sin culpa: bien");

/* El cierre del día: qué se cuenta, qué día se cierra y qué nota sale. */
ctx.state = {
  missions: ctx.state.missions, perks: [{ name: "P", steps: [{ name: "e", done: true, at: hace(1) + "T10:00:00Z" }, { name: "f", done: false, at: null }] }],
  jornada: { registro: [{ fecha: hace(1), min: 25 }, { fecha: hace(1), min: 90, tipo: "sueno" }, { fecha: hace(1), min: 10, tipo: "respiro" }, { fecha: hace(1), min: 7, abandono: true }] },
  bitacora: { [hace(6)]: { nota: "vieja", t: 1 } }
};
const dias = ctx.bitacora();
assert.equal(Object.keys(dias).sort().join(), [hace(6), hace(1)].join(), "un día a medias de una misión no cuenta");
assert.equal([dias[hace(1)].etapas.length, dias[hace(1)].min, dias[hace(1)].misiones.join()].join(), "1,25,Leer", "ni el sueño, ni el respiro, ni lo abandonado");
assert.equal(ctx.diaDeCierre(dias), hoy);
hora = 1;
assert.equal(ctx.diaDeCierre(dias), hace(1), "de madrugada se cierra ayer");
assert.equal(ctx.notaDeAntes(), null, "y la nota espera a la mañana");
ctx.state.bitacora[hace(1)] = { nota: "", t: 2 };
assert.equal(ctx.diaDeCierre(dias), hoy, "si ayer ya se cerró, no");
hora = 8;
assert.equal(ctx.notaDeAntes(), null, "la vieja ya no: cerraste otro día después");
ctx.state.bitacora[hace(1)].nota = "Empezar por la portada";
assert.equal(ctx.notaDeAntes().nota, "Empezar por la portada");
ctx.state.bitacora[hace(1)].leida = true;
assert.equal(ctx.notaDeAntes(), null);
Object.assign(ctx, { migrar: x => x, COLECCIONES: [], SCHEMA: 3 });
vm.runInContext(fus, ctx);
const une = (a, b, nuevo) => JSON.stringify(ctx.fusionarEstados({ bitacora: a }, { bitacora: b }, nuevo).bitacora);
assert.equal(une({ d: { nota: "a", t: 5 } }, undefined, true), '{"d":{"nota":"a","t":5}}', "un dispositivo que no sabe de ella no la borra");
for (const n of [true, false]) assert.deepEqual(JSON.parse(une({ d: { nota: "a", t: 5 }, x: { nota: "x", t: 1 } }, { d: { nota: "b", t: 9 }, y: { nota: "y", t: 1 } }, n)),
  { d: { nota: "b", t: 9 }, x: { nota: "x", t: 1 }, y: { nota: "y", t: 1 } }, "gana la nota más nueva, guarde quien guarde al final");
console.log("El cierre del día: bien");

/* Lo marcado en un widget no se pierde ni se cuenta dos veces si Android cierra
   la app antes de que la página llegue al disco (js/13-nativo.js). */
(async () => {
  const src = fs.readFileSync(path.join(__dirname, "../js/13-nativo.js"), "utf8").replace(/\r/g, "");
  const i = src.indexOf("window.norataRecoger ="), codigo = src.slice(i, src.indexOf("\n  });\n", i) + 6);
  const nativo = { l: [{ id: "x", t: 1 }], pendientes: async () => ({ marcas: nativo.l.slice() }), recibidas: async ({ ts }) => { nativo.l = nativo.l.filter(e => !ts.includes(e.t)); } };
  const pagina = disco => {
    const d = { ...disco }, cola = [], c = { window: {}, setTimeout: f => cola.push(f), localStorage: { getItem: k => d[k] || null, setItem: (k, v) => { d[k] = v; } } };
    vm.createContext(c); vm.runInContext(codigo, c);
    return { d, cola, abre: async () => { let n = 0; await c.window.norataRecoger(nativo, "marcas", l => { n += l.length; }); return n; } };
  };
  assert.equal(await pagina({}).abre(), 1);
  const p = pagina({});
  assert.equal(await p.abre(), 1, "se cerró sin llegar al disco: se vuelve a aplicar");
  assert.equal(await pagina(p.d).abre(), 0, "sí llegó: no se cuenta otra vez");
  await Promise.all(p.cola.map(f => f()));
  assert.equal(nativo.l.length, 0, "ya a salvo, el complemento la suelta");
  console.log("Lo que se toca fuera: bien");
})().catch(e => { console.error(e); process.exit(1); });
