/* La habilidad que el formulario de misión propone desde el nombre, en los dos
   idiomas y con las funciones de verdad (js/05-resumen.js, js/08b-mision.js).
   Uso: node herramientas/comprobar-habilidades.js */
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const ctx = { console, window: {}, document: { addEventListener() {} }, COLORS: Array(8).fill("#5fe0b0"), state: { skills: [], missions: [], ui: {} } };
vm.createContext(ctx);
for (const f of ["00-idioma", "00b-textos-en", "05-resumen", "08b-mision"]) vm.runInContext(fs.readFileSync(path.join(__dirname, `../js/${f}.js`), "utf8"), ctx);
const lee = x => vm.runInContext(x, ctx), llaves = x => Object.keys(lee(x)).sort();
const catalogo = lee("SKILL_CATALOG").map(c => c.n), ejemplo = ["Ejercicio", "Cocina", "Idiomas", "Finanzas", "Dibujo", "Reparaciones", "Lectura", "Jardinería", "Fotografía", "Pesca"];
const pone = (idioma, nombres) => {
  lee(`IDIOMA = "${idioma}"`);
  ctx.state = { skills: nombres.map(n => ({ id: n, name: ctx.tx(n), category: "" })), missions: [], ui: {} };
};
const propone = casos => { for (const [titulo, hab] of Object.entries(casos)) assert.equal(ctx.mfPredecir(titulo).skill, hab, titulo); };

assert.deepEqual(llaves("LEXICO"), [...catalogo].sort(), "cada habilidad del catálogo tiene sus palabras");
assert.deepEqual(llaves("LEXICO_EN"), llaves("LEXICO"), "y las mismas en inglés");

/* Las ideas del formulario dicen qué habilidad les toca: en los dos idiomas, esa. */
for (const idioma of ["es", "en"]) {
  pone(idioma, catalogo);
  propone(Object.fromEntries(lee("MF_IDEAS").map(x => [ctx.tx(x.t), x.hab || ""])));
}
propone({ "Run 5 km": "Correr", "Work out 30 minutes": "Ejercicio", "Work on my novel": "Escritura", "Water the plants": "Jardinería", "Practice public speaking": "Oratoria", "Correr 5 km": "Correr" });
for (const idioma of ["es", "en"]) {
  pone(idioma, catalogo);
  propone(Object.fromEntries(catalogo.map(n => [ctx.tx(n), n])));
}

/* Con las diez del ejemplo, que no trae Correr. */
pone("en", ejemplo);
propone({ "Walk 8,000 steps": "Ejercicio", "Exercise 30 minutes": "Ejercicio", "Run 5 km": "Ejercicio", "Go to the gym": "Ejercicio", "Practice a language 15 min": "Idiomas", "Call my mom": "", "Move money to savings": "Finanzas", "Move for 20 minutes": "Ejercicio", "Meditate 10 minutes": "" });
assert.equal(ctx.mfPredecir("Meditate 10 minutes").catalogo.n, "Meditación", "la que no tienes se propone del catálogo");
ctx.aprenderDeEleccion("Walk the dog", "Gardening", "Exercise"); ctx.aprenderDeEleccion("Walk the dog", "Gardening", "Exercise");
propone({ "Walk the dog": "Jardinería", "Go to the gym": "Ejercicio" });
pone("es", ejemplo);
propone({ "Caminar 8,000 pasos": "Ejercicio", "Ir al gym": "Ejercicio", "Practicar idioma 15 min": "Idiomas", "Correr 5 km": "Ejercicio", "Ejercicio 30 minutos": "Ejercicio", "Ejercicios de inglés": "Idiomas", "Renovar la cocina": "Reparaciones" });

/* Habilidades creadas en español y la app puesta después en inglés. */
lee('IDIOMA = "en"');
propone({ "Go to the gym": "Ejercicio", "Leer 20 páginas": "Lectura" });
console.log("Habilidades propuestas: bien");
