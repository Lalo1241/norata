/* XP, niveles, decaimiento, racha, celebraciones y escenas */
/* ================= Celebración ================= */

let celTimer = null;
let userHasTapped = false;
document.addEventListener("pointerdown", () => { userHasTapped = true; }, { once: true, capture: true });

/* `sonido` dice qué momento suena (js/01c-sonido.js): un hito por defecto,
   «habilidad» cuando sube una habilidad, «racha», «bienvenida». Suena con el
   material de la apariencia puesta, Arcade incluido. */
function celebrate(title, sub, color, iconName, sonido) {
  /* Nunca pegada a una carga (0.7.204): si hay una puesta, espera su turno y
     sale después, con la app ya a la vista (`enTurno`, js/01-base.js). Sin
     carga sale en el acto, como siempre. */
  if (typeof turnoTapado === "function" && turnoTapado(true)) {
    enTurno(() => celebrate(title, sub, color, iconName, sonido), { ligera: true });
    return;
  }
  if (typeof sonar === "function") sonar(sonido || "hito");
  const el = document.getElementById("celebrate");
  /* La de pantalla completa, que abre el nivel 15 con Pro: la misma noticia
     con el peso del sello —la insignia cae, golpea y levanta polvo—. Sigue sin
     interrumpir: se va sola a los 2,2 s y no se puede pulsar, que es lo que
     hace que subir una habilidad se pueda celebrar cien veces sin cansar. */
  el.classList.toggle("grande",
    typeof celebracionesAbiertas === "function" && celebracionesAbiertas().grande);
  el.style.setProperty("--cel", color || "#5fe0b0");
  document.getElementById("cel-icon").innerHTML = icon(iconName || "trophy", 38);
  document.getElementById("cel-title").textContent = title;
  document.getElementById("cel-sub").textContent = sub || "";
  el.classList.remove("show");
  void el.offsetWidth; // reiniciar animación
  el.classList.add("show");
  // El navegador solo permite vibrar después de una interacción real
  if (userHasTapped && navigator.vibrate) navigator.vibrate([28, 40, 70]);
  clearTimeout(celTimer);
  celTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ================= Subir de nivel de expedición =================
   Lo pidió Eduardo así: «te lo canta como cuando subes de nivel una habilidad,
   pero más llamativo aún, y si llega a servir para desbloquear algo,
   anunciarlo ahí mismo con una ventana que no se salte por accidente».

   Son DOS celebraciones y no una, y la diferencia es la que pidió:

   - **Un nivel a secas** es una fiesta que pasa. Se va sola a los ocho
     segundos y se puede cortar tocando. No interrumpe una tarde de trabajo por
     un número.
   - **Un nivel que ABRE algo** es una ventana de verdad: no se cierra tocando
     fuera, no se cierra sola, y lleva un botón que va a donde está lo que
     acabas de ganar. Un premio que se anuncia y desaparece antes de que lo
     leas es peor que no anunciarlo, porque deja la sensación de haberse
     perdido algo.

   El nivel NO se guarda —los puntos se cuentan, nunca se escriben—; lo que se
   guarda es hasta qué nivel se festejó ya, que es otra cosa. Es el mismo trato
   que `rachaFestejada` y por el mismo motivo: sin él la fiesta se repetiría en
   cada recarga. */
/* ================= La constelación del rango =================
   Cada rango tiene SU figura, dibujada con seis estrellas —una por nivel— y la
   sexta la cierra justo al subir de rango. Las ya cerradas se quedan en
   pequeño arriba: esa fila es la colección.

   La figura de cada rango es la misma forma que su insignia, así que el cielo
   y lo que llevas puesto dicen lo mismo. La progresión es de DIMENSIÓN y por
   eso se lee sola: una línea, una punta, un cruce, una retícula, y al final
   algo radial. De ir en una dirección a orientarse en todas.

   Sustituye a los rayos giratorios de 0.7.48. El motivo, medido: eran las
   únicas animaciones `infinite` de toda la app, y algo que gira sin final es
   decoración de fondo, no un acontecimiento. */
/* Cada figura tiene las estrellas que PIDE EL DIBUJO, no las que dicta la
   escalera. Atar una estrella a un nivel obligaba a seis puntos por rango, y
   con seis puntos no se dibuja una bota: salían formas abstractas. Ahora el
   progreso se reparte —cada nivel enciende una o varias— y la figura puede
   ser lo que tenga que ser. */
const NCEL_FIGURAS = [
  /* La bota: el contorno, empezando por la caña y cerrando por el empeine. */
  { p: [[30,10],[30,32],[30,54],[22,74],[24,86],[46,88],[70,88],[86,86],[84,72],[62,64],[48,52],[50,10]],
    l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,0]] },

  /* La huella: cuatro dedos de dos estrellas y la almohadilla de seis. */
  { p: [[16,30],[12,46],[36,16],[32,32],[64,16],[68,32],[84,30],[88,46],
        [50,48],[26,60],[22,80],[50,94],[78,80],[74,60]],
    l: [[0,1],[2,3],[4,5],[6,7],
        [8,9],[9,10],[10,11],[11,12],[12,13],[13,8]] },

  /* El farol: asa, tapa, cuerpo y la llama dentro. */
  { p: [[38,10],[50,4],[62,10],[28,20],[72,20],[34,34],[66,34],[30,78],[70,78],[24,90],[76,90],[50,58]],
    l: [[0,1],[1,2],[3,4],[3,5],[4,6],[5,7],[6,8],[7,8],[7,9],[8,10],[9,10]] },

  /* El mapa: los dos rollos, el papel y la X. */
  { p: [[10,12],[10,50],[10,88],[90,12],[90,50],[90,88],
        [32,22],[68,22],[32,82],[68,82],[38,44],[58,60],[58,44],[38,60]],
    l: [[0,1],[1,2],[3,4],[4,5],[6,7],[8,9],[0,6],[3,7],[2,8],[5,9],[10,11],[12,13]] },

  /* La brújula: la anilla, el aro y la aguja. */
  { p: [[50,4],[50,20],[76,30],[86,56],[76,82],[50,92],[24,82],[14,56],[24,30],[50,56],[38,68],[62,44]],
    l: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,1],[9,10],[9,11]] }
];

/* Cuántas estrellas van encendidas al llegar a `k` de los seis niveles del
   rango. Se reparten proporcionalmente, así que un rango con catorce enciende
   de dos en dos y uno con doce de dos en dos justas: lo que se ve es que cada
   nivel AVANZA el dibujo, no que cada nivel vale un punto. */
/* La figura de un rango en la fiesta: la MISMA que pinta Mi expedición
   (`expFiguraDeRango`, js/02b-expedicion.js). Hasta la 0.7.133.4 la fiesta
   leía `NCEL_FIGURAS` a secas, así que con un mundo puesto la insignia era la
   suya y el cielo dibujaba la bota de la casa. Lo vio Eduardo con Arcade: la
   cruceta en la insignia y el farol en las estrellas. Sexto sitio con el
   mismo despiste que ya recoge `norata-mundo-blueprint`. */
function ncelFiguraRango(i) {
  if (typeof expFiguraDeRango === "function" && typeof rangosVigentes === "function") {
    const fig = expFiguraDeRango(rangosVigentes()[i], i);
    if (fig && fig.p && fig.p.length) return fig;
  }
  return NCEL_FIGURAS[i];
}

function ncelHasta(fig, k) {
  return Math.max(1, Math.round(fig.p.length * k / EXP_POR_RANGO));
}

function ncelIndiceRango(n) {
  return Math.max(0, Math.min(NCEL_FIGURAS.length - 1, Math.floor((n - 1) / EXP_POR_RANGO)));
}
function ncelEstrella(n) { return ((n - 1) % EXP_POR_RANGO) + 1; }
function ncelCierra(n) { return ncelEstrella(n) === EXP_POR_RANGO; }

/* Dibuja una figura hasta `hasta` estrellas. Los grosores y los radios se
   multiplican por la escala para que una medalla del estante no salga con
   líneas de dos píxeles. */
/* El centro de una figura, que NO es el centro de su cuadro. Cada
   constelación está dibujada a mano en un cuadro de 100×100 y ninguna queda
   centrada dentro de él: la bota ocupa de 22 a 86, el farol de 24 a 76. Al
   colocarlas todas alrededor del 50 fijo, unas salían corridas a la derecha y
   otras a la izquierda, y en un monitor eso son cien píxeles de desequilibrio
   que se leen como «está mal alineado». Se centra por la CAJA DE LA TINTA.

   Acepta un `hasta` porque el TAMAÑO y el ENCUADRE se deciden con cajas
   distintas, y confundirlas es lo que hacía que la escena se viera torcida:

   - el **tamaño** sale de la figura ENTERA, para que el dibujo no se hinche ni
     encoja de un nivel al siguiente y las estrellas apagadas ya tengan su
     sitio reservado;
   - el **encuadre** sale de lo que está DIBUJADO, porque es lo único que se ve.
     Con la figura entera centrada, en el nivel 2 las cuatro estrellas
     encendidas son el borde izquierdo de la bota y se iban al borde izquierdo
     de la pantalla: medido, 524 px de desequilibrio contra el texto. Esto es
     exactamente lo que pidió Eduardo — óptica antes que matemática.

   Recentrar por lo dibujado no mueve nada dentro de una celebración: el
   encuadre se calcula con el tramo YA completo, así que las estrellas que
   nacen durante la animación aparecen en su sitio definitivo. Lo que cambia de
   un nivel a otro es el encuadre entero, como una cámara que se abre — y cada
   celebración se ve sola, nunca dos al lado de la otra.

   Se guarda en la propia figura, por `hasta`, porque no cambia nunca. */
function ncelCentroDe(fig, hasta) {
  const n = hasta || fig.p.length;
  if (!fig._cajas) fig._cajas = {};
  if (!fig._cajas[n]) {
    const p = fig.p.slice(0, n);
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    const x1 = Math.min(...xs), x2 = Math.max(...xs);
    const y1 = Math.min(...ys), y2 = Math.max(...ys);
    fig._cajas[n] = { cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, w: x2 - x1, h: y2 - y1 };
  }
  return fig._cajas[n];
}

function ncelFigura(fig, hasta, cx, cy, esc, cls, desde) {
  let s = "";
  const c = ncelCentroDe(fig, hasta);
  const nuevas = typeof desde === "number" ? desde : hasta;   // sin tramo, nada es nuevo
  const X = q => (cx + (q[0] - c.cx) * esc).toFixed(1);
  const Y = q => (cy + (q[1] - c.cy) * esc).toFixed(1);
  /* Una línea entra con la última de sus dos estrellas, y es NUEVA si esa
     estrella cae dentro del tramo que enciende este nivel. Así el trazo se
     dibuja solo en lo que acabas de ganar y el resto ya está puesto. */
  for (const [a, b] of fig.l) {
    const ult = Math.max(a, b) + 1;
    if (ult > hasta) continue;
    const nueva = ult > nuevas;
    const L = Math.hypot(fig.p[a][0] - fig.p[b][0], fig.p[a][1] - fig.p[b][1]) * esc;
    s += `<line class="${cls.linea}${nueva ? " nueva" : ""}" x1="${X(fig.p[a])}" y1="${Y(fig.p[a])}"` +
         ` x2="${X(fig.p[b])}" y2="${Y(fig.p[b])}" stroke-width="${(0.85 * esc).toFixed(2)}"` +
         (nueva ? ` style="--l:${L.toFixed(1)};stroke-dasharray:${L.toFixed(1)}"` : "") + `/>`;
  }
  for (let i = 0; i < hasta && i < fig.p.length; i++) {
    /* La última del tramo se dibuja aparte, con su halo y encima de todo. */
    if (i + 1 === hasta && hasta > nuevas) continue;
    s += `<circle class="${cls.astro}" cx="${X(fig.p[i])}" cy="${Y(fig.p[i])}" r="${(1.9 * esc).toFixed(2)}"/>`;
  }
  return s;
}

