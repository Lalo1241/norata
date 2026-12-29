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
