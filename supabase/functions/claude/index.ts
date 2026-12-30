/* El conector de Claude: lo que Claude puede ver y hacer en Norata */

/* ================= Que es esto y por que existe =================
   Con esto Eduardo le pide a Claude «arma mi plan» o «como voy esta semana» y
   Claude lo lee de Norata y lo escribe en Norata. Habla MCP, el idioma de los
   conectores de Claude, sin sesiones: cada peticion se contesta sola.

   ---- Cuatro decisiones que conviene no deshacer ----

   1. **No tiene mas permiso que la clave que le mandan.** Llama a las mismas dos
      funciones que Moonbar (`moonbar_resumen` y `moonbar_enviar`) con la llave
      PUBLICA de la app. Sin una clave valida no puede leer ni escribir nada, y
      por eso aqui no aparece la llave de servicio. No meterla.

   2. **Nada de aqui toca el progreso.** Lo que Claude manda se queda en la
      bandeja y lo aplica la app al abrirse (`recogerMoonbar`,
      js/13g-moonbar.js). Cada respuesta lo dice, para que Claude no prometa
      que ya se ve en el telefono.

   3. **Se puede agregar y marcar; borrar y renombrar no existen.** Si Claude
      entiende mal, lo peor que deja es algo de mas, que se quita con un toque.

   4. **Lo que no existe se dice.** La app ignora callada una marca de algo que
      ya no esta; aqui se comprueba antes contra el resumen, o Claude diria
      «listo» de algo que no paso.

   ---- Como se pone en marcha ----

     (primero, `supabase/moonbar.sql` entero)
     supabase functions deploy claude --no-verify-jwt --project-ref wifffghnyrqfuwqlatci

   Va con `--no-verify-jwt` porque la cabecera Authorization trae la clave de
   Norata y no una sesion de Supabase. No lleva ningun secreto. */

const SB = Deno.env.get("SUPABASE_URL");
const PUBLICA = Deno.env.get("SUPABASE_ANON_KEY") || "";

/* Las que hablan con `initialize`. Un cliente de la 2026-07-28 pregunta primero
   a su manera, recibe un 400 y vuelve a esta: asi lo pide esa misma version. */
const VERSIONES = ["2025-11-25", "2025-06-18", "2025-03-26"];

const GUIA = `Norata es la app donde esta persona lleva sus misiones (lo de cada día) y sus proyectos, divididos en etapas. Un proyecto avanza etapa por etapa y la primera sin hacer es la que toca.
- Lee con ver_norata antes de proponer o de cambiar algo: ahí están los id.
- Lo que mandes se guarda en Norata la próxima vez que se abra la app. Dilo así; no digas que ya aparece.
- Antes de agregar un proyecto o varias cosas de golpe, enséñale el plan y espera su visto bueno.
- Una buena etapa cabe en media hora y empieza con un verbo. Pocas y concretas.
- No puedes borrar ni renombrar: eso lo hace la persona en la app.
- Si dejó algo varios días, ofrécele una etapa más chica. Nunca le cuentes atrasos ni culpas.`;

class Mal extends Error {}          // lo que Claude mando no sirve: se le explica y puede corregirlo
class ClaveMala extends Error {}

type Obj = Record<string, any>;

async function rpc(cual: string, datos: Obj) {
  const r = await fetch(SB + "/rest/v1/rpc/moonbar_" + cual, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: PUBLICA },
    body: JSON.stringify(datos),
    signal: AbortSignal.timeout(15000),
  });
  const b = await r.json().catch(() => null);
  if (r.status === 401 && b && b.message === "clave") throw new ClaveMala();
  if (!r.ok) throw new Error("supabase " + r.status);
  return b;
}