/* El cielo de fondo. Aleatorio a propósito y distinto cada vez: no es
   información, es profundidad. La constelación sí es siempre la misma. */
/* El cielo de fondo. Aleatorio a propósito y distinto cada vez: no es
   información, es profundidad. La constelación sí es siempre la misma.

   **El cuadro se hace a la medida de la pantalla, y ahí está todo.** Costó dos
   intentos:

   1. viewBox 100×187 con `preserveAspectRatio="none"`. En un monitor de
      1600×900 eso escala 16 en horizontal contra 4,8 en vertical: cada
      estrella salía como una elipse **tres veces más ancha que alta**.
   2. viewBox 100×100 con `slice`. Los círculos volvieron a ser círculos, pero
      100 unidades repartidas en 1600 px dan 16 px por unidad, así que la misma
      estrella que en un teléfono mide 2 px en un monitor medía 13. Redondas,
      sí, pero como gotas de lluvia.

   Lo que arregla las dos cosas a la vez es no tener un cuadro fijo: el viewBox
   se calcula del tamaño real de la ventana, a razón de **una unidad por cada
   4 px**. Así el aspecto siempre coincide —no hay nada que estirar— y una
   estrella mide lo mismo en las dos pantallas. Lo único que crece con el
   monitor es CUÁNTAS hay, que es lo que pedía la pantalla grande. */
const NCEL_PX_UNIDAD = 4;      // px de pantalla por unidad del viewBox
const NCEL_UNIDADES_ESTRELLA = 158;  // una estrella por cada tantas unidades²

function ncelCielo() {
  const cielo = document.getElementById("ncel-cielo");
  const w = Math.max(60, window.innerWidth / NCEL_PX_UNIDAD);
  const h = Math.max(60, window.innerHeight / NCEL_PX_UNIDAD);
  /* El viewBox se escribe aquí y no en el HTML porque depende de la ventana.
     Con el aspecto ya cuadrado, `slice` no recorta nada; se deja puesto por si
     alguien gira el teléfono con la escena abierta. */
  if (cielo) cielo.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
  const cuantas = Math.min(560, Math.round(w * h / NCEL_UNIDADES_ESTRELLA));
  let s = "";
  for (let i = 0; i < cuantas; i++) {
    /* Tres tamaños, y las pequeñas son la mayoría: un cielo con todas las
       estrellas iguales se lee como un patrón, no como profundidad. */
    const g = Math.random();
    const r = g > 0.95 ? 0.5 + Math.random() * 0.28
            : g > 0.74 ? 0.3 + Math.random() * 0.2
            : 0.13 + Math.random() * 0.14;
    s += `<circle cx="${(Math.random() * w).toFixed(2)}" cy="${(Math.random() * h).toFixed(2)}"` +
         ` r="${r.toFixed(2)}" opacity="${(0.18 + Math.random() * 0.34).toFixed(2)}"/>`;
  }
  return s;
}

/* El color de un rango, para pintarlo en el SVG. Los cinco YA lo tienen
   elegido en `EXP_RANGOS` (menta, celeste, rosa, astro y coral) y hasta ahora
   la celebración los pintaba todos de menta, así que las cinco constelaciones
   se veían iguales. Devuelve el atributo entero —vacío si no hay rango— para
   que quien lo use no tenga que acordarse de las comillas. */
function ncelColorRango(i) {
  const r = typeof EXP_RANGOS !== "undefined" && EXP_RANGOS[i];
  return r && r.color ? "var(" + r.color + ")" : "var(--mint)";
}
function ncelEstiloRango(i) {
  return ` style="--rango:${ncelColorRango(i)}"`;
}

/* Dónde cae el centro vertical del dibujo. Se querría en mitad de la franja
   (25 a 97), pero un tramo que ocupe más de lo que cabe hay que empujarlo
   hasta que quepa: sin esto, media bota se metía debajo del estante de
   medallas. Devuelve el centro ya sujeto a los dos topes. */
function ncelEncuadreY(caja, esc) {
  const ARRIBA = 25, ABAJO = 97;
  const medio = caja.h * esc / 2;
  const centro = (ARRIBA + ABAJO) / 2;
  if (medio * 2 >= ABAJO - ARRIBA) return centro;    // no cabe: centrado y ya
  return Math.min(Math.max(centro, ARRIBA + medio), ABAJO - medio);
}

/* **La caja del mapa abraza la tinta, y esto es lo que iguala los dos lados.**
   El cuadro era 100×100 siempre, así que en el nivel 2 —cuatro estrellas, 68 px
   de ancho— la columna del dibujo seguía midiendo 780 px y la escena se leía
   corrida: 236 px de margen contra el texto y 603 contra la constelación. Las
   CAJAS estaban centradas al píxel; lo que estaba descentrado era lo que se ve,
   que es lo único que se mira. Eduardo lo dijo así: óptica antes que
   matemática.

   Se recorta a lo ANCHO y nunca a lo alto, y ese es el truco para que el
   dibujo no cambie de tamaño de un nivel a otro: el viewBox mantiene sus 100
   unidades de alto contra un elemento de alto fijo, así que los píxeles por
   unidad son siempre los mismos. Lo único que encoge es el marco.

   El suelo de 30 unidades existe para el caso de una figura casi vertical: sin
   él, dos estrellas en línea dejarían una columna de veinte píxeles al lado de
   un bloque de texto de quinientos, y eso ya no es equilibrio, es un palo. */
function ncelAbrazarTinta(mapa, x1, x2) {
  const MARGEN = 4, MINIMO = 30;
  const ancho = Math.min(100, Math.max(x2 - x1 + MARGEN * 2, MINIMO));
  const centro = (x1 + x2) / 2;
  mapa.setAttribute("viewBox", `${(centro - ancho / 2).toFixed(2)} 0 ${ancho.toFixed(2)} 100`);
  /* El elemento tiene que seguir a su cuadro o el SVG se acolcharía por los
     lados y no habríamos ganado nada. Lo lee la proporción en el CSS. */
  mapa.style.setProperty("--tinta-ancho", ancho.toFixed(2));
}

function ncelPintarMapa(nivel) {
  const cielo = document.getElementById("ncel-cielo");
  const mapa = document.getElementById("ncel-mapa");
  if (!cielo || !mapa) return;
  cielo.innerHTML = ncelCielo();

  const iR = ncelIndiceRango(nivel), fig = ncelFiguraRango(iR), k = ncelEstrella(nivel);
  const nuevoRango = k === 1 && nivel > 1;
  /* Toda la escena —trazo, estrellas, halo, insignia, cifra y el nombre del
     rango— sale de esta variable. Se pone en el contenedor y no en cada regla
     para que un solo sitio decida el color de la fiesta. */
  document.getElementById("ncel").style.setProperty("--rango", ncelColorRango(iR));
  /* Hasta dónde llega el dibujo con este nivel, y desde dónde es nuevo. */
  const hasta = ncelHasta(fig, k), desde = k > 1 ? ncelHasta(fig, k - 1) : 0;
  /* Coordenadas del cuadro de la franja (viewBox 0 0 100 100). La figura llena
     lo que puede sin tocar el estante de medallas, que vive arriba del todo.

     La escala sale de la figura y no es un 0,74 para todas: dibujadas a mano,
     unas miden 52 unidades de ancho y otras 80, así que con una escala común
     las estrechas salían pequeñas y desaprovechaban la mitad del sitio. Ahora
     cada una llena su franja —92 de ancho por 72 de alto— y se centra en ella
     por su caja de tinta. La franja es la MISMA lleve o no lleve medallas
     encima: si cambiara al aparecer el estante, la figura daría un salto de
     tamaño justo en el nivel que estrena rango. */
  const ALTO_FIGURA = 72, ANCHO_FIGURA = 92;
  const entera = ncelCentroDe(fig);
  const ESC = Math.min(ANCHO_FIGURA / entera.w, ALTO_FIGURA / entera.h);
  /* El encuadre, con lo que se ve; y sujeto a la franja, porque un tramo alto
     centrado a ojo se saldría por arriba y se metería en el estante. */
  const caja = ncelCentroDe(fig, hasta);
  const CX = 50;
  const CY = ncelEncuadreY(caja, ESC);
  /* El estante de medallas. Aquí hubo un fallo tonto que Eduardo vio y yo no:
     la constante se subió a 0,16 y las DOS llamadas de abajo seguían pasando
     el 0,1 escrito a mano, así que la medalla nunca creció. A 0,18 mide 100 px
     en un monitor y se distingue qué figura es cada una, que es lo único que
     hace que una colección signifique algo. Con cinco, la fila ocupa 88 de las
     100 unidades del cuadro: entra justa y no hay sitio para más. */
  const ESC_MEDALLA = 0.18, ANCHO = 19;

  /* El estante de arriba: las figuras ya cerradas, en pequeño. El total
     incluye la que se cierra en ESTE nivel — sin contarla, la fila quedaba
     descentrada justo en los niveles que la estrenan. */
  const cerradas = iR;
  const total = cerradas + (ncelCierra(nivel) && !nuevoRango ? 1 : 0);
  const x0 = 50 - (total - 1) * ANCHO / 2;
  const medalla = { linea: "ncel-med-linea", astro: "ncel-med-astro" };
  /* Los dos extremos de la TINTA, que se van anotando según se dibuja. Sirven
     para que la caja del mapa abrace lo dibujado en vez de ser un cuadrado
     fijo — ver `ncelAbrazarTinta` al final. */
  let tX1 = 50, tX2 = 50;
  const anota = (centroX, ancho) => {
    tX1 = Math.min(tX1, centroX - ancho / 2);
    tX2 = Math.max(tX2, centroX + ancho / 2);
  };
  let estante = "";
  for (let i = 0; i < cerradas; i++) {
    const recien = nuevoRango && i === cerradas - 1;
    /* Cada medalla con el color de SU rango y no con el de la escena: el
       estante es una colección, y una colección de cinco cosas del mismo color
       es una sola cosa repetida. */
    estante += `<g class="${recien ? "ncel-med-nueva" : ""}"${ncelEstiloRango(i)}>` +
      ncelFigura(ncelFiguraRango(i), ncelFiguraRango(i).p.length, x0 + i * ANCHO, 12, ESC_MEDALLA, medalla) + `</g>`;
    anota(x0 + i * ANCHO, ncelCentroDe(ncelFiguraRango(i)).w * ESC_MEDALLA);
  }

  const viva = { linea: "ncel-linea", astro: "ncel-astro" };
  const halo = (q, tarde) => {
    const x = (CX + (q[0] - caja.cx) * ESC).toFixed(1), y = (CY + (q[1] - caja.cy) * ESC).toFixed(1);
    const org = ` style="transform-origin:${x}px ${y}px${tarde ? ";animation-delay:3.2s" : ""}"`;
    return `<circle class="ncel-brillo" cx="${x}" cy="${y}" r="${(2.2 * ESC).toFixed(2)}"${org}/>` +
           `<circle class="ncel-nueva" cx="${x}" cy="${y}" r="${(2.1 * ESC).toFixed(2)}"${org}/>`;
  };

  let cuerpo = "";
  if (nuevoRango) {
    /* La figura anterior se cierra a la vista y se va al estante, y solo
       entonces nace la nueva. Ese relevo ES la noticia del cambio de rango. */
    /* La que se va lleva SU escala y no la de la que entra: son dos dibujos de
       proporciones distintas y con la escala de la otra salía recortada o
       diminuta justo en el momento en que hay que mirarla. */
    const previa = ncelFiguraRango(iR - 1), cajaPrevia = ncelCentroDe(previa);
    const escPrevia = Math.min(ANCHO_FIGURA / cajaPrevia.w, ALTO_FIGURA / cajaPrevia.h);
    cuerpo += `<g class="ncel-viva cerrando"${ncelEstiloRango(iR - 1)}>` +
      ncelFigura(previa, previa.p.length, CX, ncelEncuadreY(cajaPrevia, escPrevia), escPrevia, viva) + `</g>`;
    anota(CX, cajaPrevia.w * escPrevia);
    cuerpo += `<g class="ncel-naciendo">` +
      ncelFigura(fig, hasta, CX, CY, ESC, viva, desde) + halo(fig.p[hasta - 1], true) + `</g>`;
    anota(CX, caja.w * ESC);
  } else {
    cuerpo += `<g class="ncel-viva${ncelCierra(nivel) ? " cerrando" : ""}">` +
      ncelFigura(fig, hasta, CX, CY, ESC, viva, desde) + halo(fig.p[hasta - 1], false) + `</g>`;
    anota(CX, caja.w * ESC);
    if (ncelCierra(nivel)) {
      estante += `<g class="ncel-med-nueva"${ncelEstiloRango(iR)}>` +
        ncelFigura(fig, fig.p.length, x0 + cerradas * ANCHO, 12, ESC_MEDALLA, medalla) + `</g>`;
      anota(x0 + cerradas * ANCHO, entera.w * ESC_MEDALLA);
    }
  }
  mapa.innerHTML = `<g class="ncel-estante">${estante}</g>${cuerpo}`;
  ncelAbrazarTinta(mapa, tX1, tX2);
  /* El texto espera a que termine el relevo cuando hay rango nuevo. */
  document.getElementById("ncel").classList.toggle("estrena", nuevoRango);
}

