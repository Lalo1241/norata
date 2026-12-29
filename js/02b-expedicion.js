/* El nivel de expedición: puntos, curva, rangos y la escalera de desbloqueos */
"use strict";

/* ================= Nada de esto se guarda =================
   Los puntos se CUENTAN cada vez, leyendo lo que ya está en los datos. No hay
   ningún contador en `state` y no debe haberlo.

   El motivo está escrito en `js/10-fusion.js` y vale igual aquí: «El XP no se
   suma a mano: se recalcula contando los movimientos. Así una fusión no puede
   inflarlo aunque se repita mil veces». Un contador guardado se rompe justo
   ahí — dos dispositivos que suman 100 cada uno se juntan y se quedan con 100 —,
   y este número decide qué tienes desbloqueado.

   Tres cosas salen gratis por hacerlo así:
     1. Es retroactivo. El día que se encienda, cada cuenta ya tiene su nivel:
        sale de meses de datos que ya existen. Nadie empieza en cero por haber
        llegado antes.
     2. La sincronía no lo puede inflar ni perder: no hay nada que fusionar.
     3. No se puede desalinear, porque no hay dos verdades que comparar.

   El único borde conocido: borrar historial a mano baja los puntos. Se tapará
   con un piso —el nivel más alto alcanzado, guardado aparte— el día que
   alguien se queje. Un máximo SÍ se fusiona sin problema (gana el mayor de los
   dos lados), que es justo lo que un contador no puede hacer. */

/* ================= De qué se hace un punto =================
   Los pesos salen de simular ocho años de uso día por día con tres perfiles
   —ligero, normal, intenso— y no de estimarlos a ojo. Ver el bosquejo. */
const EXP_PUNTOS = {
  /* Los dos primeros días de CADA SEMANA valen mucho; los siguientes, poco.
     No es un adorno: con un valor fijo por día, quien entra dos veces por
     semana tardaba 4,4 años en llegar al último rango y quien entra cinco
     tardaba 1,7 — el sistema medía frecuencia, no constancia. Así son 2,3
     contra 1,3. Y de regalo, deja de tener sentido abrir la app diez segundos
     para no perder el punto del día. */
  diaFuerte: 40,
  diasFuertesPorSemana: 2,
  diaSuelto: 5,
  /* Con tope: doce misiones diarias no valen seis veces más que dos. */
  mision: 2,
  misionesPorDia: 5,
  etapa: 5,
  hito: 20,
  hitoRacha: 25,
  nivelHabilidad: 30,
  talento: 50,
  encargo: 50,
  /* Sin los estrenos, el primer día de alguien de uso ligero da 14 puntos y se
     queda en nivel 0. El primer premio tiene que llegar el primer día o no hay
     segundo. */
  estreno: 15
};

/* ================= La curva =================
   Sin tope, dijo Eduardo, así que la cuenta no se acaba nunca: cada nivel
   cuesta 30 puntos más que el anterior. Es una recta y no una explosión — con
   la curva de las habilidades (×1,5 por nivel) el nivel 40 pediría cuatro
   millones de puntos y dejaría de ser alcanzable.

   Los tres primeros van en rampa aparte para que la primera tarde tenga
   premio. La primera versión iba un 40% más cara y estaba mal: medida, dejaba
   al usuario de uso ligero sin llegar al último rango NUNCA (nivel 27 a los
   siete años). Una meta a la que no se llega desmotiva igual que una regalada. */
const EXP_RAMPA = [15, 35, 60];

function expCosto(nivel) {
  return nivel < EXP_RAMPA.length ? EXP_RAMPA[nivel] : 30 * nivel + 15;
}

/* ================= Los cinco rangos =================
   La cara y el nombre del nivel. No son una colección de trofeos: «Nivel 12»
   no se recuerda y «Explorador» sí, y ese trabajo no necesita a nadie más
   mirando.

   **Son OFICIOS, y esa es la regla que manda al nombrar los rangos de
   cualquier mundo.** La app escribe «Ahora eres X», así que X tiene que ser
   algo que una persona pueda SER. La tanda anterior —Nodo, Enlace, Rama,
   Trama, Red— nombraba las piezas de un grafo: «Ahora eres Trama» no
   significa nada. Y «Rama» además ya estaba ocupada, que el lienzo de
   Talentos dice «Tus ramas» en pantalla.

   **Van cada seis niveles, y eso no es un número redondo: es el ritmo.** Con
   el reparto viejo (1, 4, 10, 18, 28) el primer rango se cerraba en semana y
   media y el cuarto tardaba **11,6 meses** — medido con `EXP_PUNTOS` y la
   curva de aquí, con un perfil de cuatro días por semana. Cada seis da 5
   semanas, 3 meses, 4,8, 6,6 y 8,4: sigue creciendo, pero sin el salto.

   NINGUNO lleva candado, ni siquiera de refilón. Si el rango es la cara del
   nivel y el nivel sube para todos, ponerle candado sería topar el número por
   la puerta de atrás. Lo que pide Pro son los ambientes y las celebraciones. */
const EXP_POR_RANGO = 6;
/* **Cada rango tiene SU color.** No es adorno: la pantalla de Mi expedición
   estaba pintada entera de menta —la insignia, la barra, los cinco rótulos,
   las nueve barritas del desglose— y con un solo color no se distingue lo que
   ya conseguiste de lo que te falta ni de lo que estás mirando. Con cinco, el
   cielo se lee de un vistazo: cada constelación es de su color y sabes cuál
   llevas puesta sin leer una palabra.

   **Y no valen los cinco acentos de la casa**, que era el reparto de la
   primera versión. Dos de ellos ya significan otra cosa, y lo paró Eduardo en
   la primera mirada:

     · el LILA es de Fundador y de nada más — se sacó del amarillo justo para
       que dijera una sola cosa;
     · la LUCIÉRNAGA es «mira esto»: un cobro que falló, un plan que se
       cancela, la trastienda del negocio.

   Un rango pintado con cualquiera de los dos no es variedad de color, es un
   mensaje equivocado.

   **Los cinco tienen su propia familia, `--rango-*`, y no son alias de los
   acentos de la casa.** Costó dos correcciones llegar aquí:

   · Siendo alias, un AMBIENTE movía el rango. Tres ambientes redeclaran
     `--mint` dentro de la escena, así que con Escarcha puesto Andante valía
     `#8ecdf5`, que es exactamente `--celeste`: el mismo color que Rastreador,
     los dos juntos en el estante de medallas. Con Tinta, Andante salía hueso.
   · Y el reparto de tonos que había aquí escrito estaba MAL medido. Decía que
     el astro separaba a rosa de coral; midiéndolo, el par que se confundía era
     otro —Rastreador (celeste) y Cartógrafo (astro), a 18,4 de distancia de
     color— y encima el astro estaba a 16,6 del BLANCO, que es el color de la
     estrella recién encendida: en la constelación del cartógrafo no se veía
     cuál acababa de nacer. Cartógrafo pasó a un verde oliva de pergamino.

   Hoy el par más cercano de los diez está a 38,8 de noche y a 30,4 de día, y
   el peor contraste es 8,09 contra el cielo y 5,40 contra la tarjeta clara.
   Los cinco valen como CONJUNTO: cambiar uno obliga a repetir la medición
   entera. Los valores y la cuenta están en `css/estilos.css`.

   Y por eso tampoco los comparten con nada más de la pantalla de Mi
   expedición: las pastillas de lo que se desbloquea van en celeste, rosa y
   lila, y la leyenda de dónde salen los puntos en menta, celeste, astro y
   rosa. Con los rangos en alias, el mismo color decía dos cosas en la misma
   pantalla.

   Van como NOMBRE de variable y no como hex, que es la regla de la casa
   (ningún color suelto dentro de una regla). Y los cinco existen en los dos
   modos: dentro del cielo —que es una escena y se queda de noche— vuelven a
   sus tonos vivos, y fuera toman su cara de día.

   Un mundo NO los mueve. `rangosVigentes()` pisa `nombre` y `trazo` con los
   suyos y el color se queda: un mundo ya cambia la superficie, el marco y la
   letra, y si además cambiara los cinco acentos habría que medir el contraste
   de cada uno contra cada mundo. Quince mundos por cinco colores son setenta
   y cinco medidas para ganar muy poco.

   `nota` explica de qué va ese tramo del camino, que es lo que la pantalla no
   decía. Está escrita sin nombrar el rango a propósito: un mundo renombra los
   cinco —en Arboleda no eres Andante, eres Semilla— y una nota que dijera «el
   andante camina» se rompería en catorce sitios. Habla del TRAMO, que es lo
   único que ningún mundo mueve. */
/* ---- Ningún rango marca género, y eso es una decisión, no una casualidad ----

   Hasta la 0.7.110 tres de los cinco llevaban `nombreF` y `nombreX`, y el
   neutro era la forma en -e: Rastreadore, Exploradore, Cartógrafe. Eduardo la
   retiró, y con un criterio que vale para toda la app: **el neutro no se
   inventa con una letra, se consigue eligiendo palabras que ya no marcan.**
   Es lo que hacía ya el saludo de la portada —«Te damos la bienvenida» en vez
   de «Bienvenido»— y lo que hacían por su cuenta Andante y Navegante.

   Así que los tres se renombraron a palabras que en español sirven igual para
   cualquiera: **Vigía, Guía y Líder.** Ya no hay nada que elegir, y por eso ya
   no hay variantes que mantener sincronizadas.

   Dónde muerde si alguien lo deshace: una INSIGNIA es una sola palabra, así
   que ahí el rodeo de la frase no salva. Un rango que vuelva a marcar género
   obliga a reinventar las variantes y a decidir otra vez qué ve quien no ha
   contestado. Si hace falta un rango nuevo, que sea una palabra que ya valga
   para todos — es más barato y se lee mejor.

   Los `id` siguen diciendo «rastreador», «explorador» y «cartografo» A
   PROPÓSITO: no se ven en ninguna pantalla y son el nombre de sus variables de
   color en `css/estilos.css` (`--rango-rastreador`…). Renombrarlos sería tocar
   tres bloques de CSS para que nadie note nada. */
const EXP_RANGOS = [
  { id: "andante",    nombre: "Andante",    desde: 1,  icon: "rango-bota",    color: "--rango-andante",
    nota: "El principio. Se cruza en semanas y casi todo lo que haces suma." },
  { id: "rastreador", nombre: "Vigía",
    desde: 7,  icon: "rango-huella",  color: "--rango-rastreador",
    nota: "Ya hay un rastro que seguir: se nota a qué le dedicas los días." },
  { id: "explorador", nombre: "Guía",
    desde: 13, icon: "rango-farol",   color: "--rango-explorador",
    nota: "Aquí se ve lo que sostienes, no lo que empezaste." },
  /* El mapa que lleva dibujado dejó de sobrar al cambiar el nombre: un
     cartógrafo copia el terreno, y un líder decide por dónde. La frase la
     escribió Eduardo y es la que hace que el icono siga teniendo sentido. */
  { id: "cartografo", nombre: "Líder",
    desde: 19, icon: "rango-mapa",    color: "--rango-cartografo",
    nota: "Ya no sigues un camino: escribes el tuyo. Habilidades, talentos y proyectos con historia detrás." },
  { id: "navegante",  nombre: "Navegante",  desde: 25, icon: "rango-brujula", color: "--rango-navegante",
    nota: "El último de los cinco. El nivel sigue subiendo después: la cuenta no se acaba." }
];

/* ================= Las celebraciones que abre el nivel =================
   Tres peldaños de `EXP_ESCALERA` prometen celebraciones, y hasta la 0.7.71
   eran promesas: estaban escritas sin `listo` justo para no anunciar lo que no
   existe. Esto es lo que las cumple.

   **Se derivan del nivel, como todo lo demás.** No hay nada guardado, así que
   son retroactivas y la sincronía no las puede perder — el mismo trato que los
   puntos, y por el mismo motivo.

   La de pantalla completa además pide Pro, y por eso se pregunta a `LIMITES` y
   no se escribe aquí un `if` con el nombre de un plan: el día que cambie el
   reparto se cambia en un solo sitio. Al dejar de pagar vuelve la de siempre;
   apagar no es quitar, porque la celebración base sigue saliendo igual. */
