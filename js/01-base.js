/* Iconos, modelo, versión del formato, guardado, fechas y el modal */
"use strict";

/* ================= En qué versión vamos =================
   Un solo número para toda la app, y el sitio donde se cambia es este.

   Contesta dos preguntas distintas con la misma cifra. La de Eduardo: "¿ya
   está arriba lo que hicimos?" —abre la app, mira la esquina de abajo y si el
   número es el que le dijeron, el despliegue llegó; si no, GitHub Pages
   todavía va en camino o el dispositivo sigue con la copia vieja—. Y la mía:
   nombrar cada tanda de trabajo en vez de decir "lo de ayer".

   CÓMO SE CUENTA

     0 . 6 . 2 . 1
     │   │   │   └─ un retoque suelto: un rótulo, un color, un arreglo
     │   │   └───── una tanda: varias cosas de una sentada
     │   └───────── la app hace algo que antes no hacía
     └───────────── 0 hasta la Play Store; 1 el día del lanzamiento

   Cuatro tramos y no tres. Con tres, cambiar dos palabras de un rótulo subía
   el mismo número que rehacer media pantalla, y a ese paso el número corre
   sin que lo que cuenta haya corrido igual. El cuarto existe para eso: los
   retoques se cuentan aparte y no inflan la tanda.

   NINGÚN TRAMO SE PARA EN 9. No son décimas de verdad, son casillas: después
   de 0.6.9 viene 0.6.10, y 0.6.14.23 es un número perfectamente válido. Nunca
   hay que "saltar de nivel" porque el de abajo se haya llenado —no se llena—.
   Se sube de nivel cuando lo que se hizo lo merece, y solo entonces.

     el 4º   un retoque suelto. Lo de arreglar lo que se acaba de ver.
     el 3º   una tanda: varias cosas de una sentada. Vuelve el 4º a 0.
     el 2º   la app hace algo que antes no hacía, o cambia la forma de
             usarla: un módulo nuevo, una pantalla nueva. Vuelven 3º y 4º a 0.
     el 1º   el lanzamiento en la Play Store, y lo dice Eduardo.

   La prueba para el 2º: si el salto no se cuenta en una frase, no es un 2º.

   0.8 ESTÁ APARTADO: es la beta, y a partir de ahí el salto es grande. No se
   coge por acumulación. Mientras tanto la cuenta sigue por dentro de 0.7 —
   0.7.1, 0.7.2…— aunque toque algo que en otro momento habría subido el 2º.
   Lo decide Eduardo, igual que el 1.0. El detalle, en VERSIONES.md.

   AL CAMBIARLO hay que tocar tres sitios, y son tres a propósito —cada uno
   sirve para algo distinto y descuadrarlos se nota enseguida—:
     1. este número
     2. la fecha de aquí abajo
     3. `CACHE` en sw.js, que lleva el mismo número: es lo que obliga a los
        dispositivos ya instalados a soltar la copia vieja.
   Y la línea que lo cuenta, en VERSIONES.md. */
const VERSION = "0.7.230.2";
const VERSION_FECHA = "30 dic 2026";

/* ---- La web de fuera, en UN solo sitio ----
   La página pública de Norata, la que no es la app. Vive aquí y no escrita en
   los dos sitios que la enlazan —la marca de la puerta y el botón de la
   despedida— porque **la dirección de verdad todavía no está en alta**:
   `www.norata.app` no responde, así que de momento apunta a la de Framer.

   El día que el dominio exista se cambia esta línea y ya. Hasta hoy el botón
   de «Ir a norata.app» de la pantalla de despedida llevaba a
   `https://www.norata.app` escrito a mano, o sea a una dirección que no
   contesta; eso es justo lo que este constante evita que vuelva a pasar. */
const WEB_NORATA = "https://norata.framer.website";

/* ================= Iconografía propia =================
   Iconos de trazo (24x24) dibujados a mano; nada de emojis. */

/* ---- Los tres del ritmo ----
   La MISMA figura en tres posiciones y no tres dibujos distintos, que es la
   diferencia entre leer una escala y comparar metáforas: con una tortuga, un
   reloj y un rayo hay que descifrar tres ideas antes de elegir. Un medidor con
   la aguja más a la izquierda o más a la derecha se entiende sin leer nada, que
   es justo lo que hace falta en la segunda pantalla de la bienvenida.

   El color lo pone el CSS y no el dibujo (celeste, menta y luciérnaga), porque
   son los tres tonos que la app ya usa para calma, recomendado y aviso. Coral
   no: en esta app coral es lo que destruye, y ser exigente es una elección. */
const ICONS = {
  // El sonido (0.7.140): la bocina con sus dos ondas, y la misma con la cruz.
  sonido: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 010 6"/><path d="M18 6.5a8 8 0 010 11"/>',
  silencio: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5"/><path d="M21 9.5l-5 5"/>',
  ritmo1: '<path d="M4.5 17.5a7.5 7.5 0 0115 0"/><path d="M12 17.5l-3.8-3.8"/><circle cx="12" cy="17.5" r="1.1"/>',
  ritmo2: '<path d="M4.5 17.5a7.5 7.5 0 0115 0"/><path d="M12 17.5V12.1"/><circle cx="12" cy="17.5" r="1.1"/>',
  ritmo3: '<path d="M4.5 17.5a7.5 7.5 0 0115 0"/><path d="M12 17.5l3.8-3.8"/><circle cx="12" cy="17.5" r="1.1"/>',
  brush: '<path d="M9.1 11.9l8.1-8.1a2.85 2.85 0 114 4l-8.1 8.1"/><path d="M7.1 14.9c-1.7 0-3 1.4-3 3 0 1.3-2.5 1.5-2 2 1.1 1.1 2.5 2 4 2 2.2 0 4-1.8 4-4a3 3 0 00-3-3z"/>',
  pen: '<path d="M17 3a2.8 2.8 0 114 4L7.5 20.5 2 22l1.5-5.5z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>',
  dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  /* Los cinco de 0.7.213, para lo que el formulario de misión predice desde el
     nombre: caminar, la bici, nadar, beber agua y llamar a alguien. */
  pasos: '<path d="M7.2 16.2c-1.6 0-2.7-1.4-2.7-3.6C4.5 9.9 5.7 7.6 7.5 7.6c1.5 0 2.3 1.6 2.3 3.7 0 2.5-1 4.9-2.6 4.9z"/><path d="M5.3 19.4c.5 1 1.4 1.5 2.4 1.2s1.4-1.2 1.2-2.3"/><path d="M16.8 12.2c1.6 0 2.7-1.4 2.7-3.6 0-2.7-1.2-5-3-5-1.5 0-2.3 1.6-2.3 3.7 0 2.5 1 4.9 2.6 4.9z"/><path d="M18.7 15.4c-.5 1-1.4 1.5-2.4 1.2s-1.4-1.2-1.2-2.3"/>',
  bici: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5l3.6-7h5.6l3.8 7M9.1 9.5l3.1 7M13 6.5h3"/>',
  ola: '<path d="M2 10c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"/>',
  gota: '<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/><path d="M9.2 14.6a2.9 2.9 0 002.4 2.6"/>',
  tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  camera: '<path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/>',
  mic: '<path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><path d="M12 19v4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20 15.3 15.3 0 010-20z"/>',
  /* La S arranca arriba a la DERECHA y termina abajo a la izquierda. Al revés
     dibuja una "Ƨ" espejada, que es lo que tenía antes. */
  coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M14.5 9.7c0-1-1.1-1.7-2.5-1.7s-2.5.7-2.5 1.7 1 1.5 2.5 1.8 2.5.8 2.5 1.8-1.1 1.7-2.5 1.7-2.5-.7-2.5-1.7"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0012 2z"/>',
  /* El corazón se cierra en UNA punta. El de antes traía dos curvas que
     acababan en el mismo sitio por caminos distintos y abajo se le abría una
     horquilla —dos picos y un pellizco en medio—, que es lo que se ve a 20 px
     y no en el dibujo grande. Lo paró Eduardo. Ahora los dos lados son la
     misma curva espejada y los lóbulos son dos arcos de radio 4,8: una sola
     descripción de la mitad, así que la simetría no puede salir mal. */
  heart: '<path d="M12 20.6C9 18 2.8 13.8 2.8 9.4A4.8 4.8 0 0 1 12 7.6A4.8 4.8 0 0 1 21.2 9.4C21.2 13.8 15 18 12 20.6Z"/>',
  flame: '<path d="M12 22c4.4 0 7-2.9 7-6.5 0-4.5-4-6.3-4.5-10C13 7 11 8.5 11 11c-1.5-.6-2-2.3-1.8-4C6.5 8.8 5 11.5 5 15.5 5 19.1 7.6 22 12 22z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 01-10 0z"/><path d="M7 6H4a3 3 0 003 5M17 6h3a3 3 0 01-3 5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94z"/>',
  coffee: '<path d="M18 8h1a4 4 0 010 8h-1M2 8h16v6a4 4 0 01-4 4H6a4 4 0 01-4-4z"/><path d="M6 1v3M10 1v3M14 1v3"/>',
  plant: '<path d="M12 22V8M12 8C12 5 9 3 6 3c0 3 2 5.5 6 5M12 12c0-3 3-5 6-5 0 3-2 5.5-6 5"/>',
  cap: '<path d="M22 9L12 4 2 9l10 5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/>',
  /* Las barras van CENTRADAS sobre su base. Estaban en 4, 10 y 16 con la
     base de 2 a 22: dos de margen a la izquierda y seis a la derecha, y el
     dibujo se leía escorado aunque cada pieza estuviera bien. Ahora la base
     va de 3 a 21 —centro en 12, como todo lo demás— y las barras a 7,5, 12 y
     16,5, que deja 4,5 a cada lado. La del medio cae en el eje del cuadro. */
  chart: '<path d="M3 20h18"/><path d="M7.5 20v-6M12 20v-14M16.5 20v-9"/>',
  map: '<path d="M1 6v16l7-3 8 3 7-3V3l-7 3-8-3z"/><path d="M8 3v16M16 6v16"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="M16 8l-2.5 6L8 16l2.5-6z"/>',
  crown: '<path d="M3 18h18M4 18l-1-9 5 3 4-6 4 6 5-3-1 9z"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/>',
  /* Los tres planes, en la misma piedra. Se leen en fila —libre, Pro,
     fundador— y por eso comparten silueta: si cada nivel fuera un dibujo
     distinto habria que aprenderse tres cosas en vez de notar que una crece.
     El libre es la piedra desnuda, el Pro le talla las caras, y el fundador
     le pone corona encima (que es lo unico que cabe arriba sin encoger la
     piedra hasta que no se lea a 16 px). */
  "plan-libre": '<path d="M7.5 3.5h9l4 5.5-8.5 11.5L3.5 9z"/>',
  "plan-pro": '<path d="M7.5 3.5h9l4 5.5-8.5 11.5L3.5 9z"/><path d="M3.5 9h17M9.8 9L12 3.5l2.2 5.5-2.2 11.5z"/>',
  "plan-fundador": '<path d="M8.5 10h7l3 4-6.5 7.5L5.5 14z"/><path d="M5.5 14h12"/><path d="M6.2 7.4l-1.2-5.2 3.9 2.6L12 1.4l3.1 3.4 3.9-2.6-1.2 5.2z"/>',
  gamepad: '<path d="M6 12h4M8 10v4M15.5 11h.01M18 13.5h.01"/><path d="M17.3 5H6.7a4.7 4.7 0 00-4.6 5.6l1 5A3 3 0 006 18c1 0 1.7-.4 2.3-1l1-1h5.4l1 1c.6.6 1.4 1 2.3 1a3 3 0 002.9-2.4l1-5A4.7 4.7 0 0017.3 5z"/>',
  /* Los cinco rangos de la expedición, en orden: un nodo suelto que acaba
     siendo una red. Son piezas ortogonales de esquina redondeada porque ese es
     el idioma de la casa —el isotipo son dos de ellas trabadas— y porque es lo
     que ya dibuja el lienzo de Talentos.

     La primera tanda iba de semillas y montañas y la tumbó Eduardo con el
     argumento bueno: una escalera de naturaleza se lee como un MUNDO, y un
     rango no puede pertenecer a una apariencia que alguien se quita. Están
     dibujados y descartados en la lámina, con su motivo, por si vuelven.

     Crecen de silueta y no de cantidad —cuadrado, mancuerna, horquilla, rombo,
     cruz— justo para que a 20 px no haya que contar piezas. */
  /* ---- Los cinco rangos de la expedición ----
     Son OBJETOS del estuche de una expedición y no formas abstractas, que fue
     lo que tumbó dos tandas: una figura geométrica no se lee como «Andante»,
     se lee como una raya. Y por eso mismo llevan el nombre del objeto y no el
     del rango — el día que cambie el vocabulario, el dibujo sigue valiendo.

     UN SOLO DIBUJO a cualquier tamaño. Hubo una versión que se simplificaba
     por debajo de 30 px y la paró Eduardo con el argumento bueno: el aro de la
     insignia (18 px) y la lista de «Mi expedición» (26) se ven A LA VEZ en la
     misma pantalla, así que el mismo rango salía dibujado de dos maneras. La
     regla que queda: lo que no se lee a 18 px tampoco entra en el de 78.

     Ni un relleno en los cinco: `.ic svg` impone `fill: none` y le gana a
     cualquier atributo, así que todo es trazo y no hace falta tocar el CSS. */
  "rango-bota": '<path d="M6.2 3.3h6.4v6.8c0 1.2.7 2.1 1.8 2.6l3.6 1.7c1.6.7 2.4 1.6 2.4 2.9v.6H4.7z"/><path d="M4.4 18.4h16.2a1.9 1.9 0 01-1.9 2.7H6.3a1.9 1.9 0 01-1.9-2.1z"/><path d="M7.6 6.6l4 1.7M7.6 9.6l4 1.7M14.3 13.1l2.4-2.1"/>',
  "rango-huella": '<path d="M9 2c1.2 1.6 1.7 2.7 1.7 3.7a1.7 1.7 0 11-3.4 0c0-1 .5-2.1 1.7-3.7z"/><path d="M15 2c1.2 1.6 1.7 2.7 1.7 3.7a1.7 1.7 0 11-3.4 0c0-1 .5-2.1 1.7-3.7z"/><path d="M3.2 4.6c1.2 1.6 1.7 2.7 1.7 3.7a1.7 1.7 0 11-3.4 0c0-1 .5-2.1 1.7-3.7z"/><path d="M20.8 4.6c1.2 1.6 1.7 2.7 1.7 3.7a1.7 1.7 0 11-3.4 0c0-1 .5-2.1 1.7-3.7z"/><path d="M12 12.4a3 3 0 013 3c0 .5.4.9.9 1a3.4 3.4 0 11-3.6 4.4.35.35 0 00-.6 0 3.4 3.4 0 11-3.6-4.4c.5-.1.9-.5.9-1a3 3 0 013-3z"/>',
  "rango-farol": '<path d="M9 5.2a3 3 0 016 0"/><path d="M6 7.6h12"/><path d="M7.5 7.6l-1.3 12.8h11.6L16.5 7.6"/><path d="M12 10.4c1.7 1.5 2.5 2.7 2.5 4a2.5 2.5 0 11-5 0c0-1.3.8-2.5 2.5-4z"/>',
  "rango-mapa": '<rect x="1" y="2" width="2.6" height="20" rx="1.3"/><rect x="20.4" y="2" width="2.6" height="20" rx="1.3"/><path d="M3.6 4.8h16.8M3.6 19.9h16.8"/><path d="M8.2 10.6h2.2a1.8 1.8 0 010 3.6H8.6a1.8 1.8 0 000 3.6h2.4"/><path d="M16.6 7.8l1.6 1.6-1.6 1.6-1.6-1.6z"/><path d="M15.3 14.2l2.6 2.6M17.9 14.2l-2.6 2.6"/>',
  /* Brújula distinta de `compass`, que ya existe y lo lleva «Noche de
     expedición»: aquélla es un aro con la aguja suelta, ésta tiene anilla. */
  "rango-brujula": '<ellipse cx="12" cy="3.4" rx="2.6" ry="1.3"/><path d="M10.8 4.6v1.6M13.2 4.6v1.6"/><circle cx="12" cy="14.3" r="7.6"/><path d="M15.9 10.5l-2.2 5.4-5.6 2.2 2.2-5.4z"/>',
  /* ---- La cocina, y el descanso que viene detrás (0.7.109) ----
     Los cinco los pidió Eduardo por su nombre, y cuatro son de comida porque
     el catálogo no tenía ninguno: lo único de cocina era `coffee`, así que
     «Cocinar», «Comer mejor» y «Repostería» salían las tres con la misma taza.

     Los dos de carne se dibujaron TRES veces. Las dos primeras tandas eran un
     lóbulo cerrado con el hueso pegado al lado como una raya aparte, y eso no
     es un muslo: es un espejo de mano. Lo que los salva es que la silueta sea
     UNA sola —la carne se estrecha y se vuelve hueso sin levantar el trazo— y
     que los dos no compartan postura: el muslo va en diagonal con el hueso
     largo hacia abajo, y el trozo va tumbado, más cuadrado y con el hueso
     corto a la izquierda. Hay que distinguirlos a 20 px, que es el tamaño al
     que se eligen, no al que se dibujan. */
  cama: '<path d="M2.6 20.4v-6.6a2 2 0 012-2h14.8a2 2 0 012 2v6.6"/><path d="M5.4 11.8V8.2a2 2 0 012-2h9.2a2 2 0 012 2v3.6"/><path d="M12 6.2v5.6"/><path d="M2.6 17.4h18.8"/>',
  /* Tenedor y cuchara: es el MISMO dibujo que el bloque de comer del Pomodoro,
     y lo lee de aquí (`J_DESCANSOS`, js/09d-jornada.js). Dos copias del mismo
     objeto se separan al primer retoque. */
  cubiertos: '<path d="M7 3v7a2 2 0 004 0V3M9 12v9M16.5 3C15 4 14 6.2 14 9s1 3.5 2.5 3.5V21"/>',
  /* El gorro de chef. La copa lleva TRES bultos y no una cúpula lisa: con un
     solo arco arriba se lee como una lámpara o un tarro. Y la cinta es más
     estrecha que la copa, que es lo que hace que la copa parezca hinchada. */
  chef: '<path d="M6.6 13.8A3.8 3.8 0 019 6.2 4.6 4.6 0 0115 6.2 3.8 3.8 0 0117.4 13.8Z"/><path d="M8.4 13.8v6.1a1 1 0 001 1h5.2a1 1 0 001-1v-6.1"/><path d="M8.4 17.5h7.2"/>',
  /* El reparto es el de la lámina que trajo Eduardo, y son TRES piezas y no
     una silueta: la carne cerrada por un CORTE recto, el hueso saliendo de
     ese corte, y el nudillo. Fundidas en un contorno continuo —la carne
     estrechándose hasta volverse hueso— las dos salían lupa, y en esta misma
     rejilla está `key`, que se le parecía tanto que había que mirar dos
     veces. Lo paró Eduardo: «no parecen comida».

     **El nudillo se dibuja de un trazo, con su CINTURA**, como en la lámina:
     los dos lóbulos se rodean por fuera y se juntan por delante con un arco
     cóncavo (`nudillo()`, más abajo). Hubo una versión con dos círculos
     sueltos en la punta, por miedo a que la cintura se empastara a 20 px, y
     la paró Eduardo en la primera mirada: dos bolas al final de una raya no
     son un hueso, son otra cosa. La cintura entra si los lóbulos NO se
     solapan —separados 3,7 y de radio 1,65— y el hueso es más fino que
     ellos: así queda hueco entre los dos trazos.

     Lo que separa a los dos dibujos es la POSTURA, no el tamaño. El muslo va
     en diagonal, con cuello estrecho y un solo hueso. El trozo es un
     CILINDRO echado —una elipse cortada a ras por sus dos tapas, que es lo
     que lo vuelve cilindro y no bola— con un hueso saliendo por cada tapa,
     como lo pidió Eduardo y como se ve en su foto. */
  pollo: '<path d="M7.6 12.8L9.2 7A5.9 5.9 0 1116.4 14.2L10.6 15.8Z"/><path d="M8.3 13.5L5.3 15.5A1.65 1.65 0 104.3 18.2A0.9 0.9 0 015.2 19.1A1.65 1.65 0 107.9 18.1L9.9 15.1"/>',
  carne: '<path d="M13.4 6.5A5.7 5.5 -39 006.4 12.2L10.6 17.5A5.7 5.5 -39 0017.6 11.8Z"/><path d="M16.4 10.3L19.2 8.7A1.8 1.8 0 1020.8 5.8A1.05 1.05 0 0119.9 4.7A1.8 1.8 0 1016.7 5.7L14.6 8"/><path d="M7.6 13.7L4.8 15.3A1.8 1.8 0 103.2 18.2A1.05 1.05 0 014.1 19.3A1.8 1.8 0 107.3 18.3L9.4 16"/>',
  /* La paleta. Era un caramelo de envoltorio —cuerpo con dos picos— y lo
     cambió Eduardo: puesto al lado del trozo de carne seguían siendo la misma
     silueta, un bulto en medio y dos cosas a los lados, que es el parecido
     que llevamos tres versiones persiguiendo. Una paleta no se parece a nada
     más de la rejilla: disco arriba, palo abajo.

     El remolino de dentro es lo que la separa de una lupa, y por eso no se
     puede dibujar como una espiral de verdad: con las vueltas pegadas, a
     20 px los trazos se juntan en una mancha. Son DOS semicírculos —el truco
     de siempre para dibujar una espiral con arcos— y entre el de fuera y el
     borde del disco quedan 3,4, que es el hueco que hace falta para que no se
     fundan. */
  paleta: '<circle cx="11.8" cy="8.4" r="6.4"/><path d="M11.8 8.4A0.9 0.9 0 0 1 10 8.4A2.4 2.4 0 0 1 14.8 8.4"/><path d="M11.8 14.8v6.8"/>',
  /* Dormir, la otra cara de `cama`: una nube y dos zetas. Las zetas van
     SEPARADAS de la nube y en diagonal, subiendo hacia la derecha. Pegadas al
     hombro de la nube —que es donde caen si se reparte el cuadro a ojo— la
     chica se mete dentro del bulto y se lee como un borrón. La grande no
     cabe dos veces: con tres zetas hay que encogerlas hasta que a 20 px son
     tres rayas. */
  zzz: '<path d="M4.6 19.6h7.6a2.7 2.7 0 00.2-5.4 3.9 3.9 0 00-7.3-1 2.6 2.6 0 00-.5 6.4z"/><path d="M14.2 10.4h2.8l-2.8 3h2.8"/><path d="M17.8 2.6h4.2l-4.2 5h4.2"/>',
  star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 5.9-5.3-3-5.3 3 1.2-5.9L3.4 9.3l6-.7z"/>',
  bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6l1-8z"/>',
  /* El más: añadir algo. Dos trazos y nada más — sin círculo alrededor, porque
     el hueco donde vive ya es una forma (`.mm-ic`, `.aj-ic`) y meterle otra
     dentro deja un aro apretado contra el borde. Va de 6 a 18 y no de 4 a 20
     para que pese lo mismo que los demás iconos del menú, que ninguno llega a
     tocar el marco. */
  mas: '<path d="M12 6v12M6 12h12"/>',
  /* Escudo: lo que no se pierde. Se usa junto a "Habilidad blindada" y está
     en el catálogo porque sirve igual para defensa, seguridad o constancia. */
  shield: '<path d="M12 2.5l8 3.2v5.8c0 4.6-3.3 8.7-8 10-4.7-1.3-8-5.4-8-10V5.7z"/>',
  /* Cara guiñando: el ojo izquierdo es punto y el derecho una curva cerrada.
     Es el icono de Carisma y de todo lo que sea trato con gente. */
  smile: '<circle cx="12" cy="12" r="9.2"/><path d="M8.2 14.8c.9 1.2 2.2 1.9 3.8 1.9s2.9-.7 3.8-1.9"/><path d="M9 9.6v.01"/><path d="M14.1 9.9c.5-.6 1.3-.6 1.8 0"/>',
  /* Caña de pescar: vara en diagonal, carrete, sedal recto desde la punta y
     anzuelo. Dos detalles se decidieron probándolo al tamaño real de la
     tarjeta y no a tamaño grande: el carrete va separado de la vara, porque
     encima se fundía con ella en un bulto, y el anzuelo abre hacia afuera,
     porque cerrándose hacia la vara el conjunto se leía como un triángulo. */
  rod: '<path d="M3 20.6L14.6 6"/><circle cx="7.2" cy="17.6" r="1.5"/><path d="M14.6 6v8.2"/><path d="M14.6 14.2a1.9 1.9 0 003.8 0v-.8"/>',
  /* Gafas de buceo, sin tubo: dos lentes, el puente y la cinta que rodea la
     cabeza. Sin snorkel se distinguen mejor de la careta de esnórquel. */
  goggles: '<circle cx="7.6" cy="13.4" r="3.9"/><circle cx="16.4" cy="13.4" r="3.9"/><path d="M11.5 13.4h1"/><path d="M4.2 11.2C3.1 8.6 6 6.6 12 6.6s8.9 2 7.8 4.6"/>',
  /* Llave: es el icono del tipo Compra, que existe para abrir el paso a lo
     que sigue. El anillo abajo a la izquierda y los dientes sobre la caña,
     perpendiculares a ella, que es lo que la distingue de una paleta. */
  key: '<circle cx="7.6" cy="15.4" r="4.6"/><path d="M10.9 12.1L20.5 2.5"/><path d="M15.2 7.8l2.3 2.3"/><path d="M17.9 5.1l2.3 2.3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  /* Una puerta abierta, vista un poco desde arriba. La primera version se leia
     como un edificio: tenia la hoja estrechandose por arriba y por abajo, y
     ese doble escorzo sobre un rectangulo alto es exactamente la silueta de
     una torre. Aqui la hoja es un PARALELOGRAMO —los dos lados verticales
     miden lo mismo y solo esta desplazado hacia abajo el lado cercano—, que
     es como se ve una puerta abierta en un picado suave y no se confunde con
     nada. El suelo, partido en dos trazos, es lo que remata la lectura: sin
     el, cualquier cosa vertical puede ser un mueble. */
  puerta: '<path d="M2.5 20.5h4.5"/><path d="M17.5 20.5h4"/><path d="M7 3h10.5v17.5"/><path d="M7 3l6.5 3.2v14.3L7 17.3z"/><path d="M11.9 12.6v2.2"/>',
  /* Una papelera. La tapa aparte del cuerpo y dos rayas dentro: sin ellas se
     confunde con un vaso a tamaño pequeño. */
  papelera: '<path d="M4 7h16"/><path d="M10 4h4"/><path d="M6 7l1 13a1 1 0 001 1h8a1 1 0 001-1l1-13"/><path d="M10 11v6M14 11v6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  /* De la interfaz y no de la rejilla (0.7.213): el recordatorio, escribir
     una cifra a mano y el teléfono que cumple una misión solo. */
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  campana: '<path d="M6 16v-5a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',
  lapiz: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  movil: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  bajar: '<path d="M6 9l6 6 6-6"/>',
  /* ---- Las cuatro siluetas de encargo, como icono (0.7.99) ----
     Los botones del tipo llevaban paloma, bandera, brújula y moneda: iconos
     del CONCEPTO. Eduardo los paró — «no debe venir con un icono random,
     debería venir con uno que haga alusión a la forma que ya determinamos».
     Tiene razón y es más que estética: el botón es el único sitio donde se
     aprende qué figura vas a poner en el mapa, así que dibujar otra cosa era
     enseñar el vocabulario equivocado justo donde se elige.

     Son la misma geometría del lienzo llevada a 24×24: caja de esquinas
     suaves, caja con punta, caja con las esquinas cortadas y círculo. */
  figTarea: '<rect x="3" y="6" width="18" height="12" rx="4"/>',
  figEntrega: '<path d="M3.5 6h10.5l4.5 6-4.5 6H3.5z"/>',
  figDecision: '<path d="M8.5 4h7l4.5 4.5v7L15.5 20h-7L4 15.5v-7z"/>',
  figGasto: '<circle cx="12" cy="12" r="6.5"/>',
  play: '<path d="M8 5.5l11 6.5-11 6.5z" stroke-linejoin="round"/>',
  alert: '<path d="M12 7v7M12 17.4v.2"/>',
  /* La pregunta, para el cuadro de reportar: el gancho y su punto, a trazo
     como el aviso de arriba. */
  duda: '<path d="M9 9.2a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1.1-1.3 2.1M12 17.4v.2"/>',
  /* El sobre, para «Mis reportes»: es correspondencia, no un fallo. */
  carta: '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M4.2 7.6l7.8 6 7.8-6"/>',
  /* El bicho de reportar fallos. Un escarabajo visto desde arriba: cuerpo,
     cabeza, la raya de la espalda y tres patas por lado. Dibujado a trazo como
     todos los demás —nada de relleno— para que herede el color de quien lo
     use, y con las patas separadas del cuerpo para que a 16 px no se
     empasten en una mancha. */
  bicho: '<ellipse cx="12" cy="13.5" rx="5.6" ry="6.5"/>' +
         '<path d="M12 7v13"/>' +
         '<path d="M9.4 4.6L10.8 7M14.6 4.6L13.2 7"/>' +
         '<path d="M6.4 10.5L3.4 9M6.4 13.5H3.2M6.6 16.8L3.8 18.6"/>' +
         '<path d="M17.6 10.5l3-1.5M17.6 13.5h3.2M17.4 16.8l2.8 1.8"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  settings: '<path d="M5 8h14M5 16h14"/><circle cx="9" cy="8" r="2.2"/><circle cx="15" cy="16" r="2.2"/>',
  /* Sol y luna: los dos modos de la app. Ocho rayos y no doce, porque a
     15 px los doce se empastan en una rueda gris.

     El SOL creció en la 0.7.110.1 —el disco de 4,2 a 4,7 y los rayos hasta
     10,2— porque en la rejilla se veía pequeño al lado de sus vecinos: venía
     de un interruptor de 15 px, donde un dibujo compacto es lo que se quiere,
     y ahí dentro un icono se mide contra los cuarenta y dos de al lado. El
     hueco entre el disco y los rayos se mantuvo en 0,9, que es lo que impide
     que a 15 px se fundan en una rueda.

     **La LUNA no: se agrandó igual y Eduardo la devolvió a 8,4.** Queda
     apuntado para que nadie la vuelva a subir por simetría con el sol — el
     hueco de la medialuna ya la hace pesar más de lo que mide su caja, y
     agrandada se comía a sus vecinas.

     Desde la 0.7.110 están TAMBIÉN en el catálogo de la rejilla (`ICON_LIST`),
     que es donde los pidió Eduardo. Se reutilizan y no se dibujan otra vez:
     son el mismo objeto con el mismo significado, y dos soles distintos en la
     misma app es la clase de detalle que nadie decide, solo se hereda. */
  sol: '<circle cx="12" cy="12" r="4.7"/><path d="M12 1.8v2.7M12 19.5v2.7M1.8 12h2.7M19.5 12h2.7M4.8 4.8l1.9 1.9M17.3 17.3l1.9 1.9M19.2 4.8l-1.9 1.9M6.7 17.3l-1.9 1.9"/>',
  /* La luna va con el hueco a la DERECHA, mirando al sol de al lado: al
     revés los dos iconos se dan la espalda y la pareja se lee peor. */
  luna: '<path d="M20 14.2A8.4 8.4 0 019.8 4 8.4 8.4 0 1020 14.2z"/>',
  /* El rosetón: el aro, el centro y los ocho radios de la tracería. Es el
     icono de Catedral —que se llamó Averno de la 0.7.136 a la 0.7.141—, y fue
     también su «+» hasta que Eduardo lo cambió por una losa roja. Ocho radios
     y no dieciséis: a 15 px, dieciséis se empastan. */
  roseton: '<circle cx="12" cy="12" r="9.2"/><circle cx="12" cy="12" r="3.1"/><path d="M15.10 12.00L21.20 12.00M14.19 14.19L18.51 18.51M12.00 15.10L12.00 21.20M9.81 14.19L5.49 18.51M8.90 12.00L2.80 12.00M9.81 9.81L5.49 5.49M12.00 8.90L12.00 2.80M14.19 9.81L18.51 5.49"/>',
  /* El sello de Averno (0.7.141): un círculo con un rombo dentro. Son dos de
     las tres figuras de las que está hecho el mundo entero —círculo, rombo y
     corte a 45°—, así que el icono dice el tema sin dibujar nada más. */
  sello: '<circle cx="12" cy="12" r="9.2"/><path d="M12 5.6l6.4 6.4-6.4 6.4-6.4-6.4z"/><path d="M12 10l2 2-2 2-2-2z"/>'
};