/* ---- El ambiente, puesto antes de anunciarlo ----
   Lo pide `apariencias/LEEME.md`: «la celebración al desbloquear un ambiente,
   con el ambiente ya puesto». Y tiene sentido — un color que se anuncia con
   su nombre no dice nada; puesto, se ve.

   Va en `soloVista`, que es la puerta que ya deja abierta `ponerApariencia`:
   cambia el aspecto sin guardarlo. Si la persona dice «Ahora no» o cierra, la
   app vuelve a lo que llevaba. Sin eso sería quedarse un ambiente por no
   haber pulsado nada, que es justo lo contrario de «se avisa, no se hace en
   silencio». */
let ncelAmbientePrevio = null;

function ncelPreverAmbiente(premios) {
  ncelAmbientePrevio = null;
  if (typeof ponerApariencia !== "function" || typeof apariencia !== "function") return;
  const amb = premios.filter(x => x.tipo === "ambiente" && x.id)[0];
  if (!amb) return;
  /* Uno que pide Pro y no se tiene NO se pone: enseñar puesto lo que no puede
     quedarse es prometer y quitar en la misma pantalla. */
  if (typeof aparienciaDisponible === "function" && aparienciaDisponible(amb.id) !== true) return;
  const antes = apariencia();
  if (antes === amb.id) return;
  if (ponerApariencia(amb.id, { soloVista: true })) ncelAmbientePrevio = antes;
}

/* Al pulsar el botón que lleva a Mi apariencia, lo puesto se queda puesto. */
function ncelQuedarseAmbiente() {
  if (ncelAmbientePrevio === null) return;
  if (typeof ponerApariencia === "function") ponerApariencia(apariencia());
  ncelAmbientePrevio = null;
}

function ncelDevolverAmbiente() {
  if (ncelAmbientePrevio === null) return;
  if (typeof ponerApariencia === "function") ponerApariencia(ncelAmbientePrevio, { soloVista: true });
  ncelAmbientePrevio = null;
}

/* ---- La tarjeta de un premio ----
   Eran renglones con un icono y un nombre: «Musgo» al lado de una brochita no
   dice nada de lo que acabas de ganar. Ahora cada premio es una tarjeta con
   una VISTA de lo que es, y van en fila con arrastre horizontal — que es lo
   que hace un juego cuando te enseña un botín, y lo que permite que quepan
   tres sin apretar la pantalla.

   La vista de un ambiente sale de SUS PROPIOS tonos, leídos de la hoja de
   estilos. Así nadie tiene que mantener una segunda tabla de colores: el día
   que alguien retoque Musgo, esta miniatura cambia con él. */
function ncelTonosDe(id) {
  const claro = document.documentElement.classList.contains("claro");
  const sel = 'html' + (claro ? ".claro" : ":not(.claro)") + '[data-apariencia="' + id + '"]';
  for (const hoja of document.styleSheets) {
    let reglas;
    /* Una hoja de otro origen lanza al leerla. No pasa hoy —todas son
       nuestras— pero una fuente de Google metida mañana rompería la escena. */
    try { reglas = hoja.cssRules; } catch (e) { continue; }
    for (const r of reglas) {
      if (r.selectorText !== sel) continue;
      const v = k => r.style.getPropertyValue(k).trim();
      if (v("--bg")) return { bg: v("--bg"), card: v("--card") || v("--bg"), acento: v("--mint") };
    }
  }
  return null;
}

/* Las vistas de las celebraciones son el propio efecto en pequeño y quieto: un
   dibujo del gesto, no una captura. Se hacen con SVG porque tienen que
   funcionar a 132×74 sin pedir un archivo. */
const NCEL_VISTAS = {
  "destello": '<svg viewBox="0 0 80 50" aria-hidden="true">' +
    '<circle cx="40" cy="25" r="14" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".45"/>' +
    '<circle cx="40" cy="25" r="21" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".18"/>' +
    '<path d="M40 15l2.7 7.3L50 25l-7.3 2.7L40 35l-2.7-7.3L30 25l7.3-2.7z" fill="currentColor"/>' +
    '<circle cx="19" cy="13" r="1.7" fill="currentColor" opacity=".6"/>' +
    '<circle cx="62" cy="36" r="1.7" fill="currentColor" opacity=".6"/>' +
    '<circle cx="61" cy="12" r="1.3" fill="currentColor" opacity=".4"/>' +
    '<circle cx="17" cy="37" r="1.1" fill="currentColor" opacity=".35"/></svg>',
  /* La brasa avivada. Aquí hubo un amanecer con abetos, dibujado para una
     escena que Eduardo descartó; la vista tiene que enseñar lo que de verdad
     va a salir, así que es el fuego con su cerco y sus pavesas. */
  "racha": '<svg viewBox="0 0 80 50" aria-hidden="true">' +
    '<defs><radialGradient id="ncelBrasa" cx="50%" cy="62%" r="58%">' +
    '<stop offset="0%" stop-color="currentColor" stop-opacity=".55"/>' +
    '<stop offset="100%" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>' +
    '<rect x="0" y="0" width="80" height="50" fill="url(#ncelBrasa)"/>' +
    '<circle cx="40" cy="31" r="17" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".3"/>' +
    '<path d="M40 44c6.1 0 9.7-4 9.7-9 0-6.2-5.6-8.7-6.2-13.8-2.1 3.2-4.9 5.3-4.9 8.7-2.1-.8-2.8-3.2-2.5-5.5-3.8 2.5-5.8 6.2-5.8 11.7 0 5 3.6 9 9.7 9z"' +
    ' fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<circle cx="23" cy="20" r="1.5" fill="currentColor" opacity=".75"/>' +
    '<circle cx="58" cy="15" r="1.8" fill="currentColor" opacity=".75"/>' +
    '<circle cx="65" cy="28" r="1.2" fill="currentColor" opacity=".5"/>' +
    '<circle cx="15" cy="33" r="1.2" fill="currentColor" opacity=".5"/>' +
    '<circle cx="49" cy="9" r="1" fill="currentColor" opacity=".4"/></svg>',
  "grande": '<svg viewBox="0 0 80 50" aria-hidden="true">' +
    '<circle cx="40" cy="25" r="22" fill="none" stroke="currentColor" stroke-width="1.1" opacity=".2"/>' +
    '<circle cx="40" cy="25" r="15" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".38"/>' +
    '<rect x="30" y="15" width="20" height="20" rx="7" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
    '<path d="M35.6 25.2l3.1 3.1 5.9-6.6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
};

/* Qué vista le toca a un peldaño de celebración. Se decide por el NIVEL y no
   por el texto del nombre: un rótulo se reescribe cualquier día. */
function ncelVistaCelebracion(nivel) {
  return nivel <= 3 ? NCEL_VISTAS.destello : nivel <= 9 ? NCEL_VISTAS.racha : NCEL_VISTAS.grande;
}

function ncelTarjetaPremio(x, i) {
  const esAmb = x.tipo === "ambiente";
  /* Un MÓDULO que se abre no es una celebración ni un ambiente: no tiene vista
     previa que enseñar —la vista previa es la pantalla entera—, así que lo que
     va es SU DIBUJO, grande. Sin este caso caía en el de las celebraciones y
     anunciaba «Celebración nueva · Talentos» con un destello debajo.

     Y el dibujo es **el del botón de la barra**, leído del DOM
     (`trazoDeModulo`, js/04-misiones.js). La primera versión ponía el icono que
     nombrara el peldaño —una estrella para Talentos, una bandera para
     Proyectos— y eso rompe justo lo que el comentario del ambiente, tres
     bloques más abajo, se molesta en explicar: la vista de la recompensa tiene
     que ser la que vas a reconocer cuando llegues a buscarla. Un premio que se
     anuncia con una estrella y vive detrás de un árbol de tres nodos no se
     reconoce. Lo paró Eduardo, y es la segunda vez que este mismo despiste
     llega a pantalla.

     Va sin el envoltorio de `icon()` a propósito: ese devuelve un `<span
     class="ic">` con el tamaño escrito en el atributo, y aquí el tamaño lo
     tiene que decidir el CSS, que es quien sabe cuánto mide la caja. */
  const esMod = x.tipo === "modulo";
  let vista, estilo = "";
  if (esMod) {
    const trazo = typeof trazoDeModulo === "function" ? trazoDeModulo(x.id) : "";
    vista = trazo
      ? '<svg class="ncel-mod" viewBox="0 0 24 24" aria-hidden="true">' + trazo + '</svg>'
      : icon(x.icon || "star", 30);
  } else if (esAmb) {
    const t = x.id ? ncelTonosDe(x.id) : null;
    /* Sin tonos —un ambiente que aún no tenga su bloque— se cae al icono de
       siempre en vez de dejar el hueco vacío. */
    /* Los TRES tonos o ninguno. Un ambiente al que le falte uno dejaba la
       variable declarada y VACÍA, y una variable vacía no cae en el valor de
       respaldo de `var(...)` —es un valor válido, solo que no vale nada—: el
       `color-mix` del marco se volvía inválido y la tarjeta salía con el
       borde blanco de fábrica en vez del acento del ambiente. */
    const completo = t && t.bg && t.card && t.acento;
    /* **La misma miniatura del escaparate**, no una versión propia. Aquí había
       un dibujo aparte —fondo, una tarjeta y un punto— con sus propias
       proporciones, y Eduardo lo notó enseguida: la vista de la recompensa
       tiene que ser la que ya enseña «Mi apariencia», o el premio no se
       reconoce cuando llegas a buscarlo. Son las mismas cuatro piezas de
       `.amb-mini` (suelo, tarjeta, acento e icono del ambiente) con las mismas
       medidas; lo único que cambia es que los tonos entran por variables en
       línea, porque la escena se queda de noche en los dos modos y las reglas
       `.mues-*` cambian con el modo claro. */
    const amb = typeof AMBIENTES !== "undefined" && AMBIENTES.find(a => a.id === x.id);
    vista = completo
      ? '<span class="ncel-swatch">' +
          '<i class="sw-card"></i><i class="sw-punto"></i>' +
          (amb && amb.icon ? '<i class="sw-ic">' + icon(amb.icon, 22) + '</i>' : '') +
        '</span>'
      : icon("brush", 22);
    if (completo) estilo = ' style="--sw-bg:' + t.bg + ';--sw-card:' + t.card + ';--sw-ac:' + t.acento + '"';
  } else {
    vista = ncelVistaCelebracion(x.nivel);
  }
  /* El orden viaja en una variable y no en un `animation-delay` escrito
     aquí: el CSS es el que decide cuánto tarda cada tarjeta en entrar, y así
     el ritmo del botín se ajusta en un solo sitio. */
  const orden = ' style="--i:' + (i || 0) + (estilo ? ';' + estilo.slice(8, -1) : '') + '"';
  return '<article class="ncel-premio' + (esAmb ? " es-amb" : esMod ? " es-mod" : " es-cel") + '"' + orden + '>' +
    '<span class="ncel-fulgor" aria-hidden="true"></span>' +
    '<div class="ncel-vista">' + vista + '</div>' +
    '<div class="ncel-pie">' +
      '<div class="ncel-quees">' + tx(esAmb ? "Ambiente nuevo" : esMod ? (x.quees || "Módulo nuevo") : "Celebración nueva") + '</div>' +
      '<div class="ncel-nom">' + escapeHtml(tx(x.corto || x.nombre)) + '</div>' +
    '</div>' +
    '</article>';
}