function celebracionesAbiertas() {
  const n = typeof nivelExpedicion === "function" ? nivelExpedicion().nivel : 0;
  const pro = typeof planPermite === "function" ? planPermite("celebracion") : false;
  return {
    destello: n >= 3,    // el destello propio al cumplir una misión
    racha: n >= 9,       // la brasa avivada: la misma escena de racha, más fuerte
    grande: n >= 15 && pro
  };
}

/* ================= La escalera =================
   Qué se abre y cuándo. El ritmo baja cuando baja el ritmo de subida: algo
   cada uno o dos niveles hasta el 10, y de ahí en adelante cada vez más
   espaciado. Un premio cada nivel a los tres años sería un premio que no
   significa nada.

   `pro` marca lo que pide plan de pago. Y la regla del cobro, cerrada el 30 de
   agosto: **se topan los premios, nunca el número**. El nivel sube de
   principio a fin para todo el mundo; lo que un plan libre no abre se queda a
   la vista con su nivel escrito al lado, que es lo que vende.

   Los ambientes de verdad los define el catálogo `AMBIENTES` cuando exista
   (lo construye otra sesión). Aquí solo se dice EN QUÉ NIVEL cuelga cada
   hueco, para no duplicar el trabajo ni clavar nombres que no son de aquí.

   **`listo` es lo que impide prometer lo que no existe.** La escalera entera
   está escrita aquí porque es el plan y el plan vive mejor en el código que en
   la cabeza de nadie — pero la app solo enseña las filas que ya se pueden
   cumplir. Las celebraciones nuevas no existen todavía: anunciarlas antes de
   tiempo es la misma deuda que ya costó quitar la fila de «Todas las
   apariencias» de la tabla de planes. Los ambientes sí existen ya, y por eso
   los peldaños que salen del catálogo entran marcados (ver más abajo).

   El día que un ambiente esté puesto, se le pone `listo: true` y aparece. Es
   una palabra por fila y no hay nada más que tocar. */
/* **Un rango se anuncia donde se CONSIGUE: al cerrar su constelación.**
   Estaban en 1, 7, 13, 19 y 25 —el primer nivel de cada tramo— y con eso la
   tarjeta del Resumen prometía «Rango Rastreador» para el nivel 7, cuando en
   el 7 lo que empieza es el dibujo. Lo paró Eduardo, y tiene razón: el rango
   se gana al rellenar la constelación, no al estrenarla.

   Los peldaños de celebración caen en los huecos que quedan: encima de un
   cambio de rango serían dos noticias en la misma pantalla.

   `corto` es el nombre que cabe en una tarjeta de premio. El largo se sigue
   usando donde hay renglón entero —«Mi expedición»—, pero «Destello propio al
   cumplir una misión» en 132 px son cuatro líneas y descuadraba la fila. */
const EXP_ESCALERA = [
  /* Los dos MÓDULOS que llegan por el camino (0.7.93). Los niveles no se
     escriben aquí: salen de `MODULO_NIVEL` (js/04-misiones.js), que es quien
     de verdad los aplica. Copiarlos sería la segunda verdad de siempre —una
     tarjeta prometiendo el nivel 3 y un candado abriéndose en el 4—, y esta
     lista es justo la pantalla donde se leería.

     Van en la escalera porque son lo que más se parece a un premio de todo lo
     que hay en ella: una pantalla entera de la app que se enciende. Y porque
     un candado sin fecha desespera y uno con el nivel escrito al lado tira. */
  /* Sin `icon`, y es la corrección de 0.7.94.2: decían `star` y `flag`, que no
     son los dibujos de esos módulos en ninguna parte de la app. El de verdad lo
     saca `trazoDeModulo()` del propio botón de la barra — un dibujo, un sitio. */
  { nivel: 0,  tipo: "modulo", id: "tree",     nombre: "Tus ramas", corto: "Ramas",  listo: true },
  /* El Pomodoro, desde la 0.7.147.10: el tercer módulo que llega por el camino. */
  { nivel: 0,  tipo: "modulo", id: "jornada",  nombre: "El Pomodoro", corto: "Pomodoro", listo: true },
  /* Desde la 0.7.145 no es un módulo aparte: abre la segunda clase de rama
     dentro de Ramas, y por eso su tarjeta no dice «Módulo nuevo». */
  { nivel: 0,  tipo: "modulo", id: "projects", nombre: "Ramas de proyecto", corto: "Ramas de proyecto", quees: "Nuevo en Ramas", listo: true },
  { nivel: 3,  tipo: "celebracion", nombre: "Destello propio al cumplir una misión", corto: "Destello propio", listo: true },
  { nivel: 6,  tipo: "rango",       nombre: "Rango Andante", listo: true },
  { nivel: 9,  tipo: "celebracion", nombre: "Racha avivada", corto: "Racha avivada", listo: true },
  { nivel: 12, tipo: "rango",       nombre: "Rango Vigía", listo: true },
  { nivel: 15, tipo: "celebracion", nombre: "Celebración de pantalla completa", corto: "Celebración grande", pro: true, listo: true },
  { nivel: 18, tipo: "rango",       nombre: "Rango Guía", listo: true },
  { nivel: 24, tipo: "rango",       nombre: "Rango Líder", listo: true },
  { nivel: 30, tipo: "rango",       nombre: "Rango Navegante", listo: true }
];

/* Los ambientes ya NO se escriben aquí, y esta es la línea que lo pedía arriba:
   «los ambientes de verdad los define el catálogo AMBIENTES cuando exista».
   Ya existe, en `js/10i-apariencia.js`.

   Se juntan al vuelo y no en la constante porque este archivo carga ANTES que
   el catálogo: leerlo al declarar la lista daría `undefined`. Y hacía falta —
   la lista escrita a mano decía «un ambiente nuevo en el nivel 8» mientras el
   catálogo abría Adobe en el 7. Dos verdades sobre lo mismo, que es justo lo
   que un peldaño no puede tener. */
function escaleraDeExpedicion() {
  /* El nivel de los dos peldaños de módulo se rellena aquí, leído de la tabla
     que lo aplica. Se declaran arriba con un cero de relleno porque este
     archivo carga ANTES que `js/04-misiones.js` —el mismo motivo por el que
     los ambientes se juntan al vuelo y no en la constante—. */
  const porNivel = typeof MODULO_NIVEL !== "undefined" ? MODULO_NIVEL : {};
  /* Los nombres de los peldaños de RANGO se vuelven a escribir con los del
     mundo puesto, por el mismo motivo por el que se juntan aquí los ambientes:
     arriba están escritos a mano —«Rango Rama»— y con un mundo encima eso era
     una tercera verdad sobre lo mismo. Se veía en la tarjeta del Resumen, que
     con Blueprint puesto anunciaba «A 3 niveles · Rango Rama» debajo de una
     insignia que decía Dibujante.

     Se emparejan por NIVEL y no por posición: es lo único que un mundo no
     mueve, y así la fila sigue cuadrando aunque mañana se meta un peldaño
     nuevo en medio. */
  const propios = typeof rangosVigentes === "function" ? rangosVigentes() : null;
  const filas = EXP_ESCALERA.map(f => {
    if (f.tipo === "modulo") return Object.assign({}, f, { nivel: porNivel[f.id] || f.nivel });
    if (f.tipo !== "rango" || !propios) return f;
    /* Se empareja por el nivel donde el rango se CONSIGUE —el sexto de su
       tramo— y no por `desde`, que es donde empieza a dibujarse. */
    const r = propios.filter(x => x.desde + EXP_POR_RANGO - 1 === f.nivel)[0];
    return r ? Object.assign({}, f, { nombre: T`Rango ${nombreDeRango(r)}` }) : f;
  });
  if (typeof AMBIENTES !== "undefined") {
    for (const a of AMBIENTES) {
      if (!a.abre) continue;
      /* `listo` en firme: un ambiente que sale de este catálogo EXISTE —está
         en `css/ambientes.css` y se pone desde Ajustes—. La bandera es lo que
         separa lo que ya se puede cumplir de lo que solo está planeado, y
         estos ya no están planeados. */
      /* El `id` viaja con la fila para que la celebración pueda ponerse el
         ambiente antes de anunciarlo. Buscarlo luego por el nombre sería atar
         una función a un rótulo que se traduce. */
      /* El `icon` viaja con la fila para que la lista de «Lo que abre el
         nivel» pueda pintar el dibujo del ambiente —la planta de Musgo, el
         sol de Adobe— en vez de cinco brochas iguales. El catálogo ya lo
         tenía; solo no llegaba hasta aquí. */
      filas.push({ nivel: a.abre, id: a.id, tipo: "ambiente", nombre: a.nombre, icon: a.icon, pro: !!a.pro, listo: true });
    }
  }
  return filas.sort((x, y) => x.nivel - y.nivel);
}

/* ================= Contar =================
   Cada fuente por separado, para poder mirarlas una a una cuando un número no
   cuadre. `expDesglose()` devuelve el reparto y `puntosExpedicion()` la suma. */

/* El lunes no: la semana de Norata empieza en domingo, igual que la tira de la
   racha (ver `streakInfo`). Dos formas de contar la semana en la misma app se
   notan en cuanto alguien compara. */
function expSemanaDe(clave) {
  return addDaysKey(clave, -weekdayOfKey(clave));
}

/* Los días, con los dos primeros de cada semana pagados aparte. */
function expPuntosDias() {
  const dias = [...activityDayCounts().keys()].sort();
  const porSemana = new Map();
  let total = 0;
  for (const d of dias) {
    const s = expSemanaDe(d);
    const n = (porSemana.get(s) || 0) + 1;
    porSemana.set(s, n);
    total += n <= EXP_PUNTOS.diasFuertesPorSemana ? EXP_PUNTOS.diaFuerte : EXP_PUNTOS.diaSuelto;
  }
  return total;
}

/* Cuántas misiones distintas se marcaron cada día, con tope. Cuenta la marca y
   no el cumplimiento entero: una misión de tres veces al día ya paga por el
   día en que la tocaste, y pagar por cada marca premiaría el volumen. */
function expPuntosMisiones() {
  const porDia = new Map();
  for (const ms of state.missions) {
    for (const k of Object.keys(ms.log || {})) {
      if (missionCount(ms, k) > 0) porDia.set(k, (porDia.get(k) || 0) + 1);
    }
  }
  let total = 0;
  porDia.forEach(n => { total += Math.min(n, EXP_PUNTOS.misionesPorDia) * EXP_PUNTOS.mision; });
  return total;
}

/* El nivel MÁS ALTO que tuvo una habilidad, no el de ahora. El decaimiento no
   quita el punto: lo aprendido pasó, y el nivel de expedición cuenta lo que
   recorriste, no lo que mantienes —para castigar el abandono ya está la propia
   habilidad, que baja—.

   Se reconstruye del historial porque ahí está todo: el XP de hoy es la suma
   de los movimientos (esa es la invariante de la fusión), así que el máximo de
   la suma parcial es el máximo que se alcanzó. */
function expNivelMaximo(s) {
  const orden = [...(s.log || [])].sort((a, b) =>
    String(a.at || a.date || "").localeCompare(String(b.at || b.date || "")));
  let acc = 0, max = 0;
  for (const e of orden) {
    acc += Number(e.xp) || 0;
    if (acc > max) max = acc;
  }
  /* El XP de ahora como suelo: un historial recortado a mano no puede hacer
     que una habilidad valga menos de lo que se le ve. */
  return levelInfo(Math.max(max, Number(s.xp) || 0)).level;
}