/* ---- Revisar lo que llega ---- */
function texto(v: unknown, max: number, campo: string): string {
  const t = typeof v === "string" ? v.trim() : "";
  if (!t || t.length > max) throw new Mal(`«${campo}» lleva de 1 a ${max} letras.`);
  return t;
}
function entero(v: unknown, min: number, max: number, campo: string): number {
  if (!Number.isInteger(v) || (v as number) < min || (v as number) > max) throw new Mal(`«${campo}» es un número entero de ${min} a ${max}.`);
  return v as number;
}
function hora(v: unknown): string {
  if (typeof v !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) throw new Mal("«hora» va como 15:00, de 24 horas.");
  return v;
}
function fecha(v: unknown, campo: string): string {
  if (typeof v !== "string" || !/^\d{4}-\d\d-\d\d$/.test(v) || new Date(v + "T12:00:00Z").toISOString().slice(0, 10) !== v) throw new Mal(`«${campo}» va como 2027-01-31.`);
  return v;
}
function lista(v: unknown, max: number, campo: string): Obj[] {
  if (!Array.isArray(v) || !v.length || v.length > max || v.some((x) => !x || typeof x !== "object")) throw new Mal(`«${campo}» es una lista de 1 a ${max}.`);
  return v;
}
const hay = (v: unknown) => v !== undefined && v !== null && v !== "";

function ahoraEn(zona: string, horasAntes = 0) {
  let z = zona || "America/Mexico_City";
  try { new Intl.DateTimeFormat("en", { timeZone: z }); } catch (_e) { z = "America/Mexico_City"; }
  return new Intl.DateTimeFormat("sv-SE", { timeZone: z, dateStyle: "short", timeStyle: "short" }).format(new Date(Date.now() - horasAntes * 36e5));
}
const hoyDe = (r: Obj) => ahoraEn(r.zona).slice(0, 10);

function diaPasado(v: unknown, r: Obj): string {
  if (!hay(v)) return hoyDe(r);
  const d = fecha(v, "dia");
  if (d > hoyDe(r)) throw new Mal("«dia» no puede ser un día que todavía no llega.");
  return d;
}

function momento(x: Obj): Obj {
  const m: Obj = {};
  if (hay(x.momento)) m.momento = texto(x.momento, 50, "momento");
  if (hay(x.minutos)) m.minutos = entero(x.minutos, 1, 180, "minutos");
  if (hay(x.hora)) m.hora = hora(x.hora);
  return m;
}
const etapas = (v: unknown) => lista(v, 30, "etapas").map((e) => ({ nombre: texto(e.nombre, 80, "nombre de la etapa"), ...momento(e) }));

function proyectoDe(r: Obj, id: unknown): Obj {
  const p = (r.proyectos || []).find((x: Obj) => x.id === id);
  if (!p) throw new Mal("No encuentro ese proyecto. Usa el id que da ver_norata. Si lo acabas de agregar, aparece cuando se abra Norata.");
  return p;
}
function etapaDe(p: Obj, id: unknown): Obj {
  const e = (p.etapas || []).find((x: Obj) => x.id === id);
  if (!e) throw new Mal(`No encuentro esa etapa en «${p.nombre}». Usa el id que da ver_norata.`);
  return e;
}
const misiones = (r: Obj): Obj[] => (r.dias || []).flatMap((d: Obj) => d.misiones || []);
function misionDe(r: Obj, id: unknown): Obj {
  const m = misiones(r).find((x) => x.id === id);
  if (!m) throw new Mal("No encuentro esa misión en los próximos 7 días. Usa el id que da ver_norata.");
  return m;
}
/* Repetir una llamada que se quedó sin respuesta dejaba dos proyectos iguales. */
function sinRepetir(nombre: string, r: Obj, tipo: string, ya: Obj[]) {
  const n = (s: unknown) => String(s || "").trim().toLowerCase();
  if (ya.some((x) => n(x.nombre) === n(nombre)) || (r.pendientes || []).some((p: Obj) => p.tipo === tipo && n(p.datos && p.datos.nombre) === n(nombre))) {
    throw new Mal(`Ya existe «${nombre}» o está esperando a que se abra Norata.`);
  }
}