/* ---- Lo que hay detrás de una escena ----
   Aleja y apaga la app mientras una escena está encima. Vive aquí y no en cada
   escena porque las dos que interrumpen —subir de nivel y el hito de racha—
   tienen que hacer exactamente lo mismo: si una se aleja y la otra no, se nota
   que son dos pantallas distintas en vez de la misma app. */
function fondoDetras(si) {
  const app = document.querySelector(".app");
  if (app) app.classList.toggle("escena-detras", !!si);
}

let ncelEntra = null;
let ncelTimer = null;

function celebrarNivel(nivel, abre) {
  const el = document.getElementById("ncel");
  if (!el) return;
  if (typeof sonar === "function") sonar("expedicion");
  abre = abre || [];
  const r = typeof rangoExpedicion === "function" ? rangoExpedicion(nivel) : null;

  document.getElementById("ncel-num").textContent = nivel;
  const ins = document.getElementById("ncel-insignia");
  /* El dibujo del rango y no un icono genérico: el nivel 4 y el 5 son el mismo
     número más uno, y lo que de verdad cambia al llegar a un rango es el
     símbolo que llevas puesto. */
  /* El reparto de siempre: un rango de la casa nombra un icono de ICONS y
     uno de mundo trae su trazo entero. Sin esto, la celebración más grande
     de la app —la de subir de rango— escribía el nombre del mundo con el
     dibujo de la casa debajo. Cuarto sitio con el mismo despiste. */
  ins.innerHTML = r
    ? (r.trazo && typeof svgDeTrazo === "function" ? svgDeTrazo(r.trazo, 78) : icon(r.icon, 78))
    : icon("compass", 78);

  /* El renglón dice lo que ACABA de pasar, no un rótulo. Y **un rango se
     consigue al CERRAR su constelación, no al empezarla**: lo paró Eduardo
     porque las frases decían «ahora eres Rastreador» el día que se enciende su
     primera estrella, cuando lo que hay ahí es un dibujo por hacer. Empezar y
     conseguir son dos momentos distintos y ahora se dicen distinto. */
  const rango = document.getElementById("ncel-rango");
  const estrena = typeof ncelEstrella === "function" && ncelEstrella(nivel) === 1;
  const cierraRango = typeof ncelCierra === "function" && ncelCierra(nivel);
  const marca = r ? `<b>${escapeHtml(nombreDeRango(r))}</b>` : "";
  rango.innerHTML = !r ? T`Alcanzaste el nivel ${nivel} de tu expedición`
    : cierraRango ? T`Rango ${marca} conseguido`
    : estrena     ? T`Empiezas a trazar ${marca}`
    : T`Alcanzaste el nivel ${nivel} de tu expedición`;
  rango.classList.toggle("nuevo", cierraRango);

  /* La LÍNEA del rango, y solo al estrenarlo. Es un campo de un rango
     cualquiera y no una cosa de Averno: la casa no trae ninguna, Averno trae
     sus cinco versículos, y el día que Reliquia quiera una cédula de museo se
     la escribe y ya. Por eso se lee de `r.linea` y no hay ningún `if` con el
     nombre de un mundo dentro.

     Va solo al CONSEGUIR el rango, que pasa cinco veces en toda la vida de una
     cuenta —niveles 6, 12, 18, 24 y 30, el sexto de cada tramo—. Puesta en
     cada subida de nivel sería un adorno que se ve cuarenta veces; puesta aquí
     es lo que corona el nombre que se acaba de ganar.

     La referencia va en su propio `<cite>` y no pegada al final de la frase:
     una cita tiene que verse citada, o parece que la escribió la app. */
  const cita = document.getElementById("ncel-cita");
  if (cita) {
    /* Con `cierraRango` y no al estrenarlo: la cita corona el momento en que
       el rango se consigue, que es cuando la constelación queda cerrada. */
    cita.innerHTML = (cierraRango && r && r.linea)
      ? `${escapeHtml(r.linea.texto)}<cite>${escapeHtml(r.linea.fuente)}</cite>`
      : "";
  }

  /* Lo que se abre, escrito. Los rangos no entran en la lista: ya los dice el
     renglón de arriba, y repetir la misma noticia dos veces en la misma
     pantalla la abarata. */
  const premios = abre.filter(x => x.tipo !== "rango");
  const caja = document.getElementById("ncel-abre");
  caja.innerHTML = premios.length
    ? `<div class="ncel-tit">${tx("Desbloqueaste")}</div><div class="ncel-premios">` +
      premios.map((x, i) => ncelTarjetaPremio(x, i)).join("") + `</div>`
    : "";

  /* El botón que lleva a donde está el premio. Un anuncio sin destino obliga a
     buscarlo, y buscar un regalo lo estropea. */
  const hayVentana = premios.length > 0;
  const pies = document.getElementById("ncel-pies");
  const aAmbiente = premios.some(x => x.tipo === "ambiente");
  /* Un módulo recién abierto gana al resto de destinos, y por la misma razón
     por la que existe este botón: el premio es una pantalla, así que llevar a
     la lista donde se anuncia sería enseñar el envoltorio. Se va al módulo. */
  const aModulo = premios.filter(x => x.tipo === "modulo")[0];
  const destino = aModulo ? `irAModulo('${aModulo.id}')`
    : aAmbiente ? "abrirApariencia()" : "abrirColeccion('summary')";
  const rotulo = aModulo ? T`Ver ${tx(aModulo.corto || aModulo.nombre)}`
    : tx(aAmbiente ? "Ver Mi apariencia" : "Ver Mi expedición");
  pies.innerHTML = hayVentana
    ? `<button class="btn btn-primary btn-block" onclick="${aAmbiente && !aModulo ? "ncelQuedarseAmbiente(); " : ""}cerrarNivelCel(); ${destino}">${escapeHtml(rotulo)}</button>
       <button class="btn btn-ghost btn-block" onclick="cerrarNivelCel()">${tx("Ahora no")}</button>`
    : `<button class="btn btn-primary btn-block" onclick="cerrarNivelCel()">${tx("Continuar")}</button>`;

  /* La clase decide las dos diferencias de comportamiento en un solo sitio:
     con `abierta` no hay cierre por tocar fuera ni cuenta atrás. */
  el.classList.toggle("abierta", hayVentana);
  ncelPreverAmbiente(premios);
  ncelPintarMapa(nivel);
  /* Dos fases: primero el velo y el fondo alejándose, y solo cuando eso
     termina sale lo de dentro. Con una sola clase, el número y la
     constelación arrancaban a la vez que el velo y la escena aparecía de
     golpe. Los 420 ms son los mismos que dura la transición del velo. */
  clearTimeout(ncelEntra);
  el.classList.remove("show", "entrando");
  void el.offsetWidth;                 // reiniciar las animaciones
  fondoDetras(true);
  el.classList.add("entrando");
  ncelEntra = setTimeout(() => el.classList.add("show"), 420);
  if (userHasTapped && navigator.vibrate) navigator.vibrate(hayVentana ? [40, 60, 40, 60, 140] : [30, 50, 90]);

  clearTimeout(ncelTimer);
  /* La red de seguridad es solo para la fiesta que pasa. La ventana con premio
     NO se va sola: se cierra a propósito o no se cierra, que es justo lo que
     se pidió. */
  if (!hayVentana) ncelTimer = setTimeout(cerrarNivelCel, 8000);
}


function cerrarNivelCel() {
  clearTimeout(ncelTimer);
  clearTimeout(ncelEntra);
  fondoDetras(false);
  ncelDevolverAmbiente();
  const el = document.getElementById("ncel");
  if (el) el.classList.remove("show", "entrando");
}

/* Tocar el fondo cierra la fiesta que pasa y NO la ventana con premio. Va aquí
   y no en el marcado porque el mismo elemento hace las dos cosas. */
function tocarFondoNivel(ev) {
  const el = document.getElementById("ncel");
  if (!el || el.classList.contains("abierta")) return;
  if (ev.target === el) cerrarNivelCel();
}

/* Se llama después de cualquier registro que pueda dar puntos, y una vez al
   arrancar. Ese arranque no es un detalle: sin él, la PRIMERA llamada de una
   cuenta nueva sería justo la del primer nivel, se sembraría el marcador y la
   fiesta más importante de todas —la primera— no saldría nunca. */