/* El orden de la rejilla no es el de cómo se fueron dibujando: los iconos van
   en SECUENCIA por lo que tienen en común —crear, estudiar, cocinar, cuerpo,
   calle, meta, chispa—, sin títulos ni cajas que los separen. Con treinta y
   nueve iconos sueltos, encontrar el de cocina era repasarlos uno a uno; en
   fila con sus vecinos, el ojo cae en la zona y ya solo elige dentro. Se
   dividió en grupos con nombre en una primera prueba y era peor: cinco cajas
   con título ocupan media pantalla y obligan a LEER para elegir un dibujo.

   Al añadir un icono se mete JUNTO A LOS SUYOS, no al final. Y quien cambie
   este orden mueve también lo que le toca de estreno a una habilidad nueva
   —salen de aquí por posición (`ICON_LIST[i % ICON_LIST.length]`)—, que no
   rompe nada: lo ya guardado se queda con el suyo. */
const ICON_LIST = [
  /* crear y contar */      "brush", "pen", "book", "camera", "music", "mic", "tel",
  /* estudiar y trabajar */ "cap", "bulb", "code", "chart", "wrench",
  /* cocina */              "chef", "cubiertos", "pollo", "carne", "paleta", "coffee",
  /* cuerpo y descanso */   "dumbbell", "pasos", "bici", "ola", "gota", "heart", "plant", "cama", "zzz", "luna", "sol",
  /* fuera de casa */       "globe", "map", "compass", "rod", "goggles",
  /* meta y premio */       "target", "flag", "trophy", "crown", "gem", "coin", "key", "shield",
  /* chispa */              "star", "bolt", "flame", "smile", "gamepad",
  /* y el bote */           "papelera"
];

const EMOJI_TO_ICON = {
  "🎨":"brush","🍳":"coffee","💪":"dumbbell","📚":"book","🎸":"music","💻":"code","🗣️":"mic","🧘":"heart",
  "✍️":"pen","📷":"camera","🎮":"gamepad","🏃":"bolt","🌱":"plant","💰":"coin","🧠":"bulb","❤️":"heart",
  "🎬":"camera","🛠️":"wrench","🌎":"globe","🎤":"mic","♟️":"crown","🏊":"target","🚴":"bolt","☕":"coffee"
};

function icon(name, size) {
  const paths = ICONS[name] || ICONS.star;
  return `<span class="ic"><svg viewBox="0 0 24 24" width="${size || 20}" height="${size || 20}">${paths}</svg></span>`;
}

/* ================= De noche o de día =================
   La app nació oscura y esa sigue siendo su cara: quien no toque nada la ve
   igual que siempre. El modo claro es para quien lo pida —una pantalla al
   lado de una ventana a mediodía es un espejo—, y por eso el valor de
   partida es "oscuro" y no lo que diga el sistema: si siguiéramos al sistema,
   media Norata cambiaría de aspecto de golpe sin que nadie lo hubiera pedido.

   Es preferencia DE ESTE DISPOSITIVO, no dato del usuario: vive en su propia
   llave de localStorage y nunca en `state`. Si viajara con la cuenta, poner
   el teléfono en claro te dejaría la computadora en claro también, y el
   teléfono se usa en la calle y la computadora de noche. Por eso mismo
   tampoco entra en los respaldos ni en la sincronía.

   Lo único que hace es poner (o quitar) la clase `claro` en <html>. De ahí
   para abajo, todo el color sale de las variables de `css/estilos.css`. */
const TEMA_LLAVE = "norata-tema";

/* ---- Los colores del usuario, en la cara que toca ----
   Cada uno de los ocho de `COLORS` tiene DOS caras, declaradas en el CSS como
   `--paleta-1` … `--paleta-8`: la de noche —pastel, para brillar sobre
   carbón— y la de día, más saturada, porque sobre papel un pastel se lava y
   deja de ser un color. El color guardado en los datos no cambia nunca, que
   es suyo; lo que cambia es con cuál de las dos se pinta.

   Tres ayudantes, tres papeles, y la diferencia importa: un relleno se ve a
   cualquier tono, pero un número escrito en amarillo luciérnaga de día da 1,47 sobre
   1 y no se lee. Escribir no es lo mismo que rellenar.

     pinta(c)       rellenar: un punto, una barra, el aro de un nodo
     tinta(c)       escribir o trazar: un número, un icono, un contorno
     velo(c, "22")  el fondo tenue de una pastilla, con su transparencia

   Los tres devuelven `var(...)` o `color-mix(...)`, nunca un color ya
   resuelto: así lo recalcula el navegador al cambiar de modo, sin tener que
   volver a dibujar la pantalla. */

/* Busca el color por POSICIÓN en la lista, no por nombre: la posición es lo
   que ata cada tono con su pareja de día. Lo que no esté en la lista —datos
   viejos, un color escrito a mano— sale tal cual y se apaña con el hundido. */
function caraDe(col) {
  const i = COLORS.indexOf(String(col).toLowerCase());
  return i === -1 ? null : `var(--paleta-${i + 1})`;
}

function pinta(col) {
  if (!col) return "var(--mint)";
  if (String(col).indexOf("var(") === 0) return col;
  return caraDe(col) || col;
}

/* Escribir con él. `--hundir` vale 0% de noche —o sea, no mezcla nada, el
   color sale exactamente como estaba— y 50% de día, que es lo que hace falta
   para que el peor de los ocho llegue a 4,65 sobre una tarjeta. Un `var(...)`
   que llegue ya hecho se devuelve intacto: eso ya es un color de la app, y
   hundirlo otra vez lo dejaría negro. */
function tinta(col) {
  if (!col) return "var(--mint)";
  if (String(col).indexOf("var(") === 0) return col;
  return `color-mix(in srgb, ${pinta(col)}, var(--tinta-fondo) var(--hundir))`;
}

/* Trazar con él: el aro de una misión, el contorno de un nodo del árbol, el
   hilo entre dos, una raya de 2 px. Un dibujo pide 3 sobre 1 y no 4,5, así
   que puede quedarse mucho más cerca del color de verdad que un texto.

   Cada uno tiene su propia versión de línea (`--paleta-N-linea`) en vez de
   hundirse todos el mismo porcentaje, y la diferencia se ve: al coral le
   sobra con un 11% y al amarillo le hace falta un 36%, así que bajarlos a
   todos lo mismo dejaba el coral color ladrillo sin ninguna necesidad. Tres
   de los ocho no se mueven nada.

   Lo que no esté en la lista se apaña con el hundido general, que es lo único
   que se puede hacer sin conocer el color de antemano. */
function trazo(col) {
  if (!col) return "var(--mint)";
  if (String(col).indexOf("var(") === 0) return col;
  const i = COLORS.indexOf(String(col).toLowerCase());
  if (i !== -1) return `var(--paleta-${i + 1}-linea)`;
  return `color-mix(in srgb, ${col}, var(--tinta-fondo) var(--hundir-trazo))`;
}

/* Las dos caras de una cosa del usuario, listas para pegar en un `style`: la
   de rellenar y la de trazar. Van juntas porque casi siempre hacen falta las
   dos en la misma tarjeta —el icono se rellena y el aro se traza— y separarlas
   era la forma segura de que una se quedara sin actualizar. */
function tonos(nombre, col) {
  return `--${nombre}:${pinta(col)};--${nombre}-l:${trazo(col)}`;
}

/* El fondo tenue de una pastilla. Antes se armaba pegándole la transparencia
   al final del hex (`col + "22"`), y eso ataba el relleno a la cara de noche
   para siempre: a un `var(...)` no se le pueden pegar dos dígitos detrás.
   Recibe esos mismos dos dígitos para no ir traduciendo a mano en cada sitio. */
function velo(col, alfa) {
  const pct = Math.round((parseInt(alfa, 16) / 255) * 100);
  return `color-mix(in srgb, ${pinta(col)} ${pct}%, transparent)`;
}

/* El relleno de una FIGURA DEL MAPA, que no es lo mismo que el velo de una
   pastilla. De noche los dos coinciden —la base es `transparent` y la fuerza
   es 1, así que sale exactamente el mismo `color-mix` de antes—; de día la
   base pasa a ser la superficie levantada y la fuerza sube, y la figura deja
   de ser un tinte del suelo para ser una pastilla opaca de su color.

   Las dos van en variables y no se deciden aquí porque el mapa se dibuja una
   vez y no se vuelve a dibujar al cambiar de modo: lo que se decida en
   JavaScript se queda con la cara del modo en que se dibujó. El porqué entero
   está junto a `--relleno-base` en `css/estilos.css`. */
function relleno(col, alfa) {
  const pct = Math.round((parseInt(alfa, 16) / 255) * 100);
  return `color-mix(in srgb, ${pinta(col)} calc(${pct}% * var(--relleno-fuerza)), var(--relleno-base))`;
}

function temaEsClaro() {
  return document.documentElement.classList.contains("claro");
}

/* El logotipo de la portada es un <img>, y a una imagen no se le puede
   cambiar el color desde el CSS: hay que cambiar de archivo. Los dos existen
   desde siempre en `marca/` y los nombres dicen de qué COLOR es el dibujo,
   no para qué fondo sirve —el claro es el que se usa sobre fondo oscuro—,
   que es justo al revés de lo que uno lee con prisa. */
function logotipoSrc() {
  const archivo = temaEsClaro() ? "logotipo-oscuro.svg" : "logotipo-claro.svg";
  /* Con `../` desde la puerta, que vive en `/login/` y no en la raíz. La ruta
     era relativa a secas y ahí resolvía a `/login/marca/…`: un 404 y el logo
     roto justo en la primera pantalla que ve alguien. No se usa una ruta
     absoluta (`/marca/…`) porque el proyecto se puede servir desde una
     subcarpeta —así se prueba en local— y ahí la absoluta se saldría del
     sitio. */
  const raiz = document.getElementById("view-summary") ? "" : "../";
  return raiz + "marca/" + archivo;
}