/* ================= El reparto se cuenta UNA vez =================
   `expDesglose()` recorre todo lo que hay: cada misión por cada día de su
   registro, y cada habilidad ordenando su historial ENTERO para saber el nivel
   más alto que llegó a tener. Eso cuesta **120 ms** con una cuenta de ejemplo,
   y no es que la cuenta sea mejorable: es que se repetía.

   `nivelExpedicion()` la pide cada vez que alguien pregunta por el nivel, y en
   un solo pintado del Resumen eso pasaba **cuatro veces**: 480 de los 685 ms
   que costaba entrar. En un teléfono de gama media, los dos segundos que
   describió Eduardo — «entrar a Resumen suele demorar entre 1-2 seg mientras
   no pasa nada».

   ---- Por qué la llave es la que es ----
   No basta con vaciar la caché en `save()`. Hay CINCO sitios que reasignan
   `state` entero sin pasar por ahí —volver del ejemplo, empezar de cero y las
   tres recargas de la sincronía— y con una caché colgada solo de `save()` esos
   cinco devolverían los puntos de los datos anteriores. Por eso la llave lleva
   las dos cosas: la IDENTIDAD del objeto `state`, que cambia sola en esos
   cinco, y un sello que sube en cada `save()`, que es lo que cubre los cambios
   hechos dentro del mismo objeto.

   Y lleva además los puntos simulados, que la trastienda cambia sin tocar los
   datos: sin eso, pedir «ver como fundador» no movería el nivel.

   Se devuelve una COPIA. El reparto se enseña en la pantalla del recorrido y
   quien lo reciba puede hacer lo que quiera con él sin envenenar la caché de
   todos los demás; copiar ocho números no cuesta nada. */
let _expSello = 0;
let _expCache = null;

/* La llama `save()`. Cualquier cambio de datos pasa por ahí. */
function expTocado() { _expSello++; _expCache = null; }

function expDesglose() {
  const sim = typeof puntosDeExpedicionSimulados === "function"
    ? puntosDeExpedicionSimulados() : null;
  if (_expCache && _expCache.state === state
      && _expCache.sello === _expSello && _expCache.sim === sim) {
    return Object.assign({}, _expCache.valor);
  }
  const valor = expDesgloseCrudo();
  _expCache = { state, sello: _expSello, sim, valor };
  return Object.assign({}, valor);
}

function expDesgloseCrudo() {
  /* La trastienda puede pedir un nivel alto para MIRAR lo que abre la escalera
     —los ambientes del 12 y del 20— sin tener que ganárselo, que son años. Se
     engancha aquí y no en `puntosExpedicion()` a propósito: todo lo demás sale
     de este reparto, así que el nivel, el rango, la insignia, la barra y los
     candados quedan de acuerdo entre ellos, y la pantalla del recorrido enseña
     una sola fuente en vez de un total que no cuadra con sus renglones.

     Sigue sin guardarse nada: los puntos se cuentan, nunca se escriben (la
     regla de `js/10-fusion.js`), y esto es una cuenta más. */
  if (typeof puntosDeExpedicionSimulados === "function") {
    const fingidos = puntosDeExpedicionSimulados();
    if (typeof fingidos === "number") return { pruebas: fingidos };
  }

  /* Desde la 0.7.145 talentos y encargos viven juntos: lo que era un encargo
     es un nodo de una rama de PROYECTO, y se cuenta como encargo — 50 puntos
     haga lo que haga su tipo. Si no, un encargo «Entrega» mudado a hito
     valdría 20 en vez de 50 y el nivel de expedición bajaría solo al
     actualizar, que es justo lo que la regla del nivel prohíbe. */
  const todos = state.perks || [];
  const perks = todos.filter(p => !esNodoEnProyecto(p));
  const proyectos = todos.filter(esNodoEnProyecto);

  const etapas = todos.reduce((n, p) => n + (p.steps || []).filter(x => x.done).length, 0);

  const hitos = perks.filter(p => p.status === "completed" && tipoDe(p) === "hito").length;
  const talentos = perks.filter(p => p.status === "completed" && tipoDe(p) !== "hito").length;
  const encargos = proyectos.filter(p => p.status === "completed").length;

  const niveles = state.skills.reduce((n, s) => n + expNivelMaximo(s), 0);

  /* Los hitos de racha que YA se cruzaron, contra la mejor racha histórica: no
     se pierden al romperse la racha, igual que no se deshace la fiesta que ya
     se hizo. */
  const mejor = (typeof streakInfo === "function" ? streakInfo().best : 0) || 0;
  const rachas = HITOS_RACHA.filter(h => h <= mejor).length;

  const estrenos =
    (state.skills.length ? 1 : 0) + (state.missions.length ? 1 : 0) +
    (perks.length ? 1 : 0) + (proyectos.length ? 1 : 0);

  return {
    dias:      expPuntosDias(),
    misiones:  expPuntosMisiones(),
    etapas:    etapas * EXP_PUNTOS.etapa,
    hitos:     hitos * EXP_PUNTOS.hito,
    talentos:  talentos * EXP_PUNTOS.talento,
    encargos:  encargos * EXP_PUNTOS.encargo,
    niveles:   niveles * EXP_PUNTOS.nivelHabilidad,
    rachas:    rachas * EXP_PUNTOS.hitoRacha,
    estrenos:  estrenos * EXP_PUNTOS.estreno
  };
}

function puntosExpedicion() {
  const d = expDesglose();
  let t = 0;
  for (const k in d) t += d[k];
  return t;
}

/* ================= El nivel =================
   Sin tope, así que el bucle necesita un freno por si algún día un dato
   corrupto trae un número imposible: 900 niveles son ~12 millones de puntos,
   muy por encima de cualquier vida de uso. */
function nivelExpedicion(puntos) {
  let restan = typeof puntos === "number" ? puntos : puntosExpedicion();
  const total = restan;
  let nivel = 0;
  while (restan >= expCosto(nivel) && nivel < 900) {
    restan -= expCosto(nivel);
    nivel++;
  }
  const cuesta = expCosto(nivel);
  return {
    nivel, puntos: total,
    dentro: restan,
    cuesta,
    faltan: cuesta - restan,
    pct: Math.round((restan / cuesta) * 100)
  };
}

/* El rango que te toca: el último cuyo nivel de entrada ya pasaste. Antes del
   nivel 1 no hay rango, y no se inventa uno: la barra tampoco se enseña. */
/* ---- Los rangos que tocan HOY ----
   Los cinco de arriba son los de la casa y no se tocan. Pero un mundo puede
   traer los suyos, y esa es la decisión de Eduardo del 30 de agosto: un mundo
   no solo cambia de qué está hecha la app — **te renombra el camino**. En
   Arboleda no eres Nodo, eres Semilla; y el que llega arriba no es Red, es
   Norte.

   Es lo que separa una piel de un mundo, y es lo que se vende: un recolor te
   cambia la luz, un mundo te cambia hasta cómo se llama lo que llevas
   recorrido.

   Cambian el NOMBRE y el DIBUJO. **Los niveles de entrada no**, y eso es a
   propósito: si cada mundo moviera los peldaños, dos personas con el mismo
   nivel estarían en sitios distintos de la escalera y la escalera dejaría de
   significar nada. Una sola escalera, muchos vocabularios. */
function rangosVigentes() {
  if (typeof rangosDeApariencia === "function") {
    const propios = rangosDeApariencia();
    if (propios && propios.length === EXP_RANGOS.length) {
      /* El borrado de variantes se queda aunque la casa ya no tenga ninguna
         (0.7.110: los cinco rangos dejaron de marcar género). No es código
         muerto: `Object.assign` pisa `nombre` pero no `nombreF`, así que el
         día que un rango —de la casa o de un mundo— vuelva a traer variantes,
         sin esta línea se le quedarían pegadas encima del nombre del mundo.
         Costaba una línea y evitaba un fallo que ya pasó una vez. */
      return EXP_RANGOS.map((r, i) =>
        Object.assign({}, r, { nombreF: null, nombreX: null }, propios[i]));
    }
  }
  return EXP_RANGOS;
}

function rangoExpedicion(nivel) {
  const n = typeof nivel === "number" ? nivel : nivelExpedicion().nivel;
  let cual = null;
  for (const r of rangosVigentes()) if (n >= r.desde) cual = r;
  return cual;
}

/* Lo que viene, con su nivel escrito. Es la pieza que hace que la barra sirva:
   un premio sorpresa no mueve a nadie y uno que se ve venir, sí. Devuelve
   también los que piden Pro —a la vista y con candado, nunca escondidos—. */
function proximoDesbloqueo(nivel) {
  const n = typeof nivel === "number" ? nivel : nivelExpedicion().nivel;
  return escaleraDeExpedicion().find(x => x.nivel > n && x.listo) || null;
}

/* ================= La insignia, dibujada =================
   Un círculo con el rango dentro y el aro de lo que llevas del nivel
   alrededor. Es SU PROPIO círculo y no cuelga del avatar, y esa diferencia la
   puso Eduardo con el argumento bueno: el perímetro de la cara tiene que
   quedar libre para lo cosmético —hoy lo ocupa el anillo lila de Fundador,
   mañana un marco que alguien compre—, así que el aro que informa rodea la
   insignia. **Cada aro pertenece a su propio objeto** y no se pelean nunca.

   Y de paso resuelve el tamaño, que fue lo que lo decidió: colgando del avatar
   la insignia solo puede medir 20 px, y el aro deja el dibujo en 11 —por
   debajo de los 13 que es el suelo de la iconografía de la app—. Como círculo
   propio mide 30 y el dibujo respira a 18.

   Devuelve "" antes del primer nivel: sin nada que enseñar no se enseña un
   aro vacío, que se leería como algo roto. */
/* **La insignia va del color de tu RANGO, en todas partes**: el aro del
   progreso y el dibujo de dentro. Lo pidió Eduardo al ver que la ruedita del
   menú de la cuenta seguía en menta mientras Mi expedición ya iba por
   colores, y tiene razón — es la misma insignia, y donde más paga es
   justamente ahí: en el Resumen y en la fila de la cuenta es lo ÚNICO que se
   ve del recorrido, así que un color propio la convierte en algo que se
   reconoce de lejos.

   Hubo una versión con esto detrás de un interruptor, encendido solo dentro
   del cielo. El motivo era de contraste y **ya no existe**: entonces uno de
   los cinco rangos era luciérnaga, que de día tiene que hundirse hasta el
   dorado apagado que Eduardo rechazó por leerse como una alerta interna. Al
   sacar la luciérnaga y el lila del reparto —ver `EXP_RANGOS`— la objeción se
   fue con ellos.

   Medido, porque un aro de dos píxeles es un TRAZO y no texto (umbral 3, no
   4,5): sobre la tarjeta clara los cinco van de 5,44 a 7,55, y sobre la de
   noche de 6,71 a 11,68. Pasan los dos umbrales con holgura en los dos modos.

   Con `--mint` de reserva, porque un mundo puede traer sus cinco rangos y no
   está obligado a traer colores. */
function insigniaExpedicionHTML(diam) {
  if (modoProyectos()) return "";
  const d = diam || 30;
  const info = nivelExpedicion();
  if (info.nivel < 1) return "";
  const r = rangoExpedicion(info.nivel);
  if (!r) return "";

  /* El grosor crece con el diámetro pero no linealmente: a 30 px un aro de 2
     se lee, y a 48 uno de 2 desaparece. */
  const grosor = d >= 40 ? 3 : 2;
  const dibujo = Math.round(d * 0.6);
  const col = "var(" + (r.color || "--mint") + ")";

  return '<span class="exp-insignia" style="width:' + d + 'px;height:' + d + 'px;color:' + col + '"' +
    ' title="' + escapeAttr(T`Nivel ${info.nivel} · ${nombreDeRango(r)} · ${info.pct}% del nivel`) + '"' +
    ' aria-label="' + escapeAttr(T`Nivel ${info.nivel}, rango ${nombreDeRango(r)}`) + '">' +
    ring(d, grosor, [{ pct: info.pct / 100, color: col }], "var(--carril)") +
    /* Un rango de la casa nombra un icono de ICONS; uno de mundo trae su
       trazo entero, porque sus dibujos viajan con el mundo y no con la app —
       meter en ICONS los cinco rangos de quince mundos serían setenta y cinco
       dibujos que baja todo el mundo para no usar ninguno. */
    '<span class="exp-emb">' + (r.trazo ? svgDeTrazo(r.trazo, dibujo) : icon(r.icon, dibujo)) + '</span>' +
    '</span>';
}