function revisarNivelExpedicion() {
  /* Cada avance —una misión, XP a una habilidad— puede alimentar un nodo
     conectado (ver `revisarPuentes`, js/03-talentos.js). Se revisa aquí porque
     este es el sitio que ya llaman todos los que registran algo. */
  if (typeof revisarPuentes === "function") revisarPuentes();
  if (typeof nivelExpedicion !== "function") return;
  state.ui = state.ui || {};
  const ahora = nivelExpedicion().nivel;
  const visto = state.ui.expNivelVisto;

  if (typeof visto !== "number") { state.ui.expNivelVisto = ahora; guardarLocal(state); return; }
  /* Hacia abajo también se apunta, sin fiesta: borrar una habilidad puede
     quitar puntos, y si el marcador se quedara arriba, recuperar ese nivel no
     se celebraría nunca. */
  if (ahora <= visto) {
    if (ahora < visto) { state.ui.expNivelVisto = ahora; guardarLocal(state); }
    return;
  }

  /* Un módulo que ya se abrió a golpes (`romperCandado`, js/04-misiones.js)
     no se vuelve a anunciar como premio al llegar a su nivel: sería regalar lo
     que la persona ya tiene. */
  const abre = typeof desbloqueosDeExpedicion === "function"
    ? desbloqueosDeExpedicion(ahora).filter(x => x.nivel > visto &&
        !(x.tipo === "modulo" && typeof moduloRoto === "function" && moduloRoto(x.id)))
    : [];
  state.ui.expNivelVisto = ahora;

  /* ---- Y lo que el nivel acaba de abrir ----
     Dos cosas, en este orden y las dos antes de guardar.

     Primero SEMBRAR: si el nivel abrió Talentos o Proyectos, la bienvenida dejó
     apuntado qué poner dentro (ver `sembrarLoApuntado`, js/09-inicio.js) y el
     módulo tiene que estar lleno cuando la persona toque el botón de la
     celebración. Un módulo que se abre vacío después de anunciarlo como premio
     es la mitad del regalo.

     Y después REPINTAR el menú, que es donde vive el candado. Sin esto, el
     botón se queda con su candado puesto hasta el siguiente arranque de la app,
     y la celebración estaría diciendo que se abrió algo que sigue cerrado.

     Las dos son opcionales a propósito: este archivo carga antes que los dos
     que las definen, y `revisarNivelExpedicion` también corre en el arranque. */
  // Con el modo proyectos no se planta nada que no agregaste; espera a que lo apagues
  if (!modoProyectos() && typeof sembrarLoApuntado === "function") sembrarLoApuntado();
  guardarLocal(state);
  if (typeof aplicarModulos === "function") aplicarModulos();
  // En el modo proyectos el nivel se apunta y no se celebra: al apagarlo no llegan fiestas atrasadas
  if (modoProyectos()) return;
  /* EN SU TURNO, no ahora (0.7.204). Esto corre también al arrancar y al bajar
     la sincronía, o sea con la carga puesta: la escena salía dentro del zoom
     y las dos animaciones se peleaban. El nivel ya quedó apuntado arriba; lo
     que espera es solo la fiesta. */
  if (typeof enTurno === "function") enTurno(() => celebrarNivel(ahora, abre), { clave: "nivel" });
  else celebrarNivel(ahora, abre);
}

/* ================= El destello =================
   La fiesta pequeña, y la que más veces se ve. Faltaba: la app tenía dos
   tamaños —la tarjeta de 2,2 s y la escena de pantalla completa de la racha—
   y los dos INTERRUMPEN. Con solo esos, o se festeja poco o se festeja
   tapando lo que estabas haciendo, así que se acababa festejando poco.

   Este dura 420 ms, sale ENCIMA de lo que tocaste y no para nada: ni tapa, ni
   se puede pulsar, ni mueve un píxel de la página. Es lo que convierte marcar
   una misión en algo que se siente, sin convertirlo en un acontecimiento.

   Va en `--piso-confeti`, que ya existía y dice exactamente esto: «la luz de
   celebrar, que no se toca». */
/* `objetivo` puede ser un elemento o una caja ya medida. Lo segundo hace falta
   cuando la lista se repinta entre el toque y la celebración: entonces el
   elemento que pulsaste ya no existe, y lo único que se conserva es dónde
   estaba. */
function destello(objetivo, color) {
  if (!objetivo) return;
  /* Quien pidió menos movimiento no recibe ninguno. Aquí no se pierde
     información: el aviso de siempre sigue saliendo igual. */
  try {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  } catch (e) {}

  const r = typeof objetivo.getBoundingClientRect === "function"
    ? objetivo.getBoundingClientRect() : objetivo;
  if (!r || (!r.width && !r.height)) return;   // no está en pantalla: nada que celebrar

  /* El destello PROPIO, que abre el nivel 3: el mismo gesto con una estrella
     de cuatro puntas naciendo en el centro. No es otro efecto, es el de
     siempre firmado — a 420 ms y de reojo, un cambio mayor no se leería. */
  const propio = typeof celebracionesAbiertas === "function" && celebracionesAbiertas().destello;
  const d = document.createElement("div");
  d.className = "destello" + (propio ? " propio" : "");
  d.style.left = (r.left + r.width / 2) + "px";
  d.style.top = (r.top + r.height / 2) + "px";
  d.style.setProperty("--ds", color || "var(--mint)");

  /* Seis chispas y no dieciocho como la escena de la racha: esto tiene que
     leerse de reojo, no mirarse. Los ángulos se sortean para que dos toques
     seguidos no salgan calcados. */
  let chispas = "";
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 15 + Math.random() * 11;
    chispas += '<i style="--dx:' + (Math.cos(ang) * dist).toFixed(0) + 'px;--dy:' +
      (Math.sin(ang) * dist).toFixed(0) + 'px"></i>';
  }
  d.innerHTML = '<span class="ds-aro"></span>' +
    (propio ? '<span class="ds-astro"></span>' : "") + chispas;
  document.body.appendChild(d);
  /* Se quita solo. Sin esto, una tarde de misiones deja cien nodos muertos
     colgando del body. */
  setTimeout(() => d.remove(), 520);}

/* ================= Racha: celebrar los hitos =================
   El punto de una racha es dar una razón para volver mañana. Por eso los
   días redondos se celebran a lo grande y una sola vez: si la app festejara
   cada día, la fiesta dejaría de significar nada. */

function mensajeHito(n) {
  if (n >= 365) return tx("Un año entero sin soltarlo. Esto ya no es fuerza de voluntad, es quién eres.");
  if (n >= 200) return tx("Doscientos días. Muy poca gente llega hasta aquí.");
  if (n >= 100) return tx("Cien días seguidos. El hábito ya se sostiene solo.");
  if (n >= 50) return tx("Cincuenta días. Medio centenar de veces que elegiste aparecer.");
  if (n >= 30) return tx("Un mes completo sin fallar un solo día.");
  if (n >= 14) return tx("Dos semanas seguidas. Ya no es suerte.");
  if (n >= 7) return tx("¡Semana perfecta! Siete de siete.");
  return tx("Tres días seguidos: así es como empieza todo hábito.");
}

let scelEntra = null;
let scelTimer = null;

function celebrateStreak(n) {
  const el = document.getElementById("scel");
  if (!el) return;
  if (typeof sonar === "function") sonar("racha");
  /* La segunda escena de racha, que se desbloquea en el nivel 9: la MISMA
     brasa, avivada. Aquí hubo un amanecer con abetos y duró lo que tardó
     Eduardo en verlo: la escena de racha aprobada es la brasa, y cambiarla
     por un bosque no era subirla de nivel, era sustituirla. Lo que sube es
     la intensidad —el cerco que late y el doble de pavesas—, y por eso el
     número, el mensaje y el botón no se mueven de sitio. */
  const avivada = typeof celebracionesAbiertas === "function" && celebracionesAbiertas().racha;
  el.classList.toggle("avivada", avivada);
  document.getElementById("scel-num").textContent = n;
  document.getElementById("scel-sub").textContent = mensajeHito(n);

  // Chispas en abanico, calculadas aquí para que salgan distintas cada vez
  const sp = document.getElementById("scel-sparks");
  /* Pavesas que suben desde el borde de abajo, cada una con su altura y su
     ritmo. Antes eran dieciocho chispas estallando en abanico desde el centro,
     que es el mismo gesto que la escena de nivel. */
  let chispas = "";
  for (let i = 0; i < (avivada ? 48 : 26); i++) {
    chispas += `<i style="left:${(14 + Math.random() * 72).toFixed(0)}%;` +
      `--dx:${(Math.random() * 60 - 30).toFixed(0)}px;--h:${(180 + Math.random() * 320).toFixed(0)}px;` +
      `--t:${(1.8 + Math.random() * 0.7).toFixed(2)}s;animation-delay:${Math.random().toFixed(2)}s;` +
      `background:${Math.random() > 0.5 ? "#f5d76e" : "#ffd9a0"}"></i>`;
  }
  sp.innerHTML = chispas;

  /* Igual que la de nivel: primero el velo y la app alejándose, y solo
     después la escena. Las dos tienen que entrar igual o se nota que son dos
     pantallas distintas. */
  clearTimeout(scelEntra);
  el.classList.remove("show", "entrando");
  void el.offsetWidth;                 // reiniciar las animaciones
  fondoDetras(true);
  el.classList.add("entrando");
  scelEntra = setTimeout(() => el.classList.add("show"), 420);
  if (userHasTapped && navigator.vibrate) navigator.vibrate([40, 60, 40, 60, 120]);
  clearTimeout(scelTimer);
  // Red de seguridad: si el botón se queda sin pulsar, no bloquea la app
  scelTimer = setTimeout(closeStreakCel, 12000);
}

function closeStreakCel() {
  clearTimeout(scelTimer);
  clearTimeout(scelEntra);
  fondoDetras(false);
  const el = document.getElementById("scel");
  if (el) el.classList.remove("show", "entrando");
}

/* Se llama después de cualquier registro que pueda mantener viva la racha.
   Guarda hasta qué número ya se festejó para no repetir la fiesta al
   recargar, y para no celebrar hacia atrás si la racha venía de antes. */
function checkStreakMilestone() {
  const stk = streakInfo();
  if (!stk.activeToday) return;
  state.ui = state.ui || {};
  const ya = state.ui.rachaFestejada || 0;
  if (stk.cur <= ya) return;
  const merece = HITOS_RACHA.includes(stk.cur);
  state.ui.rachaFestejada = stk.cur;
  guardarLocal(state);
  if (merece && !modoProyectos()) {
    const dias = stk.cur;
    if (typeof enTurno === "function") enTurno(() => celebrateStreak(dias), { clave: "racha" });
    else celebrateStreak(dias);
  }
}

/* ================= Escenas generadas ================= */

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* Ciclo del día: la escena cambia según la hora en que abres la app. */
function dayPhase() {
  const h = hourNow();
  if (h >= 19 || h < 6) return "night";
  if (h < 10) return "dawn";
  if (h < 17) return "day";
  return "dusk";
}

const PHASES = {
  night: {
    sky: ["#20304a", "#182335", "#121a26"], stars: 1,
    body: { x: 0.76, y: 0.30, r: 22, color: "#f2e7c4", glowRGB: "242,231,196", glowA: 0.3, craters: true },
    ridges: ["#2c3d51", "#22303f", "#182230"], pine: "#111926"
  },
  dawn: {
    sky: ["#3f4f78", "#a97e9a", "#f0b088"], stars: 0.25,
    body: { x: 0.30, y: 0.56, r: 20, color: "#ffd9a0", glowRGB: "255,200,140", glowA: 0.35 },
    ridges: ["#584a66", "#41374f", "#2a2438"], pine: "#1c1830"
  },
  day: {
    sky: ["#6ea7d4", "#a8cce8", "#cfe4f2"], stars: 0,
    body: { x: 0.78, y: 0.22, r: 24, color: "#fff3c9", glowRGB: "255,246,215", glowA: 0.55 },
    ridges: ["#4f7396", "#3d5c7e", "#2c4560"], pine: "#1f3348"
  },
  dusk: {
    sky: ["#503a63", "#a5536e", "#ef8a5b"], stars: 0.15,
    body: { x: 0.26, y: 0.60, r: 26, color: "#ffc98a", glowRGB: "255,170,110", glowA: 0.4 },
    ridges: ["#472f4e", "#35263e", "#241a2c"], pine: "#150d1a"
  }
};