/* Recargar la app después de cambiar de apariencia.

   DESDE LA 0.7.194 ESTE NO ES EL CAMINO DE ELEGIR UN MUNDO: eso es
   `cambiarDeMundo` (js/10i-apariencia.js), que hace el reinicio dentro de su
   propia carga, con el aviso y la cuenta atrás en el letrero; Arcade va por
   ahí también (0.7.198). Por aquí siguen la paleta de un mundo y la
   conciliación del arranque; si alguna cambia el icono, el aviso de abajo es
   el que sale.

   En la web es `location.reload()` y nada más. En el APK, además, el icono
   de la pantalla de inicio es del mundo puesto (0.7.145), y cambiarlo pide
   reiniciar la app entera. El orden lo decidió Eduardo al probarlo en su
   teléfono (0.7.146.1), y es el que manda:

     1. Pantalla de carga, y NUNCA menos de `CAMBIO_MINIMO`: el mundo nuevo
        tiene que bajar su hoja de estilos y quedar guardado.
     2. Se recarga, y la app sale ya entera con el mundo nuevo.
     3. Un aviso que no se puede saltar, con una cuenta de 10 s; al pulsar o
        al llegar a cero se reinicia (`revisarIconoPedido`, en
        js/13-nativo.js, y el aviso es `avisarRenacer`, en
        js/10i-apariencia.js).

   La primera versión reiniciaba DENTRO del paso 1, a los 0,3 s, y el mundo se
   quedaba a medias: el cambio se veía un instante, la app se cerraba y volvía
   sin el tema. El WebView escribe `localStorage` al disco unos segundos
   DESPUÉS, así que matar el proceso tan pronto se llevaba lo recién guardado.
   Con el aviso en medio pasan segundos de sobra entre guardar y reiniciar.

   `desde` es cuándo se tapó la pantalla, para contar el mínimo desde ahí. Solo
   se espera en el APK con el complemento: en la web no hay icono que cambiar
   y el cambio de siempre ya era rápido. */
const CAMBIO_MINIMO = 2500;
const ICONO_PEDIDO_LLAVE = "norata-icono-pedido";
function recargarApp(desde) {
  /* Venir de un cambio de tema es una ENTRADA: la carga que sigue lleva el
     zoom del logo, «para que se vea apantallante el cambio» (Eduardo,
     0.7.160). La marca la lee el script de arriba de index.html. En el APK la
     app además se reinicia, y un arranque en frío ya es una entrada. */
  try { sessionStorage.setItem("norata-entrada", "1"); } catch (e) {}
  if (typeof window.norataIcono !== "function") { location.reload(); return; }
  try { localStorage.setItem(ICONO_PEDIDO_LLAVE, "1"); } catch (e) {}
  const falta = CAMBIO_MINIMO - (Date.now() - (desde || Date.now()));
  setTimeout(() => location.reload(), Math.max(0, falta));
}

/* LA ATENUACIÓN DEL CAMBIO DE MODO (0.7.177). Pasar de noche a día era un
   fogonazo: todas las variables cambian en el mismo cuadro. Eduardo pidió que
   se atenúe, en cualquier mundo.

   NO es una transición de CSS, y no puede serlo: una transición sobre una
   propiedad cuyo valor sale de una variable se queda congelada (la trampa de
   `cambiando-modo`, abajo), y aquí cambian todas. Lo que se hace es fundir DOS
   FOTOS: el navegador retrata la página como está, se cambia el modo de golpe
   —igual que siempre, con las transiciones apagadas— y la foto vieja se funde
   con la página nueva (`startViewTransition`). No depende de qué variables
   declare cada mundo, así que vale para todos sin tocar ninguno.

   Donde el navegador no sabe hacerlo hay un respaldo más simple: un velo del
   fondo de ANTES que se retira. Y no se atenúa nada cuando no se vería o
   estorbaría: con «menos movimiento», con la pestaña en segundo plano, detrás
   de una carga (ahí el cambio ya va tapado) o si el modo no cambia. */
const MODO_FUNDE = 450;
function ponerTema(cual) {
  const raiz = document.documentElement;
  const cambia = (cual === "claro") !== raiz.classList.contains("claro");
  const quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tapado = typeof cargaVisible === "function" && cargaVisible();
  if (!cambia || quieto || tapado || document.visibilityState !== "visible") { ponerTemaYa(cual); return; }

  if (typeof document.startViewTransition === "function") {
    /* La clase es lo que le da su ritmo a ESTA transición (css/estilos.css):
       así no se le cambia a ninguna otra que llegue a usar lo mismo. */
    raiz.classList.add("funde-modo");
    const soltar = () => raiz.classList.remove("funde-modo");
    let vt = null;
    try { vt = document.startViewTransition(() => ponerTemaYa(cual)); }
    catch (e) { soltar(); ponerTemaYa(cual); return; }
    /* Una transición que el navegador se salta —llegó otra encima— rechaza
       sus promesas. No es un fallo: el modo ya se cambió. */
    vt.finished.then(soltar, soltar);
    if (vt.ready) vt.ready.catch(() => {});
    if (vt.updateCallbackDone) vt.updateCallbackDone.catch(() => {});
    return;
  }

  const fondo = getComputedStyle(raiz).getPropertyValue("--bg").trim();
  if (!document.body || !fondo || typeof document.body.animate !== "function") { ponerTemaYa(cual); return; }
  const velo = document.createElement("div");
  velo.className = "velo-modo";
  velo.style.background = fondo;
  document.body.appendChild(velo);
  ponerTemaYa(cual);
  velo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MODO_FUNDE, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" });
  setTimeout(() => velo.remove(), MODO_FUNDE + 40);
}

/* El cambio en sí, de golpe. Lo llama `ponerTema`, con o sin atenuación. */
function ponerTemaYa(cual) {
  const claro = cual === "claro";
  const raiz = document.documentElement;

  /* Un instante sin transiciones, y esto NO es por estética.
     En esta app una transición sobre una propiedad cuyo valor sale de una
     variable se queda congelada: Chrome no se entera del cambio y deja el
     color clavado en el primero que vio, para siempre. Cambiar de modo
     cambia TODAS las variables de golpe, así que sin esto media app se
     quedaba de noche —medido: la tarjeta de un cuadro de diálogo seguía en
     #1d2530 con el texto ya oscuro encima, ilegible—.
     Se apagan, se cambia, se fuerza el recálculo leyendo un estilo, y se
     devuelven en el siguiente cuadro. */
  raiz.classList.add("cambiando-modo");
  raiz.classList.toggle("claro", claro);
  getComputedStyle(raiz).backgroundColor;   // obliga a recalcular ya, no luego
  /* Y se devuelven en el siguiente turno. Con requestAnimationFrame no vale:
     en una pestaña que está en segundo plano el navegador no dibuja cuadros,
     así que ese aviso no llega nunca y la app se quedaba SIN transiciones
     para siempre. Un temporizador se dispara igual aunque no se pinte.
     Da igual que tarde: el color nuevo ya entró en el recálculo de arriba,
     con las transiciones apagadas, así que no queda ninguna a medias. */
  setTimeout(() => raiz.classList.remove("cambiando-modo"), 0);
  try { localStorage.setItem(TEMA_LLAVE, claro ? "claro" : "oscuro"); } catch (e) {}
  /* La franja del navegador de arriba —y en Android la barra de estado de la
     app instalada— no la pinta el CSS: sale de esta etiqueta, y sin
     cambiarla la app clara se queda con una ceja negra encima. */
  /* Con una apariencia puesta, esos dos colores son los de la CASA y no los
     suyos: la ceja del navegador se quedaba azul encima de una app morada.
     `pintarColorDeBarra` lee el fondo ya calculado, que siempre dice la verdad
     sea cual sea la apariencia; los dos hexes de aquí son el respaldo para
     cuando ese archivo todavía no ha cargado. */
  if (typeof pintarColorDeBarra === "function") pintarColorDeBarra();
  else {
    const meta = document.querySelector('meta[name="theme-color"]');
    /* El claro es `--bg` de `html.claro` y no `#f2f4f8`, que es el fondo de los
       correos: este respaldo solo corre donde no existe `pintarColorDeBarra`
       —o sea, en la PUERTA— y ahí dejaba una ceja más clara que la página. */
    if (meta) meta.setAttribute("content", claro ? "#dcdef0" : "#10151d");
  }
  pintarTema();
  /* El modo también es parte del aspecto que la cuenta lleva apuntado por
     dispositivo (js/10i-apariencia.js, 0.7.160). */
  if (typeof apuntarAspecto === "function") apuntarAspecto();
}

function alternarTema() {
  ponerTema(temaEsClaro() ? "oscuro" : "claro");
}

/* El interruptor de sol y luna. Sale de aquí y no del HTML porque vive en
   dos sitios a la vez —la pantalla de Ajustes del teléfono y el mini menú
   del engrane en la computadora—, y dos copias escritas a mano acabarían
   diciendo cosas distintas. Por eso también va con clases y no con ids. */
/* ================= Todo interruptor se desliza =================
   Regla del motor, y es de Eduardo (0.7.154): cualquier interruptor de la app,
   de hoy o de mañana y en cualquier mundo, enseña su deslizamiento al cambiar.

   **Por qué no bastaba con una transición de CSS.** Casi todos los
   interruptores de Norata se REDIBUJAN al tocarlos (`innerHTML`): el de
   Oscuro/Claro, el del sonido, las filas de Mis módulos. El elemento que
   estaba encendido deja de existir y aparece otro ya encendido, así que no hay
   nada que el navegador pueda animar: la transición que `.mod-sw i` tenía
   escrita no se veía nunca. Y la otra mitad: una transición sobre un color
   que sale de una variable se queda congelada (ver «Trampas» en CLAUDE.md),
   que es justo lo que es el fondo de una opción encendida en cualquier mundo.

   **Cómo lo hace.** Un solo oyente en el documento, en la fase de captura
   —antes de que el `onclick` redibuje—, apunta DÓNDE estaba lo encendido.
   Un turno después busca el mismo control en el DOM nuevo y anima con la Web
   Animations API, que no depende de variables ni de que el elemento sea el
   mismo. Nadie tiene que llamar a nada al escribir un interruptor nuevo.

   Son dos figuras:

     - **Opciones** (dos o más botones en fila, uno encendido): UNA pastilla
       viaja de la vieja a la nueva. Es una copia vacía de la opción encendida
       —así que la pinta el mundo que esté puesto: un relleno, un marco de
       píxel, un recorte— y los rótulos se funden por encima.
     - **Perilla** (un interruptor de encender/apagar): la bolita sale de donde
       estaba y llega a donde está, y el carril cambia de color con ella.

   **Lo que había hasta la 0.7.159 y por qué se quitó.** No viajaba nada: la
   opción nueva se DESTAPABA con un recorte y sobre la vieja se retiraba una
   copia. A media animación eso eran dos trozos de pastilla con el hueco del
   control en medio —se veían dos opciones encendidas a la vez—, y en Averno y
   Catedral, con su curva a saltos, cuatro fotos de eso. Eduardo lo mandó en
   una captura. Si algún día vuelve a hacer falta «destapar», no es con dos
   mitades.

   **El rebote no se sale del carril.** No es una curva con sobrepaso —eso
   sacaría la pastilla por el borde del control, que es donde acaba casi
   siempre—: el canto que va delante llega y SE PARA en su sitio, y el de
   atrás sigue de largo hacia dentro y vuelve. La pastilla se estira al salir
   y se aplasta contra la pared al llegar. En una perilla sí hay sobrepaso,
   pero de tres píxeles como mucho, que es lo que le sobra a su carril.

   **El peso son tres variables, y se leen del CONTROL** (se heredan, así que
   el mundo las pone en `:root` y una pantalla puede cambiárselas a los suyos):
   `--desliza-rebote` (0 llega sin rebotar; cambia cuánto se pasa, nunca
   cuánto tarda), `--desliza-lento` (por cuánto se multiplica la duración
   base del mundo, que sale de `--dur-media` acotada entre 300 y 480 ms) y
   `--desliza-dur`, que casi nadie necesita y manda sobre las otras dos
   cuentas. El muelle llega en el primer cuarto de la duración y el resto es
   el rebote asentándose, así que una duración de un segundo no es un viaje de
   un segundo. La CURVA del mundo ya no se usa aquí: a saltos no hay rebote
   que valga.

   **Para que un interruptor nuevo entre solo**, basta con que se parezca a
   los que ya hay: su contenedor casa con `DESLIZA_GRUPOS` (o lleva
   `data-desliza`) y la opción encendida con `DESLIZA_PUESTO` (`.on` o su
   `aria-*`); una perilla, con `DESLIZA_PERILLA` (o `data-perilla`), y si la
   bolita es el `::after` de un elemento, con `DESLIZA_PERILLA_PSEUDO` (o
   `data-perilla-after`). Si un día hace falta otra forma, se añade AQUÍ, en
   una de las listas, y no con una animación suelta en su pantalla. **Y sin
   `transition` en su CSS**: se sumaría a esta y la bolita haría el viaje dos
   veces.

   Se define aquí y se enciende desde `js/11-arranque.js` y, en la puerta,
   desde `js/12-login.js`: este archivo lo cargan las dos páginas y ahí nada
   puede ejecutarse al cargar. */
const DESLIZA_GRUPOS = '[role="radiogroup"], [role="tablist"], .seg, .tema-sw, .vista-seg, .rejilla-sel, ' +
  '.jor-seg, .jor-animo, .jor-dias-fila, .jor-hf-modos, .puerta-idioma, [data-desliza]';
const DESLIZA_OPCION = 'button, [role="radio"], [role="tab"]';
const DESLIZA_PUESTO = '.on, .active, [aria-checked="true"], [aria-selected="true"], [aria-pressed="true"]';
const DESLIZA_PERILLA = '.mod-sw i, [data-perilla]';
const DESLIZA_PERILLA_PSEUDO = '.jor-sw, .jor-palanca, [data-perilla-after]';
const DESLIZA_MARCAS = [["aria-checked", "true"], ["aria-selected", "true"], ["aria-pressed", "true"]];
/* Cuántas fotos del muelle se le dan al navegador. Entre una y otra va en
   línea recta, así que con pocas el rebote sale con esquinas. */
const DESLIZA_FOTOS = 36;

/* Dónde vive un elemento, dicho de forma que sobreviva a un redibujado: el
   `id` más cercano hacia arriba y, desde ahí, el número de hijo en cada
   peldaño. El DOM nuevo tiene la misma forma que el viejo —es el mismo
   control vuelto a pintar—, así que el camino lleva al mismo sitio. */
function deslizaLlave(el) {
  const pasos = [];
  let n = el;
  while (n && n !== document.body && !n.id) {
    const p = n.parentElement;
    if (!p) return null;
    pasos.unshift(Array.prototype.indexOf.call(p.children, n));
    n = p;
  }
  return { raiz: n && n.id ? n.id : "", pasos };
}

function deslizaBuscar(llave) {
  if (!llave) return null;
  let n = llave.raiz ? document.getElementById(llave.raiz) : document.body;
  for (let i = 0; n && i < llave.pasos.length; i++) n = n.children[llave.pasos[i]];
  return n || null;
}

function deslizaOpciones(grupo) {
  return Array.prototype.filter.call(grupo.querySelectorAll(DESLIZA_OPCION),
    o => o.closest(DESLIZA_GRUPOS) === grupo && !o.hasAttribute("data-desliza-copia"));
}

/* La opción encendida de un grupo, si es UNA. Con varias a la vez no hay
   pastilla que viaje: es el selector de días del Pomodoro cuando la rutina
   está vinculada (cinco días hábiles encendidos, o los dos del fin de
   semana), y cualquier grupo donde se elija más de una cosa. Ahí el cambio
   se queda como siempre, de golpe. */
function deslizaPuesto(grupo) {
  const puestas = deslizaOpciones(grupo).filter(o => o.matches(DESLIZA_PUESTO));
  return puestas.length === 1 ? puestas[0] : null;
}

/* Un tiempo de CSS en segundos. `parseFloat` a secas lee «220ms» como 220
   segundos. */
function deslizaSegundos(texto) {
  const n = parseFloat(texto);
  if (!(n >= 0)) return NaN;
  return /ms\s*$/.test(String(texto)) ? n / 1000 : n;
}

/* El peso del movimiento de UN control. Se lee del control y no de `<html>`:
   las variables se heredan, así que el mundo pone el suyo arriba y una
   pantalla puede darle otro a sus interruptores sin tocar el motor. Con
   «menos movimiento» no hay ninguno: se devuelve null y nadie anima.

   La duración son dos números multiplicados: la base del MUNDO (sale de
   `--dur-media`, acotada entre 300 y 480 ms) por la calma del CONTROL
   (`--desliza-lento`). Los valores de la calma los eligió Eduardo probando
   en el boceto, control por control (ver `:root` en css/estilos.css). */
function deslizaRitmo(el) {
  try {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  } catch (e) {}
  const cs = getComputedStyle(el && el.isConnected ? el : document.documentElement);
  const propia = deslizaSegundos(cs.getPropertyValue("--desliza-dur"));
  const media = deslizaSegundos(cs.getPropertyValue("--dur-media"));
  let lento = parseFloat(cs.getPropertyValue("--desliza-lento"));
  if (!(lento > 0)) lento = 1;
  const ms = propia > 0 ? propia * 1000
    : Math.min(480, Math.max(300, (media >= 0 ? media : 0.22) * 1000 + 140)) * Math.min(lento, 8);
  let rebote = parseFloat(cs.getPropertyValue("--desliza-rebote"));
  if (!(rebote >= 0)) rebote = 1;
  return { duration: Math.round(ms), rebote: Math.min(rebote, 2) };
}

/* Un muelle, partido en sus dos mitades, con `t` de 0 a 1 sobre la duración
   entera:

     `llega(t)`  por dónde va el viaje, de 0 a 1. Nunca pasa de 1.
     `sobra(t)`  lo que se pasa después de llegar, de 0 a 1 en su punto más
                 alto (y un pelo negativo al volver). Quien lo usa lo
                 multiplica por los píxeles que quiera.

   **El rebote cambia CUÁNTO se pasa, no CUÁNDO llega.** La primera versión
   sacaba las dos cosas del mismo número —la amortiguación del muelle—, así
   que con menos rebote el viaje entero iba más lento: Eduardo movía la barra
   de rebote del boceto y lo que cambiaba era la velocidad. Ahora el muelle es
   siempre el mismo y el rebote solo escala `sobra`. Con rebote cero no se
   corta en seco al llegar: el viaje se mezcla con una frenada suave que
   acaba casi a la vez. */
function deslizaMuelle(rebote) {
  const z = 0.55, w = 6.5 / z, wd = w * Math.sqrt(1 - z * z);
  const pico = Math.exp(-Math.PI * z / Math.sqrt(1 - z * z));
  /* El instante en que el muelle toca el 1 por primera vez. */
  const tc = (Math.PI - Math.atan2(Math.sqrt(1 - z * z), z)) / wd;
  const muelle = t => 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
  const suave = t => { const u = Math.min(1, t / (tc * 1.1)); return u * u * (3 - 2 * u); };
  const r = Math.min(1, Math.max(0, rebote));
  return {
    llega: t => t <= 0 ? 0 : t >= 1 ? 1 : (1 - r) * suave(t) + r * (t < tc ? muelle(t) : 1),
    sobra: t => t <= tc || t >= 1 ? 0 : (muelle(t) - 1) / pico
  };
}

/* `animate` puede rechazar unos cuadros con una excepción. Un interruptor no
   puede quedarse sin funcionar por su adorno: sin animación se queda como
   estaba antes de este motor, cambiando de golpe. */
function deslizaAnimar(el, cuadros, opciones) {
  if (!el || !el.animate) return null;
  try { return el.animate(cuadros, opciones); }
  catch (e) { return null; }
}

/* La caja de un elemento en las coordenadas en las que se coloca un hijo
   `position: absolute` de su grupo. */
function deslizaCaja(grupo, r) {
  const g = grupo.getBoundingClientRect();
  return {
    x: r.left - g.left - grupo.clientLeft + grupo.scrollLeft,
    y: r.top - g.top - grupo.clientTop + grupo.scrollTop,
    w: r.width, h: r.height
  };
}

/* Una copia de una opción, puesta encima de ella sin ocupar sitio. Lleva sus
   mismas clases, así que la viste el mundo que esté puesto, y no se puede
   tocar ni leer: es un dibujo de medio segundo. `papel` dice qué parte de la
   opción es —lo recorta `css/estilos.css`—: «pastilla» es el material sin
   rótulo, «rotulo» el rótulo sin material y «apagada» la opción entera. */
function deslizaCopia(grupo, opcion, encendida, modelo, papel) {
  const c = opcion.cloneNode(true);
  c.removeAttribute("id");
  c.removeAttribute("onclick");
  c.setAttribute("data-desliza-copia", papel || "");
  c.setAttribute("aria-hidden", "true");
  c.tabIndex = -1;
  c.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
  ["on", "active"].forEach(k => {
    if (modelo.classList.contains(k)) c.classList.toggle(k, encendida);
  });
  DESLIZA_MARCAS.forEach(par => {
    if (modelo.getAttribute(par[0]) === par[1]) c.setAttribute(par[0], encendida ? "true" : "false");
  });
  const r = deslizaCaja(grupo, opcion.getBoundingClientRect());
  c.style.cssText += ";position:absolute;margin:0;box-sizing:border-box;pointer-events:none;" +
    "left:" + r.x + "px;top:" + r.y + "px;width:" + r.w + "px;height:" + r.h + "px;";
  if (getComputedStyle(grupo).position === "static") grupo.style.position = "relative";
  grupo.appendChild(c);
  return c;
}