const RECHAZO: Record<string, string> = {
  llena: "Hay demasiadas cosas esperando. Pídele que abra Norata y vuelve a intentarlo.",
  dia: "Ese día ya quedó muy atrás: se puede apuntar hasta 60 días antes.",
  datos: "Es demasiado texto para una sola vez. Mándalo en partes.",
};
async function mandar(clave: string, marcas: Obj[], dicho: string) {
  const cuando = new Date().toISOString();
  const r = await rpc("enviar", { clave, marcas: marcas.map((m) => ({ id: crypto.randomUUID(), cuando, ...m })) });
  const mal = (r.rechazadas || [])[0];
  if (mal) throw new Mal((r.recibidas ? `Se guardaron ${r.recibidas} de ${marcas.length}. ` : "") + (RECHAZO[mal.motivo] || `Norata no aceptó «${mal.motivo}».`));
  return `${dicho} Se guarda en Norata la próxima vez que se abra.`;
}

/* ---- Las herramientas ---- */
const ID = (d: string) => ({ type: "string", description: d });
const MOMENTO = {
  momento: { type: "string", maxLength: 50, description: "Algo que ya hace a diario: «Al terminar de comer»" },
  minutos: { type: "integer", minimum: 1, maximum: 180, description: "Cuánto le va a dedicar de una vez" },
  hora: { type: "string", description: "A qué hora recordárselo, HH:MM de 24 horas" },
};
const ETAPAS = {
  type: "array", minItems: 1, maxItems: 30, description: "En el orden en que se hacen",
  items: { type: "object", properties: { nombre: { type: "string", maxLength: 80 }, ...MOMENTO }, required: ["nombre"] },
};
const DIA = { type: "string", description: "AAAA-MM-DD. Si falta, hoy" };
const SEMANA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

