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