/* Los cuadros del viaje de la pastilla, de la caja `a` a la caja `b`. Cada
   eje mueve sus dos cantos por separado: el que va delante se adelanta y se
   para en su sitio —nunca retrocede, o se despegaría de la pared—, y el de
   atrás llega después, se pasa hacia dentro y vuelve. */
function deslizaCuadros(a, b, ritmo) {
  const m = deslizaMuelle(ritmo.rebote);
  const eje = (p0, q0, p1, q1) => {
    const viaje = ((p1 + q1) - (p0 + q0)) / 2;
    const dir = Math.abs(viaje) < 1 ? 0 : (viaje > 0 ? 1 : -1);
    /* Cuánto se aplasta al llegar, en píxeles: proporcional al viaje, pero
       nunca más de un noveno de la pastilla ni de ocho píxeles: con más, el
       rótulo se sale de ella en el apretón y un viaje largo ya da un bote. */
    const tope = Math.min(Math.abs(viaje) * 0.12, (q1 - p1) * 0.11, 8) * Math.min(ritmo.rebote, 1.5);
    let delante = 0;
    return i => {
      const t = i / DESLIZA_FOTOS;
      delante = Math.max(delante, m.llega(Math.min(1, t * 1.3)));
      const atras = m.llega(t);
      const aplasta = tope * m.sobra(t);
      if (dir > 0) return [p0 + (p1 - p0) * atras + aplasta, q0 + (q1 - q0) * delante];
      if (dir < 0) return [p0 + (p1 - p0) * delante, q0 + (q1 - q0) * atras - aplasta];
      return [p0 + (p1 - p0) * atras, q0 + (q1 - q0) * atras];
    };
  };
  const ex = eje(a.x, a.x + a.w, b.x, b.x + b.w);
  const ey = eje(a.y, a.y + a.h, b.y, b.y + b.h);
  const px = n => (Math.round(n * 100) / 100) + "px";
  const cuadros = [];
  for (let i = 0; i <= DESLIZA_FOTOS; i++) {
    const x = ex(i), y = ey(i);
    cuadros.push({ left: px(x[0]), top: px(y[0]), width: px(x[1] - x[0]), height: px(y[1] - y[0]) });
  }
  /* El último se escribe a mano: el muelle llega a 0,998 y con eso la
     pastilla saltaría medio píxel al soltarla. */
  cuadros[DESLIZA_FOTOS] = { left: px(b.x), top: px(b.y), width: px(b.w), height: px(b.h) };
  return cuadros;
}

/* `desde` es de dónde sale la pastilla cuando no sale de la opción vieja: de
   donde iba la anterior, si se tocó otra vez antes de que llegara. */
function deslizaOpcion(grupo, indiceViejo, nuevo, ritmo, desde) {
  const vieja = deslizaOpciones(grupo)[indiceViejo];
  if (!vieja || vieja === nuevo) return;
  const b = deslizaCaja(grupo, nuevo.getBoundingClientRect());
  const a = desde || deslizaCaja(grupo, vieja.getBoundingClientRect());
  if (b.w < 1 || b.h < 1 || a.w < 1 || a.h < 1) return;
  if (Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1 &&
      Math.abs(a.w - b.w) < 1 && Math.abs(a.h - b.h) < 1) return;
  /* Seis piezas con el mismo reloj, de abajo arriba:
       la opción nueva de verdad, ESCONDIDA mientras dura —ya está encendida y
       su material estaría en su sitio antes de que llegue la pastilla—;
       en su lugar, una copia suya APAGADA, que se funde;
       la opción vieja de verdad, ya apagada, que APARECE fundiéndose;
       la pastilla, que viaja;
       y los dos rótulos encendidos, el viejo fundiéndose y el nuevo saliendo.

     Las dos apagadas se funden y no están de golpe por el primer y el último
     cuadro: una opción apagada puede tener material propio (las de `.seg`
     llevan su fondo) y una encendida translúcida lo SUSTITUYE, no se le pone
     encima. Con la apagada entera debajo, la pastilla salía y llegaba sobre
     un fondo que la opción de verdad no tiene, y en esos dos cuadros el tono
     daba un salto. Así el primer cuadro es idéntico a lo que había antes de
     tocar y el último a lo que queda. */
  const apagada = deslizaCopia(grupo, nuevo, false, nuevo, "apagada");
  const pastilla = deslizaCopia(grupo, nuevo, true, nuevo, "pastilla");
  pastilla.textContent = "";
  const rotuloViejo = deslizaCopia(grupo, vieja, true, nuevo, "");
  /* Dos opciones del mismo control pueden encenderse en tonos distintos —
     «Silencio» en coral, «Con sonido» en menta—: la pastilla sale del tono
     viejo. Se lee de la copia ANTES de dejarla en rótulo, que le quita el
     fondo. Son colores ya calculados, no variables: aquí sí se pueden animar. */
  const tonoViejo = getComputedStyle(rotuloViejo).backgroundColor;
  const tonoNuevo = getComputedStyle(pastilla).backgroundColor;
  /* Y el marco, por lo mismo: los tres modos del Hiperfoco se encienden cada
     uno en su color, borde incluido. */
  const marcoViejo = getComputedStyle(rotuloViejo).borderTopColor;
  const marcoNuevo = getComputedStyle(pastilla).borderTopColor;
  rotuloViejo.setAttribute("data-desliza-copia", "rotulo");
  const rotuloNuevo = deslizaCopia(grupo, nuevo, true, nuevo, "rotulo");
  const copias = [apagada, pastilla, rotuloViejo, rotuloNuevo];

  const reloj = { duration: ritmo.duration, easing: "linear", fill: "both" };
  /* La opacidad a la que vuelven es la suya, no 1: una opción con candado o
     desactivada ya va atenuada. */
  const opVieja = getComputedStyle(vieja).opacity, opApagada = getComputedStyle(apagada).opacity;
  const vivas = [
    deslizaAnimar(nuevo, { opacity: [0, 0] }, { duration: ritmo.duration, fill: "forwards" }),
    deslizaAnimar(pastilla, deslizaCuadros(a, b, ritmo), reloj),
    deslizaAnimar(rotuloViejo, [{ opacity: 1 }, { opacity: 0, offset: 0.35 }, { opacity: 0 }], reloj),
    deslizaAnimar(rotuloNuevo, [{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 1 }], reloj),
    deslizaAnimar(vieja, [{ opacity: 0 }, { opacity: opVieja, offset: 0.4 }, { opacity: opVieja }], { duration: ritmo.duration }),
    deslizaAnimar(apagada, [{ opacity: opApagada }, { opacity: 0, offset: 0.4 }, { opacity: 0 }], reloj)
  ];
  const sinTono = /^(transparent|rgba\(0, 0, 0, 0\))$/;
  if (tonoViejo !== tonoNuevo && !sinTono.test(tonoViejo) && !sinTono.test(tonoNuevo)) {
    vivas.push(deslizaAnimar(pastilla,
      [{ backgroundColor: tonoViejo }, { backgroundColor: tonoNuevo, offset: 0.5 }, { backgroundColor: tonoNuevo }], reloj));
  }
  if (marcoViejo !== marcoNuevo && !sinTono.test(marcoViejo) && !sinTono.test(marcoNuevo)) {
    vivas.push(deslizaAnimar(pastilla,
      [{ borderColor: marcoViejo }, { borderColor: marcoNuevo, offset: 0.5 }, { borderColor: marcoNuevo }], reloj));
  }
  let quitado = false;
  const quitar = () => {
    if (quitado) return;
    quitado = true;
    copias.forEach(c => c.remove());
    vivas.forEach(v => { try { if (v) v.cancel(); } catch (e) {} });
    if (grupo.__desliza && grupo.__desliza.pastilla === pastilla) grupo.__desliza = null;
  };
  grupo.__desliza = { pastilla, quitar };
  /* La opción de verdad vuelve a verse y las copias se van en la MISMA
     instrucción (`quitar` cancela y retira de una vez), y por eso la que la
     esconde se queda puesta al acabar (`fill: forwards`): si se soltara sola,
     un cuadro podría pillar los dos materiales uno encima del otro, o
     ninguno. Y además con temporizador: en una pestaña que no pinta las
     animaciones no avanzan nunca, y las copias se quedarían encima del
     control —y la opción nueva escondida— para siempre. */
  if (vivas[0] && vivas[1]) vivas[0].onfinish = quitar;
  else quitar();
  setTimeout(quitar, ritmo.duration + 250);
}

/* ---- La perilla ----
   La bolita puede ser un elemento (`.mod-sw i`) o el `::after` de otro
   (`.jor-sw`). De las dos se saca lo mismo: dónde está y de qué color son
   ella y su carril. */
function deslizaPerillaDe(control) {
  if (!control || !control.querySelector) return null;
  const el = control.querySelector(DESLIZA_PERILLA);
  if (el) return { el, pseudo: null, carril: el.parentElement };
  const con = control.matches(DESLIZA_PERILLA_PSEUDO) ? control : control.querySelector(DESLIZA_PERILLA_PSEUDO);
  return con ? { el: con, pseudo: "::after", carril: con } : null;
}

function deslizaFotoPerilla(p) {
  const cs = getComputedStyle(p.el, p.pseudo);
  const cc = getComputedStyle(p.carril);
  /* Lo que la mueve su propio `transform`: hace falta para colocar la de un
     `::after`, que no tiene caja que medir, y para deshacer lo que el
     estirón le hace a ese desplazamiento (ver `deslizaPerilla`). */
  let tx = 0, ty = 0;
  try {
    const m = new DOMMatrixReadOnly(cs.transform === "none" ? "" : cs.transform);
    tx = m.m41; ty = m.m42;
  } catch (e) {}
  let x = tx, y = ty;
  if (!p.pseudo) {
    const r = p.el.getBoundingClientRect(), g = p.carril.getBoundingClientRect();
    x = r.left - g.left; y = r.top - g.top;
  }
  return { x, y, tx, ty, fondo: cs.backgroundColor, carril: cc.backgroundColor, borde: cc.borderTopColor };
}

function deslizaPerilla(p, antes, ritmo) {
  const ahora = deslizaFotoPerilla(p);
  const dx = antes.x - ahora.x, dy = antes.y - ahora.y;
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
  const m = deslizaMuelle(ritmo.rebote);
  const largo = Math.hypot(dx, dy);
  const enX = Math.abs(dx) >= Math.abs(dy);
  const paso = 1 / DESLIZA_FOTOS;
  /* El sobrepaso, en píxeles: tres como mucho, que es lo que hay entre la
     bolita y el borde de su carril. */
  const pasa = Math.min(largo * 0.126 * Math.min(ritmo.rebote, 1.5), 3) / largo;
  const va = t => m.llega(t) + pasa * m.sobra(t);
  /* La velocidad más alta del viaje, para estirar en proporción a ella. */
  let vmax = 0;
  for (let i = 0; i <= DESLIZA_FOTOS; i++) {
    vmax = Math.max(vmax, Math.abs(va(i * paso + paso / 2) - va(i * paso - paso / 2)));
  }
  const cuadros = [];
  for (let i = 0; i <= DESLIZA_FOTOS; i++) {
    const t = i * paso;
    const s = va(t);
    const v = vmax ? Math.abs(va(t + paso / 2) - va(t - paso / 2)) / vmax : 0;
    const estira = 1 + 0.22 * v, encoge = 1 - 0.08 * v;
    const sx = enX ? estira : encoge, sy = enX ? encoge : estira;
    /* `translate` y `scale` sueltos, y no `transform`: la perilla ya usa
       `transform` para su sitio, y animarlo se lo pisaría durante el viaje.
       Pero `scale` se aplica DESPUÉS de ese `transform`, así que también
       estira su desplazamiento: una bolita puesta a 17 px se iría a 20. Se
       le resta aquí. */
    const x = (1 - s) * dx - (sx - 1) * ahora.tx;
    const y = (1 - s) * dy - (sy - 1) * ahora.ty;
    cuadros.push({
      translate: (Math.round(x * 100) / 100) + "px " + (Math.round(y * 100) / 100) + "px",
      scale: (Math.round(sx * 1000) / 1000) + " " + (Math.round(sy * 1000) / 1000)
    });
  }
  cuadros[DESLIZA_FOTOS] = { translate: "0px 0px", scale: "1 1" };
  const reloj = { duration: ritmo.duration, easing: "linear" };
  if (p.pseudo) reloj.pseudoElement = p.pseudo;
  deslizaAnimar(p.el, cuadros, reloj);
  /* Los colores cambian con ella y no de golpe. Son valores ya calculados,
     no variables, así que no se quedan congelados. */
  const tono = { duration: Math.round(ritmo.duration * 0.55), easing: "ease-out" };
  if (antes.fondo !== ahora.fondo) {
    deslizaAnimar(p.el, { backgroundColor: [antes.fondo, ahora.fondo] },
      p.pseudo ? Object.assign({ pseudoElement: p.pseudo }, tono) : tono);
  }
  if (antes.carril !== ahora.carril || antes.borde !== ahora.borde) {
    deslizaAnimar(p.carril, { backgroundColor: [antes.carril, ahora.carril], borderColor: [antes.borde, ahora.borde] }, tono);
  }
}

/* ================= EL TURNO: lo que sale solo, en fila (0.7.204) =================

   Eduardo abrió la app y la celebración de subir de nivel salió DENTRO de la
   carga: la escena aleja y apaga la app de detrás justo cuando el zoom la
   está enseñando por el hueco del logo, y las dos animaciones se pelearon
   («parpadeó mil veces»). Su regla, y no admite matices: «no me debe de salir
   jamás una animación pegada a tus cortinillas, mándalas a cola y que se
   reproduzcan al final». Y lo mismo entre ellas: una pantalla de nivel y el
   aviso de una versión nueva no salen a la vez.

   Había ya cuatro esperas sueltas, cada una preguntando por su cuenta si la
   carga seguía puesta (`cuandoNadaTape`, `cuandoEsteLista`, la ventana de
   vuelta, el aniversario), y las celebraciones no preguntaban nada. Esto es
   UNA fila para todas:

     - nada sale mientras haya una carga, la portada o la app fuera de la
       vista;
     - nada sale encima de otra escena o ventana que se abrió sola: espera a
       que se cierre;
     - entre la carga —o la escena de antes— y lo siguiente pasa `TURNO_PAUSA`:
       primero se ve la app, luego llega lo demás. Pegado a la carga se leía
       como parte de ella.

   Si no hay nada delante y la carga se fue hace rato, `enTurno` lo hace en el
   acto: marcar una misión sigue celebrándose al instante.

   `ligera` es para lo que no interrumpe (la tarjeta de 2,2 s de `celebrate`):
   solo espera a la carga, no a que se cierre otra ventana.
   `clave` evita la fila doble: lo nuevo con la misma clave sustituye a lo que
   esperaba.

   Al añadir algo que se abra SOLO —una escena, una ventana, un aviso—, pasa
   por aquí, y si es una capa nueva su selector va en `TURNO_ESCENAS`. Las
   cargas van en `--piso-carga`, el piso más alto: nada de esto las tapa. */
const TURNO_PAUSA = 1000;
const TURNO_ESCENAS = "#ncel.show, #ncel.entrando, #scel.show, #scel.entrando, #celebrate.show, " +
  "#hito, #aniv, #tuto.show, #modal.show, #vuelta.show, #region, #view-onboarding.active";
const turnoCola = [];
let turnoReloj = 0, turnoLibreDesde = 0, turnoMarca = Date.now();
function turnoTapado(ligera) {
  if (typeof cargaVisible === "function" && cargaVisible()) return true;
  if (document.getElementById("portada")) return true;
  if (document.visibilityState !== "visible") return true;
  if (ligera) return false;
  return !!document.querySelector(TURNO_ESCENAS);
}
function enTurno(hacer, opciones) {
  const o = opciones || {};
  if (o.clave) {
    for (let i = turnoCola.length - 1; i >= 0; i--) if (turnoCola[i].clave === o.clave) turnoCola.splice(i, 1);
  }
  if (!turnoCola.length && !turnoTapado(o.ligera) && Date.now() - turnoMarca >= TURNO_PAUSA) {
    hacer();
    return;
  }
  turnoCola.push({ hacer: hacer, ligera: !!o.ligera, clave: o.clave || null });
  turnoBombear();
}
function turnoBombear() {
  clearTimeout(turnoReloj);
  if (!turnoCola.length) return;
  const sig = turnoCola[0], ahora = Date.now();
  /* Dos ligeras seguidas tampoco se pisan: la segunda espera a que la
     tarjeta de la primera se vaya. */
  const tapado = turnoTapado(sig.ligera) || (sig.ligera && !!document.querySelector("#celebrate.show"));
  if (tapado) turnoLibreDesde = 0;
  else if (!turnoLibreDesde) turnoLibreDesde = Math.max(ahora, turnoMarca);
  if (!tapado && ahora - turnoLibreDesde >= TURNO_PAUSA) {
    turnoCola.shift();
    turnoLibreDesde = 0;
    try { sig.hacer(); } catch (e) { /* una que falla no atasca a las demás */ }
  }
  if (turnoCola.length) turnoReloj = setTimeout(turnoBombear, 200);
}
/* Cuándo se movió la carga por última vez, para que lo que llegue justo
   después de que se quite también guarde la pausa. Lo enciende
   `11-arranque.js`; sin él la pausa se cuenta desde que cargó la página. */
