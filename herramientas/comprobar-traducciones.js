/* Todo lo que pasa por tx("…") y T`…` tiene su inglés, y ningún aviso con
   datos dentro se salta el traductor.
   Uso: node herramientas/comprobar-traducciones.js */
const fs = require("fs"), vm = require("vm"), path = require("path");
const js = path.join(__dirname, "../js"), ctx = { window: {} };
vm.createContext(ctx);
const nombre = /(?:const|let|var)\s+(\w+)\s*=\s*\{/.exec(fs.readFileSync(path.join(js, "00b-textos-en.js"), "utf8"));
vm.runInContext(fs.readFileSync(path.join(js, "00b-textos-en.js"), "utf8") + `;this.__d=typeof ${nombre && nombre[1]}!=="undefined"?${nombre && nombre[1]}:null;`, ctx);
const en = ctx.__d;
if (!en) throw new Error("No encontré el diccionario");

/* La clave de una plantilla: sus huecos, numerados. Cuenta llaves y comillas
   invertidas, que dentro de un hueco puede haber otra plantilla. */
function clave(s, i) {
  let out = "", n = 0;
  for (; i < s.length && s[i] !== "`"; i++) {
    if (s[i] === "\\") { const c = s[++i]; out += c === "n" ? "\n" : c; continue; }
    if (s[i] === "$" && s[i + 1] === "{") {
      out += "{" + n++ + "}";
      i = salta(s, i + 2);
      continue;
    }
    out += s[i];
  }
  return [out, i];
}
function salta(s, i) {
  for (let h = 1; i < s.length; i++) {
    if (s[i] === "`") i = clave(s, i + 1)[1];
    else if (s[i] === '"') { while (s[++i] !== '"') if (s[i] === "\\") i++; }
    else if (s[i] === "{") h++;
    else if (s[i] === "}" && !--h) return i;
  }
  return i;
}
const sin = (k) => typeof en[k] !== "string" && typeof en[k.trim()] !== "string";
/* Lo del género solo sale en español, y lo de «Encargo» y «el proyecto» es del
   módulo viejo de Proyectos, que ya no tiene camino que lleve a él. */
const NO = /género|que te hable|tres cosas para que la app|Prefiero no decirlo|^Te hablo|^Encargo "|^¿Eliminar el proyecto|^Encargo actualizado$|^Proyecto eliminado$/;
const letras = (t) => !NO.test(t) && /[a-záéíóúñ]{2}/i.test(t.replace(/\{\d+\}|XP/g, "")), faltan = [];
for (const f of fs.readdirSync(js).filter((x) => !/^(00|10e)/.test(x))) {
  const s = fs.readFileSync(path.join(js, f), "utf8").replace(/\r/g, "").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
  const apunta = (i, t, por) => faltan.push(`js/${f}:${s.slice(0, i).split("\n").length} ${por} ${JSON.stringify(t)}`);
  let m;
  const T = /(^|[^\w`])T`/g, tx = /\btx\(("(?:[^"\\]|\\.)*")\)/g, crudo = /\b(?:toast|ask|askText)\(\s*`/g, fijo = /\btoast\(("(?:[^"\\]|\\.)*")/g;
  while ((m = T.exec(s))) { const [k] = clave(s, T.lastIndex); if (letras(k) && sin(k)) apunta(m.index, k, "sin inglés"); }
  while ((m = tx.exec(s))) { const k = JSON.parse(m[1]); if (letras(k) && sin(k)) apunta(m.index, k, "sin inglés"); }
  while ((m = fijo.exec(s))) { const k = JSON.parse(m[1]); if (letras(k) && sin(k)) apunta(m.index, k, "sin inglés"); }
  while ((m = crudo.exec(s))) { const [k] = clave(s, crudo.lastIndex); if (letras(k)) apunta(m.index, k, "sin traductor"); }
}
if (faltan.length) { console.log(faltan.join("\n")); console.log(faltan.length + " por traducir"); process.exit(1); }
console.log("Traducciones: bien");