/* ================= «Cuánto te falta para el nivel N» =================
   Un candado que dice «te faltan 3 niveles» da un número; el mismo candado con
   el dibujo al lado dice DÓNDE estás. Sale en todos los sitios que cuentan
   niveles hacia algo: los dos módulos y las apariencias.

   **Son DOS formas y las decide el sitio, no el gusto.** Lo dejó cerrado
   Eduardo en dos mensajes seguidos:

     - donde hay ANCHO —una tarjeta del tablero, la ficha de un ambiente— va la
       BARRA, que es `.barra-viva`, la misma del próximo hito de la racha: «usa
       la animación de barras que ya usas para Resumen, que es llamativa y muy
       bonita». Y de paso caben los dos números, el de ahora y el de destino;
     - en un CUADRO EMERGENTE va el ARO: «la barra de los cuadros emergentes
       debe permanecer circular, no horizontal».

   Ninguna de las dos dibuja nada nuevo — `ring()`/`animRing()` y `.barra-viva`
   ya existían—: en esta app ya se cazó una vez un dibujo duplicado que acabó
   desincronizado de su original.

   **Mide el camino entero hasta el objetivo, no lo que llevas del nivel de
   ahora.** Son dos cosas distintas y aquí solo sirve la primera: a alguien que
   va por el 2 camino del 3, la barra del nivel EN CURSO puede estar al 5% y
   parecer que no ha empezado, cuando del camino lleva casi la mitad. Y se
   cuenta en PUNTOS y no en niveles enteros por lo mismo — con niveles la barra
   daría saltos de un tercio y estaría parada casi siempre.

   La cuenta sale de `expCosto()`, que es la misma curva que decide el nivel,
   así que no hay dos verdades: si el dibujo dice lleno, el nivel ya cambió. */
function puntosHastaNivel(objetivo) {
  let pide = 0;
  for (let n = 0; n < objetivo; n++) pide += expCosto(n);
  return pide;
}

/* EL ARO, el de los cuadros emergentes. Dentro lleva SIEMPRE el candado y
   nunca el número: en un cuadro así no hay otro candado, y ahí es donde tiene
   que estar — el aro dice cuánto llevas y el candado dice de qué. Lo pidió
   Eduardo así, y por eso no hay una opción para el número: nadie la usa y una
   opción que nadie usa es una rama que nadie prueba.

   Se dibuja con `animRing` y arrancando de cero, así que se LLENA al abrirse el
   cuadro en vez de aparecer ya puesto. Es lo mismo que hace la barra al entrar,
   que es la mitad de por qué gustó; lo que no se copia es la estela, que en un
   aro de 76 px daría vueltas sin decir nada. Lo lanza `askBase` llamando a
   `playRings` (`js/01-base.js`). */
function aroDeNivelHTML(objetivo, diam) {
  const d = diam || 62;
  const info = typeof nivelExpedicion === "function" ? nivelExpedicion() : { nivel: 0, puntos: 0 };
  const pide = puntosHastaNivel(objetivo);
  const pct = pide > 0 ? Math.max(0, Math.min(1, info.puntos / pide)) : 1;
  const grosor = d >= 56 ? 4 : 3;
  /* Menta, que es el tono de lo que se gana usando la app. Ni coral ni
     luciérnaga: aquí no hay nada roto ni nada que cueste dinero — hay un
     camino a medio andar. */
  const aro = typeof animRing === "function"
    ? animRing(d, grosor, pct, "var(--mint)", 0, "var(--carril)") : "";
  return '<span class="aro-nivel" style="width:' + d + 'px;height:' + d + 'px"' +
    ' role="img" aria-label="' + escapeAttr(
      T`Vas por el nivel ${info.nivel} de ${objetivo}, un ${Math.round(pct * 100)}% del camino`) + '">' +
    aro + '<i class="aro-llave">' + icon("lock", Math.round(d * 0.3)) + '</i>' +
    '</span>';
}

/* LA BARRA, la de donde hay ancho. `opts.candado` pone el candado junto al nivel de destino, y `opts.chica` la
   encoge para una tarjeta del tablero. El candado no va siempre: donde ya hay
   uno al lado —la tarjeta del tablero lo lleva a la derecha— serían el mismo
   dibujo dos veces. */
function barraDeNivelHTML(objetivo, opts) {
  const o = opts || {};
  const info = typeof nivelExpedicion === "function" ? nivelExpedicion() : { nivel: 0, puntos: 0 };
  const pide = puntosHastaNivel(objetivo);
  const pct = pide > 0 ? Math.max(0, Math.min(1, info.puntos / pide)) : 1;
  /* Menta, que es el tono de lo que se gana usando la app. Ni coral ni
     luciérnaga: aquí no hay nada roto ni nada que cueste dinero — hay un
     camino a medio andar. Y va en el marco de un cuadro que sí es amarillo,
     que es justo la diferencia entre el aviso y lo que llevas andado.

     El 3% de suelo es el mismo que usa el próximo hito de la racha: con 0% la
     barra no tiene punta encendida y parece rota en vez de vacía. */
  const lleno = Math.max(3, Math.round(pct * 100));
  const meta = (o.candado ? icon("lock", o.chica ? 11 : 12) : "") +
    escapeHtml(T`Nivel ${objetivo}`);
  return '<span class="bar-nivel' + (o.chica ? " es-chica" : "") + '"' +
    ' role="img" aria-label="' + escapeAttr(
      T`Vas por el nivel ${info.nivel} de ${objetivo}, un ${Math.round(pct * 100)}% del camino`) + '">' +
    '<span class="rc-rot bn-rot" aria-hidden="true">' +
      '<span>' + escapeHtml(T`Nivel ${info.nivel}`) + '</span>' +
      '<span class="bn-meta">' + meta + '</span>' +
    '</span>' +
    '<span class="barra-viva bn-b" aria-hidden="true"><i style="--p:' + lleno + '%;--c:var(--mint)"></i></span>' +
    '</span>';
}

/* El renglón que acompaña a la barra. Va aparte porque la barra sale en sitios
   con hueco distinto —un cuadro, una tarjeta del tablero— y la frase larga no
   siempre cabe. */
function faltaParaNivel(objetivo) {
  const n = typeof nivelExpedicion === "function" ? nivelExpedicion().nivel : 0;
  const faltan = Math.max(1, objetivo - n);
  /* Dos rótulos y NO uno, porque dicen cosas distintas y confundirlos fue el
     fallo de la 0.7.97: la tarjeta del tablero decía «Nivel 2 de 3» y sola, sin
     más frase alrededor, eso se lee como «este módulo ES el nivel 2 de 3» — que
     no significa nada. Lo paró Eduardo.

     `abre` dice lo que hay que hacer, y es lo único que hace falta: donde va la
     barra, la barra ya dice dónde estás y un rótulo repitiéndolo sobra. */
  return {
    nivel: n, objetivo: objetivo, faltan: faltan,
    abre: T`Se desbloquea en el nivel ${objetivo}`,
    titulo: faltan === 1 ? tx("Te falta un nivel") : T`Te faltan ${faltan} niveles`
  };
}

/* ================= La colección =================
   El inventario del recorrido, no una vitrina de trofeos. La diferencia la
   marcó Eduardo y es la que hace que tenga sentido sin más gente mirando: lo
   que guarda no son medallas, son cosas que se usan —los ambientes se ponen—,
   y la pantalla es donde eliges cuál llevas y ves cuál viene.

   Hoy enseña lo que EXISTE: tu nivel, los cinco rangos y de dónde salen tus
   puntos. Nada se anuncia en gris antes de existir: casillas vacías de lo que
   no hay son una lista de lo que te falta, y eso ya se descartó.

   Los ambientes NO se eligen aquí. Lo decidió Eduardo al cerrar el choque de
   las dos sesiones: la pantalla de elegir es «Mi apariencia», en Ajustes,
   junto a las otras cosas tuyas. Esta cuenta el recorrido; aquella lo viste.
   Lo único que las une es el botón de abajo, que es lo que evita tener que
   buscar dónde se recoge lo que acabas de ganar. */
const EXP_ETIQUETAS = {
  dias:     "Días con actividad",
  misiones: "Misiones cumplidas",
  niveles:  "Niveles de habilidad",
  talentos: "Talentos logrados",
  encargos: "Encargos terminados",
  etapas:   "Etapas hechas",
  hitos:    "Hitos conseguidos",
  rachas:   "Hitos de racha",
  estrenos: "Estrenos",
  pruebas:  "Nivel de pruebas"
};

/* Cómo se gana cada una, en una línea. Faltaba, y era lo que hacía que la
   lista pareciera un recibo: nueve renglones con nueve cifras y ninguna
   explicación de por qué «Días con actividad» vale más que todo lo demás
   junto. Las reglas ya estaban decididas y medidas arriba en `EXP_PUNTOS`;
   lo único que no existía era decírselas a quien las está viviendo. */
const EXP_PISTAS = {
  dias:     "Los dos primeros días de cada semana valen mucho más que los siguientes. Premia volver, no marcar.",
  misiones: "Hasta cinco misiones distintas por día. Doce no valen seis veces más que dos.",
  niveles:  "Cuenta el nivel más alto que alcanzó cada habilidad, aunque hoy haya bajado.",
  talentos: "Cada talento que cierras.",
  encargos: "Cada proyecto que das por terminado.",
  etapas:   "Cada etapa marcada, en talentos y en proyectos.",
  hitos:    "Los hitos que cierras en el árbol de talentos.",
  rachas:   "Los días redondos de racha que ya cruzaste. No se pierden al romperse.",
  estrenos: "Por estrenar cada módulo: tu primera habilidad, tu primera misión, tu primer talento, tu primer proyecto.",
  pruebas:  "Un nivel fingido desde la trastienda. No es tu recorrido real."
};

/* Un color por fuente, del mismo juego de cinco de los rangos —y por el mismo
   motivo por el que ahí no hay lila ni luciérnaga—. Nueve barritas del mismo
   verde no son nueve cosas, son una mancha. */
const EXP_COLOR_FUENTE = {
  dias: "--mint", misiones: "--celeste", niveles: "--astro", talentos: "--rosa",
  encargos: "--coral", etapas: "--celeste", hitos: "--rosa", rachas: "--coral",
  estrenos: "--mint", pruebas: "--astro"
};

/* ================= El cielo =================
   El altar del recorrido, y la pieza que faltaba. La app ya dibujaba estas
   cinco constelaciones —la bota, la huella, el farol, el mapa y la brújula—
   pero solo durante los dos segundos de la celebración de subir de nivel. Se
   veían una vez y no volvían nunca.

   Aquí se quedan. La composición es la de la celebración, y eso no es pereza:
   es lo que hace que las dos pantallas sean el mismo sitio. Allí, la figura
   que estás cerrando ocupa el centro y las ya cerradas se quedan «en pequeño
   arriba: esa fila es la colección». Aquí la colección se mira, así que esa
   fila es la razón de entrar.

   La primera versión ponía las cinco en hilera y del mismo tamaño. Medida y
   mirada, no servía: a esa escala una constelación son cuatro rayas de medio
   píxel, y cinco de ésas en fila es un cielo sucio, no un altar. Caben 320
   unidades de ancho y no más, así que o hay una grande o hay cinco pequeñas;
   y la que importa es la que estás cerrando.

   Tres estados:

     · **cerrada**   — el rango ya lo pasaste entero: la figura completa, a
                       todo color y titilando. Es un logro, y se ve como uno.
     · **viva**      — el rango que llevas puesto, en grande y con resplandor.
                       Las estrellas que faltan quedan como aros vacíos: se
                       CUENTAN, y eso es lo que convierte «te faltan 235
                       puntos» en «te falta media figura».
     · **por venir** — no se dibuja. Un hueco gris de algo que no has tocado
                       es una lista de lo que te falta, y eso ya se descartó.

   Se sabe cerrada por `desde + EXP_POR_RANGO` y no por `ncelIndiceRango()`,
   que es lo que usa la celebración: aquella cuenta niveles sin techo y en el
   31 devolvía otra vez la quinta figura recién empezada, cuando en realidad ya
   está cerrada. En una fiesta de dos segundos no se nota; en una pantalla que
   se queda, sí.

   Cuántas estrellas van encendidas lo decide `ncelHasta()` y no una cuenta de
   aquí: desde la 0.7.65 cada figura tiene las que pide el dibujo —doce la
   bota, catorce la huella— y repartir el progreso es trabajo suyo. Dos
   verdades sobre lo mismo es justo lo que no puede haber. */