function instalarTurno() {
  const carga = document.getElementById("carga");
  if (!carga || typeof MutationObserver !== "function") return;
  new MutationObserver(() => { turnoMarca = Date.now(); })
    .observe(carga, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", () => { turnoMarca = Date.now(); });
}

function instalarDesliza() {
  if (window.__deslizaPuesto) return;
  window.__deslizaPuesto = true;
  document.addEventListener("click", ev => {
    const t = ev.target && ev.target.closest ? ev.target : null;
    if (!t) return;
    if (!deslizaRitmo()) return;
    /* Se mira en cuanto el DOM cambia, y EN EL MISMO TURNO: un
       `MutationObserver` avisa justo al terminar el `onclick` que redibujó,
       antes de que el navegador pinte. Con un temporizador —lo que había— se
       pintaba un cuadro entero con el control ya en su estado final, y
       después la pastilla volvía a salir de la opción vieja: eso era el
       parpadeo al cambiar (Eduardo, sobre el boceto). El observador no se
       corta con `stopPropagation`, que es lo que hacen las ventanas, y
       también caza el cambio que llega tras una espera corta (guardar, pedir
       algo). Los temporizadores se quedan de respaldo. La primera mirada que
       encuentre el control cambiado anima, y las demás no hacen nada. */
    const luego = mirar => {
      let hecho = false, mo = null;
      const soltar = () => { if (mo) { mo.disconnect(); mo = null; } };
      const una = () => { if (!hecho && mirar()) { hecho = true; soltar(); } };
      try {
        mo = new MutationObserver(una);
        mo.observe(document.body, { childList: true, subtree: true, attributes: true,
          attributeFilter: ["class", "aria-checked", "aria-selected", "aria-pressed"] });
      } catch (e) { mo = null; }
      setTimeout(una, 0);
      setTimeout(una, 90);
      setTimeout(() => { una(); soltar(); }, 400);
    };

    /* ---- Una perilla: el control que se tocó tiene una dentro ---- */
    const control = t.closest("button, [role='switch'], label");
    const perilla = deslizaPerillaDe(control);
    if (perilla) {
      const antes = deslizaFotoPerilla(perilla);
      const ritmo = deslizaRitmo(perilla.carril);
      const llave = deslizaLlave(control);
      luego(() => {
        const p2 = deslizaPerillaDe(deslizaBuscar(llave));
        if (!p2) return false;
        const ahora = deslizaFotoPerilla(p2);
        if (Math.abs(antes.x - ahora.x) < 1 && Math.abs(antes.y - ahora.y) < 1) return false;
        deslizaPerilla(p2, antes, ritmo);
        return true;
      });
      return;
    }

    /* ---- Opciones: se tocó una que no era la encendida ---- */
    const opcion = t.closest(DESLIZA_OPCION);
    const grupo = opcion && opcion.closest(DESLIZA_GRUPOS);
    if (!grupo) return;
    const vieja = deslizaPuesto(grupo);
    if (!vieja || vieja === opcion) return;
    const iVieja = deslizaOpciones(grupo).indexOf(vieja);
    const llave = deslizaLlave(grupo);
    const ritmo = deslizaRitmo(grupo);
    /* Si se toca otra vez antes de que la pastilla llegue, la siguiente sale
       de donde va esta y no de la opción: tocar deprisa no da saltos. */
    let desde = null;
    if (grupo.__desliza && grupo.__desliza.pastilla.isConnected) {
      desde = deslizaCaja(grupo, grupo.__desliza.pastilla.getBoundingClientRect());
    }
    luego(() => {
      const g2 = deslizaBuscar(llave);
      if (!g2 || !g2.matches || !g2.matches(DESLIZA_GRUPOS)) return false;
      const nuevo = deslizaPuesto(g2);
      if (!nuevo) return false;
      if (deslizaOpciones(g2).indexOf(nuevo) === iVieja) return false;
      if (g2.__desliza) g2.__desliza.quitar();
      deslizaOpcion(g2, iVieja, nuevo, ritmo, desde);
      return true;
    });
  }, true);
}

function temaSwitchHTML() {
  const claro = temaEsClaro();
  const op = (valor, nombre, ico, activo) => `
    <button type="button" class="ts-op${activo ? " on" : ""}" role="radio"
      aria-checked="${activo}" onclick="ponerTema('${valor}')">
      ${icon(ico, 15)}<span>${nombre}</span>
    </button>`;
  return `
    <div class="tema-fila">
      <span class="tema-tit">${tx("Aspecto")}</span>
      <div class="tema-sw" role="radiogroup" aria-label="${escapeAttr(tx("Aspecto de la app"))}">
        ${op("oscuro", tx("Oscuro"), "luna", !claro)}
        ${op("claro", tx("Claro"), "sol", claro)}
      </div>
    </div>`;
}

/* Al cambiar de modo, los interruptores que estén puestos tienen que quedar
   marcados donde toca. Se vuelven a dibujar en vez de manosear clases uno a
   uno: así solo hay una descripción de cómo se ve el control, la de arriba. */
function pintarTema() {
  document.querySelectorAll(".tema-hueco").forEach(h => { h.innerHTML = temaSwitchHTML(); });
  // Y el logotipo de la portada, que es una imagen y no se recolorea sola
  document.querySelectorAll(".portada-logo").forEach(img => { img.src = logotipoSrc(); });
}

/* ================= Modelo y persistencia ================= */

/* ================= Talentos: los tres tipos =================
   Antes el tipo no era un campo: se deducía de dos banderas sueltas, `mini`
   e `instant`. Cuatro combinaciones posibles para tres tipos con nombre, y
   un interruptor de "Asegurado al pagar" que se podía marcar dentro de un
   mini-talento y que al guardar se descartaba sin decir nada.

   Ahora es un campo con tres valores, así que la cuarta combinación deja de
   ser escribible. Los tres responden a la misma pregunta —qué hace falta
   para que sea tuyo— y por eso se distinguen sin memorizarlos:

     compra  dinero              y existe para abrir el paso a lo que sigue
     hito    una acción puntual  y se cierra en sí mismo
     meta    tiempo sostenido    y avanza por etapas

   La diferencia entre compra e hito no es la etiqueta: una compra PIDE
   importe porque es una llave que se paga, y un hito NO lo admite porque
   lo que registra es que lo hiciste, no lo que gastaste.

   La figura de cada tipo vive aquí y no repartida por el dibujo: el radio
   se usa en cuatro sitios distintos (dónde nace una línea, dónde muere,
   cuánto mide el nodo y dónde cae su etiqueta) y tenerlo en un solo lugar
   es lo que impide que se desincronicen. */
const TIPOS = {
  compra: {
    nombre: "Compra",
    sub: "Una llave: la pagas y te abre el paso a lo que sigue. Equipo, licencias, cursos.",
    icono: "key",
    pideImporte: true,
    llevaPlan: false,
    /* El circulo pequeno: una compra es la pieza mas menuda del mapa, la
       llave que abre el paso y se resuelve aparte. Una llave literal seria
       mas narrativa pero rompe la retícula de nodos, que necesita figuras
       con un radio predecible en cada rumbo. */
    forma: "circulo",
    glifo: "○",
    radio: 17,
    tecla: "E"
  },
  hito: {
    nombre: "Hito",
    sub: "Una acción puntual que se cierra en sí misma: publicar un dibujo, dar una clase de prueba.",
    icono: "flag",
    pideImporte: false,
    llevaPlan: false,
    // El hexagono: un hito es un logro cerrado, con peso propio en el camino
    forma: "hexagono",
    glifo: "⬡",
    radio: 26,
    tecla: "Q"
  },
  meta: {
    nombre: "Meta",
    sub: "Algo que sostienes en el tiempo. Avanza por etapas, y el plazo es opcional.",
    icono: "target",
    pideImporte: false,
    llevaPlan: true,
    forma: "rombo",
    glifo: "◇",
    radio: 23,
    tecla: "W"
  },
  /* ---- Acumular (0.7.145) ----
     El único tipo que avanza con una CIFRA y no con pasos: pesos ahorrados,
     kilómetros, libros, horas. «Ahorrar $15,000» no son etapas, y una compra
     es un pago único, no un ahorro. Lo eligió Eduardo de entre tres propuestas
     porque es el que de verdad no se parecía a ninguno. El triángulo es un
     montón que sube. */
  acumular: {
    nombre: "Acumular",
    sub: "Una cifra que crece hasta un objetivo: pesos ahorrados, kilómetros, libros, horas.",
    icono: "chart",
    pideImporte: false,
    llevaPlan: false,
    forma: "triangulo",
    glifo: "△",
    radio: 27,
    tecla: "R"
  }
};

/* ---- Las insignias (0.7.156) ----
   Toda insignia que la app dé por un logro se dibuja con UNA figura de los
   nodos de Ramas y UN símbolo dentro, y nada más. Lo pidió Eduardo al ver la
   medalla de la 1.0 (cinta, «1.0» y una β diminuta): «que sea solo el símbolo,
   y que use una forma de algún logro del módulo de talentos», para que sea el
   lenguaje de los logros que vengan. La figura dice qué CLASE de logro es, con
   el mismo significado que en el árbol:

     hito      hexágono   algo que pasó una vez y se cierra
     meta      rombo      algo que sostuviste en el tiempo
     acumular  triángulo  algo que fue sumando
     compra    círculo    una llave

   Dos contornos —el aro y el relleno de dentro— y el símbolo en la letra de la
   app, nunca en la del mundo: en Arcade y Averno una letra suelta no se lee.
   Los colores son de quien la pinta (`--ins-tono`, `--ins-fondo`,
   `--ins-tinta`, ver `.insignia` en css/estilos.css). */
function insigniaSVG(tipo, simbolo, clase) {
  const forma = (TIPOS[tipo] || TIPOS.hito).forma;
  const fig = (r) => {
    if (forma === "circulo") return (k) => `<circle class="${k}" cx="32" cy="32" r="${r}"/>`;
    let v;
    if (forma === "rombo") v = [[32, 32 - r], [32 + r, 32], [32, 32 + r], [32 - r, 32]];
    else if (forma === "triangulo") v = [[32, 36 - r * 1.15], [32 + r, 36 + r * .58], [32 - r, 36 + r * .58]];
    else v = [0, 1, 2, 3, 4, 5].map((i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [32 + r * Math.cos(a), 32 + r * Math.sin(a)]; });
    return (k) => `<polygon class="${k}" points="${v.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ")}"/>`;
  };
  const [rAro, rDentro, y] = forma === "triangulo" ? [30, 20, 47] : forma === "rombo" ? [30, 20, 41] : [29, 21, 41];
  return `<svg class="insignia${clase ? " " + clase : ""}" viewBox="0 0 64 64" aria-hidden="true">
    ${fig(rAro)("aro")}${fig(rDentro)("dentro")}
    <text x="32" y="${y}" text-anchor="middle" class="simbolo">${escapeHtml(simbolo)}</text>
  </svg>`;
}

/* Las unidades de lo que se acumula. «dinero» se escribe con la moneda del
   ajuste; las demás, con su palabra. */
const UNIDADES = ["dinero", "km", "libros", "horas", "veces"];
function cantidadNodo(p, v) {
  const u = UNIDADES.includes(p.unidad) ? p.unidad : "dinero";
  if (u === "dinero") return money(v || 0);
  return `${Number(v || 0).toLocaleString(IDIOMA === "en" ? "en-US" : "es-MX")} ${tx(u)}`;
}

function tipoDe(p) { return TIPOS[p.tipo] ? p.tipo : "meta"; }
function metaDe(p) { return TIPOS[tipoDe(p)]; }

/* Traduce las banderas viejas y las borra. Se llama al cargar, así que un
   tablero guardado con la versión anterior se convierte solo la primera vez
   que se abre y ya nunca vuelve a pasar por aquí. */
function migrarTipoTalento(p) {
  if (!TIPOS[p.tipo]) {
    p.tipo = p.mini ? "hito" : (p.instant ? "compra" : "meta");
    /* El avance viejo era un porcentaje puesto a ojo y el nuevo se cuenta
       por etapas, así que no hay forma honesta de traducirlo. Pero tampoco
       se tira en silencio: quien tenía una meta al 45% vería el medidor
       caer a cero sin explicación. Queda escrito en su historial. */
    if (p.tipo === "meta" && p.progress > 0 && p.status === "active") {
      p.history = p.history || [];
      p.history.unshift({
        date: todayKey(), at: stamp(),
        event: `Avance anterior: ${Math.round(p.progress)}%. Ahora el avance se cuenta por etapas — añádelas para volver a medirlo.`
      });
    }
  }
  delete p.mini;
  delete p.instant;
  delete p.progress;

  /* Un requisito suelto se convierte en una lista de uno. El modo arranca
     en "todos" porque con un solo requisito las dos lecturas coinciden, y
     así lo que ya existía no cambia de comportamiento al migrar. */
  if (!Array.isArray(p.requiere)) {
    p.requiere = p.requiresId ? [p.requiresId] : [];
  }
  if (p.modo !== "cualquiera") p.modo = "todos";
  delete p.requiresId;
}

/* El proyecto pasó a llamarse Norata, pero las llaves de almacenamiento
   conservan el nombre viejo a propósito: renombrarlas dejaría huérfano el
   progreso de quien ya venía usando la app. El nombre visible y el nombre
   interno no tienen por qué coincidir. */
/* Las colecciones que forman el progreso. Se declaran aquí arriba y no junto
   a lo que las usa porque `load()` las necesita, y `load()` corre en cuanto
   este archivo se ejecuta: declararlas después las deja fuera de alcance en
   ese instante y la app no arranca.
   Añadir una colección nueva al estado obliga a sumarla aquí, o quedará
   fuera de la detección de borrados y de la fusión entre dispositivos. */
const COLECCIONES = ["skills", "missions", "perks", "projects", "cajas", "tableros"];
const DIAS_DE_TUMBA = 120;
let idsVivos = null;

const STORE_KEY = "mainquest-v1";

/* ================= Versión del formato de datos =================
   Hasta aquí `load()` normalizaba lo que llegara y listo. Eso basta mientras
   todos los dispositivos corran la misma versión de la app, que es lo que pasa
   cuando el único usuario eres tú. En cuanto haya cuentas dejará de ser
   cierto: alguien tendrá el teléfono sin actualizar y abrirá datos escritos
   por una versión más nueva. Sin un número que lo delate, la app vieja los
   leería a medias, guardaría encima y borraría lo que no entiende, callando.

   La regla va en un solo sentido: los datos VIEJOS se suben de escalón; los
   datos NUEVOS no se tocan, y mucho menos se escriben. */

const SCHEMA = 3;

/* ================= Talentos y Proyectos, una sola estructura (v3) =================
   Desde la 0.7.145 todo lo que antes era un talento o un encargo es un NODO,
   y todos viven en `perks`. Lo que distingue un talento de un proyecto ya no
   es la colección sino la CLASE DE SU RAMA (`ui.ramaClase[nombre]`): una rama
   de talento crece —lo logrado es tuyo para siempre— y una de proyecto se
   entrega. Lo pidió Eduardo: una sola estructura, con las reglas de Talentos.

   La mudanza es DETERMINISTA a propósito: cada encargo conserva su id, y dos
   dispositivos que mudan por su cuenta llegan exactamente al mismo resultado.
   Si no, al sincronizarse se duplicaría todo. Y es IDEMPOTENTE: un encargo
   cuyo id ya está en `perks` no se vuelve a mudar, así que puede correr en la
   migración, al cargar y al fusionar sin pisarse.

   Lo que se conserva, y por qué:
     · el XP y el dinero ya ganados: lo terminado entra como logrado, sin
       volver a pagar nada;
     · lo empezado no amanece bloqueado: un encargo con etapas hechas entra
       «en curso», que es un estado que ignora los candados;
     · pausado y descartado siguen siendo lo que eran (`pausa`, `soltado`);
     · la vista (lista o mapa) y el orden de las ramas.
   Un proyecto que se llamaba igual que una rama de talentos se renombra a
   «Nombre (proyecto)»: dos ramas no pueden compartir nombre, porque todo lo
   de la pantalla —plegar, girar, el encuadre— va por nombre. */
const TIPO_DE_ENCARGO = { tarea: "meta", entrega: "hito", decision: "hito", gasto: "compra" };
function mudarProyectos(d) {
  const prs = d && Array.isArray(d.projects) ? d.projects : [];
  if (!d) return d;
  d.ui = d.ui && typeof d.ui === "object" ? d.ui : {};
  const clase = d.ui.ramaClase = (d.ui.ramaClase && typeof d.ui.ramaClase === "object") ? d.ui.ramaClase : {};
  const vista = d.ui.ramaVista = (d.ui.ramaVista && typeof d.ui.ramaVista === "object") ? d.ui.ramaVista : {};
  const ordenP = Array.isArray(d.ui.ramasProyectos) ? d.ui.ramasProyectos : [];
  if (!prs.length && !ordenP.length) return d;
  d.perks = Array.isArray(d.perks) ? d.perks : [];

  const deTalento = new Set();
  d.perks.forEach(p => { const b = (p && p.branch) || "General"; if (clase[b] !== "proyecto") deTalento.add(b); });
  (Array.isArray(d.ui.ramasTalentos) ? d.ui.ramasTalentos : []).forEach(b => { if (clase[b] !== "proyecto") deTalento.add(b); });
  const renombre = {};
  const nombreDe = viejo => {
    if (renombre[viejo]) return renombre[viejo];
    let n = viejo;
    if (deTalento.has(n)) {
      n = viejo + " (proyecto)";
      for (let k = 2; deTalento.has(n); k++) n = viejo + " (proyecto " + k + ")";
    }
    renombre[viejo] = n;
    clase[n] = "proyecto";
    return n;
  };

  const ids = new Set(d.perks.map(p => p && p.id));
  prs.forEach(pr => {
    if (!pr || !pr.id) return;
    const b = nombreDe(pr.branch || "General");
    if (ids.has(pr.id)) return;
    const steps = Array.isArray(pr.steps) ? pr.steps : [];
    const p = {
      id: pr.id, name: pr.name, branch: b, desc: pr.desc || "",
      icon: pr.icon, color: pr.color,
      tipo: TIPO_DE_ENCARGO[pr.tipo] || "meta",
      cost: 0, investedTotal: 0, planDays: 0,
      steps, skillId: pr.skillId || null, xpReward: Number(pr.xpReward) || 0,
      requiere: Array.isArray(pr.requiere) ? pr.requiere : [],
      modo: pr.modo === "cualquiera" ? "cualquiera" : "todos",
      status: null, startDate: null, endDate: null,
      completedAt: pr.completedAt || null,
      createdAt: pr.createdAt || null,
      lastActivity: pr.lastActivity || null,
      history: Array.isArray(pr.history) ? pr.history : []
    };
    if (typeof pr.x === "number") p.x = pr.x;
    if (typeof pr.y === "number") p.y = pr.y;
    if (pr.status === "done") p.status = "completed";
    else if (steps.some(s => s && s.done)) { p.status = "active"; p.startDate = pr.createdAt || null; }
    if (pr.status === "paused") p.pausa = true;
    if (pr.status === "dropped") p.soltado = true;
    d.perks.push(p);
    ids.add(p.id);
  });

  /* Las ramas de proyecto, detrás de las de talento y en su orden de siempre.
     También las vacías, que solo existían en esa lista. */
  const nombresP = ordenP.map(nombreDe);
  const ordenT = Array.isArray(d.ui.ramasTalentos) ? d.ui.ramasTalentos : [];
  d.ui.ramasTalentos = [...ordenT, ...nombresP.filter(n => !ordenT.includes(n))];
  const enMapa = (d.ui.mapaProyectos && typeof d.ui.mapaProyectos === "object") ? d.ui.mapaProyectos : {};
  Object.keys(renombre).forEach(v => {
    if (!vista[renombre[v]]) vista[renombre[v]] = enMapa[v] ? "mapa" : "lista";
  });
  d.projects = [];
  d.ui.ramasProyectos = [];
  return d;
}

/* Cada entrada sube un escalón: `MIGRACIONES[n]` convierte datos de la
   versión n a la n+1. */
const MIGRACIONES = {
  /* v1 -> v2. Las misiones guardaban un NÚMERO por día: "hoy, 3 veces". Un
     número no se puede fusionar. Si el teléfono dice 3 y la computadora dice
     2, no hay forma de saber si son los mismos tres registros vistos dos
     veces —y entonces son 3— o cinco distintos —y entonces son 5—. Con el
     dato que hay, cualquier respuesta es una adivinanza.

     Ahora cada registro es una marca con identidad propia, así que juntar
     dos dispositivos es juntar dos conjuntos: lo que está en los dos se
     cuenta una vez, lo que está en uno solo se suma, y da igual el orden en
     que se fusionen o cuántas veces se repita.

     Las marcas que nacen aquí llevan un id DERIVADO de la fecha y la
     posición, no uno al azar: los dos dispositivos migran los mismos datos
     por su cuenta y tienen que llegar al mismo id, o al sincronizarse se
     duplicaría todo el historial de misiones. */
  1(d) {
    (d.missions || []).forEach(m => {
      if (!m.log || typeof m.log !== "object") { m.log = {}; return; }
      Object.keys(m.log).forEach(k => {
        if (Array.isArray(m.log[k])) return;
        const cuantas = Math.max(0, Math.floor(Number(m.log[k]) || 0));
        if (!cuantas) { delete m.log[k]; return; }
        m.log[k] = Array.from({ length: cuantas }, (_, i) => "v1." + k + "." + i);
      });
    });
    return d;
  },
  /* v2 -> v3. Talentos y Proyectos pasan a ser una sola estructura: ver
     `mudarProyectos` arriba. */
  2(d) { return mudarProyectos(d); }
};

/* Mientras esté puesto, la app mira pero no escribe. Es la única defensa
   real contra estropear datos que no entiende. */
let modoSoloLectura = false;

/* El ejemplo es un PREVISUALIZADOR, no una carga: mientras está puesto, la
   app se puede tocar entera pero no escribe ni sube nada, y al salir todo
   vuelve exactamente a como estaba. Ver `verElEjemplo` en 09-inicio.js.

   Vive aquí y no allí por dos motivos. El de forma: quien lo lee es
   `guardarLocal`, cuatrocientas líneas más abajo, y una bandera declarada en
   un archivo que se carga después daría un error de zona muerta el día que
   algo guarde antes de tiempo. Y el de fondo: **este es el sitio donde están
   los candados del guardado**, y tenerlos juntos es lo que hace que se vean.
   Un tercer candado escondido en otro archivo es el que un día no se mira.

   El candado está en `guardarLocal` y en `syncTouch`/`syncRun`, o sea en el
   disco y en el servidor, y no en cada botón. Es a propósito: el ejemplo deja
   cumplir misiones, mover talentos y abrir cajas —eso es lo que hay que poder
   previsualizar—, así que taparlo acción por acción sería una lista que se
   queda corta a la primera pantalla nueva. Se corta donde sale, que son dos
   puertas y están las dos aquí al lado. */
let modoEjemplo = false;

function migrar(data) {
  // Lo que no lleva número es de antes de que existiera el número: es v1
  const v = Number(data && data.schemaVersion) || 1;

  if (v > SCHEMA) {
    /* Bajar de versión sería inventarse qué tirar. Mejor no tocar nada y
       decirlo. */
    modoSoloLectura = true;
    return data;
  }

  for (let n = v; n < SCHEMA; n++) {
    const paso = MIGRACIONES[n];
    if (paso) data = paso(data) || data;
  }
  data.schemaVersion = SCHEMA;
  return data;
}

const MAX_LEVEL = 10;
const COLORS = ["#5fe0b0","#f5d76e","#ff8a70","#b7a2ea","#6fc3e8","#8fd18a","#f0a5c0","#9aa7b8"];
/* ================= El dinero =================

   Todo importe de la app —lo que cuesta un talento, lo que llevas invertido,
   lo que dice el informe— pasa por `money()`, y money() escribe SIEMPRE el
   código de la moneda: «$1,890 MXN» y no «$1,890». El motivo es el mismo por
   el que los precios del plan lo llevan desde 0.7.x: el signo $ lo usan
   media docena de países, y quien lea «$1,890» en dólares creerá que se
   gastó treinta mil pesos.

   La moneda vive en un solo sitio, `state.settings.moneda`, y arranca en MXN
   —que es la que hay que tener sí o sí—. Para añadir una, se pone aquí su
   línea y su tipo de cambio de referencia, y no hay que tocar nada más.

   ---- Y sí convierte, desde 0.7.75 ----

   Hasta aquí decía que cambiar de moneda NO convertía nada: los importes se
   quedaban como estaban y solo cambiaba el código con el que se leían. El
   argumento era bueno —convertir de verdad exigiría saber a qué cambio estaba
   cada compra el día que se hizo, y eso ni se guarda ni se puede
   reconstruir— pero la conclusión estaba mal, y se ve pensando en quién toca
   este ajuste: alguien que se mudó, o que siempre pensó en dólares y llevaba
   la app en pesos porque no había otra. Para esa persona, un talento que
   costó $1,890 pasando a decir «$1,890 USD» no es un dato conservado con
   honestidad, es un dato falso — treinta mil pesos donde había mil
   ochocientos.

   Así que se convierte, **una sola vez y en el momento del cambio**, con las
   tres condiciones que hacen que la aproximación sea defendible:

   1. **Se avisa de que es una aproximación** y se enseña el tipo de cambio
      antes de tocar nada. No es un ajuste que se cambia sin querer.
   2. **El tipo de cambio se puede corregir a mano.** El de la tabla es de
      referencia y envejece; quien sepa el suyo lo escribe.
   3. **Antes de convertir se guarda una copia entera**, con la máquina de
      copias que ya existía para los conflictos de sincronía. Si la conversión
      sale mal, se restaura desde Ajustes.

   Lo que NO se convierte, y hay que saberlo:

   - **El historial de un talento.** «Inversión de $1,890 MXN — plan de 90
     días iniciado» es texto, ya escrito, y es un registro de lo que pasó ese
     día: reescribirlo sería falsear el diario. Se queda con la moneda que
     tenía, que además es la correcta para esa fecha.
   - **Los precios del plan.** Los cobra Stripe y son precios de verdad, no
     una conversión: $69 MXN al mes no son «lo que salga de dividir». Viven
     en `js/10d-plan.js` y no pasan por aquí. */
const MONEDAS = {
  MXN: { codigo: "MXN", nombre: "Peso mexicano",        enIngles: "Mexican peso", locale: "es-MX" },
  USD: { codigo: "USD", nombre: "Dólar estadounidense", enIngles: "US dollar",    locale: "en-US" },
  EUR: { codigo: "EUR", nombre: "Euro",                 enIngles: "Euro",         locale: "es-ES" }
};
const MONEDA_POR_DEFECTO = "MXN";

/* ---- Los tipos de cambio de referencia ----
   Cuánto vale UNA unidad de cada moneda en pesos mexicanos. El peso es la
   base porque es la moneda de casa y la de por defecto, no porque tenga nada
   de especial: pasar de euros a dólares se hace en dos saltos por aquí en
   medio, y con importes de tres o cuatro cifras el redondeo del rodeo no se
   ve.

   **Esto es la RED DE ABAJO, no la fuente.** El cambio de verdad lo pide la
   app al abrir el selector de moneda (`traerCambioDelServidor` en
   `js/09c-region.js`, que habla con la función `cambio` de Supabase). Esta
   tabla es lo que se usa cuando esa llamada no llega: sin red, con la función
   sin desplegar, o con el proveedor de divisas caído.

   No se pide al arrancar y nunca se pedirá: la app se sirve de su propia copia
   y no habla con la red al abrirse (ver CLAUDE.md, «Cómo llega la app»). Se
   pide en el único instante en que el número importa, que es cuando alguien
   está mirando la pantalla de cambiar de moneda.

   **Y estos números hay que subirlos de vez en cuando aunque exista la
   función**, porque son lo que ve quien no tiene red. La primera versión de
   esta tabla decía 18,5 y 21,8 a ojo, y los dos proveedores consultados daban
   17,0 y 19,7: un 9% y un 11% de error metido para siempre en los importes de
   quien convirtiera. Se comprueban contra `open.er-api.com` o
   `api.frankfurter.dev` antes de escribirlos, nunca de memoria.

   Al subirlos, cambiar también la fecha en DOS sitios: aquí y en su línea del
   diccionario inglés (`js/00b-textos-en.js`), o la app en inglés dirá la
   fecha en español dentro de una frase inglesa. */
const CAMBIO_EN_PESOS = { MXN: 1, USD: 17.0, EUR: 19.72 };
const CAMBIO_FECHA = tx("3 de septiembre de 2026");

/* Cuántas unidades de `a` vale una de `de`. Es lo que se enseña en la
   pantalla y lo que se puede corregir a mano. */
function tipoDeCambio(de, a) {
  const d = CAMBIO_EN_PESOS[de], h = CAMBIO_EN_PESOS[a];
  if (!d || !h) return 1;
  return d / h;
}

/* ---- La conversión ----
   Toca DOS campos y solo dos: lo que costó un talento y lo que llevas puesto
   en él. Se buscó el resto —misiones, habilidades, proyectos, los informes—
   y no hay más dinero guardado en ninguna parte: los informes suman estos
   mismos dos campos al vuelo, así que se arreglan solos.

   Se redondea a entero porque toda la app pinta los importes sin decimales
   (`maximumFractionDigits: 0`): dejar 103.78 guardado y enseñar 104 haría que
   una suma de diez talentos no cuadrara con la suma de lo que se ve. Y el
   mínimo es 1 y no 0 para lo que costó: un talento de 15 pesos convertido a
   euros da 0.69, y un talento comprado que pase a costar cero deja de
   distinguirse de uno gratis —que es otra cosa, y la app la trata distinto—.

   Devuelve cuántos importes tocó, que es lo que la pantalla dice después. */
function convertirImportes(tasa) {
  if (!(tasa > 0) || tasa === 1) return 0;
  let n = 0;
  (state.perks || []).forEach(p => {
    if (p.cost > 0) { p.cost = Math.max(1, Math.round(p.cost * tasa)); n++; }
    if (p.investedTotal > 0) { p.investedTotal = Math.max(1, Math.round(p.investedTotal * tasa)); n++; }
  });
  return n;
}

/* ================= La exigencia =================
   Cuánto aguanta una habilidad sin práctica antes de empezar a bajar, y a qué
   ritmo baja. Es lo que la pregunta 2 del asistente llama "qué tan exigente lo
   quieres".

   Vivía repartida en tres sitios y por eso la respuesta se perdía: el
   asistente tenía sus tres pares de números, el formulario tenía otro par
   escrito a mano (7 y 10) y el catálogo un tercero. Quien elegía "Tranquilo"
   y creaba una habilidad al día siguiente se la encontraba en "Equilibrado"
   sin que nada se lo dijera, y no había forma de ver qué había elegido ni de
   cambiarlo. Ahora es un ajuste, y estos son los únicos números que existen.

   Sigue siendo el VALOR POR DEFECTO y no una ley: cada habilidad guarda los
   suyos y se pueden afinar una por una desde su formulario. Cambiar el ajuste
   no toca lo que ya existe salvo que se pida expresamente. */
const EXIGENCIAS = {
  suave: { id: "suave", nombre: "Tranquilo",   grace: 14, decay: 5, icono: "ritmo1",
           dicho: "14 días de gracia. Para empezar sin presión." },
  medio: { id: "medio", nombre: "Equilibrado", grace: 7,  decay: 10, icono: "ritmo2",
           dicho: "7 días de gracia. El punto medio recomendado." },
  duro:  { id: "duro",  nombre: "Exigente",    grace: 3,  decay: 18, icono: "ritmo3",
           dicho: "3 días de gracia. Si fallas, se nota rápido." }
};
const EXIGENCIA_POR_DEFECTO = "medio";

/* Como `monedaActual`: tolera un ajuste corrupto o de una versión más nueva
   antes que romper la pantalla, y cae al punto medio. */
function exigenciaActual() {
  const e = state && state.settings && state.settings.exigencia;
  return EXIGENCIAS[e] || EXIGENCIAS[EXIGENCIA_POR_DEFECTO];
}

/* ================= Cómo se le habla a quien usa la app =================
   El español pone género en sitios donde el inglés no pone nada, y Norata
   estaba escrita esquivándolos uno a uno. Se nota leyendo los comentarios que
   ya había: el saludo de madrugada dice que «trasnochador» le pone género a
   quien lee «y una "a" detrás no lo arregla, lo alarga», así que a esa hora se
   usa el nombre. Esquivar funciona, pero cuesta: cada frase nueva hay que
   escribirla dos veces —una y la que no se pudo usar— y quedan rincones donde
   no hay salida, como los rangos, que son OFICIOS y en español los oficios
   tienen dos formas.

   Lo pidió Eduardo con la bienvenida larga: preguntarlo una vez y usarlo.

   ---- Y en 0.7.110 cambió lo que significa "x" ----

   Hasta entonces "x" era la forma en -e —Rastreadore, Exploradore— y el
   párrafo de arriba daba los rangos como el rincón sin salida. Ya no lo son:
   **los cinco rangos se renombraron a palabras que no marcan** (Andante,
   Vigía, Guía, Líder, Navegante), así que el rincón se cerró por el otro lado.

   La regla que dejó Eduardo, y que vale para toda frase nueva: **el neutro no
   se inventa con una letra, se consigue eligiendo palabras que ya no marcan.**
   La app ya lo hacía sin decirlo —«Te damos la bienvenida» en vez de
   «Bienvenido», el saludo de madrugada que usa el nombre— y ahora es la única
   manera. La forma en -e no se usa en ninguna parte y no se va a volver a usar.

   Tres valores, y el tercero YA NO ES UNA TERCERA FORMA sino la ausencia de
   las otras dos:
     "m"  masculino     «Bienvenido de vuelta»
     "f"  femenino      «Bienvenida de vuelta»
     "x"  sin marcar    «Te damos la bienvenida»   ← el de quien no contestó

   Y **"x" sigue siendo lo que hay cuando no se ha contestado**, no el
   masculino. Quien no pasó por la bienvenida no ha dicho nada, y suponerle un
   género es exactamente lo que este ajuste existe para no hacer. Por eso la
   pregunta solo enseña DOS opciones (`OB_GENEROS`) y Ajustes lleva un botón
   para volver aquí: el neutro no es una casilla que se elige, es el suelo.

   Dónde muerde: `gen(m, f, x)` deja la `x` opcional y sin ella devuelve la
   masculina. Eso está bien para una palabra que ya vale para todos —ahí las
   tres son la misma— pero es un fallo silencioso si la frase SÍ marca y nadie
   escribió el rodeo. Al escribir un `gen()` nuevo, la tercera se piensa. */
const GENEROS = ["m", "f", "x"];
const GENERO_POR_DEFECTO = "x";

function generoActual() {
  const g = state && state.settings && state.settings.genero;
  return GENEROS.indexOf(g) >= 0 ? g : GENERO_POR_DEFECTO;
}

/* Las tres formas de una palabra, en el orden en que se leen. `x` es opcional
   y cae en la masculina cuando no hay forma neutra que valga la pena inventar
   —hay palabras que ya son iguales para todos, y ahí las tres son la misma—.

   **Solo manda en español.** El inglés no marca género en el sustantivo, así
   que allí la variante no existe y lo que se devuelve es la palabra base, que
   es la que está en el diccionario: sin esto, «Rastreadora» se buscaría como
   clave, no la encontraría y se quedaría en español dentro de una app en
   inglés. Es el mismo motivo por el que el catálogo de habilidades se busca
   siempre por el nombre en español (ver `buildFromOnboarding`). */
function gen(m, f, x) {
  if (typeof idiomaActual === "function" && idiomaActual() !== "es") return m;
  const g = generoActual();
  if (g === "f") return f;
  if (g === "x") return x === undefined ? m : x;
  return m;
}

/* El nombre de un rango, con la forma que toca. Vive aquí y no en la tabla de
   rangos porque lo leen cinco pantallas —la insignia, la tarjeta del Resumen,
   la celebración de subir de nivel, el cielo de Mi expedición y el
   escaparate—, y con cinco copias del mismo ternario, la que se queda atrás
   es la que un día llama Rastreador a quien pidió Rastreadora.

   Un rango de MUNDO no tiene formas: sus nombres son propios de ese mundo
   —Semilla, Bit, Norte— y `rangosVigentes()` los pisa junto con las variantes,
   así que aquí no hay nada que elegir y se devuelve el suyo. */
function nombreDeRango(r) {
  if (!r || !r.nombre) return "";
  /* El `tx()` va FUERA y envuelve al ternario, no dentro de cada rama: en
     español devuelve lo que le llega tal cual —que es ya la forma elegida— y
     en inglés `gen()` ya ha devuelto la palabra base, que es la clave del
     diccionario. Una sola línea y ningún idioma se queda a medias. */
  return tx(gen(r.nombre, r.nombreF || r.nombre, r.nombreX || r.nombre));
}

/* ---- La bienvenida va primero, y se dice en los cinco carteles ----
   Lo pidió Eduardo: la bienvenida deja configuradas de una vez las
   habilidades, la misión diaria y la primera rama, y quien la salta se pone a
   crear cosas sueltas sin haber elegido ni el ritmo con el que bajan sus
   habilidades. Eran tres preguntas y desde 0.7.93 son seis: también deciden
   cómo se le habla, cuánto tiempo real hay al día y dónde se le suele caer, y
   las tres cosas cambian lo que se crea (ver `ramaAMedida`, js/09-inicio.js). Así que mientras siga sin contestarse, el botón de menta de
   CUALQUIER módulo vacío es el cuestionario y lo del módulo baja a `btn-soft`.

   Es una recomendación y no una puerta cerrada: quien no quiera asistentes
   sigue teniendo su botón al lado, en el mismo cartel y a un toque. */
function bienvenidaPendiente() {
  return !(state && state.settings && state.settings.bienvenida);
}

/* La clase del botón PROPIO de cada cartel —crear una misión, ver el
   catálogo—: de menta cuando ya no hay nada que recomendar, y tenue mientras
   la bienvenida siga por contestar. Va en un ayudante y no repetido cinco
   veces porque el día que esto cambie tiene que cambiar en los cinco a la vez;
   con cinco ternarios sueltos, uno se queda atrás y esa pantalla acaba con dos
   botones de menta, que es no recomendar nada. */
function claseAccionPropia() {
  return bienvenidaPendiente() ? "btn btn-soft" : "btn btn-primary";
}

/* El botón del cuestionario, para pegarlo el PRIMERO en un cartel vacío.

   Devuelve cadena vacía cuando ya se contestó, y eso importa para la cuenta de
   alturas: `.empty .stack` reserva en escritorio el alto del cartel más largo
   —46 + 48 + 20 + dos huecos— para que la burbuja y el título caigan a la
   misma altura en las cinco pantallas. Dos botones caben en esa reserva; tres
   se salen y descuadran las cinco. Por eso ningún cartel gana un botón: el
   suyo se queda donde está y solo cambia de peso. */
function bloqueBienvenida() {
  if (!bienvenidaPendiente()) return "";
  return `<button class="btn btn-primary" onclick="startOnboarding()">${tx("Armar mi tablero en 6 preguntas")}</button>`;
}

/* Los formateadores se guardan al vuelo: construir un Intl.NumberFormat es
   caro, y el informe llama a money() decenas de veces por dibujo. */
const _fmtMoneda = {};
function formateadorMoneda(cod) {
  if (!_fmtMoneda[cod]) {
    const m = MONEDAS[cod] || MONEDAS[MONEDA_POR_DEFECTO];
    _fmtMoneda[cod] = new Intl.NumberFormat(m.locale, {
      style: "currency", currency: m.codigo, maximumFractionDigits: 0
    });
  }
  return _fmtMoneda[cod];
}

/* La moneda de ahora. Tolera un ajuste corrupto o de una versión más nueva:
   antes que romper la pantalla del dinero, se cae a pesos. */
function monedaActual() {
  const c = state && state.settings && state.settings.moneda;
  return MONEDAS[c] ? c : MONEDA_POR_DEFECTO;
}

/* Este bloque vive ARRIBA de `let state = load()` y no junto a `load()`, y no
   es colocación: un `const` no se iza. Declarado debajo, la primera llamada a
   `load()` —la de esa misma línea— lo encuentra en zona muerta, revienta, y
   `state` se queda sin declarar: la app no arranca y la consola habla de
   `state`, no de esto. Lo cazó la prueba, no la vista. */
/* ================= La puerta de los datos que vienen de fuera (0.7.139) =================

   Los datos de la app entran por TRES sitios y dos de ellos no son tuyos: un
   respaldo que alguien te pasó (`importData`, js/09-inicio.js) y lo que baja
   de la sincronía (js/10-sincronia.js). Hasta aquí `importData` comprobaba
   dos cosas —que `skills` fuera un array y que la versión no viniera del
   futuro— y lo demás entraba tal cual.

   **Por qué eso era un agujero y no una imprudencia teórica.** Medido de
   punta a punta: un respaldo con
   `missions[0].color = '#fff" onmouseover="…"'` entra, y al abrir Misiones
   ese atributo se sale de su comilla y el código corre. Desde ahí lee
   `mainquest-sync-v1`, que lleva dentro el `access_token` y el
   `refresh_token` de la sesión. La CSP corta la salida por `fetch`, por `img`
   y por `sendBeacon` —comprobado, «Refused to connect»— pero no mira la
   NAVEGACIÓN, así que un `location.href` a otro dominio se lleva lo robado.

   Los campos que escribe una persona no tenían nada: 16 campos por 3 cargas
   en 8 pantallas dieron CERO. `escapeHtml`, `escapeAttr` y `enJS` están bien
   puestos donde hay texto de alguien. Los que fallaban son los que el código
   da por «de máquina» y por eso no escapa —`id`, `color`—, y un respaldo los
   trae todos igual que los otros.

   ---- Por qué se valida por CARÁCTER y no por forma ----

   La tentación es pedir formas: el id contra `/^[a-z0-9]{6,24}$/`, el color
   contra `/^#[0-9a-f]{6}$/`. No se hace, y el motivo es que **una validación
   demasiado estricta corrompe datos reales, que es peor que el agujero**: los
   `id` no salen todos de `uid()` —hay módulos que se llaman `tree`, tableros
   de fábrica, refs con dos puntos dentro— y un `#fff` de tres cifras es tan
   válido como uno de seis. Cada regla de forma es una apuesta sobre datos que
   no he visto.

   Un carácter, en cambio, no es una apuesta: ningún valor de máquina legítimo
   lleva `< > " ' \` ni una barra invertida, porque son justo los que rompen
   un atributo o una cadena de JavaScript. Quitarlos de un valor bueno es SIEMPRE
   una operación vacía — y eso se comprueba, que es lo que hace la prueba de
   esta versión: un estado realista entra y sale idéntico byte por byte.

   ---- Lo que NO se toca, y es la mitad importante ----

   El texto que escribe una persona se queda tal cual: una misión puede
   llamarse `Rock'n'roll` o `Leer "Dune"`, y esos caminos ya escapan bien. La
   lista `CAMPOS_LIBRES` son los nombres de campo; `MAPAS_LIBRES` son los dos
   sitios donde el texto libre vive como VALOR de una clave de máquina —los
   tableros renombrados y los nombres propios del Hiperfoco—, que por nombre
   de campo no se pueden reconocer.

   **Al añadir un campo que alguien escriba, va en una de las dos listas.** Se
   eligió que lo de fuera sea la excepción y no al revés a propósito: si se
   olvida uno, se le caen las comillas y se ve; con la lista invertida, lo que
   se olvida queda abierto y no se ve nunca. */
const CAMPOS_LIBRES = new Set([
  "name", "nombre", "nombreF", "nombreX", "desc", "descripcion", "note", "nota",
  "event", "evento", "branch", "category", "categoria", "ancla", "apodo",
  "titulo", "texto", "label", "motivo", "comentario", "res", "acomodo", "saludo"
]);
const MAPAS_LIBRES = new Set(["ui.nombresTablero", "jornada.cfg.hfNombres"]);
/* Los que rompen un atributo o una cadena, y nada más. El `&` no está: no
   rompe nada y `escapeHtml` ya lo trata. */
const SIN_ROMPER = /[<>"'`\\\u0000-\u001f\u007f]/g;

function sanearEstado(data, ruta, prof) {
  if (!data || typeof data !== "object") return data;
  if (prof > 12) return data;              // un respaldo no anida doce niveles
  if (MAPAS_LIBRES.has(ruta)) return data; // texto libre bajo clave de máquina
  const enLista = Array.isArray(data);
  for (const k of Object.keys(data)) {
    const v = data[k];
    if (typeof v === "string") {
      if (!CAMPOS_LIBRES.has(k)) {
        const limpio = v.replace(SIN_ROMPER, "");
        if (limpio !== v) data[k] = limpio;
      }
    } else if (v && typeof v === "object") {
      /* La ruta no cuenta los índices: `ui.nombresTablero` es el mismo sitio
         esté donde esté, y un array por medio no cambia de qué se trata. */
      sanearEstado(v, enLista ? ruta : (ruta ? ruta + "." + k : k), prof + 1);
    }
  }
  return data;
}


let state = load();
let currentSkillId = null;
let editingSkillId = null;
let currentPerkId = null;
let editingPerkId = null;
let currentProjectId = null;
let editingProjectId = null;
let activeCategory = "Todas";
let selectedQuickXp = 40;   // la práctica moderada, valor medio de PRACTICAS
let activeMainView = "summary";
let lastDetailPct = 0;
/* El anillo del día en Misiones recuerda dónde estaba para poder viajar
   hasta el valor nuevo en vez de aparecer ya puesto. Empieza en null y no en
   cero para distinguir "todavía no se ha pintado nunca" —donde sí queremos
   el barrido desde cero, que da la sensación de que el día arranca— de "es
   un repintado" —donde se parte de lo que había. */
let lastMisionPct = null;

function load() {
  let data = { skills: [], perks: [], projects: [] };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) data = JSON.parse(raw);
  } catch (e) { /* datos corruptos: empezar de cero */ }
  /* Antes de mirar nada más: de qué versión vienen. Si son más nuevos que
     esta app, `migrar` enciende el modo solo lectura y a partir de ahí lo que
     sigue se hace en memoria sin llegar nunca al disco. */
  data = migrar(data);
  /* Y aquí, que es la ÚNICA puerta por la que los datos llegan a memoria: lo
     del disco al abrir, lo de un respaldo importado (`state = load()`) y lo
     que baja de la sincronía (otro `state = load()`). Un solo sitio en vez de
     los doscientos donde se pinta. */
  data = sanearEstado(data, "", 0);
  if (!Array.isArray(data.skills)) data.skills = [];
  if (!Array.isArray(data.perks)) data.perks = [];
  if (!Array.isArray(data.projects)) data.projects = [];
  if (!Array.isArray(data.missions)) data.missions = [];
  if (!Array.isArray(data.cajas)) data.cajas = [];
  /* Los tableros que el usuario se inventa en Misiones. Los tres de siempre
     —hoy, la semana, las terminadas— no viven aquí: no se pueden borrar ni
     renombrar, así que no son datos, son la pantalla. */
  if (!Array.isArray(data.tableros)) data.tableros = [];
  if (!data.borrados || typeof data.borrados !== "object") data.borrados = {};
  if (!data.settings) data.settings = {};
  /* Sin ajuste guardado, pesos. No se adivina por la zona horaria del
     dispositivo: alguien de vacaciones en Madrid no cambia de moneda, y un
     importe que cambia de código solo lo lee como que la app perdió sus
     datos. */
  if (!MONEDAS[data.settings.moneda]) data.settings.moneda = MONEDA_POR_DEFECTO;
  /* El idioma, con la misma regla que la moneda y por el mismo motivo: no se
     adivina por el navegador. Alguien con el teléfono en inglés y la app en
     español la tiene así porque la eligió, y un respaldo que se abre en otro
     dispositivo no debería cambiar de idioma solo. Quien no ha elegido nunca lo
     elige en la primera pantalla (ver `js/09c-region.js`).

     `IDIOMA_POR_DEFECTO` sale de `js/00-idioma.js`, que carga antes que este
     archivo. Se comprueba que exista porque este mismo archivo lo carga
     también la puerta, y ahí conviene no dar nada por hecho. */
  if (typeof IDIOMAS !== "undefined" && !IDIOMAS[data.settings.idioma])
    data.settings.idioma = (typeof IDIOMA !== "undefined") ? IDIOMA : IDIOMA_POR_DEFECTO;
  /* Si ya se contestó la pantalla de idioma y moneda (`js/09c-region.js`).
     Quien YA tiene datos no la ve nunca: eligió español y pesos por omisión el
     día que empezó, y sacarle una pantalla de bienvenida a alguien con seis
     meses de progreso dentro no es darle una opción nueva, es hacerle pensar
     que la app se reinició.

     Se mira si hay algo dentro y no `schemaVersion` ni una fecha: es la única
     señal que no depende de por dónde entró esta persona. Un perfil vacío de
     verdad —recién creado, o recién borrado desde la zona de peligro— sí la
     ve, y en los dos casos es lo correcto. */
  if (data.settings.regionLista === undefined) {
    data.settings.regionLista = (data.skills.length + data.perks.length +
      data.projects.length + data.missions.length) > 0;
  }
  /* Igual que la moneda: un valor que no existe —de una versión más nueva o
     de un respaldo editado a mano— cae al punto medio en vez de dejar sin
     valores por defecto a la siguiente habilidad que se cree. */
  if (!EXIGENCIAS[data.settings.exigencia]) data.settings.exigencia = EXIGENCIA_POR_DEFECTO;
  /* Y lo mismo con el género, salvo que aquí no hay punto medio al que caer:
     un valor que no reconocemos se BORRA, y `generoActual()` devuelve el
     neutro. Escribirle "m" a alguien porque su ajuste llegó corrupto sería
     suponerle un género, que es justo lo que este ajuste existe para no
     hacer. */
  if (data.settings.genero && GENEROS.indexOf(data.settings.genero) < 0) delete data.settings.genero;
  /* Quien ya tiene la app montada no necesita que le recomienden montarla.
     La bienvenida marca `settings.bienvenida` al terminar, pero eso solo
     existe desde la 0.7.84: sin esta línea, cualquiera con meses de tablero
     vería "Armar mi tablero" en menta el día que vaciara un
     módulo, y encima el cuestionario le añadiría ramas encima de las suyas.
     Se mira si hay ALGO creado, no cuánto: un solo dato ya prueba que esa
     persona pasó de la pantalla de bienvenida por su cuenta. */
  if (!data.settings.bienvenida &&
      (data.skills.length || data.missions.length || data.perks.length || data.projects.length)) {
    data.settings.bienvenida = "previa";
  }
  /* El día en que empezaste, para el aniversario (js/05b-aniversario.js). No
     se guardaba en ningún sitio: se siembra UNA vez con lo más viejo que haya
     en la cuenta, y si no hay nada, con hoy. Después no se mueve aunque se
     borre lo más viejo — un aniversario que cambia de fecha no es un
     aniversario. */
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.settings.inicio || "")) {
    const viejo = typeof anivInicioDeDatos === "function" ? anivInicioDeDatos(data) : null;
    data.settings.inicio = viejo || todayKey();
  }
  /* Y lo mismo con la presentación de un módulo, por el mismo motivo y con el
     mismo criterio: quien ya tiene talentos dentro lleva meses usándolos, y al
     entrar a Talentos le saldría una tarjeta explicándole qué es un talento.
     Se mira si hay ALGO dentro, que es la misma pregunta que decide si el
     módulo está abierto (`moduloConCosas`, js/04-misiones.js).

     Solo se siembra la primera vez —cuando la llave no existe—; a partir de ahí
     manda lo que la persona haya visto de verdad. */
  data.ui = data.ui || {};
  if (!data.ui.modulosPresentados) {
    data.ui.modulosPresentados = [];
    if (data.perks.length) data.ui.modulosPresentados.push("tree");
    if (data.projects.length) data.ui.modulosPresentados.push("projects");
  }
  if (!data.settings.timezone) {
    try { data.settings.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; }
    catch (e) { data.settings.timezone = "UTC"; }
  }
  /* El caramelo de la 0.7.110 se volvió paleta en la 0.7.110.3. Vivió un día,
     pero un icono que ya no existe no falla a gritos: `icon()` cae en la
     estrella y quien lo hubiera elegido vería otra cosa sin saber por qué. */
  [data.missions, data.perks, data.skills, data.projects].forEach(lista =>
    (lista || []).forEach(x => { if (x && x.icon === "caramelo") x.icon = "paleta"; }));

  const tablerosVivos = new Set(data.tableros.map(t => t && t.id));
  data.missions.forEach((m, i) => {
    if (!m.color) m.color = COLORS[i % COLORS.length];
    if (!m.icon) m.icon = ICON_LIST[(i * 6 + 14) % ICON_LIST.length];
    if (!m.cadence) m.cadence = "daily";
    if (!m.log) m.log = {};
    /* Una misión apartada en un tablero que ya no existe —borrado en otro
       dispositivo— se quedaría escondida para siempre: no sale en ninguna
       columna y no hay forma de llegar a ella. Vuelve al ciclo normal. */
    if (m.tablero && m.tablero !== "semana" && !tablerosVivos.has(m.tablero)) {
      delete m.tablero;
      delete m.pospuesta;
    }
  });
  data.projects.forEach((p, i) => {
    if (!p.color) p.color = COLORS[i % COLORS.length];
    if (!p.icon) p.icon = ICON_LIST[(i * 4 + 1) % ICON_LIST.length];
    if (!Array.isArray(p.steps)) p.steps = [];
    if (!p.status) p.status = "active";
    /* ---- El encargo como nodo del mapa ----
       Un encargo y un talento se parecen tanto que el lienzo puede dibujar
       los dos; lo unico que le faltaba al encargo era de que depende y donde
       esta puesto. Los campos nacen aqui y no en el formulario porque los
       encargos de antes tambien tienen que poder entrar al mapa.

       `mod` es la etiqueta que dice de que modulo es este nodo, y existe por
       una razon concreta: el lienzo recibe objetos sueltos (desde un
       arrastre, desde un menu, desde deshacer) y necesita saber en que
       coleccion buscarlos y con que regla leer su estado — un talento esta
       hecho con "completed" y un encargo con "done". */
    p.mod = "proyectos";
    if (!Array.isArray(p.requiere)) p.requiere = [];
    if (p.modo !== "cualquiera") p.modo = "todos";
    /* Si espera o no es del ENCARGO y no de cada flecha (Eduardo, 27 ago
       2026): una flecha siempre dice "esto va despues de aquello", y este
       interruptor dice si ademas hay que esperar. Apagado por defecto: el
       mapa ordena, no encierra. */
    p.espera = p.espera === true;
    if (!p.status) p.status = "active";
  });
  data.skills.forEach((s, i) => {
    if (!s.color) s.color = COLORS[i % COLORS.length];
    if (!s.icon) s.icon = EMOJI_TO_ICON[s.emoji] || ICON_LIST[i % ICON_LIST.length];
    /* El historial se da por hecho en media app (`s.log.unshift`, `for (const
       e of s.log)`), así que una habilidad sin él tumba la pantalla entera.
       No pasa con datos nacidos aquí, pero sí con un respaldo editado a mano
       o venido de otro sitio — y de eso va a haber más, no menos. Y un XP que
       no sea número es peor que un fallo: se propaga como NaN sin avisar. */
    if (!Array.isArray(s.log)) s.log = [];
    if (typeof s.xp !== "number" || !isFinite(s.xp)) s.xp = 0;
  });
  /* Si todavía queda algún encargo en la colección vieja —un respaldo de antes
     importado, lo que baje de un dispositivo sin actualizar—, se muda aquí.
     Es la misma función que la migración y no hace nada si no hay nada que
     mudar. */
  mudarProyectos(data);
  data.ui.ramaClase = (data.ui.ramaClase && typeof data.ui.ramaClase === "object") ? data.ui.ramaClase : {};
  data.ui.ramaVista = (data.ui.ramaVista && typeof data.ui.ramaVista === "object") ? data.ui.ramaVista : {};
  const idsDeTalento = new Set(data.perks.map(p => p.id));
  data.cajas.forEach(c => {
    if (!Array.isArray(c.perkIds)) c.perkIds = [];
    c.perkIds = c.perkIds.filter(id => idsDeTalento.has(id));
    /* Una caja dejó de ser un archivador para ser un GRUPO, y un grupo es un
       nodo más del mapa: tiene nombre propio, sitio propio y conexiones
       propias. Lo que se guarda aquí es lo que el usuario decidió a mano; lo
       que hereda de sus miembros se recalcula en cada dibujo (R5). */
    if (!Array.isArray(c.requiere)) c.requiere = [];
    if (c.modo !== "cualquiera") c.modo = "todos";
    if (!c.pos || typeof c.pos !== "object") c.pos = {};
  });
  data.cajas = data.cajas.filter(c => c.perkIds.length);
  /* Una conexión que apunta a algo que ya no existe deja al nodo bloqueado
     sin causa visible, así que al cargar se barren las que quedaron sueltas
     —de una caja que se vació, de un talento borrado en otro dispositivo—.
     Vale tanto para los talentos como para las cajas: desde que las dos
     cosas se conectan, las dos pueden quedarse colgando. */
  const idsDeCaja = new Set(data.cajas.map(c => c.id));
  const vivo = id => idsDeTalento.has(id) || idsDeCaja.has(id);
  data.cajas.forEach(c => {
    c.requiere = c.requiere.filter(id => vivo(id) && id !== c.id);
  });
  data.perks.forEach((p, i) => {
    if (!p.icon) p.icon = ICON_LIST[(i * 5 + 3) % ICON_LIST.length];
    if (!p.color) p.color = COLORS[(i * 3 + 2) % COLORS.length];
    migrarTipoTalento(p);
    if (!Array.isArray(p.steps)) p.steps = [];
    // Después de migrar: así también se limpia el requisito único de antes
    p.requiere = p.requiere.filter(id => vivo(id) && id !== p.id);
  });
  /* El punto de partida para detectar borrados: lo que hay justo ahora. Se
     fija aquí y no en `save()` porque `load()` también corre al adoptar algo
     de la sincronía, y ahí el conjunto de ids cambia de golpe sin que nadie
     haya borrado nada. */
  idsVivos = idsDeEstado(data);
  return data;
}

