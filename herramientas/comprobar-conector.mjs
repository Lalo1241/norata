/* La función del conector de Claude (supabase/functions/claude), con un Supabase de
   mentira: quién entra, qué hace cada herramienta y qué contesta cuando algo no sirve.
   Uso: node herramientas/comprobar-conector.mjs   (Node 22.18 o más, que lee TypeScript) */
import assert from "assert";
let maneja, vale = true, falla = "", resumen = { v: 1, dias: [], proyectos: [] };
const clave = "norc_" + "ab".repeat(32), moon = "norm_" + "ab".repeat(32), bandeja = [];
globalThis.Deno = { env: { get: () => "https://ejemplo.test" }, serve: f => { maneja = f; } };
globalThis.fetch = async (url, o) => {
  const cual = /moonbar_(\w+)$/.exec(url)[1], d = JSON.parse(o.body), di = (x, s = 200) => new Response(JSON.stringify(x), { status: s });
  assert.ok(!Object.keys(o.headers).some(h => /authorization/i.test(h)), "sin más permiso que la clave");
  if (falla === cual) return di({ message: "caído" }, 503);
  if (!vale || d.clave !== clave) return di({ code: "PT401", message: "clave" }, 401);
  if (cual === "resumen") return di({ ...resumen, pendientes: bandeja, actualizado: resumen.hoy ? "2026-12-30T00:00:00Z" : null });
  bandeja.push(...d.marcas);
  return di({ recibidas: d.marcas.length, rechazadas: [] });
};
console.error = () => {};
await import("../supabase/functions/claude/index.ts");
const pide = async (cuerpo, cab = { authorization: "Bearer " + clave }, metodo = "POST") => { const r = await maneja(new Request("http://x/claude", { method: metodo, headers: cab, body: metodo === "GET" ? undefined : typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo) })); const t = await r.text(); return { s: r.status, h: r.headers, b: t ? JSON.parse(t) : null }; };
const m = (method, params, id = 1) => ({ jsonrpc: "2.0", id, method, params });
const usa = async (name, args) => { const r = await pide(m("tools/call", { name, arguments: args })); assert.equal(r.s, 200, JSON.stringify(r.b)); return r.b.result; };
const bien = async (n, a, re) => { const r = await usa(n, a); assert.ok(!r.isError, n + ": " + r.content[0].text); if (re) assert.match(r.content[0].text, re); return r.content[0].text; };
const mal = async (n, a, re) => { const r = await usa(n, a); assert.ok(r.isError, n + " tenía que fallar: " + r.content[0].text); assert.match(r.content[0].text, re); };
// la puerta
for (const cab of [{}, { authorization: "Bearer mala" }, { authorization: "Bearer norc_" + "a".repeat(64) }, { authorization: "Bearer " + clave + "0" }, { authorization: "Bearer " + moon }]) for (const q of ["initialize", "tools/call"]) {
  const r = await pide(m(q, { name: "ver_norata" }), cab); assert.equal(r.s, 401, q + JSON.stringify(cab)); assert.match(r.h.get("www-authenticate"), /^Bearer/); }
for (const cab of [{ authorization: clave }, { "x-api-key": clave }, { "x-auth-token": "Bearer " + clave }]) assert.equal((await pide(m("initialize", {}), cab)).s, 200);
assert.equal((await pide(null, {}, "GET")).s, 405); assert.equal((await pide("{no")).s, 400); assert.equal((await pide([m("ping")])).s, 400);
assert.equal((await pide({ jsonrpc: "2.0", method: "notifications/initialized" })).s, 202);
const nuevo = await pide(m("server/discover", {}), { authorization: "Bearer " + clave, "mcp-protocol-version": "2026-07-28" }); assert.equal(nuevo.s, 400); assert.ok(![-32020, -32021, -32022].includes(nuevo.b.error.code), "un cliente nuevo vuelve a initialize");
const ini = await pide(m("initialize", { protocolVersion: "2025-06-18" })); assert.equal(ini.b.result.protocolVersion, "2025-06-18"); assert.equal((await pide(m("initialize", { protocolVersion: "9" }))).b.result.protocolVersion, "2025-11-25");
assert.deepEqual((await pide(m("ping"))).b.result, {}); assert.equal((await pide(m("otra"))).b.error.code, -32601); assert.equal((await pide(m("tools/call", { name: "borrar" }))).b.error.code, -32602);
const { tools } = (await pide(m("tools/list"))).b.result; assert.equal(tools.length, 9); assert.deepEqual(tools.filter(t => t.annotations.readOnlyHint).map(t => t.name), ["ver_norata", "ver_bitacora"]);
assert.ok(tools.every(t => t.title && t.description && t.inputSchema.type === "object" && t.annotations.destructiveHint === false)); assert.equal(ini.h.get("access-control-allow-origin"), null);
// sin nada todavía
assert.match(await bien("ver_norata", {}), /todavía no manda nada/); await mal("marcar", { misiones: [{ id: "m1" }] }, /No encuentro esa misión/);
// con un resumen
const hoy = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Mexico_City", dateStyle: "short" }).format(new Date()), mas = n => new Date(Date.parse(hoy) + n * 864e5).toISOString().slice(0, 10);
resumen = { v: 1, zona: "America/Mexico_City", hoy, dias: [{ fecha: hoy, misiones: [{ id: "m1", nombre: "Leer", color: "#fff000" }] }],
  proyectos: [{ id: "p1", nombre: "Cocina", etapas: [{ id: "e1", nombre: "Medir" }] }], pausados: [], bitacora: [{ fecha: hoy, nota: "x".repeat(280) }] };