/* Motivo abstracto según el icono de la habilidad: evoca el tema sin ser literal. */
const ICON_MOTIF = {
  brush: "aurora", pen: "aurora", camera: "aurora", gamepad: "aurora",
  music: "waves", mic: "waves",
  coffee: "ember", heart: "ember", flame: "ember",
  dumbbell: "peaks", bolt: "peaks", target: "peaks", trophy: "peaks", flag: "peaks", wrench: "peaks", shield: "peaks",
  book: "constellation", cap: "constellation", bulb: "constellation", code: "constellation", chart: "constellation", star: "constellation",
  coin: "fireflies", gem: "fireflies", crown: "fireflies", smile: "fireflies",
  plant: "forest", globe: "forest", map: "forest", compass: "forest",
  rod: "marea", goggles: "marea"
};
function motifFor(iconName) { return ICON_MOTIF[iconName] || "constellation"; }

/* Paisaje con ciclo del día. Exclusivo del Resumen y de "Nivel de tu personaje". */
function scene(w, h, seed, ph) {
  ph = ph || dayPhase();
  const P = PHASES[ph];
  const rnd = mulberry32(seed);
  const gid = "g" + seed + ph;
  let s = `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
  s += `<defs>
    <linearGradient id="${gid}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${P.sky[0]}"/><stop offset="0.55" stop-color="${P.sky[1]}"/><stop offset="1" stop-color="${P.sky[2]}"/>
    </linearGradient>
    <radialGradient id="${gid}-glow">
      <stop offset="0" stop-color="rgba(${P.body.glowRGB},${P.body.glowA})"/>
      <stop offset="0.3" stop-color="rgba(${P.body.glowRGB},${(P.body.glowA * 0.5).toFixed(3)})"/>
      <stop offset="0.55" stop-color="rgba(${P.body.glowRGB},${(P.body.glowA * 0.2).toFixed(3)})"/>
      <stop offset="0.8" stop-color="rgba(${P.body.glowRGB},${(P.body.glowA * 0.05).toFixed(3)})"/>
      <stop offset="1" stop-color="rgba(${P.body.glowRGB},0)"/>
    </radialGradient>
  </defs>`;
  s += `<rect width="${w}" height="${h}" fill="url(#${gid}-sky)"/>`;

  const nStars = Math.round(50 * P.stars);
  for (let i = 0; i < nStars; i++) {
    const x = rnd() * w, y = rnd() * h * 0.5, r = 0.4 + rnd() * 1.1, o = (0.25 + rnd() * 0.6) * Math.max(P.stars, 0.6);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#e9f2f5" opacity="${o.toFixed(2)}"/>`;
  }

  // Sol o luna, con halo de varias paradas para que el degradado no se corte
  const mx = w * P.body.x, my = h * P.body.y;
  s += `<circle cx="${mx}" cy="${my}" r="${P.body.r * 4.5}" fill="url(#${gid}-glow)"/>`;
  s += `<circle cx="${mx}" cy="${my}" r="${P.body.r}" fill="${P.body.color}"/>`;
  if (P.body.craters) {
    s += `<circle cx="${mx - 8}" cy="${my - 4}" r="4" fill="#e2d3a6"/><circle cx="${mx + 6}" cy="${my + 7}" r="2.6" fill="#e2d3a6"/>`;
  }

  // Cordilleras en capas
  const layers = [
    { b: 0.60, a: 26, c: P.ridges[0] },
    { b: 0.73, a: 20, c: P.ridges[1] },
    { b: 0.86, a: 15, c: P.ridges[2] }
  ];
  let frontPts = null;
  layers.forEach((L, li) => {
    const p1 = rnd() * 6.28, p2 = rnd() * 6.28, f1 = 1.2 + rnd() * 0.8, f2 = 2.6 + rnd() * 1.6;
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const y = h * L.b - L.a * (0.6 * Math.sin(t * f1 * 6.28 + p1) + 0.4 * Math.sin(t * f2 * 6.28 + p2));
      pts.push([w * t, y]);
    }
    if (li === 2) frontPts = pts;
    s += `<polygon points="${pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")} ${w},${h} 0,${h}" fill="${L.c}"/>`;
  });

  for (let i = 0; i < 7; i++) {
    const [px, py] = frontPts[2 + Math.floor(rnd() * 25)];
    const phh = 12 + rnd() * 16, pw = phh * 0.55;
    s += `<polygon points="${px.toFixed(1)},${(py - phh).toFixed(1)} ${(px - pw / 2).toFixed(1)},${(py + 2).toFixed(1)} ${(px + pw / 2).toFixed(1)},${(py + 2).toFixed(1)}" fill="${P.pine}"/>`;
  }

  s += `</svg>`;
  return s;
}