/* ================= Guardar sin perder nada =================
   `setItem` lanza de verdad cuando el navegador se queda sin sitio, y sin
   nadie que lo atrape el cambio que el usuario acaba de hacer se pierde sin
   que la app se entere. Por eso TODO lo que escribe el estado pasa por aquí
   y nadie llama a `localStorage.setItem(STORE_KEY, …)` por su cuenta.

   Cuando no cabe, primero se hace sitio soltando las copias de conflicto más
   viejas —son un respaldo, no datos vivos— y solo si aun así no cabe se
   avisa, con la salida a mano en el propio aviso. */

const COPIA_PREFIJO = "mainquest-conflicto-";
/* Tres. Eran cinco y es más de lo que nadie mira: la lista se volvía una
   pared de botones "Restaurar" iguales, y cada copia es un estado entero
   ocupando sitio en un almacén que también tiene que guardar lo vivo. */
const MAX_COPIAS = 3;
let avisoSinEspacio = false;

function guardarLocal(data) {
  /* La guarda que de verdad protege: si los datos de este dispositivo vienen de
     una versión más nueva, no se escribe. Ni al guardar, ni al importar, ni
     al traer algo de la sincronía. */
  if (modoSoloLectura) return false;
  /* Y el ejemplo, por lo mismo: lo que se ve es de mentira y no puede
     acabar en el disco de nadie. Al salir, el estado de verdad se restaura
     desde memoria; si en vez de salir se recarga la página, tampoco pasa
     nada — nunca se escribió, así que lo que carga es lo real. */
  if (modoEjemplo) return false;
  const texto = JSON.stringify(data);
  // Un intento por copia que se pueda tirar, más el primero
  for (let intento = 0; intento <= MAX_COPIAS; intento++) {
    try {
      localStorage.setItem(STORE_KEY, texto);
      /* Se rearma tras un guardado bueno: así una racha de fallos avisa una
         vez, pero un fallo nuevo semanas después vuelve a avisar. */
      avisoSinEspacio = false;
      return true;
    } catch (e) {
      if (!tirarCopiaMasVieja()) break;
    }
  }
  if (!avisoSinEspacio) {
    avisoSinEspacio = true;
    try {
      toast(tx("No pude guardar: este navegador se quedó sin espacio. Exporta un respaldo antes de seguir."),
        "atencion", { label: "Exportar", onclick: "exportData()" });
    } catch (e) { /* ni el aviso pudo pintarse: la red de seguridad lo recoge */ }
  }
  return false;
}