const ve = JSON.parse(await bien("ver_norata", {})); assert.ok(!("bitacora" in ve) && !JSON.stringify(ve).includes("color") && !ve.aviso && ve.actualizado); assert.match(ve.ahora, /^\d{4}-\d\d-\d\d \d\d:\d\d$/);
assert.equal(JSON.parse(await bien("ver_bitacora", {})).bitacora.length, 1);
assert.match(await bien("marcar", { misiones: [{ id: "m1", veces: 2 }], etapas: [{ proyecto: "p1", etapa: "e1" }] }), /«Leer», «Medir».*próxima vez que se abra/);
await bien("apuntar_tiempo", { minutos: 25, proyecto: "p1" }, /25 minutos de «Cocina»/); await bien("apuntar_tiempo", { minutos: 5, nombre: "Correo", dia: mas(-1) });
await bien("agregar_proyecto", { nombre: "Mudanza", etapas: [{ nombre: "Cotizar", minutos: 25, momento: "Al terminar de comer", hora: "15:00" }, { nombre: "Empacar" }], limite: mas(20) }, /con 2 etapas/);
await mal("agregar_proyecto", { nombre: " mudanza", etapas: [{ nombre: "x" }] }, /Ya existe/); await mal("agregar_proyecto", { nombre: "COCINA", etapas: [{ nombre: "x" }] }, /Ya existe/);
await bien("agregar_etapas", { proyecto: "p1", etapas: [{ nombre: "Abrir la caja", minutos: 10 }], antes: true }); await bien("poner_momento", { proyecto: "p1", etapa: "e1", minutos: 10 }); await bien("poner_momento", { proyecto: "p1", etapa: "e1" });
await bien("agregar_mision", { nombre: "Regar", cadencia: "semanal", dias: ["Miércoles", "lunes", "sabado", "lunes"], hora: "08:30", despues_de: "servirme el café" }); await bien("agregar_mision", { nombre: "Renta", cadencia: "mensual", dia_del_mes: 31 }); await bien("agregar_mision", { nombre: "Agua", cadencia: "diaria", veces: 8 });
await bien("escribir_nota", { texto: "Empieza por la caja", dia: hoy });
// lo que no sirve
await mal("escribir_nota", { texto: "y".repeat(20), dia: hoy }, /le caben 19/); await mal("escribir_nota", { texto: "a", dia: mas(1) }, /todavía no llega/);
await mal("marcar", {}, /de 1 a 100/); await mal("marcar", { misiones: "m1" }, /lista/); await mal("marcar", { misiones: [{ id: "m1", dia: mas(1) }] }, /todavía no llega/); await mal("marcar", { etapas: [{ proyecto: "p1", etapa: "no" }] }, /No encuentro esa etapa en «Cocina»/); await mal("marcar", { etapas: [{ proyecto: "no", etapa: "e1" }] }, /ese proyecto/);
await mal("apuntar_tiempo", { minutos: 0, nombre: "x" }, /minutos/); await mal("apuntar_tiempo", { minutos: 5 }, /nombre/); await mal("apuntar_tiempo", { minutos: "5", nombre: "x" }, /minutos/);
await mal("agregar_proyecto", { nombre: "", etapas: [{ nombre: "x" }] }, /nombre/); await mal("agregar_proyecto", { nombre: "a".repeat(61), etapas: [{ nombre: "x" }] }, /60/); await mal("agregar_proyecto", { nombre: "a", etapas: [] }, /etapas/); await mal("agregar_proyecto", { nombre: "a", etapas: [{ nombre: "x", hora: "25:00" }] }, /hora/); await mal("agregar_proyecto", { nombre: "a", etapas: [{ nombre: "x" }], limite: "2027-02-31" }, /limite/); await mal("agregar_proyecto", { nombre: "a", etapas: [{ nombre: "x" }], limite: hoy }, /limite/); await mal("agregar_proyecto", undefined, /nombre/);
await mal("agregar_mision", { nombre: "a", cadencia: "semanal" }, /dias/); await mal("agregar_mision", { nombre: "a", cadencia: "semanal", dias: ["ayer"] }, /dias/); await mal("agregar_mision", { nombre: "a", cadencia: "anual" }, /cadencia/); await mal("agregar_mision", { nombre: "a", cadencia: "mensual" }, /dia_del_mes/);
const b = bandeja;
assert.deepEqual(b.map(x => x.tipo), ["mision", "mision", "etapa", "tiempo", "tiempo", "proyecto", "etapas", "momento", "momento", "mision_nueva", "mision_nueva", "mision_nueva", "nota"]); assert.equal(new Set(b.map(x => x.id)).size, b.length);
assert.deepEqual(b[9].datos, { nombre: "Regar", cadencia: "semanal", dias: [1, 3, 6], hora: "08:30", despues_de: "servirme el café" }); assert.deepEqual(b[8].datos, {}); assert.equal(b[12].dia, hoy);
assert.equal(JSON.parse(await bien("ver_norata", {})).pendientes.length, 13);
// Supabase caído: se dice, no se inventa
falla = "enviar"; await mal("apuntar_tiempo", { minutos: 5, nombre: "x" }, /no contestó/); assert.equal((await pide(m("initialize", {}))).s, 502);
falla = ""; vale = false; assert.equal((await pide(m("tools/call", { name: "ver_norata" }))).s, 401, "quitada, deja de servir al instante");
console.log("El conector de Claude: bien");