/* Cuánto cielo se siembra por fuera del encuadre, por los cuatro lados. Tiene
   que ser mayor que lo que el paralaje llega a mover el polvo (16 px de 320,
   o sea 16 unidades) o se vería el borde del sembrado al mover el cursor. */
const EXP_MARGEN = 44;
const EXP_ALTO_CON_ALTAR = 190;
const EXP_ALTO_VITRINA = 150;
const EXP_ALTO_VACIO = 118;
const EXP_ALTAR = { esc: 1.2, cx: 160, cy: 110, sw: 1.3, r: 2.6 };
/* El estante mientras hay algo debajo: pequeño y arriba, como en la
   celebración. */
const EXP_ESTANTE = { esc: 0.3, y: 28, paso: 44, sw: 0.66, r: 1.15 };
/* Y la vitrina: lo mismo cuando ya no queda nada que cerrar. Entonces la
   colección ES la pantalla, así que ocupa el centro y crece. */
const EXP_VITRINA = { esc: 0.46, y: 70, paso: 60, sw: 0.9, r: 1.7 };

/* DÓNDE está la figura: en el altar o en el estante. Se pasa al estante en
   cuanto empieza la siguiente, no antes: el nivel que la cierra todavía es
   suyo y es cuando más merece estar en grande. */
function expEstadoRango(r, nivel) {
  if (nivel >= r.desde + EXP_POR_RANGO) return "cerrada";
  if (nivel >= r.desde) return "viva";
  return "porvenir";
}

/* Y si ya lo TIENES, que es otra pregunta. **Un rango se consigue al cerrar su
   constelación, no al estrenarla** —lo paró Eduardo en la 0.7.67— así que se
   gana en el sexto nivel de su tramo: 6, 12, 18, 24 y 30.

   Son dos predicados y no uno a propósito. En el nivel que lo cierra las dos
   respuestas son distintas y las dos son ciertas: la figura sigue en el altar
   porque es la que estás mirando, y el rango ya es tuyo porque acabas de
   rellenarla. Con un solo predicado, o la pantalla decía «Estás aquí» el día
   que la celebración cantaba «conseguido», o la figura se iba al estante en
   cuanto la terminas y el altar se quedaba vacío justo en su mejor momento. */
function expConseguido(r, nivel) {
  return nivel >= r.desde + EXP_POR_RANGO - 1;
}

/* El nivel en el que se consigue, que es el que hay que escribirle a un rango
   que aún no tienes. Antes decía `desde` —dónde EMPIEZA a dibujarse— y eso
   dejaba dos números para lo mismo: la escalera anunciaba «Rango Rastreador»
   en el 12 y esta lista ponía «Nivel 7» debajo del mismo nombre. */
function expNivelDeRango(r) {
  return r.desde + EXP_POR_RANGO - 1;
}

/* En cuál de los seis niveles del rango estás. */
function expEscalonDe(r, nivel) {
  return Math.max(0, Math.min(EXP_POR_RANGO, nivel - r.desde + 1));
}

/* ================= La constelación de un mundo =================
   Las cinco figuras de la casa —la bota, la huella, el farol, el mapa y la
   brújula— están dibujadas a mano en `NCEL_FIGURAS`. Un mundo trae sus propios
   rangos con SU dibujo, y hasta ahora el cielo seguía pintando los de la casa:
   con Reliquia puesto, el rótulo decía «Pieza» y arriba se veía la bota. Lo
   cazó Eduardo, y es el quinto sitio con el mismo despiste.

   **La figura se DERIVA del trazo del rango**, sembrando estrellas a lo largo
   de su contorno. No se dibujan a mano por una razón de aritmética: son quince
   mundos por cinco rangos, o sea setenta y cinco constelaciones que habría que
   inventar, revisar y mantener. Derivándolas, un mundo nuevo trae su cielo con
   el mismo trazo que ya tiene que dibujar para su insignia — cero trabajo
   extra, y nunca se pueden desincronizar el icono y la constelación, porque
   son el mismo dibujo.

   Cómo: se mete el trazo en un SVG de verdad y se le pregunta al navegador por
   dónde pasa (`getTotalLength` y `getPointAtLength`). Las estrellas se reparten
   entre las piezas del dibujo en proporción a su largo, así que la parte que
   más contorno tiene se lleva más estrellas — que es justo lo que hace que la
   silueta se reconozca.

   Tres cosas que no son evidentes:

   1. **Hace falta estar en el documento.** Un SVG suelto en memoria devuelve
      longitud cero en algunos navegadores. Se cuelga fuera de la vista, se
      mide y se quita en la misma vuelta.
   2. **Las figuras cerradas cierran el anillo.** Un `<circle>`, o un `<path>`
      que termina en `z`, une la última estrella con la primera; si no, un aro
      sale como una C.
   3. **Se guarda en caché por el TRAZO**, no por el rango. Parece lo mismo y
      no lo es: `rangosVigentes()` construye cada rango encima del de la casa,
      así que el «Hallazgo» de Reliquia y la «Ceniza» de Averno comparten el
      `id` —`andante`— y con esa clave los tres mundos se quedaban con la
      figura del primero que se hubiera mirado. Se vio midiendo: los quince
      rangos de los tres mundos daban exactamente los mismos cinco recuentos de
      estrellas. El trazo sí es único, porque ES el dibujo.

   Un mundo puede traer solo los NOMBRES y ningún trazo —Consola es así—, y
   entonces se queda con la figura de la casa. */
/* Cuántas estrellas puede llegar a tener una figura derivada. **No hay una por
   nivel**: esa atadura se rompió en la 0.7.65, cuando cada figura pasó a tener
   las que pide el dibujo y `ncelHasta()` empezó a repartir el progreso entre
   ellas. Aquí manda la forma, y el tope solo existe para que una silueta muy
   picada no salga hecha un puñado de puntos. */
const EXP_ASTROS_TOPE = 34;
const EXP_ASTROS_PIEZA = 16;
const expFigurasCache = {};

/* Distancia de un punto al segmento a-b. La usa el simplificador. */
function expDistSeg(q, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L2 = dx * dx + dy * dy;
  if (!L2) return Math.hypot(q[0] - a[0], q[1] - a[1]);
  let t = ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(q[0] - (a[0] + t * dx), q[1] - (a[1] + t * dy));
}

/* Ramer-Douglas-Peucker: de una polilínea densa se queda con los puntos que
   de verdad la describen —las esquinas y los extremos de las curvas— y tira
   los que caen sobre una recta que ya está dibujada.

   Es el cambio que pidió Eduardo: «las del tema Averno no representan
   correctamente ninguna de las formas». La primera versión sembraba a
   intervalos IGUALES de recorrido, y eso se come justo lo que hace
   reconocible una silueta: las esquinas caen entre dos muestras y el
   pentagrama de Abadón salía como un polígono cualquiera. Quedándose con los
   vértices, la forma se lee aunque tenga la mitad de estrellas. */
function expSimplificar(pts, eps) {
  if (pts.length < 3) return pts.slice();
  let dmax = 0, idx = 0;
  const a = pts[0], b = pts[pts.length - 1];
  for (let i = 1; i < pts.length - 1; i++) {
    const d = expDistSeg(pts[i], a, b);
    if (d > dmax) { dmax = d; idx = i; }
  }
  if (dmax > eps) {
    const izq = expSimplificar(pts.slice(0, idx + 1), eps);
    const der = expSimplificar(pts.slice(idx), eps);
    return izq.slice(0, -1).concat(der);
  }
  return [a, b];
}

/* El recorrido denso de una pieza, medido UNA sola vez y guardado en ella.
   `getPointAtLength` es lo caro de todo esto —el umbral se prueba hasta cinco
   veces, y remuestrear en cada intento costaba 276 ms para los cinco rangos de
   Averno contra los 60 de ahora—. Lo que cambia entre intentos es el
   simplificador, no las muestras.

   Media unidad de paso: el simplificador solo puede elegir entre los puntos
   que le das, así que si el muestreo ya se saltó la esquina no hay nada que
   conservar. Con este paso una esquina cae a un cuarto de unidad como mucho,
   por debajo del umbral con el que se empieza. */
function expDensoDePieza(pieza) {
  if (pieza.base) return pieza.base;
  const { el, L, cierra } = pieza;
  const n = Math.max(16, Math.min(200, Math.round(L / 0.5)));
  const denso = [];
  for (let i = 0; i <= n; i++) {
    const q = el.getPointAtLength(Math.min(L, i * L / n));
    denso.push([q.x, q.y]);
  }
  if (cierra) denso[denso.length - 1] = denso[0].slice();

  /* Una figura cerrada se recorre en círculo, así que hay que empezar por una
     esquina de verdad: arrancando en un punto cualquiera del contorno, ese
     punto se conserva porque es un extremo del recorrido y la esquina que
     tenía al lado se pierde. Se rota al punto más lejano del centro, que en
     una silueta es siempre un pico. */
  let base = denso;
  if (cierra && denso.length > 3) {
    const cx = denso.reduce((t, q) => t + q[0], 0) / denso.length;
    const cy = denso.reduce((t, q) => t + q[1], 0) / denso.length;
    let mejor = 0, dm = -1;
    for (let i = 0; i < denso.length - 1; i++) {
      const d = Math.hypot(denso[i][0] - cx, denso[i][1] - cy);
      if (d > dm) { dm = d; mejor = i; }
    }
    const aro = denso.slice(0, -1);
    base = aro.slice(mejor).concat(aro.slice(0, mejor));
    base.push(base[0].slice());
  }
  pieza.base = base;
  return base;
}

/* Los puntos de UNA pieza del dibujo, ya simplificados. */
function expPuntosDePieza(pieza, eps) {
  const { el, L, cierra } = pieza;
  let pts = expSimplificar(expDensoDePieza(pieza), eps);
  if (cierra && pts.length > 1) pts = pts.slice(0, -1);   // el último es el primero

  /* Una curva sin esquinas —los ojos de Ceniza, un aro— se simplifica hasta
     nada: no tiene vértices que conservar. Ahí se vuelve al reparto uniforme,
     que es lo correcto para un círculo. */
  if (pts.length < 3) {
    const m = Math.max(3, Math.min(8, Math.round(L / 2.6)));
    pts = [];
    for (let i = 0; i < m; i++) {
      const q = el.getPointAtLength(L * i / m);
      pts.push([q.x, q.y]);
    }
  }
  return pts.slice(0, EXP_ASTROS_PIEZA);
}