/* Las copias de conflicto llevan el lado y el instante en el propio nombre;
   leerlos es lo que permite ordenarlas, enseñarlas y decidir cuál sobra. */
function listarCopias() {
  const out = [];
  let n = 0;
  try { n = localStorage.length; } catch (e) { return out; }
  for (let i = 0; i < n; i++) {
    const k = localStorage.key(i);
    if (!k || k.indexOf(COPIA_PREFIJO) !== 0) continue;
    const resto = k.slice(COPIA_PREFIJO.length);
    const corte = resto.lastIndexOf("-");
    const ms = Number(resto.slice(corte + 1));
    let datos = null;
    try { datos = JSON.parse(localStorage.getItem(k)); } catch (e) { /* copia ilegible */ }
    out.push({
      key: k,
      lado: corte > 0 ? resto.slice(0, corte) : resto,
      ms: isFinite(ms) && ms > 0 ? ms : 0,
      datos: datos
    });
  }
  return out.sort((a, b) => b.ms - a.ms);
}

function tirarCopiaMasVieja() {
  const copias = listarCopias();
  if (!copias.length) return false;
  try { localStorage.removeItem(copias[copias.length - 1].key); return true; }
  catch (e) { return false; }
}

/* ---- Qué se borró, y cuándo ----
   Una fusión automática que solo une lo que ve resucita lo borrado: el
   teléfono todavía tiene la misión que quitaste en la computadora, y al
   juntarlos vuelve. Para distinguir "esto es nuevo allá" de "esto lo maté
   aquí" hace falta recordar las muertes.

   Se detectan solas comparando con el guardado anterior, en vez de anotarlas
   en cada sitio que borra algo. Hay diez sitios distintos que borran, y el
   siguiente que alguien añada se olvidaría de anotarlo; así no hay nada que
   recordar. */

function idsDeEstado(d) {
  const s = new Set();
  COLECCIONES.forEach(c => (d[c] || []).forEach(x => { if (x && x.id) s.add(x.id); }));
  return s;
}

function anotarBorrados() {
  const ahora = idsDeEstado(state);
  if (idsVivos) {
    state.borrados = state.borrados || {};
    const t = Date.now();
    idsVivos.forEach(id => { if (!ahora.has(id)) state.borrados[id] = t; });
    /* Si algo vuelve a existir —deshacer, importar un respaldo— deja de estar
       muerto. Sin esto, restaurar una copia traería de vuelta los datos pero
       la fusión los volvería a matar en el siguiente encuentro. */
    ahora.forEach(id => { if (state.borrados[id]) delete state.borrados[id]; });

    // Pasados cuatro meses, cualquier dispositivo vivo ya se enteró
    const limite = t - DIAS_DE_TUMBA * 86400000;
    Object.keys(state.borrados).forEach(id => {
      if (state.borrados[id] < limite) delete state.borrados[id];
    });
  }
  idsVivos = ahora;
}

