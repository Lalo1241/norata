// Mete «Guardar el respaldo» en la app de Android, de un solo golpe.
//
// Se corre DENTRO de la carpeta «Norata App Android», la que tiene la carpeta
// `android/` adentro:
//
//     node instalar-respaldo.js
//
// Pone `RespaldoPlugin.java` junto a MainActivity y lo registra. Se puede
// correr dos veces: lo que ya está hecho se lo salta. Desde este repositorio
// usa el archivo de al lado; suelto, lo baja de GitHub. Para quitarlo, se
// borran ese archivo y su línea `registerPlugin` de MainActivity.
"use strict";
const fs = require("fs");
const path = require("path");

const JAVA = "RespaldoPlugin.java";
const CRUDO = "https://raw.githubusercontent.com/Lalo1241/norata/main/nativo/respaldo/" + JAVA;
const REGISTRO = "registerPlugin(RespaldoPlugin.class);";

function alto(m) {
  console.error("\n  ✗ " + m + "\n");
  process.exit(1);
}

(async () => {
  const carpeta = path.join(process.cwd(), "android", "app", "src", "main", "java", "app", "norata");
  const actividad = path.join(carpeta, "MainActivity.java");
  if (!fs.existsSync(actividad)) alto("No encuentro el proyecto de Android. Abre la terminal DENTRO de la carpeta «Norata App Android» (la que tiene la carpeta «android») y vuelve a correrlo.");

  const aqui = path.join(__dirname, JAVA);
  let java;
  if (fs.existsSync(aqui)) java = fs.readFileSync(aqui, "utf8");
  else {
    const r = await fetch(CRUDO).catch(() => null);
    if (!r || !r.ok) alto("No pude bajar " + JAVA + " de GitHub. Revisa tu conexión y vuelve a correrlo.");
    java = await r.text();
  }

  // Primero MainActivity: si no se puede registrar, no se deja nada a medias.
  const act = fs.readFileSync(actividad, "utf8");
  if (act.includes(REGISTRO)) console.log("  · MainActivity ya lo registraba");
  else {
    const nueva = act.replace(/^([ \t]*)super\.onCreate\(/m, (m, s) => s + REGISTRO + (act.includes("\r\n") ? "\r\n" : "\n") + m);
    if (nueva === act) alto("MainActivity tiene una forma que no esperaba. Añade a mano, antes de super.onCreate:\n\n      " + REGISTRO);
    fs.writeFileSync(actividad, nueva);
    console.log("  ✓ MainActivity registra el complemento");
  }
  fs.writeFileSync(path.join(carpeta, JAVA), java);
  console.log("  ✓ " + JAVA + ", junto a MainActivity\n");
})();