type Herramienta = {
  name: string; title: string; description: string; props: Obj; pide?: string[]; lee?: boolean;
  hacer: (a: Obj, r: Obj, clave: string) => Promise<string> | string;
};
const HERRAMIENTAS: Herramienta[] = [
  {
    name: "ver_norata", title: "Ver misiones y proyectos", lee: true, props: {},
    description: "Las misiones de los próximos 7 días y los proyectos con sus etapas por hacer, con sus id. `pendientes` es lo que ya mandaste y Norata todavía no guarda.",
    hacer: (_a, r) => {
      const { bitacora: _b, v: _v, ...resto } = r;
      const hoy = hoyDe(r);
      return JSON.stringify({
        ahora: ahoraEn(r.zona),
        ...(r.actualizado ? {} : { aviso: "Norata todavía no manda nada. Pídele que la abra una vez con internet." }),
        ...(r.actualizado && r.hoy !== hoy ? { aviso: `Es de la última vez que se abrió Norata, el ${r.hoy}. Lo de después no está aquí.` } : {}),
        ...resto,
      }, (k, v) => k === "color" ? undefined : v);
    },
  },
  {
    name: "ver_bitacora", title: "Ver la bitácora", lee: true, props: {},
    description: "Lo que hizo en los últimos 30 días con actividad: etapas, minutos de enfoque, misiones cumplidas y la nota con la que cerró cada día. Para un resumen o un informe.",
    hacer: (_a, r) => JSON.stringify({ ahora: ahoraEn(r.zona), bitacora: r.bitacora || [] }),
  },
  {
    name: "marcar", title: "Marcar misiones y etapas",
    description: "Marca como hechas, o desmarca, misiones y etapas. Solo lo que la persona diga que hizo.",
    props: {
      misiones: { type: "array", maxItems: 30, items: { type: "object", required: ["id"], properties: {
        id: ID("El id de la misión"), hecha: { type: "boolean", description: "false la desmarca. Si falta, true" }, dia: DIA,
        veces: { type: "integer", minimum: 1, maximum: 20, description: "Para las que piden varias al día: cuántas sumar. Si falta, 1" } } } },
      etapas: { type: "array", maxItems: 30, items: { type: "object", required: ["proyecto", "etapa"], properties: {
        proyecto: ID("El id del proyecto"), etapa: ID("El id de la etapa"), hecha: { type: "boolean", description: "false la desmarca. Si falta, true" } } } },
    },
    hacer: (a, r, clave) => {
      const marcas: Obj[] = [], dicho: string[] = [];
      for (const x of hay(a.misiones) && a.misiones.length !== 0 ? lista(a.misiones, 30, "misiones") : []) {
        const m = misionDe(r, x.id), dia = diaPasado(x.dia, r);
        for (let i = hay(x.veces) ? entero(x.veces, 1, 20, "veces") : 1; i > 0; i--) marcas.push({ tipo: "mision", mision: m.id, hecha: x.hecha !== false, dia });
        dicho.push(m.nombre);
      }
      for (const x of hay(a.etapas) && a.etapas.length !== 0 ? lista(a.etapas, 30, "etapas") : []) {
        const p = proyectoDe(r, x.proyecto), e = etapaDe(p, x.etapa);
        marcas.push({ tipo: "etapa", proyecto: p.id, etapa: e.id, hecha: x.hecha !== false });
        dicho.push(e.nombre);
      }
      if (!marcas.length || marcas.length > 100) throw new Mal("Manda de 1 a 100 marcas entre misiones y etapas.");
      return mandar(clave, marcas, `Listo: ${dicho.map((x) => `«${x}»`).join(", ")}.`);
    },
  },
  {
    name: "apuntar_tiempo", title: "Apuntar tiempo",
    description: "Suma minutos de enfoque a un proyecto, a una misión o a otra cosa con su nombre.",
    props: { minutos: { type: "integer", minimum: 1, maximum: 720 }, proyecto: ID("El id del proyecto"), mision: ID("El id de la misión"),
      nombre: { type: "string", maxLength: 120, description: "Solo si no es de un proyecto ni de una misión" }, dia: DIA },
    pide: ["minutos"],
    hacer: (a, r, clave) => {
      const m: Obj = { tipo: "tiempo", min: entero(a.minutos, 1, 720, "minutos"), dia: diaPasado(a.dia, r) };
      let de;
      if (hay(a.proyecto)) { const p = proyectoDe(r, a.proyecto); m.proyecto = p.id; de = p.nombre; }
      else if (hay(a.mision)) { const x = misionDe(r, a.mision); m.mision = x.id; de = x.nombre; }
      else de = m.nombre = texto(a.nombre, 120, "nombre");
      return mandar(clave, [m], `Listo: ${m.min} minutos de «${de}».`);
    },
  },
  {
    name: "agregar_proyecto", title: "Agregar un proyecto",
    description: "Agrega un proyecto con sus etapas en orden. Enseña antes el plan y espera su visto bueno.",
    props: { nombre: { type: "string", maxLength: 60 }, etapas: ETAPAS, limite: { type: "string", description: "Fecha límite, AAAA-MM-DD. Solo si la hay" } },
    pide: ["nombre", "etapas"],
    hacer: (a, r, clave) => {
      const nombre = texto(a.nombre, 60, "nombre"), datos: Obj = { nombre, etapas: etapas(a.etapas) };
      sinRepetir(nombre, r, "proyecto", r.proyectos || []);
      if (hay(a.limite)) {
        datos.limite = fecha(a.limite, "limite");
        if (datos.limite <= hoyDe(r)) throw new Mal("«limite» tiene que ser un día que todavía no llega.");
      }
      return mandar(clave, [{ tipo: "proyecto", datos }], `Listo: «${nombre}», con ${datos.etapas.length === 1 ? "1 etapa" : datos.etapas.length + " etapas"}.`);
    },
  },
  {
    name: "agregar_etapas", title: "Agregar etapas a un proyecto",
    description: "Agrega etapas a un proyecto que ya existe. Van al final, o antes de la que toca si es algo más chico para empezar hoy.",
    props: { proyecto: ID("El id del proyecto"), etapas: ETAPAS, antes: { type: "boolean", description: "true: van antes de la que toca" } },
    pide: ["proyecto", "etapas"],
    hacer: (a, r, clave) => {
      const p = proyectoDe(r, a.proyecto), datos = { etapas: etapas(a.etapas), antes: a.antes === true };
      return mandar(clave, [{ tipo: "etapas", proyecto: p.id, datos }], `Listo: ${datos.etapas.map((e) => `«${e.nombre}»`).join(", ")} en «${p.nombre}».`);
    },
  },
  {
    name: "poner_momento", title: "Decidir cuándo toca una etapa",
    description: "Cuándo va a hacer una etapa: junto a qué, cuántos minutos y a qué hora recordárselo. Reemplaza lo que tenía: manda los tres que quieras dejar. Sin ninguno, se quita.",
    props: { proyecto: ID("El id del proyecto"), etapa: ID("El id de la etapa"), ...MOMENTO },
    pide: ["proyecto", "etapa"],
    hacer: (a, r, clave) => {
      const p = proyectoDe(r, a.proyecto), e = etapaDe(p, a.etapa);
      return mandar(clave, [{ tipo: "momento", proyecto: p.id, etapa: e.id, datos: momento(a) }], `Listo: el momento de «${e.nombre}».`);
    },
  },
  {
    name: "agregar_mision", title: "Agregar una misión",
    description: "Agrega algo que se repite o un pendiente suelto. Para algo grande con pasos, usa agregar_proyecto.",
    props: { nombre: { type: "string", maxLength: 60 }, cadencia: { type: "string", enum: ["diaria", "semanal", "mensual", "una_vez"] },
      dias: { type: "array", items: { type: "string", enum: SEMANA }, description: "Solo semanal: qué días" },
      dia_del_mes: { type: "integer", minimum: 1, maximum: 31, description: "Solo mensual" },
      veces: { type: "integer", minimum: 1, maximum: 20, description: "Cuántas al día. Si falta, 1" }, hora: MOMENTO.hora,
      despues_de: { type: "string", maxLength: 40, description: "Después de qué la hace, para completar «Después de…»: «servirme el café»" } },
    pide: ["nombre", "cadencia"],
    hacer: (a, r, clave) => {
      const nombre = texto(a.nombre, 60, "nombre"), datos: Obj = { nombre, cadencia: a.cadencia };
      if (!["diaria", "semanal", "mensual", "una_vez"].includes(a.cadencia)) throw new Mal("«cadencia» es diaria, semanal, mensual o una_vez.");
      sinRepetir(nombre, r, "mision_nueva", misiones(r));
      if (a.cadencia === "semanal") {
        datos.dias = [...new Set((Array.isArray(a.dias) ? a.dias : []).map((d: unknown) => SEMANA.indexOf(String(d).toLowerCase().replace("miercoles", "miércoles").replace("sabado", "sábado"))))].sort();
        if (!datos.dias.length || datos.dias.includes(-1)) throw new Mal("Para una semanal, «dias» lleva los días: lunes, miércoles…");
      }
      if (a.cadencia === "mensual") datos.dia_del_mes = entero(a.dia_del_mes, 1, 31, "dia_del_mes");
      if (hay(a.hora)) datos.hora = hora(a.hora);
      if (hay(a.despues_de)) datos.despues_de = texto(a.despues_de, 40, "despues_de");
      if (hay(a.veces) && a.cadencia !== "una_vez") datos.veces = entero(a.veces, 1, 20, "veces");
      return mandar(clave, [{ tipo: "mision_nueva", datos }], `Listo: la misión «${nombre}».`);
    },
  },
  {
    name: "escribir_nota", title: "Escribir la nota del día",
    description: "La nota con la que cierra un día, y lo primero que lee al abrir Norata al siguiente. Se suma a lo que ya tenga escrito y deja ese día cerrado.",
    props: { texto: { type: "string", maxLength: 300 }, dia: { type: "string", description: "AAAA-MM-DD. Si falta, el día que se está cerrando" } },
    pide: ["texto"],
    hacer: (a, r, clave) => {
      // Antes de las 5 de la mañana lo que se cierra es ayer (`diaDeCierre`, js/05e-proyectos.js)
      const dia = hay(a.dia) ? diaPasado(a.dia, r) : ahoraEn(r.zona, 5).slice(0, 10), t = texto(a.texto, 300, "texto");
      const previa = ((r.bitacora || []).find((x: Obj) => x.fecha === dia) || {}).nota || "";
      const cabe = 300 - (previa ? previa.length + 1 : 0);
      if (t.length > cabe) throw new Mal(cabe > 0 ? `Ese día ya tiene una nota y le caben ${cabe} letras más.` : "La nota de ese día ya está llena.");
      return mandar(clave, [{ tipo: "nota", dia, datos: { texto: t } }], `Listo: la nota del ${dia}.`);
    },
  },
];