function expFiguraDeTrazo(trazo) {
  if (expFigurasCache[trazo]) return expFigurasCache[trazo];
  let caja = null;
  try {
    caja = document.createElement("div");
    caja.setAttribute("aria-hidden", "true");
    caja.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;left:-9999px";
    caja.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' + trazo + "</svg>";
    document.body.appendChild(caja);

    /* Un `<path>` con VARIOS trazos sueltos —«M6 3.8v6.4M18 3.8v6.4», los dos
       postes de Guía; los dos travesaños de Leviatán— se mide como una sola
       pieza, y las estrellas del final de un trazo se unían con las del
       principio del siguiente: una raya que el dibujo no tiene. Se parte en un
       path por trazo antes de medir. Solo por la `M` MAYÚSCULA, que empieza en
       un punto absoluto; una `m` minúscula depende de dónde acabó el anterior
       y partirla lo movería. (0.7.133.5) */
    caja.querySelectorAll("path").forEach(el => {
      const d = el.getAttribute("d") || "";
      const trozos = d.split(/(?=M)/).map(t => t.trim()).filter(Boolean);
      if (trozos.length < 2 || !/^M/.test(trozos[0])) return;
      trozos.forEach(t => {
        const n = el.cloneNode(false);
        n.setAttribute("d", t);
        el.parentNode.insertBefore(n, el);
      });
      el.remove();
    });

    const piezas = [];
    caja.querySelectorAll("path, circle, ellipse, rect, polygon, polyline").forEach(el => {
      if (typeof el.getTotalLength !== "function") return;
      let L = 0;
      try { L = el.getTotalLength(); } catch (e) { return; }
      /* Los rabitos de menos de dos unidades no dan una estrella que se
         entienda: sembrarlos deja puntos sueltos que parecen suciedad. */
      if (!(L > 2)) return;
      const d = (el.getAttribute("d") || "").trim();
      const cierra = (el.tagName !== "path" && el.tagName !== "polyline")
        ? true : /[zZ]\s*$/.test(d);
      piezas.push({ el, L, cierra });
    });
    if (!piezas.length) return null;

    /* El umbral se afloja hasta que la figura entre en el tope. Empieza fino
       —tres centésimas de la caja del icono— y solo sube si hace falta, así
       que una silueta sencilla se queda con todos sus vértices y una muy
       picada pierde primero los detalles pequeños, que es el orden correcto. */
    let eps = 0.3, p = [], l = [], vuelta = 0;
    for (;;) {
      p = []; l = [];
      for (const pieza of piezas) {
        const pts = expPuntosDePieza(pieza, eps);
        if (pts.length < 2) continue;
        const base = p.length;
        for (let i = 0; i < pts.length; i++) {
          /* Del espacio del icono (24) al de las constelaciones (100), que es
             el que esperan `expFiguraHTML` y `ncelHasta`. */
          p.push([pts[i][0] * 100 / 24, pts[i][1] * 100 / 24]);
          if (i > 0) l.push([base + i - 1, base + i]);
        }
        if (pieza.cierra && pts.length > 2) l.push([base + pts.length - 1, base]);
      }
      if (p.length <= EXP_ASTROS_TOPE || ++vuelta >= 5) break;
      eps *= 1.45;
    }
    if (p.length < 4) return null;

    const fig = { p, l };
    expFigurasCache[trazo] = fig;
    return fig;
  } catch (e) {
    return null;
  } finally {
    if (caja && caja.parentNode) caja.parentNode.removeChild(caja);
  }
}

/* La figura que le toca a un rango: la suya si el mundo trae trazo, y si no la
   de la casa. `i` es su sitio entre los cinco, que es lo que un mundo no
   mueve. */
function expFiguraDeRango(r, i) {
  /* Un rango puede traer su cielo DIBUJADO (`cielo: { p, l }`, en el espacio
     de 100 de las constelaciones). Lo usa Arcade: sus insignias son de píxel
     —filas de cuadritos— y derivarlas sembraba estrellas por cada fila, un
     puñado de rayas en vez de una ficha o una corona. */
  if (r && r.cielo && r.cielo.p && r.cielo.p.length >= 4) return r.cielo;
  /* O su dibujo de LÍNEA aparte (`trazoCielo`): Averno (0.7.136) pinta la
     insignia en píxel y siembra el cielo sobre el dibujo de línea de siempre,
     que es la misma figura. Así la constelación no cambió al rehacer el
     mundo, y quien ya la llevaba a medias la sigue viendo igual. */
  const trazoCielo = r && (r.trazoCielo || r.trazo);
  if (trazoCielo) {
    const fig = expFiguraDeTrazo(trazoCielo);
    if (fig && fig.p.length >= 4) return fig;
  }
  return NCEL_FIGURAS[i];
}

/* Una figura, con `hasta` estrellas puestas. Las que faltan salen como aros
   vacíos, que es lo que deja ver cuánto le queda al dibujo. */
function expFiguraHTML(fig, hasta, cx, cy, m, huecas) {
  const X = q => (cx + (q[0] - 50) * m.esc).toFixed(1);
  const Y = q => (cy + (q[1] - 50) * m.esc).toFixed(1);
  /* Las figuras derivadas de un mundo pueden traer el triple de estrellas que
     las doce de la casa, y a los radios de siempre se tocan entre ellas: en el
     estante, la calavera de Ceniza salía como una mancha. El radio baja con la
     raíz del número —no linealmente— porque lo que tiene que dejar de crecer
     es el área, no el diámetro. */
  const rf = fig.p.length > 13 ? Math.sqrt(13 / fig.p.length) : 1;
  let s = "";
  for (const [a, b] of fig.l) {
    if (Math.max(a, b) + 1 > hasta) continue;
    s += '<line class="exp-hilo" x1="' + X(fig.p[a]) + '" y1="' + Y(fig.p[a]) +
      '" x2="' + X(fig.p[b]) + '" y2="' + Y(fig.p[b]) +
      '" stroke-width="' + m.sw + '"/>';
  }
  for (let k = 0; k < fig.p.length; k++) {
    if (k >= hasta && !huecas) continue;
    const puesta = k < hasta;
    /* El retardo se sortea por estrella para que una figura no parpadee
       entera a la vez, que se leería como un fallo de dibujo y no como un
       cielo. */
    const tarde = ' style="animation-delay:' + (Math.random() * 3.6).toFixed(2) + 's"';
    s += '<circle class="exp-astro ' + (puesta ? "puesta" : "hueca") + '" cx="' + X(fig.p[k]) +
      '" cy="' + Y(fig.p[k]) + '" r="' + ((puesta ? m.r : m.r * 0.78) * rf).toFixed(2) + '"' +
      (puesta ? tarde : ' stroke-width="' + (m.sw * 0.8).toFixed(2) + '"') + '/>';
  }
  /* Una zona de toque del tamaño de la figura entera. Sin ella hay que acertarle
     a una línea de un píxel para que el cielo reaccione, y entonces no
     reacciona nunca. */
  const R = 52 * m.esc;
  s += '<rect class="exp-toque" x="' + (cx - R).toFixed(1) + '" y="' + (cy - R).toFixed(1) +
    '" width="' + (R * 2).toFixed(1) + '" height="' + (R * 2).toFixed(1) + '"/>';
  return s;
}

/* ---- Las estrellas fugaces ----
   Lo pidió Eduardo: «que el cielo se mueva y se anime ligeramente para darle
   más vida, como leves estrellas fugaces en el fondo». La palabra que manda es
   LEVES — el archivo de la celebración ya dice por qué se quitaron los rayos
   giratorios de la 0.7.48: «algo que gira sin final es decoración de fondo, no
   un acontecimiento».

   Así que una fugaz no es una animación que corre todo el rato: cruza en 1,7 s
   y luego el elemento pasa once segundos quieto y a opacidad cero. Con tres
   sembradas y sus retardos escalonados, pasa una cada cuatro segundos y medio
   y nunca dos a la vez.

   **Son DOS piezas y no una raya**, y ésa fue la corrección de Eduardo con una
   captura delante: «un punto destelleante y un degradado en la cola para
   simular la animación de la luz, y que se atenúe todo para desaparecer».

     · la CABEZA es un disco pequeño con su halo — es lo que se ve, y lo que
       hace que parezca luz y no una línea pintada;
     · la COLA es un triángulo, ancho en la cabeza y en punta al final, con un
       degradado que se apaga hacia atrás. Un triángulo y no una línea porque
       una línea tiene grosor constante: se estrecha o no se estrecha, y una
       estela que no se estrecha es un palo.

   El degradado se declara UNA vez en `<defs>` y lo usan las tres. Va en
   `userSpaceOnUse` y no en el sistema de la caja: la cola es un triángulo de
   19 de largo y 1,7 de alto, y en `objectBoundingBox` un degradado horizontal
   sobre una caja casi plana sale impredecible. Como las tres colas viven en
   las mismas coordenadas locales —de (-19,0) a (0,0)— con una definición basta.

   El giro y el sitio van en un `transform` de ATRIBUTO en el `<g>` de fuera y
   la animación en un `<g>` de dentro. Si fueran el mismo elemento, el
   `transform` del CSS pisaría al del atributo y las tres saldrían del mismo
   sitio: una propiedad no se puede escribir dos veces. */
const EXP_COLA = 19;

function expFugacesHTML(alto) {
  let s = "";
  for (let i = 0; i < 3; i++) {
    const x = 24 + Math.random() * 250;
    const y = 8 + Math.random() * (alto * 0.45);
    const ang = 18 + Math.random() * 22;          // siempre hacia abajo y a la derecha
    const esc = 0.7 + Math.random() * 0.6;
    const espera = (i * 4.4 + Math.random() * 1.6).toFixed(1);
    s += '<g transform="translate(' + x.toFixed(1) + ',' + y.toFixed(1) +
      ') rotate(' + ang.toFixed(0) + ') scale(' + esc.toFixed(2) + ')">' +
      '<g class="exp-fugaz" style="animation-delay:' + espera + 's">' +
      '<path class="exp-cola" d="M-' + EXP_COLA + ' 0 L0 -0.9 L0 0.9 Z"/>' +
      '<circle class="exp-cabeza" cx="0" cy="0" r="1.15"/>' +
      '</g></g>';
  }
  return s;
}

/* El degradado de la cola, declarado una vez para las tres. */
function expDefsHTML() {
  return '<defs><linearGradient id="exp-cola-luz" gradientUnits="userSpaceOnUse"' +
    ' x1="-' + EXP_COLA + '" y1="0" x2="0" y2="0">' +
    '<stop offset="0" stop-color="#eaf4ff" stop-opacity="0"/>' +
    '<stop offset="0.6" stop-color="#eaf4ff" stop-opacity="0.28"/>' +
    '<stop offset="1" stop-color="#eaf4ff" stop-opacity="0.9"/>' +
    '</linearGradient></defs>';
}