function save() {
  anotarBorrados();
  /* El reparto del nivel de expedición se cuenta una vez y se guarda; aquí se
     tira, que es el único sitio por el que pasan todos los cambios hechos
     dentro del mismo `state`. Ver `expDesglose` en `js/02b-expedicion.js`.
     Con `typeof` porque `save()` se declara antes que ese archivo. */
  if (typeof expTocado === "function") expTocado();
  guardarLocal(state);
  syncTouch();
  /* Los widgets de la pantalla de inicio (js/13c-widgets.js) enseñan una foto
     del día, y aquí es donde cambia. Solo existe en la app de Android con el
     complemento puesto; en lo demás no hay nada que llamar. */
  if (typeof widgetsFoto === "function") widgetsFoto();
  /* Y el número de pendientes de la Cápsula (js/13f-capsula.js). */
  if (typeof capsulaPintar === "function") capsulaPintar();
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ================= El día del usuario =================
   Todo lo que mide días (racha, decaimiento, misiones) se ancla a la zona
   horaria del perfil, no a la del dispositivo: así un viaje no rompe una racha.
   Las fechas se manejan como claves "YYYY-MM-DD" con aritmética propia,
   sin pasar por husos horarios. */

function userTZ() {
  const tz = state && state.settings && state.settings.timezone;
  if (tz) return tz;
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch (e) { return "UTC"; }
}

function tzParts(date, opts) {
  try {
    return new Intl.DateTimeFormat("en-CA", Object.assign({ timeZone: userTZ() }, opts)).formatToParts(date);
  } catch (e) {
    return new Intl.DateTimeFormat("en-CA", opts).formatToParts(date);
  }
}

/* Día actual (o el de una fecha dada) en la zona del perfil. */
/* ================= Ningún sonido sin que estés mirando (0.7.133.1) =================
   Eduardo oía la app sonar varias veces seguidas sin saber por qué: no estaba
   viéndola. La causa es cómo trata el navegador el audio de una pestaña de
   fondo: la congela, y lo que se programó mientras tanto se queda formado y
   suena TODO JUNTO al volver. Una ráfaga de campanas sin nada en pantalla que
   las explique asusta.

   Así que TODO sonido de la app —los de hoy y los que vengan— pasa por aquí
   antes de programarse, y la regla es de Eduardo: un sonido solo suena si lo
   estás viendo pasar.

   1. **Con la app fuera de la vista, nada.** No se guarda para después: un
      sonido fuera de su momento no dice nada. Lo que tenga que avisar de fondo
      lo hace el aviso del SISTEMA, que trae su propio sonido y su motivo
      escrito.
   2. **Con el audio del navegador dormido, tampoco.** Se le pide despertar y
      este sonido se pierde: programarlo ahí es justo lo que forma la cola que
      luego suena de golpe.
   3. **Nunca en ráfaga.** Si en el último segundo y medio ya sonaron tres, el
      cuarto se calla. Una cuenta de 3, 2, 1 va a uno por segundo y cabe
      entera; lo que no cabe es una docena de premios llegando a la vez con la
      sincronía.

   La excepción a la tercera, y solo a ella: **lo que respondes a un toque
   (`alToque`)**. Romper el candado son ochenta golpes seguidos, y con la regla
   de la ráfaga sonaba uno de cada varios, espaciados y al azar; Eduardo lo
   pidió al revés (0.7.142.1): el mismo sonido en CADA toque, que es lo que hace
   que se sienta. No rompe el motivo de la regla —una cola que suena sola—,
   porque lo dispara el dedo mientras lo miras. Tampoco cuenta para la
   ráfaga: si contara, ochenta golpes dejarían sin sonido a la rotura.

   Al añadir un sonido nuevo: `if (!puedeSonar(ctx)) return;` una vez por
   SONIDO —no por nota—, antes de crear nada. */
const SONIDOS_RECIENTES = [];
function puedeSonar(ctx, alToque) {
  if (typeof document !== "undefined" && document.visibilityState !== "visible") return false;
  if (ctx && ctx.state !== "running") {
    try { ctx.resume(); } catch (e) { /* sin audio */ }
    return false;
  }
  if (alToque) return true;
  const ahora = Date.now();
  while (SONIDOS_RECIENTES.length && ahora - SONIDOS_RECIENTES[0] > 1500) SONIDOS_RECIENTES.shift();
  if (SONIDOS_RECIENTES.length >= 3) return false;
  SONIDOS_RECIENTES.push(ahora);
  return true;
}

function todayKey(date) {
  const p = tzParts(date || new Date(), { year: "numeric", month: "2-digit", day: "2-digit" });
  const get = (t) => (p.find(x => x.type === t) || {}).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/* Hora actual (0-23) en la zona del perfil. */
function hourNow() {
  const p = tzParts(new Date(), { hour: "2-digit", hour12: false });
  const h = parseInt((p.find(x => x.type === "hour") || {}).value, 10);
  return isNaN(h) ? new Date().getHours() : h % 24;
}

/* Hora y minuto en la zona del perfil, como "HHMM".
   Es lo que se le pega a cada marca de misión al nacer. Se empieza a guardar
   ahora aunque la gráfica que la usa llegue después, y el motivo es que la
   hora es el único dato de esta app que NO se puede reconstruir más tarde:
   el día se sabe siempre, la hora solo si estaba puesta cuando pasó. Cada
   semana sin esto es una semana que nunca podrá contestar "¿a qué hora
   cumples?". */
function hhmmNow(date) {
  const p = tzParts(date || new Date(), { hour: "2-digit", minute: "2-digit", hour12: false });
  const get = (t) => (p.find(x => x.type === t) || {}).value || "";
  const h = String(get("hour")).padStart(2, "0");
  /* Intl da "24" a medianoche en algunos entornos y "24:10" no es una hora. */
  return (h === "24" ? "00" : h) + String(get("minute")).padStart(2, "0");
}

/* La hora de una marca de misión ("14:35"), o null si nació antes de que se
   guardara. Las marcas son cadenas opacas que la sincronía une por igualdad
   de texto (ver `fusionarMarcas`), así que la hora viaja DENTRO de la cadena
   y no en una lista paralela: dos listas que hay que mantener a la par acaban
   desincronizándose, y aquí la que manda es la de marcas — el número del día
   sale de contarlas. Añadir un sufijo no rompe nada de eso, porque dos marcas
   distintas siguen siendo dos cadenas distintas. */
function horaDeMarca(marca) {
  const m = /@(\d{4})$/.exec(String(marca || ""));
  if (!m) return null;
  const h = Number(m[1].slice(0, 2));
  const min = Number(m[1].slice(2));
  if (h > 23 || min > 59) return null;
  return m[1].slice(0, 2) + ":" + m[1].slice(2);
}

/* Aritmética sobre claves de día: independiente de husos horarios. */
function addDaysKey(key, n) {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + n);
  return dt.toISOString().slice(0, 10);
}

function daysBetween(keyA, keyB) {
  return Math.round((Date.parse(keyB + "T00:00:00Z") - Date.parse(keyA + "T00:00:00Z")) / 86400000);
}

/* Día de la semana (0 = domingo) de una clave de día. */
function weekdayOfKey(key) {
  return new Date(key + "T00:00:00Z").getUTCDay();
}

/* Fecha legible a partir de una clave, sin corrimiento por huso. */
function keyToDate(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/* El importe, con su código detrás y sin excepciones. Se pensó en una
   versión corta para las listas y se descartó: en cuanto hay dos formas de
   escribir un importe, la corta acaba en el sitio donde justamente había que
   desambiguar. Una sola regla no se puede aplicar mal. */
function money(n) {
  const cod = monedaActual();
  return formateadorMoneda(cod).format(n || 0) + " " + cod;
}

/* El mismo importe, pero con el código en su propia etiqueta para poder
   pintarlo más pequeño. «$5,000 MXN» con las dos partes al mismo tamaño le da
   al código el peso de una cifra, y no lo es: es la unidad. Lo cazó Eduardo
   viendo el panel de Talentos.

   Va aparte de `money()` y no lo sustituye porque la mitad de los sitios que
   piden un importe no admiten HTML —un `title`, un aviso de abajo, el texto de
   una confirmación— y ahí una etiqueta se vería tal cual, escrita. La regla
   para elegir: si el importe se inserta como HTML, `moneyHTML`; si viaja como
   texto, `money`. */
function moneyHTML(n) {
  const cod = monedaActual();
  return formateadorMoneda(cod).format(n || 0) + '<i class="mny">' + cod + '</i>';
}

/* ================= Modal de confirmación =================
   confirm() del navegador se bloquea en visores embebidos,
   así que las confirmaciones usan este modal propio. */

let modalResolve = null;

/* cancelLabel existe para los conflictos de sincronía: ahí ninguna de las dos
   salidas es "cancelar", las dos son una elección real sobre qué datos viven. */
function ask(msg, okLabel, danger, alarm, cancelLabel) {
  return askBase(msg, false, okLabel, danger, alarm, cancelLabel);
}

/* Igual que ask(), pero el cuerpo es HTML. Solo lo usa el conflicto de
   sincronía, donde comparar dos versiones en una tabla se entiende de un
   vistazo y en un párrafo corrido no. Todo lo que venga de los datos del
   usuario se escapa antes de llegar aquí. */
function askHtml(html, okLabel, cancelLabel) {
  return askBase(html, true, okLabel, false, false, cancelLabel);
}

/* Pedir un texto con el mismo modal de siempre. prompt() del navegador se
   bloquea en visores embebidos igual que confirm(), y además llega sin el
   valor de partida escrito, que es justo lo que hace falta al renombrar:
   corregir una palabra, no volver a teclearlo todo. */
/* El tope de 42 es el bueno para nombres (ramas, talentos): más largo no cabe
   en pantalla. Pero se puede subir, y hace falta: para confirmar algo
   escribiendo un correo, 42 se queda corto y el usuario se quedaría sin poder
   completar nunca la confirmación. */
/* Cuanto cabe en una caja de texto libre. Quinientos son unas cien palabras:
   de sobra para contar por que te vas, y poco para que quepa nada raro.
   El numero se enseña SIEMPRE en pantalla —ver el contador— porque un tope
   que solo se descubre cuando el teclado deja de responder es un tope roto. */
const MOTIVO_MAX = 500;

/* Texto escrito por una persona que va a salir de la app y viajar por red.
   Hace lo mismo que `limpiarNombre` y por las mismas razones, mas una:

   - Fuera los signos de menor y mayor. NO es que hoy haga falta —esto no se
     mete en ningun HTML— sino que este texto esta pensado para acabar algun
     dia en un correo o en un panel, y ahi si. Quitarlos en el origen cierra
     la pregunta para todos los sitios a los que vaya, en vez de dejarla
     abierta para que la conteste bien cada uno de ellos.
   - Fuera los caracteres de control, que no se ven y ensucian cualquier
     registro donde caigan.
   - Se recortan los saltos de linea de mas: tres seguidos son un enter
     nervioso, no una estructura.
   - Y el tope, otra vez. El `maxlength` del campo ya lo aplica al teclear y
     al pegar, pero es del navegador: quien abra las herramientas lo quita en
     dos segundos. Aqui se aplica de nuevo, y el dia que esto se mande a algun
     sitio habra que aplicarlo UNA TERCERA VEZ en el servidor — es el unico
     de los tres que cuenta de verdad. */
function limpiarLibre(v) {
  return String(v == null ? "" : v)
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/(?:\r?\n){3,}/g, "\n\n")
    .trim()
    .slice(0, MOTIVO_MAX);
}


/* El sexto argumento, `motivo`, añade debajo una caja de texto opcional. Solo
   la piden las despedidas —irse de Norata— y por eso no esta siempre: en un
   cuadro para renombrar una rama, preguntar "¿por que?" seria absurdo.

   Cuando la lleva, devuelve `{ texto, motivo }` en vez de una cadena suelta.
   Es un cambio de forma feo, pero la alternativa —devolver siempre un objeto—
   obligaba a tocar las quince llamadas que ya existen para no ganar nada. */
function askText(titulo, valor, okLabel, pista, max, motivo) {
  const p = askHtml(
    `<b style="display:block;margin-bottom:12px">${escapeHtml(titulo)}</b>
     <input id="modal-input" type="text" maxlength="${Number(max) || 42}" value="${escapeAttr(valor || "")}">
     ${pista ? `<span class="field-hint" style="display:block;text-align:left">${escapeHtml(pista)}</span>` : ""}
     ${motivo ? `<label class="modal-motivo">
       <span class="modal-motivo-t">${escapeHtml(motivo.titulo || tx("¿Nos cuentas por qué te vas?"))} <i>${tx("Opcional")}</i></span>
       <textarea id="modal-motivo" rows="3" maxlength="${MOTIVO_MAX}"
         placeholder="${escapeAttr(motivo.pista || "Lo que quieras contarnos.")}"></textarea>
       <span class="modal-cuenta" id="modal-cuenta">0 / ${MOTIVO_MAX}</span>
     </label>` : ""}`,
    okLabel || "Guardar");
  /* setTimeout y no requestAnimationFrame: el cuadro tiene que quedar listo
     para escribir aunque la pestaña esté en segundo plano, y ahí los cuadros
     de animación no llegan. */
  setTimeout(() => {
    const el = document.getElementById("modal-input");
    if (!el) return;
    el.focus();
    el.select();
    // Enter confirma: en un campo de una sola línea es lo que la mano espera
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); modalDone(true); }
    });

    /* El contador. Se pinta desde el primer momento y no solo al escribir:
       saber cuanto cabe ANTES de empezar es la mitad de para lo que sirve. */
    const mot = document.getElementById("modal-motivo");
    const cuenta = document.getElementById("modal-cuenta");
    if (mot && cuenta) {
      const pintar = () => {
        cuenta.textContent = mot.value.length + " / " + MOTIVO_MAX;
        cuenta.classList.toggle("lleno", mot.value.length >= MOTIVO_MAX);
      };
      mot.addEventListener("input", pintar);
      pintar();
    }
  }, 0);
  return p.then(ok => {
    const el = document.getElementById("modal-input");
    const mot = document.getElementById("modal-motivo");
    /* Los valores se leen ANTES de que el modal se reutilice. Con `motivo` hay
       dos campos y uno se leia tarde: para cuando se preguntaba, el siguiente
       cuadro ya habia reescrito el cuerpo y volvia vacio. */
    const texto = ok ? (el ? el.value.trim() : "") : null;
    if (!motivo) return texto;
    return { texto: texto, motivo: (ok && mot) ? limpiarLibre(mot.value) : "" };
  });
}

/* El quinto argumento en adelante creció hasta ser incomodo, asi que los
   extras van en un objeto: `{ icono, fijo, soloOk }`. Los cuatro primeros se
   quedan posicionales porque hay decenas de llamadas y renombrarlas todas
   para ganar claridad en tres sitios no sale a cuenta.

     icono   nombre de ICONS, se dibuja arriba del texto
     titulo  una linea encima del cuerpo; con el, el cuerpo deja de gritar
     fijo    el clic fuera NO cierra
     soloOk  sin boton de cancelar: es un aviso, no una pregunta
     tono    "oro" para el amarillo luciernaga; por defecto, coral
     clase   una clase suelta en la tarjeta, para un cuadro con estilo propio
     okClase la clase del boton de confirmar, cuando `btn-primary` no toca

   El tono no es decoracion: el coral dice "esto rompe algo" y el oro dice
   "esto tiene un coste que quiza no ves". Un fundador que borra su cuenta no
   esta rompiendo nada —esta perdiendo algo—, y pintarlo de rojo lo convertia
   en una alarma que no era. */
function askBase(msg, esHtml, okLabel, danger, alarm, cancelLabel, extra) {
  const ex = extra || {};
  return new Promise(resolve => {
    modalResolve = resolve;
    const cuerpo = document.getElementById("modal-msg");
    if (esHtml) cuerpo.innerHTML = msg; else cuerpo.textContent = msg;

    /* El icono y el titulo se vacian SIEMPRE, tengan o no que dibujarse: el
       modal es UNO solo y se reutiliza, asi que lo que no se limpia aqui
       reaparece en la siguiente pregunta que no lo pidio. */
    const ic = document.getElementById("modal-ic");
    if (ic) {
      ic.innerHTML = ex.icono ? icon(ex.icono, 26) : "";
      ic.hidden = !ex.icono;
      /* El tono viaja tal cual como clase --`oro`, `menta`-- en vez de irse
         comprobando uno a uno. Con el `=== "oro"` de antes, cada tono nuevo
         obligaba a volver aqui a anadir su comparacion, y el tono lo decide
         quien abre el cuadro, no el cuadro. */
      ic.className = "modal-ic" + (danger || alarm ? " riesgo" : "") +
                     (ex.tono ? " " + ex.tono : "");
    }
    const tit = document.getElementById("modal-titulo");
    if (tit) {
      tit.textContent = ex.titulo || "";
      tit.hidden = !ex.titulo;
    }

    const ok = document.getElementById("modal-ok");
    ok.textContent = tx(okLabel || "Confirmar");
    /* `okClase` para los cuadros donde el verde macizo no dice la verdad. El
       de reportar un fallo es el caso: `btn-primary` es "lo que has venido a
       hacer", y ahi nadie ha venido a nada — enviar un reporte es un favor,
       no la accion principal de una pantalla. Ver la tabla de botones en
       CLAUDE.md. */
    ok.className = "btn " + (ex.okClase || (danger ? "btn-danger-ghost" : "btn-primary"));
    const cancelar = document.getElementById("modal-cancel");
    cancelar.textContent = tx(cancelLabel || "Cancelar");
    cancelar.hidden = !!ex.soloOk;

    const card = document.querySelector("#modal .modal-card");
    card.classList.remove("alarm");
    /* Con titulo, el cuerpo deja de gritar: el color y la negrita de la alarma
       se los queda el titulo y el texto vuelve a leerse como texto. Una
       pregunta de una linea sigue yendo entera en coral, que ahi el aviso ES
       la frase. */
    card.classList.toggle("con-titulo", !!ex.titulo);
    /* Los tonos se apagan TODOS en cada apertura y no solo el que toca: el
       modal es UNO y se reutiliza, asi que el tono que no se quita reaparece
       en la siguiente pregunta que no lo pidio -- el mismo fallo del que ya
       avisan el icono y el titulo unas lineas mas arriba. */
    card.classList.toggle("oro", ex.tono === "oro");
    card.classList.toggle("menta", ex.tono === "menta");
    /* `#modal-msg` respeta los saltos de linea, y eso es justo lo que quiere
       un mensaje de TEXTO: sus `

` se ven como parrafos sin tener que
       escribir HTML. Pero en modo HTML se vuelve en contra — los saltos y la
       sangria de la propia plantilla se dibujan como huecos de verdad, y un
       cuadro con tres campos acababa con tres lineas vacias repartidas por
       dentro sin que nada en el codigo las pidiera. */
    card.classList.toggle("cuerpo-html", !!esHtml);
    /* La clase suelta se limpia y se vuelve a poner en cada apertura, por lo
       mismo que los tonos: el modal es UNO y lo que no se quita reaparece en
       la siguiente pregunta que no lo pidio. Se guarda cual fue la ultima
       para poder quitarla sin saber que clases lleva la tarjeta. */
    if (card.dataset.claseSuelta) card.classList.remove(card.dataset.claseSuelta);
    if (ex.clase) { card.classList.add(ex.clase); card.dataset.claseSuelta = ex.clase; }
    else delete card.dataset.claseSuelta;
    /* Las grietas del candado que se rompe (js/04-misiones.js) cuelgan de la
       TARJETA y no del cuerpo, así que no se van con el `innerHTML` de arriba:
       sin esto, la siguiente pregunta saldría agrietada. */
    const grietas = card.querySelector(".grietas");
    if (grietas) grietas.remove();
    if (alarm) { void card.offsetWidth; card.classList.add("alarm"); }
    const fondo = document.getElementById("modal");
    fondo.classList.toggle("fijo", !!ex.fijo);
    fondo.classList.add("show");
    /* Un cuerpo en HTML puede traer un aro de `animRing`, que nace vacio y se
       llena cuando alguien le copia su destino. Fuera de aqui lo hace la
       pantalla que lo dibuja; un modal no tiene pantalla, asi que lo lanza el
       propio `askBase` — sin esto el aro del cuadro de un modulo cerrado se
       quedaria a cero para siempre y pareceria un aro roto. */
    if (esHtml && typeof playRings === "function") playRings(cuerpo);
    if (alarm && userHasTapped && navigator.vibrate) navigator.vibrate([40, 60, 40]);
  });
}

/* Un aviso que hay que leer: un icono, un solo boton y el clic fuera no vale.
   Devuelve una promesa como los demas para poder esperarlo, aunque siempre
   conteste lo mismo — quien lo llama casi siempre se para justo despues. */
function avisar(msg, icono, okLabel, titulo) {
  return askBase(msg, false, okLabel || "Entendido", true, true, null,
                 { icono: icono || "alert", fijo: true, soloOk: true, titulo: titulo });
}

/* Como `avisar`, pero se PUEDE seguir: dos botones y el peso puesto en
   quedarse. Para lo que tiene un coste que no se ve —perder algo, no romper
   algo—, que es cuando el rojo miente y el oro dice la verdad. */
function avisarOro(msg, icono, okLabel, titulo, cancelLabel) {
  return askBase(msg, false, okLabel || "Continuar", true, true, cancelLabel || tx("Mejor no"),
                 { icono: icono || "alert", fijo: true, titulo: titulo, tono: "oro" });
}

/* El clic en el fondo. Se sale por aqui y no desde el atributo del marcado
   para que la excepcion de los avisos fijos viva junto al resto de la logica
   del modal, y no escondida dentro de una comilla del HTML. */
function modalClicFuera(ev, fondo) {
  if (ev.target !== fondo) return;
  if (fondo.classList.contains("fijo")) return;
  modalDone(false);
}

function modalDone(v) {
  const fondo = document.getElementById("modal");
  fondo.classList.remove("show");
  /* Se quita al cerrar y no al abrir el siguiente: entre una y otra hay un
     instante con el modal escondido pero aun marcado, y basta con que algo
     lo vuelva a enseñar para que herede una regla que no pidio. */
  fondo.classList.remove("fijo");
  if (modalResolve) { modalResolve(v); modalResolve = null; }
}

/* ================= La página se queda quieta detrás de una ventana =================
   Con una ventana abierta, la rueda del ratón movía la app de detrás: se
   cerraba la ventana y ya no estabas donde la habías dejado. En el teléfono
   era peor, porque el dedo arrastra lo que pilla.

   Aquí solo está la LISTA de lo que tapa, en un sitio y no repartida por diez
   archivos. Quien abre una ventana no tiene que acordarse de parar nada, y
   quien la cierra no puede olvidarse de soltarla —que es como se acaba con la
   app congelada sin que nadie sepa por qué—.

   No es un contador de abiertas y cerradas por lo mismo: un contador se
   descuadra en cuanto alguien cierra dos veces o cierra sin haber abierto, y
   descuadrado deja la página muerta. Esto MIRA lo que hay puesto ahora mismo,
   así que siempre acierta aunque el camino haya sido raro.

   Todas viven colgadas del <body>, así que basta con enterarse de dos cosas:
   cuando una cambia de clase y cuando nace o muere una nueva. */
const CAPAS_QUE_TAPAN = [
  "#modal.show",            // confirmar
  "#dentro.show",           // Norata por dentro, la consola de administración
  "#luci-frase.show",       // la frase de una luciérnaga
  "#aniv.show",             // el aniversario de expedición
  "#hito.show",             // el anuncio de la beta o la 1.0 (js/10l-novedades.js)
  "#racha-hoja.show",       // «Tu racha», al tocar la tarjeta
  "#arc-mando.show",        // el mando del código Konami (Arcade)
  "#arc-abierto.show",      // «Mundo Arcade: ya es tuyo»
  "#jor-salida",            // la salida «3, 2, 1» del Pomodoro
  "#tuto.show",             // el tutorial
  "#vuelta.show",           // la vuelta tras una ausencia
  "#caja-modal.show",       // una caja del ático
  "#jornada-modal.show",    // una hoja de la Jornada (en prueba)
  "#cajon.show",            // el cajón de caminos
  "#hoja-crear.show",       // la hoja del ＋ grande: qué crear
  "#scel.show",             // celebrar una racha
  "#ncel.show",             // subir de nivel de expedición
  "#fs-overlay.show",       // una rama a pantalla completa
  "#portada",               // entrar a la app
  "#region",                // elegir idioma y moneda la primera vez
  "#compra.show",           // volver de pagar
  ".futuro-aviso",          // datos de una versión más nueva
  /* Mientras se va (`.fuera`, o `.sale` con el zoom) ya no tapa: lo de debajo
     es lo que se ve. Contándola, la ventana de vuelta tras una ausencia no
     salía NUNCA — se pregunta justo al cerrar la carga, con el desvanecido en
     marcha, y se callaba (0.7.147.5). */
  "#carga:not(.oculta):not(.fuera):not(.sale):not(.corta)"     // esperando
].join(",");

function revisarFondoQuieto() {
  const raiz = document.documentElement;
  raiz.classList.toggle("quieto", !!document.querySelector(CAPAS_QUE_TAPAN));
}

function vigilarCapas() {
  const porClase = new MutationObserver(revisarFondoQuieto);
  const mirar = (el) => {
    if (el && el.nodeType === 1) porClase.observe(el, { attributes: true, attributeFilter: ["class"] });
  };
  Array.prototype.forEach.call(document.body.children, mirar);
  /* Solo los hijos directos del <body>, sin bajar al árbol entero: la app
     cambia clases a cada rato —el lienzo, los botones del menú— y escuchar
     todo eso para enterarse de una ventana sería pagar mil avisos por uno
     que importa. */
  new MutationObserver(listas => {
    listas.forEach(l => Array.prototype.forEach.call(l.addedNodes, mirar));
    revisarFondoQuieto();
  }).observe(document.body, { childList: true });
  revisarFondoQuieto();
}