/* ---- MCP ---- */
async function llamar(nombre: string, args: Obj, clave: string) {
  const h = HERRAMIENTAS.find((x) => x.name === nombre);
  if (!h) return null;
  try {
    const t = await h.hacer(args || {}, await rpc("resumen", { clave }), clave);
    return { content: [{ type: "text", text: t }] };
  } catch (e) {
    if (e instanceof ClaveMala) throw e;
    if (!(e instanceof Mal)) console.error("[claude]", nombre, e instanceof Error ? e.message : e);
    return { isError: true, content: [{ type: "text", text: e instanceof Mal ? e.message : "Norata no contestó. Inténtalo otra vez en un momento." }] };
  }
}

const json = (o: unknown, estado = 200, mas: Record<string, string> = {}) =>
  new Response(JSON.stringify(o), { status: estado, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...mas } });
const fallo = (id: unknown, code: number, message: string, estado = 200, mas = {}) => json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }, estado, mas);

/* Sin cabeceras CORS a proposito: Claude llama desde su servidor, y sin ellas
   ninguna pagina web puede leer lo que esto contesta. */
Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });

  /* La clave va en una cabecera, nunca en la direccion. Claude deja elegir en
     cual mandarla, y vale en las tres. */
  const clave = (["authorization", "x-api-key", "x-auth-token"].map((h) => req.headers.get(h) || "").join(" ").match(/norc_[0-9a-f]{64}(?![0-9a-z])/) || [])[0];
  const sinPaso = (id?: unknown) => fallo(id, -32001, "La clave falta, no existe o se quitó. Crea otra en Norata, Ajustes, Conexiones.", 401, { "WWW-Authenticate": "Bearer" });
  if (!clave) return sinPaso();

  const v = req.headers.get("mcp-protocol-version");
  if (v && !VERSIONES.includes(v)) return fallo(null, -32600, "Versión no disponible: " + VERSIONES.join(", "), 400);

  let m: Obj;
  try {
    const t = await req.text();
    if (t.length > 200000) return fallo(null, -32600, "Demasiado grande", 413);
    m = JSON.parse(t);
  } catch (_e) { return fallo(null, -32700, "No es JSON", 400); }
  if (!m || Array.isArray(m) || m.jsonrpc !== "2.0") return fallo(null, -32600, "No es una petición", 400);
  if (typeof m.method !== "string" || m.id === undefined || m.id === null) return new Response(null, { status: 202 });

  try {
    const bien = (result: unknown) => json({ jsonrpc: "2.0", id: m.id, result });
    const p = m.params || {};
    if (m.method === "initialize") {
      await rpc("enviar", { clave, marcas: [] });      // una clave que no sirve se dice al conectar
      return bien({
        protocolVersion: VERSIONES.includes(p.protocolVersion) ? p.protocolVersion : VERSIONES[0],
        capabilities: { tools: {} }, serverInfo: { name: "norata", title: "Norata", version: "1.0.0" }, instructions: GUIA,
      });
    }
    if (m.method === "ping") return bien({});
    if (m.method === "tools/list") {
      return bien({ tools: HERRAMIENTAS.map((h) => ({
        name: h.name, title: h.title, description: h.description,
        inputSchema: { type: "object", properties: h.props, required: h.pide || [], additionalProperties: false },
        annotations: { title: h.title, readOnlyHint: !!h.lee, destructiveHint: false, openWorldHint: false },
      })) });
    }
    if (m.method === "tools/call") {
      const r = await llamar(p.name, p.arguments, clave);
      return r ? bien(r) : fallo(m.id, -32602, "No existe esa herramienta");
    }
    return fallo(m.id, -32601, "No existe ese método");
  } catch (e) {
    if (e instanceof ClaveMala) return sinPaso(m.id);
    console.error("[claude]", m.method, e instanceof Error ? e.message : e);
    return fallo(m.id, -32603, "Norata no contestó. Inténtalo otra vez en un momento.", 502);
  }
});