function topoScene(w, h, seed) {
  const rnd = mulberry32(seed);
  const cx = w * 0.72, cy = h * 0.42;
  let s = `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
  /* El lienzo y las curvas salen de las variables de la escena y no de dos
     hexes: dentro de `.scene-card` las declara la casa, y un ambiente las
     vuelve a declarar con las suyas. Es lo único de este dibujo que no
     necesita el tinte para cambiar de color. */
  s += `<rect width="${w}" height="${h}" fill="var(--motivo-lienzo)"/>`;
  const ph1 = rnd() * 6.28, ph2 = rnd() * 6.28;
  for (let r = 24; r < w * 0.72; r += 26) {
    const pts = [];
    for (let a = 0; a <= 40; a++) {
      const ang = a / 40 * 6.2832;
      const rr = r * (1 + 0.16 * Math.sin(ang * 3 + ph1 + r * 0.02) + 0.07 * Math.sin(ang * 5 + ph2));
      pts.push((cx + rr * Math.cos(ang)).toFixed(1) + "," + (cy + rr * Math.sin(ang)).toFixed(1));
    }
    s += `<polygon points="${pts.join(" ")}" fill="none" stroke="var(--motivo-curva)" stroke-width="1.2" opacity="${Math.max(0.15, 0.9 - r / (w * 0.85)).toFixed(2)}"/>`;
  }
  s += `<circle cx="${cx}" cy="${cy}" r="12" fill="var(--motivo-halo)"/><circle cx="${cx}" cy="${cy}" r="5" fill="var(--fire)"/>`;
  s += `</svg>`;
  return s;
}

/* ================= Fondos temáticos de habilidad =================
   Composición abstracta protagonista en el color de la habilidad,
   según su icono. Sin paisaje: eso es solo del Resumen y Habilidades. */

/* El motivo de una ficha: una franja ilustrada con el color de la cosa.
   Vive en DOS sitios con fondos opuestos —dentro de una tarjeta de escena,
   que se queda de noche siempre, y encima de una ficha, que de dia es clara—
   asi que ni el cielo ni las chispas pueden ir escritos aqui: salen de
   variables y cada sitio pone las suyas (ver `--motivo-*` en estilos.css). */
function motifScene(w, h, seed, motif, accent) {
  const rnd = mulberry32(seed);
  const gid = "m" + seed;
  let s = `<svg class="scene" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`;
  s += `<defs>
    <linearGradient id="${gid}-bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="var(--motivo-cielo-1)"/><stop offset="1" stop-color="var(--motivo-cielo-2)"/>
    </linearGradient>
    <radialGradient id="${gid}-tint">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.2"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <filter id="${gid}-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="${gid}-glow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="2.4" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;
  s += `<rect width="${w}" height="${h}" fill="url(#${gid}-bg)"/>`;
  s += `<ellipse cx="${w * 0.5}" cy="${h * 0.42}" rx="${w * 0.55}" ry="${h * 0.75}" fill="url(#${gid}-tint)"/>`;

  // El tercio inferior se desvanece hacia la tarjeta, así que los motivos
  // concentran su peso visual en la mitad superior (V = h * 0.62).
  const V = h * 0.62;

  if (motif === "aurora") {
    s += `<path d="M-20 ${V * 0.75} C ${w * 0.25} ${V * 0.05}, ${w * 0.55} ${V * 1.15}, ${w + 20} ${V * 0.35}" stroke="${accent}" stroke-width="26" fill="none" stroke-linecap="round" opacity="0.4" filter="url(#${gid}-soft)"/>`;
    s += `<path d="M-20 ${V * 1.05} C ${w * 0.3} ${V * 0.45}, ${w * 0.62} ${V * 1.35}, ${w + 20} ${V * 0.6}" stroke="${accent}" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.3" filter="url(#${gid}-soft)"/>`;
    s += `<path d="M-20 ${V * 0.62} C ${w * 0.28} ${-V * 0.05}, ${w * 0.58} ${V * 1.0}, ${w + 20} ${V * 0.22}" stroke="${accent}" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.85" filter="url(#${gid}-glow)"/>`;
    for (let i = 0; i < 10; i++) {
      s += `<circle cx="${(rnd() * w).toFixed(1)}" cy="${(rnd() * V).toFixed(1)}" r="${(0.6 + rnd()).toFixed(2)}" fill="var(--motivo-chispa)" opacity="${(0.3 + rnd() * 0.5).toFixed(2)}"/>`;
    }
  }

  if (motif === "waves") {
    const cx = w * 0.15, cy = V * 0.55;
    for (let i = 1; i <= 7; i++) {
      s += `<circle cx="${cx}" cy="${cy}" r="${i * 25}" fill="none" stroke="${accent}" stroke-width="3" opacity="${Math.max(0.12, 0.65 - i * 0.08).toFixed(2)}"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="7" fill="${accent}" filter="url(#${gid}-glow)"/>`;
    for (let i = 0; i < 5; i++) {
      const ang = (rnd() - 0.5) * 1.5, rr = 25 * (1 + Math.floor(rnd() * 6));
      s += `<circle cx="${(cx + rr * Math.cos(ang)).toFixed(1)}" cy="${(cy + rr * Math.sin(ang)).toFixed(1)}" r="3.6" fill="${accent}" filter="url(#${gid}-glow)"/>`;
    }
  }

  if (motif === "ember") {
    // Fogata: núcleo brillante a media altura, humo y chispas subiendo
    const fx = w * 0.5, fy = V * 0.92;
    s += `<ellipse cx="${fx}" cy="${fy + 6}" rx="140" ry="46" fill="${accent}" opacity="0.3" filter="url(#${gid}-soft)"/>`;
    s += `<ellipse cx="${fx}" cy="${fy}" rx="46" ry="20" fill="var(--motivo-brasa)" opacity="0.5" filter="url(#${gid}-soft)"/>`;
    s += `<circle cx="${fx}" cy="${fy - 4}" r="12" fill="var(--motivo-brasa-viva)" filter="url(#${gid}-glow)"/>`;
    s += `<path d="M${fx - 16} ${fy - 14} q 12 -20 1 -38 q -10 -18 5 -36" stroke="var(--motivo-humo)" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#${gid}-soft)"/>`;
    s += `<path d="M${fx + 18} ${fy - 12} q 9 -16 0 -32 q -7 -13 4 -24" stroke="var(--motivo-humo-tenue)" stroke-width="3.6" fill="none" stroke-linecap="round" filter="url(#${gid}-soft)"/>`;
    for (let i = 0; i < 13; i++) {
      const x = fx + (rnd() - 0.5) * 230, y = fy - rnd() * V * 0.95;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.5 + rnd() * 2).toFixed(2)}" fill="${rnd() > 0.45 ? accent : "var(--motivo-brasa)"}" opacity="${(0.45 + rnd() * 0.5).toFixed(2)}" filter="url(#${gid}-glow)"/>`;
    }
  }

  if (motif === "peaks") {
    const pts = [];
    const n = 6;
    let hi = { x: 0, y: h };
    for (let i = 0; i <= n; i++) {
      const x = w * i / n;
      const y = i % 2 === 1 ? V * (0.22 + rnd() * 0.2) : V * (0.82 + rnd() * 0.18);
      pts.push([x, y]);
      if (y < hi.y) hi = { x, y };
    }
    const line = pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    s += `<polygon points="${line} ${w},${h} 0,${h}" fill="${accent}" opacity="0.12"/>`;
    s += `<polyline points="${line}" fill="none" stroke="${accent}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" filter="url(#${gid}-glow)"/>`;
    s += `<polyline points="${pts.map(p => p[0].toFixed(1) + "," + (p[1] + 22).toFixed(1)).join(" ")}" fill="none" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round" opacity="0.28"/>`;
    s += `<line x1="${hi.x}" y1="${hi.y}" x2="${hi.x}" y2="${hi.y - 20}" stroke="${accent}" stroke-width="2.8"/>`;
    s += `<polygon points="${hi.x},${hi.y - 20} ${hi.x + 17},${hi.y - 15} ${hi.x},${hi.y - 10}" fill="${accent}"/>`;
  }

  if (motif === "constellation") {
    for (let i = 0; i < 20; i++) {
      s += `<circle cx="${(rnd() * w).toFixed(1)}" cy="${(rnd() * V * 1.2).toFixed(1)}" r="${(0.5 + rnd()).toFixed(2)}" fill="var(--motivo-chispa)" opacity="${(0.25 + rnd() * 0.5).toFixed(2)}"/>`;
    }
    const pts = Array.from({ length: 7 }, (_, i) => [w * (0.08 + i * 0.14 + rnd() * 0.04), V * (0.12 + rnd() * 0.78)]);
    let path = "";
    pts.forEach(([x, y], i) => {
      path += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
    });
    s += `<path d="${path}" stroke="${accent}" stroke-width="1.8" fill="none" opacity="0.6"/>`;
    pts.forEach(([x, y], i) => {
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === 3 ? 5.5 : 3.2}" fill="${accent}" filter="url(#${gid}-glow)"/>`;
    });
  }

  if (motif === "fireflies") {
    for (let i = 0; i < 4; i++) {
      s += `<circle cx="${(rnd() * w).toFixed(1)}" cy="${(rnd() * V).toFixed(1)}" r="${(18 + rnd() * 16).toFixed(1)}" fill="${accent}" opacity="0.09" filter="url(#${gid}-soft)"/>`;
    }
    for (let i = 0; i < 13; i++) {
      const x = rnd() * w, y = rnd() * V * 1.05, r = 1.8 + rnd() * 2.8;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 3.4).toFixed(1)}" fill="${accent}" opacity="0.16"/>`;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${accent}" opacity="0.95" filter="url(#${gid}-glow)"/>`;
    }
  }

  if (motif === "marea") {
    /* Agua vista desde dentro, no desde la orilla: la superficie arriba, los
       rayos entrando en diagonal y las burbujas subiendo. Es el punto en
       común entre pescar y bucear, y funciona con cualquier acento porque
       todo el motivo se tiñe del color de la habilidad. */
    const sup = V * 0.42;
    for (let i = 0; i < 4; i++) {
      const x = w * (0.06 + rnd() * 0.84), an = 14 + rnd() * 24;
      s += `<polygon points="${x.toFixed(1)},${sup.toFixed(1)} ${(x + an).toFixed(1)},${sup.toFixed(1)} ${(x + an * 2).toFixed(1)},${h} ${(x - an * 0.5).toFixed(1)},${h}" fill="${accent}" opacity="0.055"/>`;
    }
    for (let i = 0; i < 4; i++) {
      const y = sup + i * V * 0.26, amp = 8 - i * 1.5, paso = 46 + i * 9;
      let d = `M-30 ${y.toFixed(1)}`;
      for (let x = -30, k = 0; x < w + 30; x += paso, k++) {
        d += ` q ${(paso / 2).toFixed(1)} ${(k % 2 ? amp : -amp).toFixed(1)} ${paso} 0`;
      }
      s += `<path d="${d}" fill="none" stroke="${accent}" stroke-width="${(3.6 - i * 0.7).toFixed(1)}" opacity="${(0.78 - i * 0.17).toFixed(2)}" stroke-linecap="round" filter="url(#${gid}-${i === 0 ? "glow" : "soft"})"/>`;
    }
    for (let i = 0; i < 11; i++) {
      const x = rnd() * w, y = sup + rnd() * (V * 1.15 - sup), r = 1.3 + rnd() * 3;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="${(0.28 + rnd() * 0.45).toFixed(2)}"/>`;
    }
  }

  if (motif === "forest") {
    for (let i = 0; i < 13; i++) {
      const x = rnd() * w, hh = 22 + rnd() * 18, base = V * 0.72 + rnd() * 8;
      s += `<polygon points="${x.toFixed(1)},${(base - hh).toFixed(1)} ${(x - hh * 0.32).toFixed(1)},${base.toFixed(1)} ${(x + hh * 0.32).toFixed(1)},${base.toFixed(1)}" fill="#2c3849"/>`;
    }
    for (let i = 0; i < 10; i++) {
      const x = rnd() * w, hh = 34 + rnd() * 22, base = V * 1.02;
      s += `<polygon points="${x.toFixed(1)},${(base - hh).toFixed(1)} ${(x - hh * 0.34).toFixed(1)},${base.toFixed(1)} ${(x + hh * 0.34).toFixed(1)},${base.toFixed(1)}" fill="#1a2331"/>`;
    }
    for (let i = 0; i < 3; i++) {
      const bx = w * (0.12 + rnd() * 0.7), by = V * (0.12 + rnd() * 0.3);
      s += `<path d="M${bx.toFixed(1)} ${by.toFixed(1)} q 6 -6 12 0 q 6 -6 12 0" stroke="var(--motivo-espuma)" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
    for (let i = 0; i < 4; i++) {
      s += `<circle cx="${(rnd() * w).toFixed(1)}" cy="${(V * (0.45 + rnd() * 0.35)).toFixed(1)}" r="2" fill="${accent}" opacity="0.95" filter="url(#${gid}-glow)"/>`;
    }
  }

  s += `</svg>`;
  return s;
}

/* ================= Niveles y XP =================
   XP para pasar del nivel L al L+1: 100 + L*50. Total a nivel 10: 3250. */

/* Curva exponencial (×1.62 por nivel), no lineal.
   La lineal de antes sumaba 3.250 XP hasta el nivel 10: con una sola misión
   diaria de 20 XP se llegaba al máximo en cinco meses, y una habilidad que
   se termina en un semestre no representa haber aprendido nada.

   Un primer intento con factor 1.8 se pasó al otro lado: ~40.000 XP en
   total dejaban al usuario de uso ligero a once años del máximo, y una meta
   inalcanzable desmotiva igual que una regalada. El equilibrio no está en
   hacerlo largo, está en que se note el avance todo el tiempo.

   Factor 1.5 y ~10.200 XP. Medido: uso normal 1,7 años al máximo; ligero
   2,9; el nivel 8 —que es donde vive la mayoría— cae antes del año incluso
   con poco uso. El primer nivel sigue llegando en cinco días, porque si los
   primeros días no premian nadie llega al segundo. */
function xpForLevel(level) {
  return Math.round(90 * Math.pow(1.5, level) / 5) * 5;
}

function totalXpForLevel(level) {
  let total = 0;
  for (let l = 0; l < level; l++) total += xpForLevel(l);
  return total;
}

function levelInfo(xp) {
  let level = 0;
  let remaining = xp;
  while (level < MAX_LEVEL && remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  if (level >= MAX_LEVEL) {
    return { level: MAX_LEVEL, inLevel: 0, needed: 0, pct: 100 };
  }
  const needed = xpForLevel(level);
  return { level, inLevel: remaining, needed, pct: Math.round((remaining / needed) * 100) };
}

/* ================= Anillos ================= */

function ring(size, stroke, segments, trackColor) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  let offset = 0;
  let paths = `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${trackColor}" stroke-width="${stroke}"/>`;
  for (const seg of segments) {
    if (seg.pct <= 0) continue;
    const len = Math.min(seg.pct, 1) * c;
    paths += `<circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="${stroke}"
      stroke-linecap="round" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}"/>`;
    offset += len;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${paths}</svg>`;
}

/* Anillo animado del detalle: arranca en fromPct y fluye hasta pct. */
function animRing(size, stroke, pct, color, fromPct, trackColor) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const cx = size / 2;
  const lenF = Math.min(fromPct, 1) * c;
  const len = Math.min(pct, 1) * c;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${trackColor}" stroke-width="${stroke}"/>
    <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
      stroke-linecap="round" stroke-dasharray="${lenF.toFixed(1)} ${(c - lenF).toFixed(1)}"
      data-anim data-target="${len.toFixed(1)} ${(c - len).toFixed(1)}"
      style="transition: stroke-dasharray 0.9s cubic-bezier(0.22, 1, 0.36, 1)"/>
  </svg>`;
}

function playRings(container) {
  container.querySelectorAll("circle[data-anim]").forEach(circ => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      circ.setAttribute("stroke-dasharray", circ.dataset.target);
    }));
  });
}

/* ================= Decaimiento ================= */

/* ================= La curva de descenso =================
   Es el espejo de la de crecimiento, y hasta ahora no lo era: se perdía una
   cifra fija multiplicada a ojo por el nivel, que no respondía a ninguna
   pregunta útil.

   Regla nueva, en una frase: **abandonar una habilidad cuesta un nivel cada
   45 días, estés donde estés**. Como cada nivel cuesta 1,5 veces más que el
   anterior, el desgaste diario crece igual de rápido que el crecimiento —
   2 XP/día en el nivel 1, 51 en el nivel 9— y la proporción se mantiene.

   Esto no es solo elegancia: hace que "te quedan X días para bajar de
   nivel" sea una cifra real y no una estimación, y por eso se puede enseñar
   en pantalla sin mentirle a nadie.

   Encima siguen los dos techos: nunca más de lo ganado en cinco días
   activos, ni más de un cuarto de lo acumulado. Volver tras un verano fuera
   duele, pero no borra el año. */
const DIAS_POR_NIVEL_PERDIDO = 45;

function desgasteDiario(s) {
  const nv = levelInfo(s.xp).level;
  const banda = xpForLevel(Math.max(0, nv - 1));   // lo que costó el nivel en el que estás
  return Math.max(1, Math.round(banda / DIAS_POR_NIVEL_PERDIDO));
}

/* Días de abandono que faltan para caer un nivel completo. Cuenta desde
   hoy: si la habilidad aún está en su periodo de gracia, esos días se
   suman, porque durante la gracia no se pierde nada. */
function diasParaBajarNivel(s) {
  const nv = levelInfo(s.xp).level;
  if (nv <= 0) return null;
  const sobrante = s.xp - totalXpForLevel(nv);
  const dias = Math.ceil(sobrante / desgasteDiario(s));
  const ocioso = daysBetween(s.lastActivity || s.createdAt, todayKey());
  const gracia = Math.max(0, (s.graceDays || 7) - ocioso);
  return Math.max(1, dias) + gracia;
}

/* Cuánto puede quitar el desgaste como mucho: lo ganado en los cinco días
   con actividad más recientes. Se mide contra el ritmo real de esa persona
   y no contra una cifra inventada, así que a quien practica poco le duele
   poco y a quien practica mucho le duele en proporción. */