function expCieloHTML(nivel) {
  const rangos = rangosVigentes();

  /* El altar: la que estás cerrando ahora, en grande. Puede no haber ninguna,
     y son los dos extremos de la vida de una cuenta: antes del nivel 1 no has
     empezado, y pasado el 30 están las cinco cerradas. En los dos casos el
     cielo se queda solo con lo que hay, sin inventarse un hueco.

     De ahí los tres altos: con un alto fijo, esos dos extremos dejaban media
     tarjeta de negro debajo del estante. */
  const viva = rangos.filter(r => expEstadoRango(r, nivel) === "viva")[0];
  const cerradas = rangos.filter(r => expEstadoRango(r, nivel) === "cerrada");
  const m = viva ? EXP_ESTANTE : EXP_VITRINA;
  const alto = viva ? EXP_ALTO_CON_ALTAR
    : cerradas.length ? EXP_ALTO_VITRINA : EXP_ALTO_VACIO;

  /* El polvo del fondo: aleatorio y distinto cada vez, igual que en la
     celebración. No es información, es profundidad — las constelaciones sí son
     siempre las mismas.

     **Se siembra MÁS ALLÁ del encuadre y se recorta.** Lo pidió Eduardo: «que
     el cielo sea más amplio hacia los bordes y esté enmascarado dentro de su
     espacio, para que se vean más estrellas que no se ven cuando uno mueve el
     cursor». Sembrado justo en el encuadre, el paralaje arrastraba el borde a
     la vista y por ese lado no había nada: el cielo se acababa, que es lo
     contrario de la profundidad que se buscaba. Con `EXP_MARGEN` de más por
     los cuatro lados hay reserva de sobra para los dieciséis píxeles que se
     mueve, y lo que sobra lo recorta el `overflow` del SVG.

     El suelo del número existe porque el cielo más corto es el de quien no ha
     empezado, y ése es justo el que no puede parecer roto: sin estrellas se
     lee como que no cargó. */
  let fondo = "";
  const anchoP = 320 + EXP_MARGEN * 2, altoP = alto + EXP_MARGEN * 2;
  const cuantas = Math.max(112, Math.round(anchoP * altoP / 780));
  for (let i = 0; i < cuantas; i++) {
    fondo += '<circle cx="' + (Math.random() * anchoP - EXP_MARGEN).toFixed(1) +
      '" cy="' + (Math.random() * altoP - EXP_MARGEN).toFixed(1) +
      '" r="' + (0.35 + Math.random() * 0.85).toFixed(2) +
      '" opacity="' + (0.12 + Math.random() * 0.3).toFixed(2) + '"/>';
  }

  /* Las que ya cerraste, centradas. Es la colección, y es lo único de esta
     pantalla que solo se consigue con años. */
  const x0 = 160 - (cerradas.length - 1) * m.paso / 2;
  let estante = "";
  cerradas.forEach((r, i) => {
    const figC = expFiguraDeRango(r, rangos.indexOf(r));
    estante += '<g class="exp-const cerrada" style="--c:var(' + r.color + ')">' +
      '<title>' + escapeHtml(nombreDeRango(r)) + ' · conseguido</title>' +
      expFiguraHTML(figC, figC.p.length, x0 + i * m.paso, m.y, m, false) + '</g>';
  });

  let altar = "";
  if (viva) {
    const fig = expFiguraDeRango(viva, rangos.indexOf(viva));
    const k = expEscalonDe(viva, nivel);
    altar = '<g class="exp-const viva" style="--c:var(' + viva.color + ')">' +
      '<title>' + escapeHtml(tx(viva.nombre)) + (k >= EXP_POR_RANGO ? tx(' · conseguido') : T` · nivel ${k} de ${EXP_POR_RANGO}`) + '</title>' +
      expFiguraHTML(fig, ncelHasta(fig, k), EXP_ALTAR.cx, EXP_ALTAR.cy, EXP_ALTAR, true) + '</g>';
  }

  return '<svg class="exp-sky" viewBox="0 0 320 ' + alto + '" role="img"' +
    ' aria-label="Tu cielo: ' + cerradas.length + ' de 5 constelaciones cerradas">' +
    expDefsHTML() +
    '<g class="exp-polvo">' + fondo + '</g>' +
    '<g class="exp-fugaces">' + expFugacesHTML(alto) + '</g>' +
    estante + altar + '</svg>';
}

/* ---- El cielo reacciona al puntero ----
   Lo pidió Eduardo. Es paralaje y no un efecto de hover: las tres capas se
   mueven distinto —el polvo poco y al favor, las constelaciones más y en
   contra— y de ahí sale la sensación de profundidad. La cuenta se hace aquí y
   el movimiento lo pinta el CSS leyendo `--mx` y `--my`.

   Dos cosas que no son adorno:

   1. **Solo donde hay puntero de verdad.** En un teléfono `pointermove` llega
      con el dedo encima y dejaría el cielo torcido en el sitio donde tocaste,
      sin forma de enderezarlo. `(hover: hover)` es la pregunta correcta.
   2. **La transición se pone solo al SALIR.** Moviendo, `pointermove` ya llega
      sesenta veces por segundo y una transición encima añade retraso; al
      salir hace falta, o el cielo pega un salto. Y va como clase y no en la
      regla de siempre por la trampa de la casa: una transición sobre un valor
      que sale de una variable se queda congelada en Chrome, así que cuanto
      menos rato esté puesta, mejor. */