function techoDeDesgaste(s) {
  const porDia = new Map();
  (s.log || []).forEach(e => {
    if (e.xp > 0) porDia.set(e.date, (porDia.get(e.date) || 0) + e.xp);
  });
  const recientes = [...porDia.keys()].sort().reverse().slice(0, 5);
  const cincoDias = recientes.reduce((a, k) => a + porDia.get(k), 0) || (s.decayPerDay || 10) * 5;
  /* Segundo techo, y es el que de verdad salva: nunca más de una cuarta
     parte de lo que tienes. Sin él, una habilidad cuyo historial sea una
     sola entrada grande podía quedarse en cero de una tacada, que es
     exactamente el golpe que esto pretende evitar. */
  const cuarto = Math.ceil(s.xp * 0.25);
  return Math.max(1, Math.min(cincoDias, cuarto));
}

function applyDecay() {
  const today = todayKey();
  let changed = false;
  for (const s of state.skills) {
    if (!s.lastCheck) { s.lastCheck = today; changed = true; continue; }
    if (s.lastCheck === today) continue;

    /* Con el modo proyectos las habilidades solo suben: el día se apunta y no
       cobra, así que al apagarlo no llega la cuenta atrasada. */
    if (!s.permanent && s.xp > 0 && !modoProyectos()) {
      const last = s.lastActivity || s.createdAt;
      /* El desgaste escala con el nivel. Con la curva exponencial, una cifra
         fija dejó de significar lo mismo arriba que abajo: 10 XP al día
         vacían un nivel 1 en nueve días y son ruido contra los 11.000 XP de
         un nivel 9. Escalarlo mantiene la regla honesta —lo que no se usa se
         pierde— en todo el recorrido, sin ensañarse al principio. */
      const porDia = desgasteDiario(s);
      let lost = 0;
      let cursor = s.lastCheck;
      let guard = 4000;
      while (cursor < today && guard-- > 0) {
        cursor = addDaysKey(cursor, 1);
        const idle = daysBetween(last, cursor);
        if (idle > s.graceDays) lost += porDia;
      }
      /* Techo del castigo: por muchos meses que pasen, el abandono nunca
         cuesta más de lo que ganaste en tus últimos cinco días activos.
         Volver y encontrarse el trabajo de un año evaporado no corrige un
         hábito, hace cerrar la app para siempre. */
      const techo = techoDeDesgaste(s);
      if (lost > techo) lost = techo;
      if (lost > 0) {
        const real = Math.min(lost, s.xp);
        s.xp -= real;
        s.log.unshift({ date: today, xp: -real, note: tx("Decaimiento por inactividad") });
        changed = true;
      }
    }
    s.lastCheck = today;
    changed = true;
  }
  if (changed) save();
}

function isDecaying(s) {
  if (s.permanent || s.xp <= 0 || modoProyectos()) return false;
  const last = s.lastActivity || s.createdAt;
  return daysBetween(last, todayKey()) > s.graceDays;
}

/* Días de gracia que quedan, o null si no hay ninguno que contar.
   Una habilidad sin XP no tiene periodo de gracia porque no tiene nada que
   perder: el contador seguía corriendo igual y acababa enseñando cosas como
   "te quedan -23 días", que además de no significar nada metía prisa por
   proteger un cero. applyDecay e isDecaying ya la dejaban fuera; lo que
   faltaba era que la cuenta tampoco existiera. */
function daysUntilDecay(s) {
  if (s.permanent || s.xp <= 0 || modoProyectos()) return null;
  const last = s.lastActivity || s.createdAt;
  return Math.max(0, s.graceDays - daysBetween(last, todayKey()));
}

/* Días que una habilidad lleva sin ganar nada. Para las que nunca se han
   estrenado se cuenta desde que se creó, que es cuando empezó a esperar. */
function diasSinGanar(s) {
  return daysBetween(s.lastActivity || s.createdAt, todayKey());
}

/* Preguntas para las habilidades que llevan mucho sin estrenarse.
   Son preguntas y no recordatorios a propósito: la habilidad la eligió el
   usuario, así que lo útil es devolverle la elección, no señalarle una
   deuda. Van sin cifras ni rachas por lo mismo — en cuanto se pone un
   número al abandono deja de ser una invitación y pasa a ser un reproche.
   La frase se elige por la habilidad y la semana, así que cambia con el
   tiempo pero no baila cada vez que se abre la ficha. */
const DIAS_PARA_INVITAR = 14;

const INVITACIONES = [
  "¿Y si hoy la estrenas? Con un rato corto ya cuenta.",
  "¿Sigue siendo algo que te gustaría aprender?",
  "¿Por dónde sería lo más fácil de empezar?",
  "¿Le damos una oportunidad esta semana?",
  "¿Qué haría falta para dar el primer paso?",
  "¿La probamos una vez y vemos qué tal se siente?",
  "¿Qué te llamó la atención de esto cuando la anotaste?",
  "¿Existe una versión pequeña de esto que quepa hoy?",
  "¿Sería más fácil con alguien más?",
  "¿Hay algo que estés esperando para empezar?",
  "¿Cuál sería el primer paso, aunque fuera diminuto?",
  "¿Te gustaría que esto formara parte de tu semana?",
  "¿Cuándo te quedaría mejor probarla?",
  "¿Qué se te ocurre hacer con esto en diez minutos?",
  "¿Te sigue dando curiosidad?",
  "¿Qué necesitarías tener a mano para arrancar?",
  "¿Hay un día de la semana donde encajaría bien?",
  "¿Prefieres empezarla en serio o solo asomarte?",
  "¿La dejamos aquí un tiempo más o le buscamos hueco?",
  "¿Qué versión de esto te gustaría estar haciendo dentro de un año?"
];

function invitacionPara(s) {
  const semana = Math.floor(Date.now() / (7 * 864e5));
  return tx(INVITACIONES[(hashSeed(s.id) + semana) % INVITACIONES.length]);
}

/* ================= Racha ================= */

/* Días con actividad real: práctica registrada (incluidas las de nivel máximo,
   que dan 0 XP) y movimientos en talentos. El decaimiento no cuenta. */
/* Cuántas cosas registraste cada día, no solo si registraste algo. Con el
   número se puede distinguir un día de rozar el mínimo de uno redondo, que
   es lo que hace que la tira de días sirva para leer tu ritmo. */
function activityDayCounts() {
  const m = new Map();
  const add = k => m.set(k, (m.get(k) || 0) + 1);
  for (const s of state.skills) {
    for (const e of s.log) {
      if (e.xp >= 0 && !/^Decaimiento/.test(e.note || "")) add(e.date);
    }
  }
  for (const p of state.perks) {
    for (const e of (p.history || [])) if (e.date) add(e.date);
  }
  for (const ms of state.missions) {
    /* Con `missionCount` y no comparando el valor con cero: desde que una
       marca es una lista con identidad propia en vez de un contador,
       `ms.log[k] > 0` compara un array con un número y da falso SIEMPRE. El
       efecto era invisible porque una misión enlazada a una habilidad sigue
       marcando el día por su movimiento de XP; las que no tienen habilidad
       —que son muchas— dejaron de contar para la racha sin que nadie lo
       notara. */
    for (const k of Object.keys(ms.log || {})) if (missionCount(ms, k) > 0) add(k);
  }
  return m;
}

function activityDaySet() {
  return new Set(activityDayCounts().keys());
}

/* Dos letras para martes y miércoles: con una sola, "M" y "M" seguidas no
   se distinguen y la semana deja de leerse. */
/* Dos letras para martes y miércoles porque con una sola son la misma M y
   la fila de la semana se vuelve ilegible. En inglés el choque es el mismo
   con T y con S, así que se cortan dos letras en los dos idiomas. */
/* Dos cosas aquí, y la primera era un error de bulto: `letrasDeSemana()` se
   volvía a pedir DENTRO del propio `map`, así que la lista de siete se armaba
   ocho veces —una fuera y una por cada día— con sus siete `toLocaleDateString`
   cada vez. Ahora se pide una y se reutiliza.

   Y con memoria por idioma, por lo mismo que la corta: `streakInfo()` la pide
   21 veces por pintado. Copia al salir, que quien la recibe la mapea. */
let _letrasLargasCache = null;

function letrasDeSemanaLargas() {
  const loc = typeof localeActual === "function" ? localeActual() : "";
  if (_letrasLargasCache && _letrasLargasCache.loc === loc) return _letrasLargasCache.v.slice();
  const base = letrasDeSemana();
  const v = base.map((l, i) => base.filter(x => x === l).length > 1 ? nombreDeDia(i) : l);
  _letrasLargasCache = { loc, v };
  return v.slice();
}
const HITOS_RACHA = [3, 7, 14, 30, 50, 100, 200, 365, 500, 1000];

function streakInfo() {
  const counts = activityDayCounts();
  const set = new Set(counts.keys());
  // Racha actual: días consecutivos con práctica, terminando hoy o ayer
  let cur = 0;
  let k = todayKey();
  if (!set.has(k)) k = addDaysKey(k, -1);
  let guard = 4000;
  while (set.has(k) && guard-- > 0) { cur++; k = addDaysKey(k, -1); }
  // Mejor racha histórica
  const days = [...set].sort();
  let best = 0, run = 0, prev = null;
  for (const k of days) {
    run = (prev && daysBetween(prev, k) === 1) ? run + 1 : 1;
    if (run > best) best = run;
    prev = k;
  }
  /* Últimos 14 días, hoy primero (a la izquierda): así el número de casillas
     verdes contadas desde el principio coincide con la racha actual, en vez
     de tener que contar desde el otro extremo. Un día ya pasado sin ninguna
     práctica se marca como "saltado" (se pinta en rojo) solo si cae después
     del primer registro que existe en la app entera; los días de antes de
     que el usuario empezara a usarla quedan neutros, no como huecos. */
  const first = days[0] || null;
  const last14 = [];
  const t = todayKey();
  for (let i = 0; i <= 13; i++) {
    const k2 = addDaysKey(t, -i);
    const n = counts.get(k2) || 0;
    let estado;
    if (n > 0) estado = "done";
    else if (i === 0) estado = "today";
    else if (first && k2 >= first) estado = "missed";
    else estado = "empty";
    last14.push({
      key: k2, estado, n, hoy: i === 0,
      letra: letrasDeSemanaLargas()[weekdayOfKey(k2)],
      dia: Number(k2.slice(8, 10))
    });
  }

  /* La semana en curso, de domingo a sábado. Es lo que se enseña: una
     semana natural deja ver los días que TODAVÍA no llegan, y esos no
     pueden marcarse como fallados — solo el pasado se juzga. */
  const semana = [];
  const inicio = addDaysKey(t, -weekdayOfKey(t));
  for (let i = 0; i < 7; i++) {
    const k2 = addDaysKey(inicio, i);
    const n = counts.get(k2) || 0;
    const esHoy = k2 === t;
    let estado;
    if (n > 0) estado = "done";
    else if (k2 > t) estado = "futuro";        // aún no ocurre: nunca en rojo
    else if (esHoy) estado = "hoy";
    else if (first && k2 >= first) estado = "missed";
    else estado = "empty";                     // antes de que existiera nada
    semana.push({ key: k2, estado, n, hoy: esHoy, letra: letrasDeSemanaLargas()[i], dia: Number(k2.slice(8, 10)) });
  }

  return { cur, best, last14, semana, activeToday: set.has(t) };
}