function expCieloVivo() {
  const caja = document.querySelector(".exp-cielo");
  if (!caja) return;
  try {
    if (!window.matchMedia || !matchMedia("(hover: hover)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  } catch (e) { return; }

  caja.addEventListener("pointermove", ev => {
    const r = caja.getBoundingClientRect();
    if (!r.width || !r.height) return;
    caja.classList.remove("volviendo");
    caja.style.setProperty("--mx", ((ev.clientX - r.left) / r.width - 0.5).toFixed(3));
    caja.style.setProperty("--my", ((ev.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  caja.addEventListener("pointerleave", () => {
    caja.classList.add("volviendo");
    caja.style.setProperty("--mx", "0");
    caja.style.setProperty("--my", "0");
  });
}

/* Lo que dice el renglón de debajo del nivel. Tres frases y no una porque son
   tres momentos distintos, y el que faltaba era el último: quien pasa el
   nivel 30 tiene las cinco figuras cerradas y la pantalla le seguía diciendo
   que estaba «en» un rango. */
function expLecturaCielo(nivel) {
  if (nivel < 1) return tx("Tu cielo está por escribirse");
  const rangos = rangosVigentes();
  const viva = rangos.filter(r => expEstadoRango(r, nivel) === "viva")[0];
  if (!viva) return tx("Cielo completo · las cinco constelaciones");
  const k = expEscalonDe(viva, nivel);
  /* En el sexto la frase cambia porque el momento cambia: la figura quedó
     cerrada y el rango ya es tuyo. Decir «nivel 6 de 6» ahí sería contar el
     avance de algo que ya terminó. */
  if (k >= EXP_POR_RANGO) return escapeHtml(viva.nombre) + " · conseguido";
  return escapeHtml(tx(viva.nombre)) + T` · nivel ${k} de ${EXP_POR_RANGO}`;
}

/* ================= La colección =================
   El inventario del recorrido, no una vitrina de trofeos. La diferencia la
   marcó Eduardo y es la que hace que tenga sentido sin más gente mirando: lo
   que guarda no son medallas, son cosas que se usan —los ambientes se ponen—,
   y la pantalla es donde eliges cuál llevas y ves cuál viene.

   La versión anterior tenía casi todo lo que hay aquí menos lo que la hacía
   valer la pena, y Eduardo la resumió en una frase: «cero informativo, cero
   interesante y bastante olvidable». Los cuatro arreglos, en orden:

   1. **El cielo arriba.** Las constelaciones ya existían y solo se veían dos
      segundos al subir de nivel. Puestas aquí, la pantalla se abre con un
      dibujo que dice tu recorrido entero de un vistazo, los rangos que ya
      pasaste titilan, cruzan estrellas fugaces y el conjunto se mueve con el
      puntero.
   2. **Los rangos ya no se apagan.** Decían «Pasado» en gris —más apagado
      incluso que los que aún no alcanzas—, y un logro escrito en pasado y en
      gris se lee como algo que se te fue. Ahora cada uno lleva su color, un
      renglón que explica de qué va ese tramo, y el conseguido dice
      «Conseguido» con su palomita.
   3. **Lo que abre el nivel, que nunca se enseñó.** `EXP_ESCALERA` existe
      desde el primer día y esta pantalla no la pintaba, con el archivo
      diciendo al lado que «un premio sorpresa no mueve a nadie y uno que se ve
      venir, sí».
   4. **De dónde salen tus puntos se pliega.** Es la letra chica —a casi nadie
      le interesa el reparto exacto— y ocupaba media pantalla. Cerrada de
      inicio, y al abrirla ahora explica CÓMO se gana cada una, que es lo que
      de verdad le faltaba.

   Los ambientes NO se eligen aquí. Lo decidió Eduardo al cerrar el choque de
   las dos sesiones: la pantalla de elegir es «Mi apariencia», en Ajustes,
   junto a las otras cosas tuyas. Esta cuenta el recorrido; aquella lo viste.
   Lo único que las une es el botón, que es lo que evita tener que buscar
   dónde se recoge lo que acabas de ganar. */

/* A dónde vuelve la flecha. Se abre desde dos sitios y volver siempre al
   Resumen dejaba a quien venía de Ajustes en otra pantalla sin saber por qué. */
let coleccionVuelve = "summary";

function abrirColeccion(desde) {
  // Sin expedición que enseñar, la ficha de la cuenta lleva a la cuenta
  if (modoProyectos()) { abrirAjustes("cuenta"); return; }
  coleccionVuelve = desde || activeMainView || "summary";
  renderColeccion();
  showView("coleccion");
}

function volverDeColeccion() {
  if (coleccionVuelve === "settings") { showView("settings"); return; }
  showView(coleccionVuelve || "summary");
}

/* El acordeón. Cerrado siempre al entrar y sin recordar nada: lo que se pliega
   es la letra chica, y una pantalla que abre de forma distinta según lo que
   hiciste la última vez es una pantalla que no se reconoce.

   Se toca `hidden` y no `style.display`, y el `aria-expanded` va con él para
   que un lector de pantalla no anuncie abierto lo que está cerrado. */
function expPlegar(boton) {
  const caja = boton.nextElementSibling;
  if (!caja) return;
  const abierto = !caja.hidden;
  caja.hidden = abierto;
  boton.setAttribute("aria-expanded", String(!abierto));
  boton.classList.toggle("abierto", !abierto);
}

function renderColeccion() {
  const el = document.getElementById("coleccion-cuerpo");
  if (!el) return;
  const info = nivelExpedicion();
  const nivel = info.nivel;
  const actual = rangoExpedicion(nivel);
  const d = expDesglose();

  /* De mayor a menor: lo que más te ha traído hasta aquí, primero. Las que
     están a cero no se dibujan — un cero no cuenta nada de tu recorrido. */
  const fuentes = Object.keys(d)
    .filter(k => d[k] > 0)
    .sort((a, b) => d[b] - d[a]);
  const mayor = fuentes.length ? d[fuentes[0]] : 1;

  /* El color de la barra del nivel es el del rango que llevas puesto, no la
     menta de siempre. Es lo que ata el renglón de arriba con su constelación
     de abajo sin tener que escribirlo. */
  const tono = actual ? "var(" + actual.color + ")" : "var(--mint)";

  /* Los peldaños que NO son rangos —hoy, los ambientes—. Los rangos se quedan
     fuera de esta lista a propósito: los cuenta el panel de arriba entero, con
     su nota y su color, y repetirlos aquí sería decir dos veces la misma
     noticia en la misma pantalla. Es la misma regla que ya sigue la
     celebración de subir de nivel. */
  const peldanos = escaleraDeExpedicion().filter(x => x.listo && x.tipo !== "rango");

  el.innerHTML = `
    <div class="scene-card exp-cielo">
      ${/* El cielo va ARRIBA y el rótulo DEBAJO, no encima. Se probó
           superpuesto y no se sostiene: el rótulo mide 108 px fijos de CSS y
           el cielo escala con el ancho, así que en un teléfono de 375 px la
           insignia se comía la constelación más baja y en una pantalla de 524
           quedaba media tarjeta de cielo vacío. Separados, cada uno pide lo
           suyo y el degradado de abajo cose los dos. */""}
      <div class="exp-sky-wrap">
        ${expCieloHTML(nivel)}
        <div class="exp-velo"></div>
      </div>
      <div class="exp-hero">
        <div class="exp-hero-fila">
          ${insigniaExpedicionHTML(52)}
          <div class="exp-hero-tx">
            <div class="exp-hero-nivel">${T`Nivel ${nivel}`}</div>
            <div class="exp-hero-rango" style="color:${tono}">${expLecturaCielo(nivel)}</div>
          </div>
        </div>
        ${/* La misma barra que ahora usa la racha. Le gustó a Eduardo —«me
             enamoré de tu barra de carga… se podría sacar provecho en otras
             áreas»— así que vive en `.barra-viva` y no aquí: dos copias del
             mismo efecto se separan a la tercera vez que alguien toca una. */""}
        <div class="barra-viva exp-hero-barra"><i style="--p:${info.pct}%;--c:${tono}"></i></div>
        <div class="exp-hero-pie">
          <!-- Singular y plural son DOS claves y no una con un hueco: hay
               idiomas que cambian más que la «s», y partir la frase para
               colar el número dejaría al inglés sin poder moverlo. -->
          ${info.faltan === 1
            ? T`<b>${info.faltan}</b> punto para el nivel ${nivel + 1}`
            : T`<b>${info.faltan}</b> puntos para el nivel ${nivel + 1}`}
          <span>${info.puntos} en total</span>
        </div>
        ${luciernagasHTML()}
        ${typeof aniversariosHTML === "function" ? aniversariosHTML() : ""}
      </div>
    </div>

    ${/* **Lo primero que se lee: qué es esto.** La pantalla explicaba los
         rangos, los peldaños y el reparto de los puntos, y en ninguna parte
         decía qué es una expedición ni de dónde sale el número grande de
         arriba. Lo cazó Eduardo. Va aquí y no plegado abajo porque es lo que
         hace falta ANTES de leer lo demás, y va justo debajo del cielo porque
         responde a lo que acabas de ver.

         Dice dos cosas y ninguna la dicen los otros paneles: que es el nivel
         de la CUENTA —el error natural es leerlo como el de una habilidad, que
         es el otro nivel que existe en Norata— y que no hay nada que
         administrar. Nada de constelaciones ni de rangos: de eso ya habla el
         panel de abajo, y repetirlo aquí abarataría los dos.

         El último renglón manda al acordeón a propósito: está cerrado de
         inicio, así que sin una línea que lo nombre casi nadie descubre que el
         reparto exacto está ahí. */""}
    <div class="panel">
      <h3>${tx("Qué es tu expedición")}</h3>
      <p class="settings-note">${tx("Es el nivel de tu")} <b>${tx("cuenta")}</b>${tx(", no el de una habilidad suelta: un solo número para todo lo que haces en Norata — los días que apareces, las misiones que cumples, las habilidades que suben, y los talentos y proyectos que cierras.")}</p>
      <p class="settings-note exp-quees-2">${tx("No hay nada que administrar: sube solo con lo que ya estás haciendo, y no tiene techo. Más abajo puedes ver el reparto exacto, renglón por renglón.")}</p>
    </div>

    <div class="panel">
      <h3>${tx("Tus rangos")}</h3>
      <p class="settings-note">${tx("Cinco en toda la vida de una cuenta. Cada uno son seis niveles, y cada nivel avanza un tramo de su constelación. El rango se consigue al cerrarla, y se queda puesto.")}</p>
      <div class="col-rangos">
        ${/* `rangosVigentes()` y no `EXP_RANGOS` a secas: con un mundo puesto,
             la insignia de arriba decía el rango del mundo —Arquitecto— y esta
             lista, dos dedos más abajo, seguía escribiendo los cinco de la
             casa. La pantalla se contradecía a sí misma. Los NIVELES y los
             COLORES siguen saliendo de `EXP_RANGOS`, que es lo que un mundo no
             mueve. */
          rangosVigentes().map(r => {
          const estado = expEstadoRango(r, nivel);
          const tuyo = expConseguido(r, nivel);
          const hasta = expNivelDeRango(r);
          return `<div class="col-rango-uno ${estado}" style="--c:var(${r.color})">
            <span class="crx-disco">${r.trazo ? svgDeTrazo(r.trazo, 22) : icon(r.icon, 22)}</span>
            <div class="crx-tx">
              <div class="crx-cab">
                <b>${escapeHtml(nombreDeRango(r))}</b>
                <span class="crx-estado">${
                  tuyo ? icon("check", 13) + tx("Conseguido")
                  : estado === "viva" ? tx("Estás aquí")
                  : T`Nivel ${hasta}`}</span>
              </div>
              <span class="crx-nota">${escapeHtml(r.nota ? tx(r.nota) : T`Niveles ${r.desde} a ${hasta}.`)}</span>
            </div>
          </div>`;
        }).join("")}
      </div>
    </div>

    ${peldanos.length ? `<div class="panel">
      <h3>${tx("Lo que desbloqueas al subir")}</h3>
      <p class="settings-note">${tx("El nivel sube solo con lo que ya haces. Esto es lo que vas desbloqueando por el camino.")}</p>
      <div class="col-peldanos">
        ${peldanos.map(x => {
          /* Por qué no lo tienes se lo pregunta a `aparienciaDisponible()`, que
             es quien lo decide de verdad, en vez de mirar la bandera `pro` a
             secas: a quien ya paga, un candado al lado de algo que sí puede
             usar le dice que no puede. Devuelve `true`, "nivel", "pro" o
             "fundador". Los peldaños sin `id` —las celebraciones, que todavía
             no existen— no son una apariencia y se resuelven por el nivel. */
          /* Un módulo lleva `id`, pero su `id` no es el de una apariencia:
             preguntarle a `aparienciaDisponible("tree")` devolvería lo que
             devuelve para cualquier nombre que no está en el catálogo. Se
             resuelve por el nivel y ya está — un módulo no se paga. */
          const razon = (x.tipo === "modulo")
            ? (nivel < x.nivel ? "nivel" : true)
            : (x.id && typeof aparienciaDisponible === "function")
            ? aparienciaDisponible(x.id)
            : nivel < x.nivel ? "nivel"
            /* Un peldaño sin `id` no es una apariencia —hoy son las tres
               celebraciones, que la 0.7.71 pasó a `listo`— así que su plan no
               lo sabe `aparienciaDisponible`. Se le pregunta a `planPermite`
               con la misma llave que usa `celebracionesAbiertas()`: sin esto,
               la de pantalla completa decía «Tuyo» a un plan libre en cuanto
               pasabas el nivel 15, que es prometer lo que no se abre. */
            : (x.pro && typeof planPermite === "function" && !planPermite("celebracion")) ? "pro"
            : true;
          const tuyo = razon === true;
          /* Un solo dato por chip. Al que aún no llegas le importa el nivel
             —el candado ya lo verá cuando llegue—; al que ya alcanzaste y
             sigue cerrado le importa qué lo cierra. Los dos a la vez no se
             leen. */
          const porNivel = razon === "nivel";
          /* El LILA solo cuando lo que cierra es Fundador. Es la regla de la
             casa y no una preferencia: ese tono se sacó del amarillo justo
             para que dijera una sola cosa, y un candado de Pro pintado de lila
             la rompe. Lo que cierra Pro va en celeste, que aquí no significa
             nada más — y de decir que está cerrado ya se encarga el candado. */
          /* La menta para los módulos: son la app misma, no un adorno de la
             app, y ese es el único tono de la casa que significa eso. */
          const col = tuyo || porNivel
            ? (x.tipo === "ambiente" ? "--celeste" : x.tipo === "modulo" ? "--mint" : "--rosa")
            : (razon === "fundador" ? "--lila" : "--celeste");
          /* Lo que cierra un PLAN se puede tocar, y lleva al panel donde están
             los precios. Lo que cierra el NIVEL no: ahí no hay nada que
             comprar, y un chip que se hunde al pulsarlo prometiendo algo que
             no llega es peor que uno que no se mueve. Es el mismo reparto que
             ya hace el escaparate de apariencias, y la razón entera está
             escrita allí: primero el nivel, que se gana, y después el plan,
             que se paga.

             Un `div` no admite `onclick` accesible —no entra con el tabulador
             ni contesta al Enter—, así que el que se toca nace `button`. */
          const seCompra = !tuyo && !porNivel;
          const eti = seCompra
            ? `<button type="button" class="col-peldano cerrado se-compra" style="--c:var(${col})"
                 onclick="${typeof abrirAjustes === "function" ? "abrirAjustes('plan')" : ""}"
                 aria-label="${escapeAttr(T`${tx(x.nombre)} · ver los planes`)}">`
            : `<div class="col-peldano ${tuyo ? "tuyo" : ""}" style="--c:var(${col})">`;
          /* El mismo dibujo que la celebración y que el botón de la barra, y por
             el mismo motivo: sale del DOM (`trazoDeModulo`) en vez de nombrar
             un icono aquí. Con `icon: "star"` escrito en la escalera, esta
             lista prometía una estrella y el menú enseñaba un árbol. */
          const trazoMod = (x.tipo === "modulo" && typeof trazoDeModulo === "function")
            ? trazoDeModulo(x.id) : "";
          const dibujo = trazoMod
            ? '<svg class="cpx-mod" viewBox="0 0 24 24" aria-hidden="true">' + trazoMod + '</svg>'
            : icon(x.icon || (x.tipo === "ambiente" ? "brush" : "star"), 17);
          return eti + `
            <span class="cpx-disco">${dibujo}</span>
            <!-- Los cuatro rótulos de aquí abajo NUNCA pedían traducción, así que
                 el auditor del navegador no podía verlos: solo cuenta lo que pasa
                 por tx(). Con la app en inglés esta tira decía «Rango Cartógrafo»,
                 «Nivel 12», «Desbloqueado» y «Fundador» en español. -->
            <b>${escapeHtml(tx(x.nombre))}</b>
            <span class="cpx-estado">${
              porNivel ? T`Nivel ${x.nivel}`
              : tuyo ? icon("check", 13) + tx("Desbloqueado")
              : icon("lock", 12) + (razon === "fundador" ? tx("Fundador") : tx("Pro"))}</span>
          ` + (seCompra ? `</button>` : `</div>`);
        }).join("")}
      </div>
      ${typeof abrirApariencia === "function" ? `<button class="btn btn-linea btn-block" onclick="abrirApariencia()">${tx("Ver Mi apariencia")}</button>` : ""}
    </div>` : (typeof abrirApariencia === "function" ? `<div class="panel">
      <button class="btn btn-linea btn-block" onclick="abrirApariencia()">${tx("Ver Mi apariencia")}</button>
    </div>` : "")}

    <div class="panel panel-plegable">
      <button class="exp-plegable" aria-expanded="false" onclick="expPlegar(this)">
        <span>${tx("De dónde salen tus puntos")}</span>
        <em>${fuentes.length ? fuentes.length + (fuentes.length === 1 ? " fuente" : " fuentes") : tx("Todavía nada")}</em>
        ${svgDeTrazo('<path d="M6 9.5l6 6 6-6"/>', 16)}
      </button>
      <div hidden>
        ${fuentes.length ? `<div class="col-fuentes">
          ${fuentes.map(k => `<div class="col-fuente" style="--c:var(${EXP_COLOR_FUENTE[k] || "--mint"})">
            <span>${tx(EXP_ETIQUETAS[k] || k)}</span>
            <b>${d[k]}</b>
            <i style="--p:${Math.round((d[k] / mayor) * 100)}%"></i>
            <em>${tx(EXP_PISTAS[k] || "")}</em>
          </div>`).join("")}
        </div>` : `<p class="settings-note">${tx("Todavía nada. Cumple una misión o registra una práctica y esto empieza a llenarse.")}</p>`}
      </div>
    </div>`;

  /* Después de pintar, no antes: el oyente cuelga de un nodo que acaba de
     nacer con el `innerHTML` de arriba. */
  expCieloVivo();
}

/* Todo lo abierto hasta ahora, para la colección. En orden de cuándo llegó. */
function desbloqueosDeExpedicion(nivel) {
  const n = typeof nivel === "number" ? nivel : nivelExpedicion().nivel;
  return escaleraDeExpedicion().filter(x => x.nivel <= n && x.listo);
}

/* El mismo envoltorio que `icon()`, para un trazo que no vive en ICONS. */
function svgDeTrazo(d, tam) {
  /* Los rangos de Arcade (0.7.131) son de píxel: de RELLENO, en rejilla de 12
     y sin suavizar. Un trazo de 1,7 de grosor no se puede pixelar. */
  if (d && d.indexOf("data-px") >= 0) {
    /* La rejilla la dice el propio dibujo: `data-px="16"` en Averno (0.7.136),
       que tiene más detalle que Arcade. `data-px="1"` es el de Arcade, de 12. */
    const m = /data-px="(\d+)"/.exec(d), n = m && +m[1] > 1 ? +m[1] : 12;
    return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 ' + n + " " + n + '" fill="currentColor" ' +
      'shape-rendering="crispEdges" aria-hidden="true">' + d + '</svg>';
  }
  return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
}
