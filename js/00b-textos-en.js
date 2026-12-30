/* ================= Norata en inglés =================

   La clave es la frase en español, tal cual está escrita en el código. El
   porqué está entero en `js/00-idioma.js`; lo que hay que saber para tocar
   este archivo cabe en cuatro reglas:

   1. **La clave se copia exacta, con sus tildes y sus signos.** Un espacio de
      más, una raya larga cambiada por un guion o una tilde perdida y esa
      frase vuelve a salir en español. No falla ruidosamente: falla callando.
   2. **`{0}`, `{1}`… son huecos** y vienen de una plantilla `` T`…` ``. El
      inglés los puede reordenar o dejarse uno fuera; lo que no puede es
      inventarse uno que no exista.
   3. **Lo que falta se queda en español**, y eso es correcto mientras se
      traduce por tandas. Para ver qué falta: abrir la app con `?i18n=audita`,
      recorrerla, y `faltantesI18n()` en la consola.
   4. **No es una traducción literal, es la misma voz en otro idioma.** La app
      tutea en español; en inglés eso es simplemente hablar de tú a tú, sin
      «please» de formulario y sin voz pasiva. Y la regla de los cierres se
      mantiene: nada de decir lo que NO se va a hacer.

   5. **Una clave no puede estar dos veces.** Esto es un objeto de JavaScript:
      la segunda escritura de una clave se lleva por delante a la primera, sin
      un aviso ni un error. Ya mordió dos veces, y las dos igual —alguien
      corrige una frase, escribe la buena ARRIBA, y la vieja de más abajo
      sigue ganando—: en la 0.7.89.1 fueron dos claves, y aquí cinco anclas de
      misión que volvían a salir en infinitivo («After pour my coffee») más
      «Descartado», que salía «Discarded» donde ya se había decidido
      «Dropped». Antes de añadir una frase, buscarla:

      grep -c '"la frase":' js/00b-textos-en.js

   Lo que a propósito NO se traduce: los nombres de las monedas los pone
   `MONEDAS` (`enIngles`), los nombres de los idiomas van cada uno en el suyo,
   y «Norata» es «Norata». */

const TEXTOS_EN = {

  "Hito conseguido": "Milestone reached",
  /* El contenido del ejemplo que siembra «Ver un ejemplo completo», y las dos
     reglas de entrada de un talento. Doce de estas se habían quedado sueltas
     mientras sus descripciones sí se traducían: la ficha salía con el nombre
     en español y la explicación en inglés. */
  "Caminar 20 minutos": "Walk 20 minutes",
  "Beber agua": "Drink water",
  "Practicar idioma 15 min": "Practice a language 15 min",
  "Cocinar algo nuevo": "Cook something new",
  "Revisar mis suscripciones": "Review my subscriptions",
  "Primera semana completa": "First full week",
  "Cuatro semanas seguidas": "Four weeks in a row",
  "Ocho semanas seguidas": "Eight weeks in a row",
  "Grabarme corriendo": "Film myself running",
  "Talento creado": "Talent created",
  "Etapa hecha: Cuatro semanas seguidas": "Step done: Four weeks in a row",
  "Etapa completada: Comprar organizadores": "Step completed: Buy organizers",
  "Cualquiera": "Any",
  "Hacen falta los {0}": "All {0} are needed",
  "Se desbloquea al completar <b>los {0}</b> — llevas {1}.": "Unlocks when you complete <b>all {0}</b> — you have {1}.",
  "Se desbloquea al completar <b>cualquiera</b> de los {0}.": "Unlocks when you complete <b>any</b> of the {0}.",
  "{0} \"{1}\" añadida al árbol": "{0} \"{1}\" added to the tree",
  "{0} creado · ábrelo para ponerle nombre": "{0} created · open it to give it a name",
  "Último avance hace {0} día.": "Last movement {0} day ago.",
  "Último avance hace {0} días.": "Last movement {0} days ago.",
  "{0} días sin avance y solo {1}% hecho. Sé honesto: ¿lo retomas esta semana o lo sueltas?": "{0} days with no movement and only {1}% done. Be honest: are you picking it back up this week, or letting it go?",
  /* Un talento ya conseguido, y la misión de una habilidad en su ficha. */
  "Permanente desde el {0}": "Permanent since {0}",
  "{0} de {1} hoy": "{0} of {1} today",
  "cumplida hoy": "done today",
  " · racha {0}": " · streak {0}",
  /* El ancla de una misión y el nivel estimado de una habilidad. El primero
     vive en `index.html` y lo barre `traducirDOM()`: por eso el auditor no lo
     ve —no pasa por `tx()`— y hacía falta mirar la pantalla. */
  "Después de… (opcional)": "After… (optional)",
  "Nivel inicial estimado": "Estimated starting level",

  /* El plazo de un talento con plan. Singular y plural, dos claves. */
  "Del {0} al {1} — queda <b>{2}</b> día.": "From {0} to {1} — <b>{2}</b> day left.",
  "Del {0} al {1} — quedan <b>{2}</b> días.": "From {0} to {1} — <b>{2}</b> days left.",
  /* Lo que lleva dentro una caja del mapa, y el avance de un proyecto. */
  "{0} hechos · {1} sin terminar": "{0} done · {1} unfinished",
  "{0} hechos y {1} sin terminar": "{0} done and {1} unfinished",
  "{0} guardados": "{0} put away",
  "{0} talentos guardados": "{0} talents put away",
  /* Los contadores que se componían a mano pegando trozos. Van con `T` y una
     sola clave: partidos, el inglés no puede mover el número de sitio. */
  "{0} de {1} etapas": "{0} of {1} stages",
  "{0}/{1} etapas": "{0}/{1} steps",
  " · nivel {0} de {1}": " · level {0} of {1}",
  " · conseguido": " · earned",

  /* La tira de atajos del modo edición del mapa. */
  "editar el mapa": "edit the map",
  "salir de edición": "leave editing",
  "pantalla completa": "full screen",
  "deshacer": "undo",
  /* El informe: el periodo, el módulo y el cartel de Pro. Los tres se
     dibujaban sin pedir traducción. */
  "Todo": "All",
  "El informe completo, con {0}": "The full report, with {0}",

  /* Mi expedición: el nivel grande y lo que falta para el siguiente. */
  "<b>{0}</b> punto para el nivel {1}": "<b>{0}</b> point to level {1}",
  "<b>{0}</b> puntos para el nivel {1}": "<b>{0}</b> points to level {1}",
  /* Lo que abre cada nivel (EXP_ESCALERA, js/02b-expedicion.js) y el estado de
     cada peldaño. Ninguno pedía traducción hasta la 0.7.88.2. */
  "Racha avivada": "Streak fanned",
  "Desbloqueado": "Unlocked",
  "Pro": "Pro",

  /* El día flojo de la semana, en los informes. El nombre del día lo pone
     `Intl`, así que aquí solo va la frase que lo envuelve. */
  "Tu día más flojo es el {0}.": "Your weakest day is {0}.",
  "{0}: {1} marcas": "{0}: {1} check-ins",
  /* ---------- Las TABLAS de rótulos (0.7.88.2) ----------
     Estas veintinueve no las ve ninguna herramienta que busque literales dentro
     de `tx()`: se piden con una variable —`tx(STATUS_LABEL[st])`,
     `tx(EXP_ETIQUETAS[k])`— y la frase vive en una tabla. Ese es el punto ciego,
     y es justo donde estaban todas las que quedaban en español.

     Para volver a buscarlas: recorrer las tablas de nivel superior y comprobar
     cada valor contra el diccionario, en vez de buscar `tx("...")`. */

  /* Los tres tipos de talento (TIPOS, js/01-base.js) */
  "Compra": "Purchase",
  "Hito": "Milestone",
  "Meta": "Goal",

  /* La hoja del ＋ grande (opcionesDeCrear, js/04-misiones.js) */
  "¿Qué quieres crear?": "What do you want to create?",
  "Misión en {0}": "Mission in {0}",
  "Nace ya puesta en esa columna": "It starts right in that column",
  "Columna nueva": "New column",
  "Un tablero propio para apartar misiones": "A board of your own to set missions aside",
  "Encargo en {0}": "Assignment in {0}",
  "Talento en {0}": "Talent in {0}",
  "La rama que estás viendo": "The branch you are looking at",
  "Un paso más de este proyecto": "One more step in this project",
  "Meta, hito o compra, dentro de esta rama": "Goal, milestone or purchase, inside this branch",
  "Un camino entero: Salud, Dinero, Cocina…": "A whole path: Health, Money, Cooking…",
  "Algo que quieres terminar, con sus encargos": "Something you want to finish, with its assignments",
  "Proyecto nuevo": "New project",
  "Rama nueva": "New branch",
  /* El aviso del mapa sin bordes (vigilarFueraDeVista, js/07-lienzo.js) */
  "Tus encargos": "Your assignments",
  "Tus talentos": "Your talents",
  "quedaron fuera de vista.": "are out of view.",
  "Mostrar": "Show",
  /* En qué estado está un talento (STATUS_LABEL, js/03-talentos.js) */
  "Disponible": "Available",
  "Plan vencido": "Plan overdue",
  "Permanente": "Permanent",
  "Perdido": "Lost",

  /* Lo que suma en Mi expedición (EXP_ETIQUETAS, js/02b-expedicion.js).
     Las otras seis ya estaban; faltaban estas cuatro. */
  "Talentos logrados": "Talents earned",
  "Etapas hechas": "Steps done",
  "Hitos conseguidos": "Milestones reached",
  "Estrenos": "Unlocks",

  /* Las cinco anclas de ejemplo de una misión (ANCLAS_SUGERIDAS). Se guardan
     traducidas dentro de la misión, así que son copy y no etiquetas: van en
     gerundio, que es como suena «después de» en inglés. */
  "Después de": "After",
  "servirme el café": "pouring my coffee",
  "comer": "eating",
  "llegar a casa": "getting home",
  "lavarme los dientes": "brushing my teeth",
  "cerrar la computadora": "closing my laptop",

  /* El periodo de los informes (PERIODOS, js/10f-informes.js). Van los dos
     juegos: el del botón y el que entra dentro de una frase. */
  "Semana": "Week",
  "Mes": "Month",
  "Año": "Year",
  "la semana": "the week",
  "el mes": "the month",
  "el año": "the year",

  /* Cómo se acomoda el tablero (DASH_ACOMODOS, js/05-resumen.js). Los
     nombres —«El día», «Constancia», «Lo que construyo»— están más abajo,
     junto a los del teléfono, que son los mismos desde la 0.7.134. */
  "Las misiones al centro; la racha y lo urgente a la izquierda":
    "Missions in the middle; the streak and what's urgent on the left",
  "La racha preside al centro, y el día a su lado":
    "The streak presides in the middle, with the day beside it",
  "Proyectos y talentos a la izquierda; el día, después":
    "Projects and talents on the left; the day after",
  "Misiones y lo urgente; al lado, la racha y tus cifras":
    "Missions and what's urgent; beside them, the streak and your numbers",
  "La racha primero; tus cifras y el día al lado":
    "The streak first; your numbers and the day beside it",
  "Proyectos y talentos a la izquierda; el día al lado":
    "Projects and talents on the left; the day beside them",
  "Tus cifras arriba; misiones y racha debajo": "Your numbers on top; missions and streak below",
  "La racha y las misiones; tus cifras al pie": "The streak and missions; your numbers at the bottom",
  "Tus cifras arriba; talentos listos, proyectos y lo urgente":
    "Your numbers on top; ready talents, projects and what's urgent",
  "Acomodo {0}": "Layout {0}",
  /* La tarjeta que junta las tres cifras (0.7.134) */
  "Tus cifras": "Your numbers",
  "{0} puntos para el {1}": "{0} points to {1}",
  "{0} XP en 7 días": "{0} XP in 7 days",
  "Se abre en el nivel {0}": "Opens at level {0}",
  /* Mis acomodos: las tres casillas del Modo Editor (0.7.134) */
  "Mis acomodos": "My layouts",
  "Casilla libre": "Empty slot",
  "Guardar aquí el de ahora": "Save the current one here",
  "Guardar el de ahora": "Save the current one",
  "Vaciar": "Clear",
  "Casilla vacía": "Slot cleared",
  "Mi acomodo {0}": "My layout {0}",
  "Guardado en «{0}» para {1}": "Saved to “{0}” for {1}",
  "«{0}»": "“{0}”",
  "«{0}» se guardó en {1}: aquí se acomodó solo": "“{0}” was saved on {1}: here it arranged itself",
  "Opciones de {0}": "Options for {0}",
  /* La racha: semanas encendidas y «Tu racha» (0.7.135, js/05c-racha.js).
     Las palabras de cada mundo entran en frases con hueco —«Semana {0}»,
     «Te quedan {0} días esta semana para {1}»—, así que se traducen para
     encajar ahí: «encenderla» es «light it», no «to light it». */
  "semana encendida": "week lit",
  "semanas encendidas": "weeks lit",
  "encendida": "lit",
  "encendidas": "lit",
  "la fogata": "the campfire",
  "encenderla": "light it",
  "semana trazada": "week drafted",
  "semanas trazadas": "weeks drafted",
  "trazada": "drafted",
  "trazadas": "drafted",
  "el plano": "the blueprint",
  "trazarla": "draft it",
  "semana en vitrina": "week on display",
  "semanas en vitrina": "weeks on display",
  "en vitrina": "on display",
  "la vitrina": "the display case",
  "ponerla en la vitrina": "put it on display",
  "semana en línea": "week online",
  "semanas en línea": "weeks online",
  "en línea": "online",
  "el chip": "the chip",
  "al chip": "the chip",
  "conectarla": "connect it",
  "semana superada": "week cleared",
  "semanas superadas": "weeks cleared",
  "superada": "cleared",
  "superadas": "cleared",
  "superarla": "clear it",
  /* La racha de cada mundo (0.7.143, js/05d-racha-mundos.js) */
  "el candelabro": "the candelabrum",
  "al candelabro": "the candelabrum",
  "semana sellada": "week sealed",
  "semanas selladas": "weeks sealed",
  "sellada": "sealed",
  "selladas": "sealed",
  "el sello": "the seal",
  "al sello": "the seal",
  "sellarla": "seal it",
  "la torre": "the tower",
  "a la torre": "the tower",
  "semana dorada": "week gilded",
  "semanas doradas": "weeks gilded",
  "dorada": "gilded",
  "doradas": "gilded",
  "el astrolabio": "the astrolabe",
  "al astrolabio": "the astrolabe",
  "dorarla": "gild it",
  "Los siete días. Van {0} semanas seguidas.": "All seven days. {0} weeks in a row.",
  "Los siete días, completa.": "All seven days, complete.",
  "Hoy ya sumó. Van {0} semanas seguidas.": "Today already counts. {0} weeks in a row.",
  "Hoy ya sumó {0}.": "Today already added to {0}.",
  "a la fogata": "the campfire",
  "al plano": "the blueprint",
  "a la vitrina": "the display case",
  "Si hoy haces algo, {0} crece.": "Do something today and {0} grows.",
  "Semana {0}": "Week {0}",
  "Esta semana ya no llega": "This week won't make it",
  "Tus {0} semanas se quedan. El domingo empieza otra.": "Your {0} weeks stay. A new one starts Sunday.",
  "La de la semana pasada se queda. El domingo empieza otra.": "Last week's stays. A new one starts Sunday.",
  "El domingo empieza otra, desde cero y sin deudas.": "A new one starts Sunday, from zero and owing nothing.",
  "Hoy es el último día": "Today is the last day",
  "Justo a tiempo": "Just in time",
  "Un registro hoy y queda {0}.": "One entry today and it's {0}.",
  "Quedan {0} días y hacen falta los {1}, empezando hoy.": "{0} days left and you need all {1}, starting today.",
  "Falta 1 día": "1 day to go",
  "Faltan {0} días": "{0} days to go",
  "Te quedan {0} días esta semana para {1}.": "You have {0} days left this week to {1}.",
  "TRAZADA": "DRAFTED",
  "EN LÍNEA": "ONLINE",
  "Semanas de antes": "Earlier weeks",
  "{0} {1}. {2}. Toca para ver tu calendario": "{0} {1}. {2}. Tap to see your calendar",
  "Toca la tarjeta para ver tu calendario": "Tap the card to see your calendar",
  "{0} de {1} días": "{0} of {1} days",
  "Este año": "This year",
  "Mes anterior": "Previous month",
  "Mes siguiente": "Next month",
  "día con algo": "day with something",
  "días con algo": "days with something",
  "Ir a mis misiones": "Go to my missions",
  "Tu racha": "Your streak",
  "tu mejor racha": "your best streak",
  "semana en el año": "week this year",
  "semanas en el año": "weeks this year",
  "días esta semana": "days this week",
  "Semana {0}: {1} días con algo o más": "Week {0}: {1} or more days with something",
  /* La bandeja del Modo Editor y lo que dice deshacer (0.7.134.1). El
     `{0}` de la primera son las teclas Ctrl Z, que no se traducen. */
  "Modo Editor": "Editor mode",
  "Acomodos": "Layouts",
  "Arrastra para acomodar · esquina inferior derecha para cambiar el tamaño · ✕ para quitar · {0} deshacer":
    "Drag to arrange · bottom-right corner to resize · ✕ to remove · {0} to undo",
  "Elige con qué quieres encontrarte al abrir la app. Acomodar tarjeta por tarjeta llegará más adelante, con un gesto pensado para el teléfono.":
    "Choose what you want to see when you open the app. Arranging card by card will come later, with a gesture made for the phone.",
  "Deshecho: {0}": "Undone: {0}",
  "acomodo {0}": "layout {0}",
  "mi acomodo {0}": "my layout {0}",
  "quitar {0}": "remove {0}",
  "añadir {0}": "add {0}",
  "mover {0}": "move {0}",
  "tamaño de {0}": "resize {0}",
  "Teléfono": "Phone",
  "Tableta": "Tablet",
  "Laptop": "Laptop",
  "Monitor": "Monitor",

  /* Los planes. Los NOMBRES se traducen porque las frases de al lado ya lo
     hacían —«You're on Free», «Move to the Founder plan»—, así que la columna
     que decía «Gratuito» discrepaba con el párrafo de encima. Los precios no:
     son importes de verdad, en pesos, y los cobra Stripe. */
  "Gratuito": "Free",
  "Fundador": "Founder",
  "Pro mensual": "Pro monthly",
  "Pro anual": "Pro yearly",
  "al mes": "a month",
  "Recomendado": "Recommended",
  "Tiempo limitado": "Limited time",
  /* ---------- La barra, las pantallas y los botones de siempre ---------- */
  "Resumen": "Summary",
  "Habilidades": "Skills",
  "Misiones": "Missions",
  "Talentos": "Talents",
  "Proyectos": "Projects",
  "Árbol de talentos": "Talent tree",
  "Árbol": "Tree",
  "Mi expedición": "My journey",
  "Informe": "Report",
  "Ajustes": "Settings",
  "Catálogo": "Catalog",
  "Crear": "Create",
  "Editar": "Edit",
  "Volver": "Back",
  "Atrás": "Back",
  "Cancelar": "Cancel",
  "Confirmar": "Confirm",
  "Continuar": "Continue",
  "Siguiente": "Next",
  "Añadir": "Add",
  "Actualizar": "Update",
  "Bienvenido": "Welcome",
  "salir": "exit",
  "Ir a Resumen": "Go to Summary",
  "Cerrar barra lateral": "Collapse sidebar",
  "Salir de pantalla completa": "Leave full screen",
  "Acomodar tablero": "Rearrange board",
  "Versión de la app": "App version",
  "Abriendo Norata…": "Opening Norata…",
  "Actualizar a la version nueva": "Update to the new version",
  "Hay una version nueva de Norata": "There's a new version of Norata",
  "Estás viendo números inventados, no son tus datos": "These are made-up numbers, not your data",
  "días de racha": "day streak",
  "de expedición": "of your journey",
  "¡Excelente!": "Nicely done",

  /* ---------- Misiones ---------- */
  "Nueva misión": "New mission",
  "¿Qué vas a hacer?": "What are you going to do?",
  "Detalle (opcional)": "Details (optional)",
  "Icono": "Icon",
  "Color": "Color",
  "¿Cada cuándo?": "How often?",
  "Todos los días": "Every day",
  "Días sueltos": "Certain days",
  "Una sola vez": "Just once",
  "Días de la semana": "Days of the week",
  "Veces al día": "Times a day",
  "Para misiones que se repiten en el día, como beber agua o hacer pausas.":
    "For missions you repeat through the day, like drinking water or taking breaks.",
  "Recompensa": "Reward",
  "Habilidad que entrena": "Skill it trains",
  "XP al cumplirla": "XP when you complete it",
  "Las misiones dan poco XP, pero todos los días. Ahí está su fuerza.":
    "Missions give little XP, but they give it every day. That's where their strength is.",
  "Guardar misión": "Save mission",
  "Eliminar misión": "Delete mission",
  "Ej. Caminar 20 minutos": "e.g. Walk for 20 minutes",
  "Algo que te ayude a recordar qué cuenta como cumplida.":
    "Something to help you remember what counts as done.",

  /* ---------- Proyectos y encargos ---------- */
  "Proyecto": "Project",
  "Encargo": "Assignment",
  "Nuevo encargo": "New assignment",
  "Nombre del encargo": "Assignment name",
  "A qué proyecto pertenece este encargo. Dentro de un proyecto, sus encargos se comparan entre sí.":
    "Which project this assignment belongs to. Inside a project, its assignments are compared with each other.",
  "¿Qué quieres lograr? (opcional)": "What do you want to achieve? (optional)",
  "Etapas": "Stages",
  "Divide el encargo en pasos concretos. El avance se mide con las etapas que marques como hechas.":
    "Break the assignment into concrete steps. Progress is measured by the stages you mark as done.",
  "Conexiones": "Connections",
  "XP al terminarlo": "XP when you finish it",
  "Guardar encargo": "Save assignment",
  "Eliminar encargo": "Delete assignment",
  "Ej. Mudanza, Lanzamiento, Portafolio…": "e.g. Moving, Launch, Portfolio…",
  "Ej. Rediseñar mi portafolio": "e.g. Redesign my portfolio",
  "En una frase: cómo se ve este encargo terminado.":
    "In one sentence: what this assignment looks like when it's done.",
  "Nueva etapa…": "New stage…",

  /* ---------- Habilidades ---------- */
  "Habilidad": "Skill",
  "Nueva habilidad": "New skill",
  "Nombre": "Name",
  "Rama": "Branch",
  "Agrupa habilidades afines, igual que las ramas de talentos y de trabajo.":
    "Groups related skills together, the same way talent and work branches do.",
  "Decaimiento": "Decay",
  "Habilidad blindada": "Protected skill",
  "Lo ganado nunca se pierde, aunque no practiques.":
    "What you've earned is never lost, even if you stop practicing.",
  "Días de gracia": "Grace days",
  "XP perdido / día": "XP lost per day",
  "Si pasas más días sin practicar que los días de gracia, la habilidad pierde XP cada día.":
    "If you go longer without practicing than your grace days, the skill loses XP every day.",
  "Guardar habilidad": "Save skill",
  "Eliminar habilidad": "Delete skill",
  "Ej. Dibujo, Cocina, Inglés…": "e.g. Drawing, Cooking, Spanish…",
  "Ej. Creatividad, Salud, Trabajo…": "e.g. Creativity, Health, Work…",

  /* ---------- Talentos ---------- */
  "Talento": "Talent",
  "Nuevo talento": "New talent",
  "Primero la rama: es el mapa donde vivirá este talento. Escribe una nueva o elige una existente.":
    "Start with the branch: it's the map this talent will live on. Type a new one or pick one you already have.",
  "Nombre del talento": "Talent name",
  "Descripción (opcional)": "Description (optional)",
  "Tipo de talento": "Talent type",
  "Plan de duración": "Time plan",
  "días": "days",
  "meses": "months",
  "Al comenzar arranca el plazo. Cuando termina confirmas si la lograste: si sí, el talento se vuelve permanente; si no, se pierde.":
    "Starting it starts the clock. When time is up you confirm whether you made it: if you did, the talent becomes permanent; if you didn't, it's lost.",
  "Divide la meta en pasos concretos y el avance sale de contarlos, sin porcentajes a ojo.":
    "Break the goal into concrete steps and progress comes from counting them, with no percentages guessed by eye.",
  "Puedes dejarla sin etapas": "You can leave it with no stages",
  ": entonces la meta entera es su propia etapa y se cierra de una vez.":
    ": then the whole goal is its own stage and closes in one go.",
  "Habilidad vinculada": "Linked skill",
  "Al completar el talento, esa habilidad recibe el XP de recompensa.":
    "When you complete the talent, that skill receives the reward XP.",
  "XP de recompensa": "Reward XP",
  "Requiere completar antes": "Requires finishing first",
  "¿Hacen falta todos?": "Are all of them needed?",
  "Guardar talento": "Save talent",
  "Eliminar talento": "Delete talent",
  "Ej. Dibujo, Música, Negocio…": "e.g. Drawing, Music, Business…",
  "Ej. Curso de ilustración digital": "e.g. Digital illustration course",
  "¿Qué desbloquea este talento? ¿Cuál es la meta concreta?":
    "What does this talent unlock? What's the concrete goal?",
  /* El rótulo del costo lo escribe `js/08-formularios.js` con la moneda de
     cada quien, así que el hueco es el código: «Cuánto costó (USD)». */
  "Cuánto costó ({0})": "What it cost ({0})",
  "Costo ({0}, opcional)": "Cost ({0}, optional)",

  /* ---------- Ajustes ---------- */
  "Mi perfil": "My profile",
  "Mi plan": "My plan",
  "Más preferencias": "More preferences",
  "Cómo te hablo, moneda y ritmo": "Currency and pace",
  "Cómo te hablo": "How I talk to you",
  "Cuánto tiempo tienes al día": "How much time you have each day",
  "Dónde se te suele caer": "Where it usually falls apart",
  "Al cambiarla convierto tus importes y guardo antes una copia.": "When you change it I convert your amounts and save a copy first.",
  "Vale para lo que crees a partir de ahora.": "It applies to what you create from now on.",
  "Cuánto aguanta una habilidad sin práctica antes de bajar.": "How long a skill holds without practice before it drops.",
  "Sin elegir, te hablo sin marcar género.": "Unset, I avoid gendered wording.",
  "Una de tus habilidades va con otros números.": "One of your skills uses different numbers.",
  "{0} de tus habilidades van con otros números.": "{0} of your skills use different numbers.",
  "Cómo te hablo, moneda, tu tiempo, dónde se te cae y exigencia": "Currency, your time, where you slip and how demanding",
  "Mis módulos": "My modules",
  "Mi apariencia": "My look",
  "Mi almacenamiento": "My storage",
  "Norata por dentro": "Inside Norata",
  "Tu sesión y la sincronía entre dispositivos": "Your session and syncing between devices",
  "Tu plan, qué incluye y hasta cuándo va": "Your plan, what it includes and how long it runs",
  "Qué módulos aparecen en el menú": "Which modules show up in the menu",
  "Con qué luz se ve Norata": "The light Norata is seen in",
  "Zona horaria, respaldos, copias y borrado": "Time zone, backups, copies and deletion",
  "El modo de pruebas, cuánta gente la usa y lo que se rompe":
    "Test mode, how many people use it and what breaks",

  "Sincronizar entre dispositivos": "Sync between devices",
  "Idioma": "Language",
  "En qué idioma te habla Norata. Cambiarlo no toca nada de lo que has escrito tú: tus habilidades, misiones y talentos se quedan como los nombraste.":
    "The language Norata speaks to you in. Changing it doesn't touch anything you wrote: your skills, missions and talents keep the names you gave them.",
  "Moneda": "Currency",
  "Con la que se escribe lo que te cuesta un talento y lo que llevas invertido. Al cambiarla te pregunto el tipo de cambio y convierto tus importes —guardando antes una copia—.":
    "The one used to write what a talent costs you and what you've invested so far. When you change it I'll ask you for the exchange rate and convert your amounts — saving a copy first.",
  "Qué tan exigente lo quieres": "How demanding you want it",
  "Cuánto aguanta una habilidad sin que la practiques antes de empezar a bajar, y a qué ritmo baja. Es lo que eliges al armar tu tablero, y aquí se cambia cuando quieras.":
    "How long a skill holds up without practice before it starts dropping, and how fast it drops. It's what you pick when you build your board, and you can change it here whenever you want.",
  "Secciones del menú": "Menu sections",
  "Apaga las que no uses y el menú deja de mostrarlas. No se borra nada: al volver a encenderlas, todo sigue donde estaba.":
    "Turn off the ones you don't use and the menu stops showing them. Nothing is deleted: turn them back on and everything is right where it was.",
  "Ver otra vez qué hace cada sección": "See again what each section does",
  "Zona horaria": "Time zone",
  "Las rachas, el decaimiento y las misiones se calculan con esta zona horaria, no con la del dispositivo. Así tu progreso no se descuadra si viajas o abres la app desde otra computadora.":
    "Streaks, decay and missions are calculated with this time zone, not the device's. That way your progress doesn't drift if you travel or open the app from another computer.",
  "Zona horaria actual": "Current time zone",
  "de este dispositivo": "from this device",
  "Zona horaria actualizada": "Time zone updated",
  "Respaldos": "Backups",
  "Exportar respaldo (JSON)": "Export backup (JSON)",
  "Importar respaldo": "Import backup",
  "Copias de seguridad automáticas": "Automatic safety copies",
  "Antes de juntar los cambios de dos dispositivos, o de cambiar de cuenta, se guarda aquí una copia de lo que había. Se conservan las tres más recientes.":
    "Before merging changes from two devices, or switching accounts, a copy of what was there is saved here. The three most recent ones are kept.",
  "Zona de peligro": "Danger zone",
  "Vaciar la app": "Empty the app",
  "Se van tus habilidades, misiones, talentos, proyectos y todo el progreso que llevas. No se puede deshacer. Con la sesión abierta, el vaciado también viaja a tus otros dispositivos;":
    "Your skills, missions, talents, projects and all the progress you've made are gone. This can't be undone. With your session open, the wipe travels to your other devices too;",
  "tu cuenta no se toca": "your account isn't touched",
  "y puedes seguir usándola.": "and you can keep using it.",
  "Borrar todos los datos": "Delete all data",

  /* ---------- Idioma y moneda ---------- */
  "Español de México": "Mexican Spanish",
  "English": "English",
  "Antes de empezar": "Before you start",
  "Dos cosas que puedes cambiar después en Ajustes, cuando quieras.":
    "Two things you can change later in Settings, whenever you want.",
  "¿En qué idioma?": "Which language?",
  "¿Con qué moneda cuentas tu dinero?": "Which currency do you count your money in?",
  "Es con la que se escribe lo que te cuesta un talento y lo que llevas invertido.":
    "It's the one used to write what a talent costs you and what you've invested so far.",
  "Listo, la app ya está en este idioma": "Done, the app is in this language now",
  "Listo, tu moneda ahora es": "Done, your currency is now",
  "Escribe un tipo de cambio mayor que cero.": "Enter an exchange rate greater than zero.",
  "importe guardado": "saved amount",
  "importes guardados": "saved amounts",
  "importe convertido": "amount converted",
  "importes convertidos": "amounts converted",
  "Pasar de {0} a {1}": "Switching from {0} to {1}",
  "Voy a reescribir {0} {1} con este tipo de cambio. Antes guardo una copia completa, y la puedes restaurar desde Mi almacenamiento.":
    "I'll rewrite {0} {1} using this exchange rate. I'll save a full copy first, and you can restore it from My storage.",
  "Cuántos {0} vale un {1}": "How many {0} one {1} is worth",
  "Es una referencia de {0}. Si sabes el tuyo, escríbelo.":
    "This is a reference rate from {0}. If you know yours, type it in.",
  "Convertir mis importes a {0}": "Convert my amounts to {0}",
  "Cambio del {0}, según {1}. Puedes escribir el tuyo.":
    "Rate from {0}, according to {1}. You can type your own.",
  "Último cambio que pude conseguir, del {0}. Puedes escribir el tuyo.":
    "The most recent rate I could get, from {0}. You can type your own.",
  /* `CAMBIO_FECHA` (js/01-base.js). Al subir los tipos de cambio hay que
     cambiar esta línea también, o la app en inglés dirá la fecha en español
     dentro de una frase inglesa —que es justo como salió la primera vez. */
  "3 de septiembre de 2026": "September 3, 2026",
  "Listo: {0} {1} a {2}": "Done: {0} {1} to {2}",

  /* ---------- El asistente: las tres preguntas ---------- */
  "Pregunta 1 de 3": "Question 1 of 3",
  "Pregunta 2 de 3": "Question 2 of 3",
  "Pregunta 3 de 3": "Question 3 of 3",
  "¿Qué partes de tu vida quieres mejorar?": "Which parts of your life do you want to improve?",
  "Elige de una a tres. Con eso armo tus primeras habilidades, misiones y ramas — después puedes cambiar todo.":
    "Pick one to three. With that I'll build your first skills, missions and branches — you can change all of it afterwards.",
  "¿Qué tan exigente lo quieres?": "How demanding do you want it?",
  "Esto define cuánto tiempo puedes dejar una habilidad sin practicar antes de que empiece a bajar.":
    "This sets how long you can leave a skill without practice before it starts dropping.",
  "¿Hay algo que estés construyendo ahora?": "Is there something you're building right now?",
  "Un proyecto con etapas: mudarte, lanzar algo, terminar un trámite. Si no hay nada, puedes saltarlo.":
    "A project with stages: moving house, launching something, getting paperwork done. If there's nothing, you can skip it.",
  "Nombre del proyecto (opcional)": "Project name (optional)",
  "Ej. Renovar mi cuarto": "e.g. Redo my room",
  "O toca una de estas": "Or tap one of these",
  "Armar mi tablero": "Build my board",
  "Pregunta {0} de {1}": "Question {0} of {1}",

  /* ---- Las tres preguntas que llegaron con la bienvenida larga (0.7.93) ----
     La del GÉNERO no está aquí y no falta: no se enseña en inglés, así que sus
     tres opciones y su explicación no llegan nunca a `tx()`. Traducirlas sería
     mantener una pantalla que nadie ve. */
  "¿Cuánto tiempo tienes de verdad al día?": "How much time do you really have each day?",
  "Lo que contestes decide cuántas habilidades te pongo, si la misión es diaria o de tres días, y cuánto tiempo doy a cada meta. Sé honesto: es más fácil subir después que ir siempre debiendo.":
    "Your answer decides how many skills I set up, whether the mission is daily or three days a week, and how long I give each goal. Be honest: it's easier to raise it later than to always be behind.",
  "Diez minutos al día": "Ten minutes a day",
  "Lo justo para no romper la racha": "Just enough not to break the streak",
  "Media hora": "Half an hour",
  "Algo cada día, sin que sea un turno": "Something every day, without it being a shift",
  "Una hora o más": "An hour or more",
  "Tengo hueco de verdad y quiero usarlo": "I have real room and I want to use it",

  "¿Dónde se te suele caer?": "Where does it usually fall apart?",
  "Con esto decido qué NO ponerte: menos plazos si te cuesta arrancar, menos metas largas si te cuesta sostener, y una rama más corta si lo que te cuesta es cerrar. Si no te reconoces en ninguna, sáltala.":
    "This decides what NOT to give you: fewer deadlines if starting is hard, fewer long goals if keeping it up is hard, and a shorter branch if closing things is what gets you. If none of them is you, skip it.",
  "Me cuesta arrancar": "Starting is hard for me",
  "Lo pienso mucho y no doy el primer paso": "I think it over and never take the first step",
  "Me cuesta sostenerlo": "Keeping it up is hard for me",
  "Empiezo con todo y a las dos semanas lo dejo": "I start strong and drop it two weeks in",
  "Me cuesta terminar": "Finishing is hard for me",
  "Tengo cinco cosas a medias y ninguna cerrada": "I have five things half done and none closed",

  /* CINCO y no seis, y no es un despiste: la pregunta del género no sale en
     inglés —allí el sustantivo no marca género y contestarla no cambiaría
     nada—, así que el cuestionario mide una pantalla menos. Ver
     `preguntaGenero` en js/09-inicio.js. */
  "Armar mi tablero en 6 preguntas": "Build my board in 5 questions",
  "Tu tablero está listo": "Your board is ready",
  "{0} área para empezar": "{0} area to start with",
  "{0} áreas para empezar": "{0} areas to start with",

  /* La exigencia. Los nombres son de carácter, no de intensidad: «Gentle» y
     no «Easy» — no se está eligiendo una dificultad, se está eligiendo cuánto
     margen te das. */
  "Tranquilo": "Gentle",
  "Equilibrado": "Balanced",
  "Exigente": "Demanding",
  "14 días de gracia. Para empezar sin presión.": "14 grace days. To start without pressure.",
  "7 días de gracia. El punto medio recomendado.": "7 grace days. The recommended middle ground.",
  "3 días de gracia. Si fallas, se nota rápido.": "3 grace days. If you slip, it shows fast.",

  /* ---------- Las ocho áreas del asistente ----------
     Empiezan todas por un VERBO desde la 0.7.87, y en inglés igual: lo que
     se elige ahí no es un tema, es algo que uno va a hacer. Las siete que
     cambiaron de nombre se cambiaron aquí también en vez de dejar las viejas
     al lado: una clave que ya no pide nadie no avisa de que sobra. */
  "Mover mi cuerpo": "Move my body",
  "Aprender algo nuevo": "Learn something new",
  "Dibujar y pintar": "Draw and paint",
  "Ordenar mi dinero": "Sort out my money",
  "Cocinar en casa": "Cook at home",
  "Descansar de verdad": "Really rest",
  "Cuidar a mi gente": "Look after my people",
  "Avanzar en mi trabajo": "Get ahead at work",

  /* Las ramas donde nacen los talentos de cada área */
  "Salud": "Health",
  "Aprender": "Learning",
  "Creatividad": "Creativity",
  "Dinero": "Money",
  "Casa": "Home",
  "Bienestar": "Wellbeing",
  "Personas": "People",
  "Trabajo": "Work",
  "Personal": "Personal",
  "Talento creado en la rama {0}": "Talent created in the {0} branch",

  /* Las habilidades que siembra el asistente */
  "Ejercicio": "Exercise",
  "Correr": "Running",
  "Lectura": "Reading",
  "Idiomas": "Languages",
  "Dibujo": "Drawing",
  "Pintura": "Painting",
  "Escucha": "Listening",
  "Finanzas": "Finance",
  "Organización": "Organization",
  "Cocina": "Cooking",
  "Repostería": "Baking",
  "Meditación": "Meditation",
  "Yoga": "Yoga",
  "Oratoria": "Public speaking",
  "Carisma": "Charisma",
  "Negociación": "Negotiation",

  /* Las misiones de cada área */
  "Moverme 20 minutos": "Move for 20 minutes",
  "Estudiar 15 minutos": "Study for 15 minutes",
  "Dibujar diez minutos": "Draw for ten minutes",
  "Anotar mis gastos del día": "Write down today's spending",
  "Cocinar en vez de pedir": "Cook instead of ordering in",
  "10 minutos sin pantallas": "10 minutes with no screens",
  "Escribirle a alguien": "Message someone",
  "Una hora de trabajo profundo": "One hour of deep work",

  /* Las ideas de proyecto de la pregunta 3 */
  "Correr mi primera carrera": "Run my first race",
  "Armar mi rutina en casa": "Set up my home routine",
  "Terminar el curso que dejé a medias": "Finish the course I left halfway",
  "Sacar mi certificado": "Get my certificate",
  "Montar mi portafolio": "Put together my portfolio",
  "Preparar mi primera exposición": "Put together my first show",
  "Publicar mi primer trabajo": "Publish my first piece",
  "Salir de una deuda": "Get out of debt",
  "Armar mi presupuesto del año": "Build my budget for the year",
  "Montar mi recetario": "Build my own recipe book",
  "Equipar bien mi cocina": "Set up my kitchen properly",
  "Arreglar mis horarios de sueño": "Fix my sleep schedule",
  "Planear unas vacaciones de verdad": "Plan a real vacation",
  "Organizar una reunión con los míos": "Get my people together",
  "Preparar un regalo que lleve tiempo": "Make a gift that takes time",
  "Cambiar de trabajo": "Change jobs",
  "Lanzar algo propio": "Launch something of my own",

  /* Las tres etapas del proyecto que crea el asistente */
  "Definir qué significa terminarlo": "Define what finishing it means",
  "Primer paso concreto": "First concrete step",
  "Revisar avance": "Review progress",
  "Proyecto creado desde la bienvenida": "Project created from the welcome",

  /* Los cuarenta y ocho talentos: SEIS por área desde la 0.7.87, del primer
     peldaño a la cima. Son copy, no etiquetas: se reescriben para que suenen
     como algo que uno se diría a sí mismo, no como la traducción de otra
     frase. Van en el orden del rombo — raíz, los dos caminos, la cima—, que
     es como están en `ONBOARD_AREAS`. */
  "Caminar 20 minutos tres días seguidos": "Walk 20 minutes three days in a row",
  "Aguantar 5 minutos corriendo sin parar": "Run 5 minutes without stopping",
  "Moverme tres veces por semana, un mes": "Move three times a week for a month",
  "Correr 5 kilómetros de una tirada": "Run 5 kilometers in one go",
  "Una rutina que sostengo sin pensarla": "A routine I keep without thinking about it",
  "Correr 10 kilómetros seguidos": "Run 10 kilometers without stopping",

  "Terminar el primer capítulo": "Finish the first chapter",
  "Estudiar diez días seguidos": "Study ten days in a row",
  "Llegar a la mitad del curso": "Reach the middle of the course",
  "Explicarle a alguien lo que aprendí": "Explain what I learned to someone",
  "Usar lo aprendido en algo real": "Use what I learned on something real",
  "Terminar el curso entero": "Finish the whole course",

  "Diez bocetos sin borrar ninguno": "Ten sketches without erasing a single one",
  "Terminar algo y no dejarlo a medias": "Finish something instead of leaving it halfway",
  "Crear algo cada semana, dos meses": "Make something every week for two months",
  "Enseñárselo a alguien que no soy yo": "Show it to someone who isn't me",
  "Llenar un cuaderno entero": "Fill a whole sketchbook",

  "Saber cuánto entra y cuánto sale": "Know what comes in and what goes out",
  "Un mes entero anotando todo": "A whole month writing everything down",
  "Recortar un gasto que no echo de menos": "Cut an expense I don't miss",
  "Ahorrar mi primer mes de gastos": "Save my first month of expenses",
  "Apartar algo el día que cobro": "Set something aside on payday",
  "Fondo de emergencia completo": "A full emergency fund",

  "Tres recetas que me salen sin mirar": "Three recipes I can make without looking",
  "Cocinar para alguien más": "Cook for someone else",
  "Una semana entera cocinando en casa": "A whole week cooking at home",
  "Inventar un plato mío": "Invent a dish of my own",
  "Diez recetas de memoria": "Ten recipes by heart",
  "Una cena entera hecha por mí": "A whole dinner made by me",

  "Siete días acostándome a la misma hora": "Seven days going to bed at the same time",
  "Una semana sin pantallas en la cama": "A week with no screens in bed",
  "Dormir bien un mes seguido": "Sleep well for a month straight",
  "Un día entero sin prisa, a propósito": "A whole day with no rush, on purpose",
  "Parar diez minutos cada día, tres meses": "Stop for ten minutes a day, three months",
  "Un descanso que ya no tengo que planear": "Rest I no longer have to plan",

  "Escribirle a tres personas pendientes": "Message three people I've been meaning to",
  "Ver a alguien en persona, no por mensaje": "See someone in person, not by message",
  "Ver a mis amigos una vez al mes": "See my friends once a month",
  "Organizar yo el plan, sin esperar": "Make the plan myself instead of waiting",
  "Escuchar a alguien sin mirar el teléfono": "Listen to someone without checking my phone",
  "Una costumbre que nos junte sin avisar": "A habit that brings us together without planning",

  "Una hora sin interrupciones, cinco días": "One hour with no interruptions, five days",
  "Terminar eso que llevo aplazando": "Finish the thing I keep putting off",
  "Un mes cerrando lo que empiezo": "A month closing what I start",
  "Pedir lo que me toca pedir": "Ask for what I'm owed",
  "Dejar escrito el día siguiente, una semana": "Write down tomorrow before it starts, a week",
  "Certificarme en lo mío": "Get certified in my field",

  /* ================= Tanda 2 =================
     El Resumen, la puerta, el detalle, los formularios y los talentos.
     Salieron de envolver con `tx()` el texto de cinco archivos y de partir
     a mano las frases que llevaban datos dentro.

     Dos cosas que se aprendieron envolviendo, y que valen para la tanda
     siguiente:

     - **Los trozos sueltos son un riesgo, no un ahorro.** «Te quedan» + un
       número + «días de gracia» parece traducible por partes hasta que el
       inglés quiere el número en otro sitio. Lo que lleva datos dentro va
       con `` T`` `` y una sola clave con `{0}`.
     - **El singular y el plural son DOS claves.** «Te queda 1 día» y «te
       quedan 3 días» ya eran dos frases en español; fingir que son una sola
       obliga al inglés a elegir entre «day» y «days» sin saber cuál toca. */

  "Tu expedición empieza aquí": "Your journey starts here",
  "Convierte tu vida en un videojuego: misiones que haces hoy, habilidades que suben con la práctica, talentos que compras con dinero real y proyectos que avanzan por etapas.":
    "Turn your life into a video game: missions you do today, skills that rise with practice, talents you buy with real money, and projects that advance stage by stage.",
  /* CINCO y no seis, y no es un despiste: la pregunta del género no sale en
     inglés —allí el sustantivo no marca género y contestarla no cambiaría
     nada—, así que el cuestionario mide una pantalla menos. Ver
     `preguntaGenero` en js/09-inicio.js. */
  "Ver un ejemplo completo": "See a full example",
  "Empezar de cero": "Start from scratch",
  "El plan venció — confirma si lo lograste": "The plan is up — confirm whether you made it",
  "Aún no registras práctica hoy": "You haven't logged any practice today",
  "Una sesión corta mantiene viva tu racha": "A short session keeps your streak alive",
  "de racha": "streak",
  "esta semana": "this week",
  "Misiones de hoy": "Today's missions",
  "Ver todas": "See all",
  "XP · 7 DÍAS": "XP · 7 DAYS",
  "EN CURSO": "IN PROGRESS",
  "Atención hoy": "Needs you today",
  "Todo bajo control. Nada urge hoy — sigue explorando.":
    "All under control. Nothing is urgent today — keep exploring.",
  /* El bloque se topa en tres (ver `ATENCION_TOPE` en js/05-resumen.js) y esto
     es lo que cierra la cuenta. «Ficha» es la pantalla de esa habilidad o de
     ese proyecto, que en inglés no es «file» sino el sitio donde vive. */
  /* ---- La ventana de vuelta (0.7.125) ----
     Lo que hay que salvar al traducirla no son las palabras: es que el primer
     bloque suene a inventario de lo que tienes y el segundo a parte meteorológico
     — nunca a factura. «Se movió» y no «perdiste», y en inglés igual. */
  "Pasaron {0} días": "It's been {0} days",
  "Antes del tablero, un momento para ver cómo quedó todo.":
    "Before the board, a moment to see how everything held up.",
  "Lo que sigue siendo tuyo": "What's still yours",
  "Lo que se movió mientras tanto": "What shifted meanwhile",
  "niveles, en tu habilidad": "levels, in your one skill",
  "niveles, repartidos en {0} habilidades": "levels, across {0} skills",
  "talento que ya es tuyo": "perk that's already yours",
  "talentos que ya son tuyos": "perks that are already yours",
  "días seguidos, tu mejor racha": "days in a row, your best streak",
  "XP de desgaste, en una habilidad": "XP of decay, in one skill",
  "XP de desgaste, repartidos en {0} habilidades": "XP of decay, across {0} skills",
  "habilidad bajó de nivel": "skill dropped a level",
  "habilidades bajaron de nivel": "skills dropped a level",
  "plan de talento venció": "perk plan ran out",
  "planes de talento vencieron": "perk plans ran out",
  "Ir a mi tablero": "Go to my board",
  "Hay una más, en su propia ficha.": "There's one more, on its own page.",
  "Hay {0} más, cada una en su ficha.": "There are {0} more, each on its own page.",
  "Listos para empezar": "Ready to start",
  "Estos talentos están desbloqueados y esperando. Empieza uno para ponerlo en progreso.":
    "These talents are unlocked and waiting. Start one to put it in progress.",
  "Listo": "Done",
  "Nivel de tu personaje": "Your character's level",
  "Sin habilidades todavía": "No skills yet",
  "Empieza por el catálogo: verlas en cero es lo que te recuerda que existen. Luego puedes crear las tuyas.":
    "Start with the catalog: seeing them at zero is what reminds you they exist. Then you can create your own.",
  "Ver el catálogo": "See the catalog",
  "Crear una a mano": "Create one by hand",
  "Los hitos": "Milestones",
  "Pasaste el último de la lista. A partir de aquí, cada día es récord.":
    "You passed the last one on the list. From here on, every day is a record.",
  "＋ Del catálogo": "＋ From the catalog",
  "No sé cuál encaja con ese nombre; elígela tú si quieres.":
    "I don't know which one fits that name; pick it yourself if you want.",
  "por la rama": "via the branch",
  "ya las tienes": "you already have them",
  "Ver el informe": "See the report",
  /* El bloque de ascenso a Fundador (0.7.116). Las dos primeras llevan `<b>`
     dentro de la clave porque la negrita es parte de la frase, no del formato:
     lo que se destaca es la promesa, y en inglés cae en las mismas palabras. */
  "<b>Un pago y Norata es tuya para siempre.</b> Se acaban las renovaciones y las fechas: al completarlo, tu {0} se cierra solo y los días que ya pagaste se te abonan aquí abajo.":
    "<b>One payment and Norata is yours for good.</b> No more renewals, no more dates: when you finish, your {0} closes itself and the days you already paid for are credited below.",
  "<b>Un pago y Norata es tuya para siempre.</b> Se acaban las renovaciones y las fechas: al completarlo, tu {0} se cierra solo.":
    "<b>One payment and Norata is yours for good.</b> No more renewals, no more dates: when you finish, your {0} closes itself.",
  "Prorrateo de tu {0}": "Prorated credit from your {0}",
  "Total estimado del ascenso": "Estimated total to upgrade",
  "El prorrateo son los días que todavía no has usado de tu {0}, no el recibo completo: la parte que ya disfrutaste se queda gastada. La cifra exacta la calcula Stripe y la ves antes de meter la tarjeta.":
    "The prorated credit covers the days you have not used yet from your {0}, not the whole receipt: the part you already enjoyed stays spent. Stripe works out the exact figure and you see it before entering your card.",
  "Tu {0} entró con un cupón: se cobraron ${1} MXN y no el precio de lista. El prorrateo sale de lo que pagaste, por eso es más chico.":
    "Your {0} came in with a coupon: you were charged ${1} MXN, not the list price. The prorated credit comes from what you paid, which is why it is smaller.",
  "Pasar a {0}": "Upgrade to {0}",
  "Quiero {0}": "I want {0}",
  "Más opciones de esta rama": "More options for this branch",
  "Sube:": "Raises:",
  "Crear tu cuenta": "Create your account",
  "¿Cómo te llamas?": "What's your name?",
  "¿Cómo te decimos?": "What should we call you?",
  "Tu correo": "Your email",
  "Contraseña": "Password",
  "Repítela": "Type it again",
  "Crear cuenta": "Create account",
  "Iniciar sesión": "Sign in",
  "Volver a mi cuenta": "Back to my account",
  /* Los tres pasos del alta (`crear-pasos`, `js/10c-portada.js`). La puerta se
     abre en inglés igual que en español, así que un paso sin traducir se ve en
     mitad del camino y no al final, que es donde se mira. */
  "¿Cuál es tu correo?": "What's your email?",
  "Con él entras, y ahí llega lo que la app te mande.":
    "You sign in with it, and it's where anything the app sends you lands.",
  "Elige una contraseña": "Pick a password",
  "Larga es mejor que rara: una frase que recuerdes gana a ocho símbolos.":
    "Long beats strange: a phrase you'll remember wins over eight symbols.",
  "Una última cosa": "One last thing",
  "Es lo que usaré para hablarte, empezando por el correo de confirmación.":
    "It's what I'll use to talk to you, starting with the confirmation email.",
  "¿Ya tienes una?": "Already have one?",
  "Entra aquí": "Sign in here",
  "Esta cuenta se va a borrar": "This account is set to be deleted",
  "Pediste borrar": "You asked to delete",
  ", y se hará el": ", and it will happen on",
  ". Hasta ese día puedes recuperarla con todo tu progreso intacto.":
    ". Until that day you can recover it with all your progress intact.",
  "Borrarla ahora, sin esperar": "Delete it now, without waiting",
  "Dejarlo como está y salir": "Leave it as it is and exit",
  "Gracias por el tiempo que le diste a Norata. Lo que aprendiste jugando a esto sigue siendo tuyo, esté o no la app de por medio.":
    "Thank you for the time you gave Norata. What you learned playing this is still yours, with or without the app in between.",
  "Volver a entrar": "Sign back in",
  "Ir a la web de Norata": "Go to the Norata website",
  "Ya casi: te mandé un correo": "Almost there: I sent you an email",
  "Va para": "It's on its way to",
  /* En inglés no se entrecomilla el nombre del botón. Los seis correos están
     escritos en español y se pegan a mano en Supabase, así que el botón dice
     «Confirmar mi correo» le hable la app en el idioma que le hable: prometer
     aquí un rótulo en inglés sería mandar a buscar algo que no está. */
  ". Ábrelo y pulsa «Confirmar mi correo»: con eso tu cuenta queda lista y ya puedes entrar.":
    ". Open it and press the confirm button: that's what leaves your account ready, and then you can sign in.",
  "El enlace no dura para siempre, así que mejor ahora que mañana. Si se te pasa, desde aquí te mando otro.":
    "The link doesn't last forever, so better now than tomorrow. If it expires on you, I'll send another one from here.",
  "Mandar otro": "Send another one",
  "Ya lo confirmé: entrar": "I confirmed it: sign in",
  "Reenviar el correo": "Send the email again",
  "Si no aparece en unos minutos, míralo en la carpeta de no deseado.":
    "If it doesn't show up in a few minutes, check your spam folder.",
  "Escribe tu contraseña y sigues donde lo dejaste.":
    "Type your password and you're right where you left off.",
  "Tu vida como videojuego: habilidades que suben con la práctica y metas que avanzan de verdad.":
    "Your life as a video game: skills that rise with practice and goals that actually move.",
  "¿Olvidaste tu contraseña?": "Forgot your password?",
  "Mínimo {0} caracteres. Cuanto más larga, mejor.":
    "At least {0} characters. The longer, the better.",
  "Al continuar aceptas los {0} y el {1} de Norata.":
    "By continuing you agree to Norata's {0} and {1}.",

  /* Esta no es de la puerta: la escribe el informe de un periodo
     (`js/10h-lecturas.js`). Vive aquí desde que se escribieron juntas. */
  "Tienes por delante un camino largo, y se recorre en días pequeños.":
    "You have a long road ahead, and it's walked in small days.",

  /* ---- Las 24 frases del panel de la puerta (`PUERTA_FRASES`, js/12-login.js) ----

     Traducirlas es más difícil que traducir un rótulo, porque lo que hay que
     salvar no son las palabras: es la VUELTA del final. Una traducción literal
     que pierde el giro deja una frase correcta y muerta, que es justo lo que
     este banco se rehizo para no tener. Cuando la broma no cruza, se cambia la
     broma.

     Al tocar una frase en `12-login.js` hay que venir aquí: la clave es el
     texto español entero, así que cambiarle una coma allí deja la traducción
     huérfana y la puerta en inglés enseña español, sin avisar. */

  /* Quien vuelve. */
  "Del otro lado está todo lo tuyo, tal como lo dejaste.":
    "Everything of yours is on the other side, just as you left it.",
  "Tus cosas no se enteraron de que te fuiste.":
    "Your stuff never noticed you were gone.",
  "Volver también cuenta. De hecho, es la parte difícil.":
    "Coming back counts too. It's the hard part, actually.",
  "Tu expedición sigue abierta. Nunca tuvo prisa.":
    "Your expedition is still open. It was never in a hurry.",
  "Hoy basta con una cosa pequeña. En serio, con una.":
    "One small thing is enough today. Seriously, one.",
  "La racha se corta; el camino no.":
    "A streak breaks; the road doesn't.",
  "Tus habilidades bajan si las dejas. Nunca vuelves a empezar de cero.":
    "Your skills drop if you leave them. You never start over from zero.",
  "Lo que dejaste a medias sigue a medias, que es mucho mejor que en blanco.":
    "What you left half done is still half done, which beats blank by a lot.",
  "Entra, mira qué toca hoy y cierra. Nadie te va a pedir más.":
    "Come in, see what today asks, and close it. Nobody's going to ask you for more.",
  "Volviste, que es más de lo que hiciste con las otras apps que bajaste.":
    "You came back, which is more than you did with the other apps you downloaded.",

  /* Quien llega nuevo. */
  "Aquí las habilidades bajan si las dejas. Sí, ya sabemos cuál estás pensando.":
    "Skills drop here if you leave them. Yes, we know which one you're thinking of.",
  "Aquí nadie te regaña por fallar. Solo ves el número, que es peor.":
    "Nobody here scolds you for missing a day. You just see the number, which is worse.",
  "Si tu vida fuera un videojuego, llevarías rato sin abrir el menú de personaje.":
    "If your life were a video game, you'd have gone a while without opening the character menu.",
  "Lo grande no cabe en una lista de pendientes. Por eso aquí hay un árbol.":
    "The big things don't fit in a to-do list. That's why there's a tree in here.",
  "Subes de nivel por hacerlo, no por planearlo. Una lástima, ya sé.":
    "You level up for doing it, not for planning it. A shame, I know.",
  "Una lista de pendientes te recuerda lo que debes. Esto te enseña lo que llevas.":
    "A to-do list reminds you what you owe. This one shows you what you've got.",
  "«Algún día» no es una fecha. Aquí es una etapa, y tiene barra de avance.":
    "“Someday” isn't a date. In here it's a stage, and it has a progress bar.",
  "La racha cuenta semanas, no días. Un mal martes no te la tumba.":
    "Your streak counts weeks, not days. One bad Tuesday won't knock it down.",
  "No todo está abierto el primer día. Como en cualquier juego que valga la pena.":
    "Not everything is open on day one. Like in any game worth playing.",
  "Misiones para hoy, que se marcan de un toque.":
    "Missions for today, checked off in one tap.",
  "Habilidades que suben con la práctica y bajan si las dejas.":
    "Skills that rise with practice and slip if you leave them.",
  "Talentos y proyectos, que se abren conforme avanzas.":
    "Talents and projects, which open up as you go.",
  "Empezar es gratis": "Starting is free",
  "Ya sé en qué idioma hablarte. Falta una cosa, y también se cambia después en Ajustes, cuando quieras.":
    "I already know which language to speak to you in. One thing left, and it also changes later in Settings, whenever you want.",
  "¿Todavía no tienes cuenta?": "Don't have an account yet?",
  "Créala aquí": "Create one here",
  "Continuar con Google": "Continue with Google",
  "Crear cuenta con Google": "Create account with Google",
  "Elige tu contraseña nueva. Con ella entrarás en todos tus dispositivos.":
    "Choose your new password. You'll use it to sign in on all your devices.",
  "Contraseña nueva": "New password",
  "Guardar y entrar": "Save and sign in",
  "Mostrar la contraseña": "Show the password",
  "Volver a iniciar sesión": "Back to sign in",
  "Tu nombre": "Your name",
  "Tu apodo": "Your nickname",
  "tu@correo.com": "you@email.com",
  "Sin misiones todavía": "No missions yet",
  "Las misiones son lo que haces hoy: pequeñas, repetibles y con recompensa. Son las que mantienen viva tu racha y hacen subir tus habilidades sin que lo notes.":
    "Missions are what you do today: small, repeatable and rewarding. They're what keeps your streak alive and raises your skills without you noticing.",
  "Crear mi primera misión": "Create my first mission",
  "una vez": "once",
  "del día": "of the day",
  "Arrastra una misión de una columna a otra: a la semana queda pospuesta, a las terminadas queda cerrada. El ＋ de cada columna crea una misión ya puesta ahí.":
    "Drag a mission from one column to another: to the week it's postponed, to done it's closed. Each column's ＋ creates a mission already placed there.",
  "Sin proyectos todavía": "No projects yet",
  "Un proyecto es algo que estás construyendo y que avanza por encargos divididos en etapas. La app mide tu ritmo y te dice cuáles proyectos siguen vivos y cuáles te conviene soltar.":
    "A project is something you're building that advances through assignments split into stages. The app measures your pace and tells you which projects are still alive and which are worth letting go.",
  "Crear mi primer proyecto": "Create my first project",
  "Avance de lo que construyes": "Progress on what you're building",
  "Decisión pendiente": "Decision pending",
  "Estos encargos llevan mucho sin avanzar. Retomarlos o soltarlos libera tu atención — dejarlos en el limbo es lo único que no ayuda.":
    "These assignments haven't moved in a long time. Picking them up or letting them go frees your attention — leaving them in limbo is the only thing that doesn't help.",
  "Arrastra aquí el encargo que quieras, o crea uno con el ＋.":
    "Drag any assignment here, or create one with the ＋.",
  "Todavía no hay encargos en este proyecto. Créale el primero con el ＋.":
    "There are no assignments in this project yet. Create the first one with the ＋.",
  "Arrastra para acomodar · tira del punto ▸ hacia otro encargo para ponerlo después · toca una línea para cortarla · el círculo":
    "Drag to arrange · pull the ▸ dot onto another assignment to put it after · tap a line to cut it · the circle",
  "cambia si hacen falta todos sus requisitos o basta uno":
    "switches between needing all its requirements or just one",
  "Toca un encargo para abrirlo · arrástralo para acomodarlo · clic derecho para conectar, crear y más":
    "Tap an assignment to open it · drag it to arrange it · right-click to connect, create and more",
  "Sin etapas todavía. Divide el encargo en pasos concretos para poder medir su avance.":
    "No stages yet. Break the assignment into concrete steps so its progress can be measured.",
  "Dar por terminado": "Mark as finished",
  "Pausar por ahora": "Pause for now",
  "Sin movimientos todavía.": "No activity yet.",
  "Va después de": "Comes after",
  "Basta con que termine cualquiera de ellos.": "Any one of them finishing is enough.",
  "Hacen falta todos.": "All of them are needed.",
  "Se cambia en el mapa, con el círculo <b>Y/O</b>.":
    "You change it on the map, with the <b>Y/O</b> circle.",
  "Este encargo <b>espera su turno</b>: no lo puedes avanzar hasta que termine lo de arriba.":
    "This assignment <b>waits its turn</b>: you can't move it forward until the ones above are done.",
  "Este encargo esperaba su turno, y ya le toca.":
    "This assignment was waiting its turn, and now it's up.",
  "Este encargo <b>solo va después</b>: la app deja de sugerírtelo hasta que toque, pero puedes adelantarlo cuando quieras.":
    "This assignment <b>just comes later</b>: the app stops suggesting it until its time, but you can move it up whenever you want.",
  "Dejar que lo adelante": "Let me move it up",
  "Que espere su turno": "Make it wait its turn",
  "ÚLTIMO AVANCE": "LAST PROGRESS",
  "espera su turno": "waits its turn",
  "solo va después": "just comes later",
  "Sin estrenar.": "Not started.",
  "Sin estrenar todavía: nada que perder hasta que registres tu primera práctica.":
    "Not started yet: nothing to lose until you log your first practice.",
  "En decaimiento:": "Decaying:",
  "Habilidad blindada: nunca pierde XP.": "Protected skill: it never loses XP.",
  "Te quedan": "You have",
  "Todavía no hay actividad registrada.": "No activity logged yet.",
  "Registrar práctica": "Log practice",
  "Registro cerrado por hoy: ya sumaste medio día de práctica en esta habilidad.":
    "Logging is closed for today: you've already added half a day of practice to this skill.",
  "Registrar y ganar XP": "Log it and earn XP",
  "Marca los movimientos que quieras quitar. Se devolverá su XP.":
    "Check the entries you want to remove. Their XP will be given back.",
  "Qué alimenta esta habilidad": "What feeds this skill",
  "Nada apunta aquí todavía. Cuando vincules una misión, un talento o un encargo a":
    "Nothing points here yet. When you link a mission, a talent or an assignment to",
  ", aparecerán en esta lista y su XP subirá sola.":
    ", they'll show up in this list and its XP will rise on its own.",
  "Crear una misión diaria": "Create a daily mission",
  "Crear un talento": "Create a talent",
  "Quitar una vez de hoy": "Remove one of today's",
  "Editar habilidad": "Edit skill",
  "¿Qué hiciste? Ej. Terminé módulo 2 del curso":
    "What did you do? e.g. Finished module 2 of the course",
  "Seleccionar movimientos para quitar": "Select entries to remove",
  "Tu mapa está por trazarse": "Your map is waiting to be drawn",
  "Un talento es una meta con inversión real: un curso, un equipo, una certificación. Al pagarla arranca un plan con fecha límite — si logras la meta, el talento es tuyo para siempre.":
    "A talent is a goal with real investment: a course, a piece of gear, a certification. Paying for it starts a plan with a deadline — if you reach the goal, the talent is yours forever.",
  "Crear mi primer talento": "Create my first talent",
  "Ya son tuyos": "Already yours",
  "Tus ramas de talentos": "Your talent branches",
  "Plegar todas": "Collapse all",
  "Desplegar todas": "Expand all",
  "Todas plegadas": "All collapsed",
  "Todas desplegadas": "All expanded",
  "{0} en curso": "{0} in progress",
  "{0} por abrir": "{0} ready to start",
  "{0} por desbloquear": "{0} still locked",
  "todo conseguido": "all done",
  "sin talentos todavía": "no talents yet",
  "Sigue:": "Next:",
  "Todavía no hay talentos en esta rama. Créale el primero con el ＋.":
    "There are no talents in this branch yet. Create the first one with the ＋.",
  "Todavía no hay talentos en esta rama.": "There are no talents in this branch yet.",
  "Crear el primero": "Create the first one",
  "Deja el dedo quieto sobre el mapa para crear, editar y más":
    "Hold your finger still on the map to create, edit and more",
  "Arrastra para acomodar ·": "Drag to arrange ·",
  "y clic (o Shift y arrastra un recuadro) elige varios para moverlos juntos o agruparlos · tira del punto ▸ hacia otro nodo para conectarlos · toca una línea para cortarla · el círculo":
    "and click (or Shift and drag a box) picks several to move together or group · pull the ▸ dot onto another node to connect them · tap a line to cut it · the circle",
  "Toca un nodo para abrirlo · arrástralo para acomodarlo · el círculo":
    "Tap a node to open it · drag it to arrange it · the circle",
  "Toca el nombre para renombrar este tablero": "Tap the name to rename this board",
  "Toca el nombre para renombrar el proyecto": "Tap the name to rename the project",
  "Toca el nombre para renombrar la rama": "Tap the name to rename the branch",
  "Salir del modo edición": "Leave edit mode",
  "COSTO": "COST",
  "INVERTIDO TOTAL": "TOTAL INVESTED",
  "TIPO": "TYPE",
  "Regla de entrada": "Entry rule",
  "a su izquierda, y ahí también se cambia de un toque.":
    "to its left, and you can change it there with one tap too.",
  "Todavía no tiene etapas: así, la meta entera cuenta como una sola y se cierra de una vez. Añade las que quieras y el avance se contará solo.":
    "It has no stages yet: this way the whole goal counts as one and closes in a single go. Add as many as you like and progress will count itself.",
  "Las etapas se marcan cuando el plan esté en curso.":
    "Stages can be checked once the plan is running.",
  "Tu avance": "Your progress",
  "ella misma es la etapa": "it is its own stage",
  "Plan de tiempo": "Time plan",
  "Ya logré la meta": "I reached the goal",
  "Rendirme y perder el talento": "Give up and lose the talent",
  "El plan terminó — momento de la verdad": "The plan is over — moment of truth",
  "Sí, lo logré — hacerlo permanente": "Yes, I made it — make it permanent",
  "No lo logré — lo pierdo": "I didn't make it — I lose it",
  "Dar por hecho": "Mark as done",
  "Le falta el importe": "It's missing the amount",
  "Una compra es una llave que se paga. Ponle cuánto costó y podrás asegurarla.":
    "A purchase is a key you pay for. Tell me what it cost and you'll be able to secure it.",
  "Editar y ponerle importe": "Edit it and add the amount",
  "El plan venció sin lograr la meta. Puedes reintentarlo: volverás a invertir y arrancará un plan nuevo.":
    "The plan ran out without the goal being reached. You can try again: you'll invest again and a new plan will start.",
  "Este talento ya es parte de ti. Nadie te lo quita.":
    "This talent is part of you now. Nobody takes it away.",
  "Deshacer — no llegó a pasar": "Undo — it didn't actually happen",
  "Este talento ya es parte de ti. Nadie te lo quita. 🎉":
    "This talent is part of you now. Nobody takes it away. 🎉",
  "Todavía no hay otros talentos a los que encadenarlo.":
    "There are no other talents to chain it to yet.",
  "Sin etapas: la meta entera será su propia etapa.":
    "No stages: the whole goal will be its own stage.",
  "Sin etapas todavía.": "No stages yet.",
  "Editar talento": "Edit talent",
  "sin terminar": "unfinished",
  "en total": "in total",
  "Se quedó vacía.": "It ended up empty.",
  "Color del grupo": "Group color",
  "Volver a guardarla": "Put it away again",
  "Desplegarla en el mapa": "Spread it out on the map",
  "Deshacer el grupo": "Ungroup",
  "Borrar la caja y lo que lleva": "Delete the box and what's in it",
  "Cerrar": "Close",
  "Sacar del ático": "Take out of the attic",
  "Renombrar esta caja": "Rename this box",
  "Que lo decida su estado": "Let its status decide",
  "<b>En decaimiento:</b> pierdes {0} XP al día. Practica hoy para frenarlo.":
    "<b>Decaying:</b> you're losing {0} XP a day. Practice today to stop it.",
  "Te queda <b>{0}</b> día de gracia antes de empezar a perder XP.":
    "You have <b>{0}</b> grace day left before you start losing XP.",
  "Te quedan <b>{0}</b> días de gracia antes de empezar a perder XP.":
    "You have <b>{0}</b> grace days left before you start losing XP.",
  "Arrastra para acomodar · <b>Shift</b> y clic (o Shift y arrastra un recuadro) elige varios para moverlos juntos o agruparlos · tira del punto ▸ hacia otro nodo para conectarlos · toca una línea para cortarla · el círculo <b>Y/O</b> cambia si hacen falta todos los requisitos o basta uno":
    "Drag to arrange · <b>Shift</b> and click (or Shift and drag a box) picks several to move together or group · pull the ▸ dot onto another node to connect them · tap a line to cut it · the <b>Y/O</b> circle switches between needing all requirements or just one",
  "Toca un nodo para abrirlo · arrástralo para acomodarlo · el círculo <b>Y/O</b> cambia si hacen falta todos sus requisitos o basta uno":
    "Tap a node to open it · drag it to arrange it · the <b>Y/O</b> circle switches between needing all its requirements or just one",
  "Este talento corona varios caminos: se desbloquea cuando estén completos los {0}.":
    "This talent crowns several paths: it unlocks when all {0} are complete.",
  "Son caminos alternativos: se desbloquea en cuanto completes cualquiera de los {0}.":
    "These are alternative paths: it unlocks as soon as you complete any of the {0}.",
  "En el mapa es el círculo con la letra <b>{0}</b> a su izquierda, y ahí también se cambia de un toque.":
    "On the map it's the circle with the letter <b>{0}</b> to its left, and you can change it there with one tap too.",
  "Esta meta no tiene etapas: <b>ella misma es la etapa</b>. Se cierra confirmándola abajo.":
    "This goal has no stages: <b>it is its own stage</b>. You close it by confirming below.",
  "Llevas <b>{0}%</b> — {1} de {2} etapas.": "You're at <b>{0}%</b> — {1} of {2} stages.",

  /* Las tres que cazó el auditor recorriendo la app entera en inglés. */
  "＋ Crear habilidad": "＋ Create skill",
  /* El valor con el que nace el rótulo en `index.html`, antes de que
     `js/08-formularios.js` lo reescriba con la moneda de cada quien. */
  "Costo (MXN)": "Cost (MXN)",
  "Con una cuenta puedes tener plan": "With an account you can have a plan",

  /* ================= Tanda 3 =================
     El panel de numeros, los informes, la expedicion, el lienzo, los planes,
     las apariencias y los rotulos cortos de todas las pantallas.

     Aqui la herramienta aprendio a leer el archivo como lo lee JavaScript.
     La version anterior envolvia por expresion regular, sin saber en que
     estaba, y metio 24 llamadas dentro de cadenas con COMILLAS SIMPLES —donde
     `${...}` no es un hueco sino texto, asi que la pantalla habria impreso
     `${tx("Nuevo")}` tal cual—. Media docena de archivos de Norata construyen
     su HTML concatenando comillas, y por eso el error no era raro sino el
     caso normal en esos archivos. Se reviritio la tanda entera y se rehizo.

     Dos clases de rotulo que NO caza ningun buscador y van a mano:

     - **Los de una o dos palabras sin tilde** —«INVERTIDO», «Racha», «Ficha»—,
       que se leen igual que un identificador y por eso van en una lista.
     - **Los que viven en una TABLA de datos** (`PROJECT_STATUS`, `MODULOS`,
       `TABLEROS_FIJOS`). Esos se envuelven donde se DIBUJAN y jamas en la
       tabla: una tabla de nivel superior se evalua una sola vez al cargar el
       archivo, asi que un `tx()` ahi congela el rotulo en el idioma que
       hubiera al arrancar y cambiar de idioma no lo mueve. */

  "Hola, {0}": "Hi, {0}",
  "Buenos días": "Good morning",
  "Buenas tardes": "Good afternoon",
  "Buenas noches": "Good evening",
  "Ahora no": "Not now",
  "Qué es tu expedición": "What your journey is",
  "Es el nivel de tu": "It's the level of your",
  ", no el de una habilidad suelta: un solo número para todo lo que haces en Norata — los días que apareces, las misiones que cumples, las habilidades que suben, y los talentos y proyectos que cierras.":
    ", not of any single skill: one number for everything you do in Norata — the days you show up, the missions you complete, the skills that rise, and the talents and projects you close.",
  "No hay nada que administrar: sube solo con lo que ya estás haciendo, y no tiene techo. Más abajo puedes ver el reparto exacto, renglón por renglón.":
    "There's nothing to manage: it rises on its own from what you're already doing, and it has no ceiling. Further down you can see the exact breakdown, line by line.",
  "Tus rangos": "Your ranks",
  "Cinco en toda la vida de una cuenta. Cada uno son seis niveles, y cada nivel avanza un tramo de su constelación. El rango se consigue al cerrarla, y se queda puesto.":
    "Five over the whole life of an account. Each one is six levels, and each level advances a stretch of its constellation. You earn the rank by closing it, and it stays with you.",
  "Lo que desbloqueas al subir": "What you unlock as you rise",
  "El nivel sube solo con lo que ya haces. Esto es lo que vas desbloqueando por el camino.":
    "Your level rises on its own from what you already do. This is what you unlock along the way.",
  "Ver Mi apariencia": "See My look",
  "De dónde salen tus puntos": "Where your points come from",
  "Todavía nada. Cumple una misión o registra una práctica y esto empieza a llenarse.":
    "Nothing yet. Complete a mission or log a practice and this starts filling up.",
  "Crear aquí": "Create here",
  "Toca los talentos que quieras juntar": "Tap the talents you want to group",
  "Sin cuenta": "No account",
  "Entra para sincronizar tus dispositivos": "Sign in to sync your devices",
  "No hay ninguna, y es buena señal: significa que tus dispositivos nunca han tenido que juntar cambios a la fuerza.":
    "There aren't any, and that's a good sign: it means your devices have never had to force changes together.",
  "Borrar": "Delete",
  "Tu plan": "Your plan",
  "Norata funciona entera sin cuenta, y lo que llevas hecho es tuyo. Para tener un plan hace falta una, porque es donde se guarda.":
    "Norata works completely without an account, and what you've done is yours. To have a plan you need one, because that's where it's kept.",
  "Crear mi cuenta": "Create my account",
  "Quita los topes": "Removes the limits",
  "Las ramas que quieras y sin tope de talentos dentro de cada una. Lo que ya escribiste no se toca nunca: al cambiar de plan no se borra nada.":
    "As many branches as you want, with no cap on talents inside each one. What you already wrote is never touched: changing plans deletes nothing.",
  "Pasar a Plan Pro": "Move to the Pro plan",
  "Un solo pago": "A single payment",
  "Pasar a Plan Fundador": "Move to the Founder plan",
  "personas que abrieron": "people who opened it",
  "Modo de pruebas": "Test mode",
  "Esta cuenta": "This account",
  "De pruebas": "Test",
  "Ver la app como si tuviera": "See the app as if it had",
  "Los números": "The numbers",
  "Para mirar": "To look at",
  "El embudo": "The funnel",
  "La gente": "People",
  "Cómo la usan": "How they use it",
  "Desde qué dispositivo": "From which device",
  "Instalada o en el navegador": "Installed or in the browser",
  "Cuánto llevan con cuenta": "How long they've had an account",
  "El cobro": "Billing",
  "en": "in",
  "llega a la vara": "meets the bar",
  "hay que mirarlo": "worth a look",
  "se pierde gente": "people are being lost",
  "Volver a pedirlos": "Ask for them again",
  "Pidiendo los números…": "Asking for the numbers…",
  "No pude traer los números": "I couldn't fetch the numbers",
  "reporte": "report",
  "reportes": "reports",
  "Volver a dejarlo abierto": "Leave it open again",
  "Atendido": "Handled",
  "Atender": "Handle",
  "Pagando ahora": "Paying now",
  "Al mes": "Per month",
  "cuenta nueva": "new account",
  "nuevo": "new",
  " · {0} de {1} días con actividad": " · {0} of {1} days with activity",
  "aperturas": "opens",
  "persona": "person",
  "personas": "people",
  "sin confirmar el correo": "haven't confirmed their email",
  "nunca abrieron la app": "never opened the app",
  "Cuentas creadas": "Accounts created",
  "error": "error",
  "errores": "errors",
  "Números tomados {0}.": "Numbers taken {0}.",
  "a las": "at",
  "récord": "record",
  "Cada casilla es un día": "Each square is a day",
  "Más": "More",
  "Tu racha más larga": "Your longest streak",
  "Invertido en ti": "Invested in you",
  "Veces que marcaste": "Times you checked in",
  "Se les pasó el plazo": "They ran past the deadline",
  "Días de media": "Days on average",
  "Dentro de plazo": "Within the deadline",
  "El más rápido": "The fastest",
  "El más lento": "The slowest",
  "Etapas cerradas": "Stages closed",
  "Qué veo aquí": "What I see here",
  "Todavía es pronto para leer nada. Con unos días de uso, aquí aparece lo que se ve en tus números — el día que se te cae, de dónde sale tu XP, qué llevas parado.":
    "It's still too early to read anything. After a few days of use, this shows what your numbers say — the day you tend to drop, where your XP comes from, what you've left standing still.",
  "Tu expedición": "Your journey",
  "Leer veinte páginas": "Read twenty pages",
  "Hoy · todos los días": "Today · every day",
  "Es la que llevas puesta.": "This is the one you're wearing.",
  "El mismo Norata con otra luz. Se van desbloqueando conforme avanzas, y el modo de día y de noche sigue arriba: cada ambiente tiene sus dos caras.":
    "The same Norata in a different light. They unlock as you progress, and day and night mode stays above: every ambience has both faces.",
  "Un mundo no es otra luz: es otro material. Cambia la superficie, el marco, la letra y hasta cómo se llama tu camino. Van aparte de los ambientes porque no se combinan — llevas uno o llevas el otro.":
    "A world isn't another light: it's another material. It changes the surface, the frame, the type and even what your path is called. They're separate from ambiences because they don't combine — you wear one or the other.",
  "Esta copia de Norata está desactualizada": "This copy of Norata is out of date",
  "Tu progreso lo guardó una versión más nueva de la app, así que aquí no puedo entenderlo del todo.":
    "Your progress was saved by a newer version of the app, so I can't fully understand it here.",
  "Mientras tanto no voy a guardar nada.": "In the meantime I won't save anything.",
  "Actualiza Norata en este dispositivo y vuelve a abrirla.":
    "Update Norata on this device and open it again.",
  "Buscar la versión nueva": "Look for the new version",
  "Guardar un respaldo": "Save a backup",
  "Acomodos sugeridos": "Suggested layouts",
  "Agruparlos": "Group them",
  "Ambientes": "Ambiences",
  "Aplicar": "Apply",
  "Asegurados": "Secured",
  /* «Theme» y no «Look»: este es el interruptor de claro y oscuro. «Look» se
    queda para «Mi apariencia», que es la pantalla de mundos y ambientes. */
 "Aspecto": "Theme",
  "Bloqueado": "Locked",
  "CREADO": "CREATED",
  "Completados": "Completed",
  "Constancia": "Consistency",
  "Cosas cerradas": "Things closed",
  "DECAYENDO": "DECAYING",
  "Desbloqueaste": "You unlocked",
  "Descartar encargo": "Discard assignment",
  "ENTRENA": "TRAINS",
  "Encargos terminados": "Assignments finished",
  "Entrar": "Sign in",
  "Ficha": "Card",
  "Ganada": "Earned",
  "Historial": "History",
  "INVERTIDO": "INVESTED",
  "Intentar otra vez": "Try again",
  "Invertido": "Invested",
  "Menos": "Less",
  "Misiones cumplidas": "Missions completed",
  "Movimientos": "Entries",
  "Mundos": "Worlds",
  "Neta": "Net",
  "Niveles subidos": "Levels gained",
  "Normal": "Normal",
  "Nota (opcional)": "Note (optional)",
  "Opcional": "Optional",
  "Perdida": "Lost",
  "Perdiendo XP": "Losing XP",
  "RECOMPENSA": "REWARD",
  "Racha": "Streak",
  "Recuperar mi cuenta": "Recover my account",
  "Registros": "Entries",
  "Restaurar": "Restore",
  "Retomar": "Pick back up",
  "Retomar encargo": "Pick the assignment back up",
  "Salir": "Exit",
  "Seleccionar": "Select",
  "Soltados": "Let go",
  "Talento perdido": "Talent lost",
  "Tiempo practicado": "Time practiced",
  "XP ganada": "XP earned",
  "cualquiera": "any",
  "cuenta": "account",
  "cuentas nuevas": "new accounts",
  "hechos": "done",
  "niveles": "levels",
  "opcional": "optional",
  "promedio": "average",
  "— Ninguna —": "— None —",
  "▾ perdiendo XP": "▾ losing XP",
  "＋ etapa": "＋ stage",
  "Rehacer": "Redo",
  "En marcha": "Under way",
  /* Los cinco veredictos de `projectHealth` que se quedaron en espanol: se
    devuelven como propiedad de un objeto y por eso no los vio el barrido. */
 "Terminado": "Finished",
 "Descartado": "Dropped",
 "Estancado": "Stalled",
 "Enfriándose": "Cooling off",
 "Casi listo": "Almost there",
 "En pausa": "Paused",
   "Espera su turno": "Waiting its turn",
  /* ---- Los cuatro tipos de encargo ----
     Salen de `TIPOS_ENCARGO` y no del barrido, igual que los veredictos de
     `projectHealth` de aqui arriba: viajan como propiedad de un objeto. */
  "Tarea": "Task",
  "El trabajo de siempre: se hace por etapas y no cierra nada por su cuenta.":
    "The usual work: you do it in stages and it closes nothing on its own.",
  "Entrega": "Delivery",
  "Lo que cierra una fase y sale del proyecto: entregar, publicar, inaugurar.":
    "What closes a phase and leaves the project: deliver, publish, open.",
  "Decisión": "Decision",
  "Hay que elegir entre caminos, y hasta que elijas lo de después no se puede empezar.":
    "You have to pick a path, and nothing after it can start until you do.",
  "Gasto": "Cost",
  "Algo que hay que pagar para que el proyecto siga: material, un permiso, un servicio.":
    "Something you pay for so the project keeps going: materials, a permit, a service.",
  "Rama de Proyectos": "Projects branch",
  "Editar encargo": "Edit task",
  /* ---- La tendencia de la racha (0.7.99) ----
     «Llevabas más» y no «ibas peor»: el dato es el mismo y el reproche sobra,
     también en inglés. */
  "Vas mejor que la semana pasada": "Better than last week",
  "La semana pasada llevabas más": "Last week you had more",
  "Vas igual que la semana pasada": "Same as last week",
  "{0} de {1} días · la semana pasada, {2}": "{0} of {1} days · last week, {2}",
  "{0} de {1} días esta semana": "{0} of {1} days this week",
  "Con ritmo": "Keeping pace",
  "Cerrado y guardado en tu historial.": "Closed and kept in your history.",
  "Lo soltaste. Puedes retomarlo cuando quieras.":
    "You let it go. You can pick it back up whenever you want.",
  "Congelado a propósito: no cuenta como abandonado.":
    "Frozen on purpose: it doesn't count as abandoned.",
  "Estás a nada de cerrarlo. Termina las etapas que faltan.":
    "You're a hair from closing it. Finish the remaining stages.",
  "Lo que haces hoy, con su racha": "What you do today, with its streak",
  "Lo que practicas y sube de nivel": "What you practice and level up",
  "Metas con inversión de dinero real": "Goals with real money invested",
  "Lo que construyes, encargo a encargo": "What you build, assignment by assignment",
  "Pendientes de hoy": "Due today",
  "Cumplidas hoy": "Done today",
  "Pendientes de la semana": "Due this week",
  "Misiones terminadas": "Finished missions",
  "otro tablero": "another board",
  "{0} vuelve al menú": "{0} is back in the menu",
  "Oculto · puedes traerlo de vuelta aquí": "Hidden · you can bring it back here",

  /* ================= Tanda 4: lo que lleva números dentro =================
     La tarjeta de la racha, el calendario y las fechas de los informes.

     Los MESES y las LETRAS DE LA SEMANA no están aquí, y es a propósito: los
     da `Intl` desde `nombreDeMes()` y `letrasDeSemana()` (js/00-idioma.js).
     Había cinco listas escritas a mano en cinco archivos, las cinco en
     español. Copiarlas al diccionario sería repetir a mano lo que el
     navegador ya trae —y equivocarse: en inglés los meses llevan mayúscula
     inicial y en español no.

     Y aquí salió la trampa de este motor: **una clave que sirve para dos
     frases distintas traduce mal una de las dos, siempre.** «{0} de {1}»
     valía a la vez para «3 de septiembre» y para «Septiembre de 2026», que en
     inglés son «September 3» y «September 2026» — nada que ver. Se separan
     escribiendo en el código lo que cada una es de verdad («El mes de {0} de
     {1}»), no buscando una traducción que sirva para las dos. */

  "Hoy ya cuenta.": "Today already counts.",
  "Hoy todavía no cuenta. Cualquier registro la mantiene viva.":
    "Today doesn't count yet. Any entry keeps it alive.",
  "Cualquier registro de hoy la echa a andar.": "Any entry today gets it going.",
  /* Lo que hay que salvar aquí no son las palabras, es que la frase mire atrás
     antes de pedir: primero a cuánto llegaste, y el empujón al final. */
  "Llegaste a {0} días seguidos. Cualquier registro de hoy la echa a andar.":
    "You once reached {0} days in a row. Any entry today gets it going.",
  "día<br>de racha": "day<br>streak",
  "días<br>de racha": "day<br>streak",
  "en {0}": "in {0}",
  "{0} de {1}": "{1} {0}",
  ": {0} registro": ": {0} entry",
  ": {0} registros": ": {0} entries",
  "{0} de {1}:": "{1} {0}:",
  "{0} marca": "{0} check-in",
  "{0} marcas": "{0} check-ins",
  "nada": "nothing",
  "hoy": "today",
  "día {0} de {1}": "{1} {0}",
  "· día {0} de {1}": "· {1} {0}",
  "El mes de {0} de {1}": "{0} {1}",
  "Del {0} al {1} de {2}": "{2} {0}–{1}",
  "Del {0} de {1} al {2} de {3}": "{1} {0} – {3} {2}",
  "de los {0} días que llevas de {1}": "of the {0} days so far in {1}",

  /* ---- Los nombres de las tarjetas del tablero, y las cifras con su frase ----
     Los nombres viven en `DASH_META`, que es otra tabla: se traducen donde se
     dibujan —en la tarjeta, en los dos botones de encima, en la bandeja del
     Modo Editor y en el aviso de deshacer—, que son cinco sitios y el mismo
     nombre. */

  "niveles en {0} habilidad": "levels across {0} skill",
  "niveles en {0} habilidades": "levels across {0} skills",
  "XP ganada frente a los 7 días anteriores": "XP earned compared with the previous 7 days",
  "A {0} XP del nivel {1}": "{0} XP from level {1}",
  "PUNTOS PARA EL {0}": "POINTS TO {0}",
  "En el siguiente nivel": "At the next level",
  "A {0} niveles": "{0} levels away",
  " · con Pro": " · with Pro",
  "talento ya es tuyo": "talent is already yours",
  "talentos ya son tuyos": "talents are already yours",
  "Quitar {0}": "Remove {0}",
  "Cambiar tamaño de {0}": "Resize {0}",
  "{0} quitado del tablero": "{0} removed from the board",
  "Próximo hito · {0} días": "Next milestone · {0} days",
  "Te falta un nivel": "One level to go",
  /* ---- Los dos módulos que abre el nivel (0.7.93) ---- */
  "{0} se abre en el nivel {1} de expedición y vas en el {2}.":
    "{0} opens at journey level {1} and you're at {2}.",
  "{0} · se abre en el nivel {1}": "{0} · opens at level {1}",
  "El árbol de talentos": "The talent tree",
  "Proyectos y encargos": "Projects and assignments",
  "Módulo nuevo": "New section",
  "Entendido": "Got it",
  "{0} · ver los planes": "{0} · see the plans",
  "{0} · viene con {1}": "{0} · comes with {1}",
  "Ramas llenas": "Branches full",

  /* ---- Lo que se ve al tocar un candado de módulo (0.7.96) ---- */
  /* «Nivel 2 de 3» se fue en la 0.7.97.1: solo, sin frase alrededor, se leía
     como «este módulo ES el nivel 2 de 3». Se partió en dos rótulos que dicen
     una cosa cada uno. */
  "Se desbloquea en el nivel {0}": "Unlocks at level {0}",
  /* El cuadro entero se rehizo en la 0.7.97.3. La frase va partida porque
     lleva un enlace dentro —«tu expedición»— y el trozo de después del enlace
     es solo un punto. */
  "El módulo de {0} se desbloquea en el nivel {1} de ": "The {0} section unlocks at level {1} of ",
  "tu expedición": "your journey",
  "Te falta 1 nivel más para desbloquearlo": "One more level to unlock it",
  "Te faltan {0} niveles más para desbloquearlo": "{0} more levels to unlock it",
  "El nivel sube solo con las actividades que realizas: cumple misiones, practica habilidades y vuelve mañana para adquirir experiencia de cada una de ellas.":
    "Your level rises from what you do: complete missions, practise skills, and come back tomorrow to earn experience from each of them.",
  "Vas por el nivel {0} de {1}, un {2}% del camino": "You're at level {0} of {1}, {2}% of the way",
  "Al llegar te espera la rama de {0}, con los talentos que elegiste al armar tu tablero.":
    "Waiting for you there: your {0} branch, with the talents you chose when you built your board.",
  "Al llegar te esperan tus ramas de {0}, con los talentos que elegiste al armar tu tablero.":
    "Waiting for you there: your {0} branches, with the talents you chose when you built your board.",
  "Al llegar te espera «{0}», el proyecto que apuntaste al armar tu tablero.":
    "Waiting for you there: \u201c{0}\u201d, the project you noted down when you built your board.",
  /* El separador de una lista dentro de una frase. Con espacios a los lados a
     propósito: se pega entre dos nombres, no se escribe suelto. */
  " y ": " and ",
  " o ": " or ",

  /* ---- Las dos respuestas de la bienvenida que ahora se pueden cambiar ---- */
  "Ninguna en particular": "None in particular",
  "Reparte los peldaños como vengan": "Lay the steps out however they come",
  "Ahora cuento con {0}": "Now I'll count on {0}",
  "Lo tendré en cuenta al armarte algo nuevo": "I'll keep it in mind when I build you something new",
  "Reparto de siempre": "The usual layout",
  "Hecho": "Done",

  /* ---- El tutorial, que ahora cuenta los módulos que va a explicar ---- */
  "Norata lleva tu vida con la mecánica de un juego de rol. Empiezas por <b>{0}</b>.":
    "Norata runs your life with the mechanics of a role-playing game. You start with <b>{0}</b>.",
  "Es {0} sección. Te cuento en un minuto qué hace.":
    "It's {0} section. I'll tell you in a minute what it does.",
  "Son {0} secciones. Te cuento en un minuto qué hace cada una.":
    "They're {0} sections. I'll tell you in a minute what each one does.",
  "Las demás se abren solas conforme avanzas.": "The rest open on their own as you go.",
  "Una misión cumplida": "A mission completed",
  "un talento logrado": "a talent earned",
  "una etapa de proyecto": "a project stage",
  "{0} termina en el mismo sitio: <b>XP para tus habilidades</b>.":
    "{0} ends up in the same place: <b>XP for your skills</b>.",
  "{0} terminan en el mismo sitio: <b>XP para tus habilidades</b>.":
    "{0} all end up in the same place: <b>XP for your skills</b>.",
  /* Los números escritos con letra del tutorial. Son cuatro como mucho —hay
     cuatro módulos— así que no hace falta un formateador. «dos» y «tres» NO
     están aquí: ya viven más abajo, en el bloque del plan, y una clave repetida
     en el mismo objeto se resuelve sola en silencio —gana la última— así que el
     día que alguien cambie una de las dos, la otra se queda y nadie se entera. */
  "una": "one",
  "cuatro": "four",

  /* ---- Y los candados por nivel del informe ---- */
  "Te faltan {0} niveles": "{0} levels to go",
  "{0} pendiente": "{0} left",
  "{0} pendientes": "{0} left",
  "Todas cumplidas": "All done",
  "Nivel {0} · {1} · {2}% del nivel": "Level {0} · {1} · {2}% of the level",
  "Nivel {0}, rango {1}": "Level {0}, {1} rank",
  "Te falta 1 día": "1 day to go",
  "Te faltan {0} días": "{0} days to go",
  "Niveles": "Levels",
  "Expedición": "Journey",

  /* ---- La tira de cifras de arriba de cada módulo ----
     Cuatro columnas por pantalla, y es lo primero que se ve al entrar. Los
     rótulos los arman los cuatro `statsPanel*` de `js/10f-informes.js`.

     Ahí vivía la trampa más escondida de todo esto: `CONTRA` —el texto de los
     `title` de las flechas— era una CONSTANTE de nivel superior, o sea que se
     evaluaba una sola vez al cargar el archivo y se quedaba con el idioma de
     arranque para siempre. Cambiar de idioma no la movía, y no se veía: el
     texto está dentro de un `title`. Ahora es una función. */

  "frente a los {0} días anteriores": "compared with the previous {0} days",
  "Hoy": "Today",
  "Cumplidas · {0} días": "Completed · {0} days",
  "Marcas de misión {0}": "Mission check-ins {0}",
  "Cumplidas de las que tocaban, {0}": "Completed out of those due, {0}",
  "XP · {0} días": "XP · {0} days",
  "XP ganada {0}": "XP earned {0}",
  "Niveles subidos {0}": "Levels gained {0}",
  "Decayendo": "Decaying",
  "En curso": "In progress",
  "Asegurados · {0} días": "Secured · {0} days",
  "Talentos asegurados {0}": "Talents secured {0}",
  "Invertido · {0} días": "Invested · {0} days",
  "Invertido {0}": "Invested {0}",
  "Por vencer": "Running out",
  "Vivos": "Alive",
  "Estancados": "Stalled",
  "Etapas · {0} días": "Stages · {0} days",
  "Etapas cerradas {0}": "Stages closed {0}",
  "Terminados · {0} días": "Finished · {0} days",
  "Encargos terminados {0}": "Assignments finished {0}",
  "Es la racha más larga que has tenido": "It's the longest streak you've had",
  /* El foco: la única fila que dice qué tocar ahora, debajo de las cifras. */
  "Lo siguiente para hoy": "Next up today",
  "Siguiente etapa": "Next stage",
  "Listo para empezar": "Ready to start",
  "talento": "talent",
  "talentos": "talents",
  "{0} talento": "{0} talent",
  "{0} talentos": "{0} talents",
  "{0} talento al ático": "{0} talent in the attic",
  "{0} talentos al ático": "{0} talents in the attic",

  /* ================= Tanda 7: los tres bloques que se concatenan =================
     El tutorial, el formulario de reportar un fallo y el panel de sincronia
     —incluido borrar la cuenta—. Los tres construyen su HTML pegando cadenas con
     comillas simples, asi que ninguna herramienta los pudo tocar: van a mano.
     Y aqui vive la traduccion que MAS importa de todas: «BORRAR MI CUENTA», la
     frase que hay que teclear para confirmar. Estaba en una constante de nivel
     superior, o sea congelada en el idioma de arranque — y eso no es un rotulo
     feo, es que alguien con la app en ingles tendria que copiar tres palabras en
     espanol que no significan nada para el, y si las copia mal no puede borrar su
     cuenta. Ahora es una funcion, y se compara sin distinguir mayusculas.
  */

  "Saltar tutorial": "Skip the tour",
  "Empezar": "Get started",
  "Te doy la bienvenida": "Welcome",
  "Norata lleva tu vida con la mecánica de un juego de rol: lo que <b>haces</b>, lo que <b>practicas</b>, lo que <b>te propones</b> y lo que <b>construyes</b>.":
    "Norata runs your life with the mechanics of a role-playing game: what you <b>do</b>, what you <b>practice</b>, what you <b>set out to do</b> and what you <b>build</b>.",
  "Son cuatro secciones. Te cuento en un minuto qué hace cada una.":
    "There are four sections. I'll tell you what each one does in a minute.",
  "Lo que haces <b>hoy</b>. Pequeñas y repetibles: salir a caminar, leer diez páginas. Cada vez que cumples una sube una habilidad y sigue viva tu racha.":
    "What you do <b>today</b>. Small and repeatable: going for a walk, reading ten pages. Every time you complete one, a skill goes up and your streak stays alive.",
  "Si dudas por dónde empezar, empieza aquí.": "If you're not sure where to start, start here.",
  "Lo que <b>practicas</b>. No se marcan como hechas: acumulan XP y suben de nivel con las horas que les dedicas.":
    "What you <b>practice</b>. You don't check them off: they gather XP and level up with the hours you give them.",
  "Y si dejas una abandonada mucho tiempo, baja. El progreso se sostiene, no se guarda.":
    "And if you leave one alone too long, it drops. Progress is held up, not stored away.",
  "Lo que <b>te propones</b>, en un mapa. Cada nodo es una compra, un hito o una meta, y se encadenan: unos abren el paso a otros.":
    "What you <b>set out to do</b>, on a map. Each node is a purchase, a milestone or a goal, and they chain together: some open the way to others.",
  "Es el módulo para lo que cuesta dinero o meses, no para lo de esta tarde.":
    "This is the module for what costs money or months, not for this afternoon.",
  "Los <b>proyectos</b> que te haces a ti: cosas que construyes por etapas, con principio y final. La app mide tu ritmo y te dice cuáles siguen vivos.":
    "The <b>projects</b> you take on: things you build in stages, with a beginning and an end. The app measures your pace and tells you which ones are still alive.",
  "Un proyecto que lleva semanas quieto te lo dirá, sin regañarte.":
    "A project that's been still for weeks will tell you, without scolding you.",
  "Tu día en una <b>rueda</b>: tramos de enfoque con su descanso, y la rutina de cada día acomodada alrededor.":
    "Your day on a <b>wheel</b>: focus stretches with their breaks, and each day's routine arranged around them.",
  "No hace falta armar el día entero: con un tramo ya lo estás usando.":
    "No need to plan the whole day: one stretch and you're already using it.",
  "El Pomodoro": "The Pomodoro",
  "Y todo se conecta": "And it all connects",
  "Una misión cumplida, un talento logrado o una etapa de proyecto terminan en el mismo sitio: <b>XP para tus habilidades</b>.":
    "A mission completed, a talent achieved or a project stage all end up in the same place: <b>XP for your skills</b>.",
  "Puedes apagar los módulos que no uses desde Ajustes, y volver a ver esto cuando quieras.":
    "You can turn off the modules you don't use from Settings, and see this again whenever you want.",
  "Al entrar o cerrar sesión": "Signing in or out",
  "Otra parte": "Somewhere else",
  "Cuéntame qué pasó y lo reviso. No necesitas saber nada técnico: con lo que recuerdes me basta para encontrarlo.":
    "Tell me what happened and I'll look into it. You don't need to know anything technical: whatever you remember is enough for me to find it.",
  "Reportar o sugerir": "Report or suggest",
  "De qué se trata": "What it's about",
  "Poder repetir una misión cada quince días.": "Being able to repeat a mission every two weeks.",
  "El sonido al subir de nivel.": "The sound when I level up.",
  "Ej. Abrí un talento desde el mapa": "e.g. I opened a talent from the map",
  "Enviar": "Send",
  "Ver mis reportes": "View my reports",
  "Usa esta opción cuando algo no funcione como debería. No necesitas conocimientos técnicos: describe lo que recuerdes.":
    "Use this option when something doesn't work as it should. No technical knowledge needed: describe what you remember.",
  "Usa esta opción para proponer una mejora o una función nueva. Todas las sugerencias se revisan.":
    "Use this option to propose an improvement or a new feature. Every suggestion is reviewed.",
  "Usa esta opción si algo de la app no te quedó claro. Recibirás la respuesta en «Mis reportes».":
    "Use this option if something in the app wasn't clear. You'll get the reply in “My reports”.",
  "Usa esta opción para decirnos qué te gustó o qué opinas de la app. Nos ayuda a saber qué conservar y qué mejorar para ti.":
    "Use this option to tell us what you liked or what you think of the app. It helps us know what to keep and what to improve for you.",
  "No incluyas datos personales, contraseñas ni información de pago. No son necesarios para atender tu mensaje.":
    "Don't include personal data, passwords or payment details. They aren't needed to handle your message.",
  "Reportar un error": "Report a bug",
  "Enviar una sugerencia": "Send a suggestion",
  "Hacer una pregunta": "Ask a question",
  "Dejar un comentario": "Leave a comment",
  "Error/Bug": "Error/Bug",
  "Sugerencia": "Suggestion",
  "Pregunta": "Question",
  "Comentario": "Comment",
  "¿Dónde ocurrió?": "Where did it happen?",
  "Describe el error": "Describe the bug",
  "La pantalla se quedó en blanco y no respondió.": "The screen went blank and stopped responding.",
  "No se envió: falta describir el error.": "Not sent: the bug description is missing.",
  "¿Sobre qué sección?": "About which section?",
  "Describe tu sugerencia": "Describe your suggestion",
  "No se envió: falta describir la sugerencia.": "Not sent: the suggestion is missing.",
  "Escribe tu pregunta": "Write your question",
  "¿Por qué bajó el nivel de una habilidad?": "Why did a skill's level go down?",
  "No se envió: falta escribir la pregunta.": "Not sent: the question is missing.",
  "Escribe tu comentario": "Write your comment",
  "No se envió: falta escribir el comentario.": "Not sent: the comment is missing.",
  "¿Qué estabas haciendo antes? <i>Opcional</i>": "What were you doing before? <i>Optional</i>",
  "Recibimos tu mensaje. Puedes consultar su estado y la respuesta en «Mis reportes».":
    "We received your message. You can check its status and the reply in “My reports”.",
  "Mensaje enviado": "Message sent",
  "Aceptar": "OK",
  "No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.": "It couldn't be sent. Check your connection and try again.",
  "Mis reportes": "My reports",
  "Aquí aparecerán los reportes que envíes con tu sesión iniciada y la respuesta de cada uno.":
    "Reports you send while signed in will appear here, along with the reply to each one.",
  "Respuesta del equipo de Norata": "Reply from the Norata team",
  "Lo que enviaste": "What you sent",
  "Antes:": "Before:",
  "Recibido": "Received",
  "En revisión": "Under review",
  "Cerrado sin cambios": "Closed without changes",
  "resuelto en la versión {0}": "resolved in version {0}",
  "No se pudieron cargar tus reportes. Inténtalo de nuevo en un momento.": "Your reports couldn't be loaded. Try again in a moment.",
  "Tienes una respuesta a tu reporte.": "You have a reply to your report.",
  "Tu progreso vive en este navegador. También puedes guardarlo en un archivo: es tuyo y funciona sin conexión.":
    "Your progress lives in this browser. You can also save it to a file: it's yours and it works offline.",
  "Tu progreso vive en este navegador y en {0}. También puedes guardarlo en un archivo: es tuyo y funciona sin conexión.":
    "Your progress lives in this browser and in {0}. You can also save it to a file: it's yours and it works offline.",
  "Solo en este dispositivo": "Only on this device",
  "Tu progreso no sale de este navegador.": "Your progress doesn't leave this browser.",
  "Sincronizando…": "Syncing…",
  "No pude sincronizar": "I couldn't sync",
  "Cambios sin subir": "Changes not uploaded",
  "Al día con {0}": "Up to date with {0}",
  "· última vez {0}": "· last time {0}",
  "última vez {0}": "last time {0}",
  "Sin nombre": "No name",
  "¿Cómo te decimos? <i>opcional</i>": "What should we call you? <i>optional</i>",
  "Es lo que usaremos al saludarte, aquí y en los correos. Hasta {0} letras.":
    "It's what we'll use to greet you, here and in emails. Up to {0} characters.",
  "Tu color": "Your color",
  "Es el círculo con tu inicial. Ponles colores distintos a tus cuentas y se distinguen de un vistazo.":
    "It is the circle with your initial. Give your accounts different colors and you can tell them apart at a glance.",
  "El de siempre": "The usual one",
  "El color de siempre": "The usual color",
  "menta": "mint",
  "amarillo": "yellow",
  "coral": "coral",
  "cielo": "sky",
  "violeta": "violet",
  "lima": "lime",
  "rosa": "pink",
  "ámbar": "amber",
  "Nombre de este dispositivo": "This device's name",
  "Aparece cuando dos dispositivos cambian lo mismo y hay que elegir.":
    "It shows up when two devices change the same thing and you have to choose.",
  "Sincronizar ahora": "Sync now",
  "Cerrar sesión en este dispositivo": "Sign out on this device",
  "Iniciar sesión o crear cuenta": "Sign in or create an account",
  "Mientras tanto tu progreso se guarda solo en este dispositivo. Al entrar, lo que ya tienes aquí sube a tu cuenta.":
    "In the meantime your progress is saved only on this device. When you sign in, what you already have here goes up to your account.",
  "BORRAR MI CUENTA": "DELETE MY ACCOUNT",
  "Borrar la cuenta": "Delete the account",
  "Se cierra tu sesión y este dispositivo queda vacío, pero la cuenta no se borra hasta <b>30 días después</b>. Si te arrepientes, entra otra vez con tu correo y la recuperas con todo tu progreso.":
    "You're signed out and this device is left empty, but the account isn't deleted until <b>30 days later</b>. If you change your mind, sign in again with your email and you get it back with all your progress.",
  "Borrar mi cuenta": "Delete my account",
  "tu cuenta": "your account",
  "Si borras la cuenta ahora, el cobro seguirá vivo por su cuenta y te seguiríamos cobrando algo que ya no usas. Borrar la cuenta aquí no cancela el cobro.\n\nCancela primero tu plan y vuelve: tu progreso te espera mientras tanto, y podrás borrar la cuenta aunque al plan le queden meses.":
    "If you delete the account now, the billing stays alive on its own and we'd keep charging you for something you no longer use. Deleting the account here doesn't cancel the billing.\n\nCancel your plan first and come back: your progress waits for you in the meantime, and you'll be able to delete the account even if the plan has months left.",
  "Ir a cancelar mi plan": "Go cancel my plan",
  "Tu plan se sigue cobrando": "Your plan is still being charged",
  "Tu lugar de fundador es de por vida y no se puede recuperar: al borrar la cuenta se va con ella.\n\nLos lugares de fundador son limitados y no se reponen. Si algún día quisieras volver, el plan podría estar agotado y tendrías que entrar por una suscripción normal.\n\nSi solo quieres empezar de cero, «Vaciar la app» te deja la cuenta —y tu lugar— intactos.":
    "Your founder place is for life and can't be recovered: deleting the account takes it with it.\n\nFounder places are limited and aren't replaced. If you ever wanted to come back, the plan could be sold out and you'd have to come in through a regular subscription.\n\nIf you only want to start over, «Empty the app» leaves your account —and your place— untouched.",
  "Aun así, borrar mi cuenta": "Delete my account anyway",
  "Vas a perder tu lugar de fundador": "You're going to lose your founder place",
  "Mejor no": "Better not",
  "Tu plan actual está pagado hasta el <b>{0}</b>. Se perderá el tiempo que sobre después de borrarse tu cuenta de forma definitiva.":
    "Your current plan is paid until <b>{0}</b>. Whatever time is left will be lost once your account is deleted for good.",
  "Se cerrará tu sesión y este dispositivo perderá tu progreso. La cuenta <b>{0}</b> se borrará dentro de <b>30 días naturales</b>; hasta entonces podrás recuperarla entrando nuevamente con tu correo.":
    "You'll be signed out and this device will lose your progress. The account <b>{0}</b> will be deleted in <b>30 calendar days</b>; until then you can get it back by signing in again with your email.",
  "Estás a punto de borrar tu cuenta.": "You're about to delete your account.",
  "Escribe {0} para confirmar que quieres borrarla.":
    "Type {0} to confirm you want to delete it.",
  "¿Nos cuentas por qué te vas?": "Will you tell us why you're leaving?",
  "Lo que no funcionó, lo que echaste de menos, o algo que desees compartirnos para mejorar Norata.":
    "What didn't work, what you missed, or anything you'd like to share with us to make Norata better.",
  "No coincide. No borré nada.": "That doesn't match. I didn't delete anything.",
  "Última confirmación: se borrará tu cuenta. ¿Seguro?":
    "Last confirmation: your account will be deleted. Are you sure?",
  "Sí, borrarla": "Yes, delete it",
  "Programando el borrado…": "Scheduling the deletion…",

  /* ---- El sol y la luna ----
     Viven en el indice de Ajustes y no dentro de una seccion: son un
     interruptor de dos posiciones que se resuelve de un toque.
  */

  "Oscuro": "Dark",
  "Claro": "Light",
  "Aspecto de la app": "The app's look",

  /* ================= Tanda 8: los avisos sueltos y el catalogo =================
     Los `toast()` y las confirmaciones repartidas por los módulos, y el
     catálogo de habilidades entero.

     Del catálogo se traducen las 47 habilidades Y sus seis categorías, porque
     las dos cosas se GUARDAN dentro de cada habilidad que se añade desde ahí.
     La clave interna sigue siendo el nombre español: es lo que compara
     `yaTengo()` y lo que busca el asistente de bienvenida para dar icono y
     color. Sin eso, en inglés el catálogo enseñaría «Drawing» como disponible
     teniendo ya la habilidad puesta, y añadirla la duplicaría.
  */

  "Aprendizaje": "Learning",
  "Vida adulta": "Adult life",
  "Aire libre": "Outdoors",
  "Añade las que te interese seguir, aunque sea en cero: ver una habilidad sin empezar te recuerda que existe. Las de aquí además se reconocen solas — al escribir un talento o un proyecto se proponen para recibir el XP. Si te falta alguna, créala arriba: esa lo irá aprendiendo del uso.":
    "Add the ones you care about following, even at zero: seeing a skill you haven't started reminds you it exists. The ones here are also recognized on their own — when you write a talent or a project they offer themselves to receive the XP. If one is missing, create it above: that one will learn from use.",
  "Quitar todas": "Remove all",
  "Todas": "All",
  "Natación": "Swimming",
  "Ciclismo": "Cycling",
  "Escalada": "Climbing",
  "Baile": "Dancing",
  "Primeros auxilios": "First aid",
  "Cuidado personal": "Self-care",
  "Jardinería": "Gardening",
  "Botánica": "Botany",
  "Carpintería": "Woodworking",
  "Reparaciones": "Repairs",
  "Costura": "Sewing",
  "Mecánica": "Mechanics",
  "Electrónica": "Electronics",
  "Fotografía": "Photography",
  "Caligrafía": "Calligraphy",
  "Guitarra": "Guitar",
  "Piano": "Piano",
  "Canto": "Singing",
  "Cerámica": "Pottery",
  "Vídeo": "Video",
  "Programación": "Programming",
  "Astronomía": "Astronomy",
  "Ajedrez": "Chess",
  "Historia": "History",
  "Liderazgo": "Leadership",
  "Barismo": "Coffee making",
  "Pesca": "Fishing",
  "Senderismo": "Hiking",
  "Supervivencia": "Survival",
  "Buceo": "Diving",
  "Orientación": "Navigation",
  "No pude guardar: este navegador se quedó sin espacio. Exporta un respaldo antes de seguir.":
    "I couldn't save: this browser ran out of space. Export a backup before going on.",
  "Primero completa el requisito": "Complete the requirement first",
  "Una compra necesita su importe. Edítala y ponle cuánto costó.":
    "A purchase needs its amount. Edit it and say what it cost.",
  "Todas las etapas hechas. Confirma la meta cuando quieras":
    "All stages done. Confirm the goal whenever you want",
  "Elige al menos dos talentos": "Pick at least two talents",
  "Todas las etapas listas — ciérralo cuando quieras":
    "All stages ready — close it whenever you want",
  "Escribe el nombre de la etapa": "Type the stage's name",
  "Deja al menos un módulo encendido": "Leave at least one module on",
  "Desliza otra vez para salir": "Swipe again to exit",
  "Modo Editor cerrado · tu tablero quedó guardado": "Editor mode closed · your board is saved",
  "No hay nada que deshacer en el tablero": "There's nothing to undo on the board",
  "No hay nada marcado": "Nothing is selected",
  "No hay nada que deshacer": "There's nothing to undo",
  "Encargo creado · ábrelo para ponerle nombre":
    "Assignment created · open it to give it a name",
  "Listo, modo edición cerrado": "Done, edit mode closed",
  "Conexión eliminada": "Connection removed",
  "Un grupo no puede meterse dentro de otro": "A group can't go inside another one",
  "Esa conexión crearía un bucle": "That connection would create a loop",
  "Ya estaban conectados": "They were already connected",
  "Ponle un nombre a la habilidad": "Give the skill a name",
  "Ponle un nombre al talento": "Give the talent a name",
  "Una compra necesita su importe: ponle cuánto costó":
    "A purchase needs its amount: say what it cost",
  "Escribe qué vas a hacer": "Write what you're going to do",
  "Elige al menos un día": "Pick at least one day",
  "Misión actualizada": "Mission updated",
  "Misión eliminada": "Mission deleted",
  "Ponle un nombre al encargo": "Give the assignment a name",
  "Tres es suficiente para empezar": "Three is enough to start",
  "Saliste del ejemplo. Tus datos están como los dejaste.":
    "You left the example. Your data is just as you left it.",
  "Así se ve Norata en uso. Nada de esto se guarda: sal cuando quieras.":
    "This is Norata in use. None of it is saved: leave whenever you want.",
  "Misiones de ejemplo cargadas": "Example missions loaded",
  "Proyectos de ejemplo cargados": "Example projects loaded",
  "Ese respaldo viene de una versión más nueva de Norata. Actualiza la app aquí antes de importarlo.":
    "That backup comes from a newer version of Norata. Update the app here before importing it.",
  "El archivo no es un respaldo válido": "That file isn't a valid backup",
  "Respaldo exportado": "Backup exported",
  "No pude guardar el archivo desde la app. Abre Norata en tu navegador, con tu misma cuenta, y expórtalo ahí.":
    "I couldn't save the file from the app. Open Norata in your browser, with the same account, and export it there.",
  "El correo no coincide. No borré nada.": "The email doesn't match. I didn't delete anything.",
  "Última confirmación: se borrará todo. ¿Seguro?":
    "Last confirmation: everything will be deleted. Are you sure?",
  "Esa copia ya no se puede leer": "That copy can't be read anymore",
  "Se borrará esta copia de seguridad. No se puede deshacer.":
    "This safety copy will be deleted. It can't be undone.",
  "Listo: tu progreso ya está en {0}": "Done: your progress is now in {0}",
  "el otro dispositivo": "the other device",
  "Todo al día": "All up to date",
  "Sin conexión: se subirá cuando vuelva": "No connection: it'll upload when it's back",
  "Se borrará la credencial de este dispositivo y tu progreso dejará de subirse. Lo que ya subiste sigue en tu cuenta.":
    "This device's credential will be deleted and your progress will stop uploading. What you've already uploaded stays in your account.",
  "Trayendo tu progreso…": "Fetching your progress…",
  "Se borrará ahora mismo, sin esperar. Esto ya no se puede deshacer.":
    "It will be deleted right now, without waiting. This can't be undone.",
  "Guardando solo en este dispositivo": "Saving only on this device",
  "Sin cuenta: no hay nada que traer": "No account: there's nothing to fetch",

  /* ---- Las pantallas del plan ----
     El comparador, los topes del plan Gratuito, la vuelta de Stripe y el
     distintivo de fundador.
  */

  "De vuelta a tu plan de verdad": "Back to your real plan",
  "Tu árbol pide otra rama": "Your tree is asking for another branch",
  "Otro proyecto en marcha": "Another project under way",
  "Este proyecto va lleno": "This project is full",
  "Tu lista de habilidades va llena": "Your skill list is full",
  "Llenaste esta rama": "You filled this branch",
  "Tu semana, de un vistazo": "Your week, at a glance",
  "Norata con otro material": "Norata in another material",
  "Tu plan Gratuito no incluye esta parte.": "Your Free plan doesn't include this part.",
  "Ramas de talentos ilimitadas": "Unlimited talent branches",
  "Talentos ilimitados en cada rama": "Unlimited talents in each branch",
  "Informes de la semana, del mes y del año": "Weekly, monthly and yearly reports",
  "Todas las apariencias": "Every look",
  "Tu plan terminó": "Your plan has ended",
  "Revisa tu pago": "Check your payment",
  "No pudimos cobrar tu último recibo": "We couldn't charge your last invoice",
  "Hay un problema con tu pago": "There's a problem with your payment",
  "Ese plan no existe.": "That plan doesn't exist.",
  "Entra con tu cuenta y el pago sigue donde lo dejaste.":
    "Sign in with your account and the payment picks up where you left it.",
  "El pago todavía no está disponible. Falta muy poco.":
    "Payment isn't available yet. It won't be long.",
  "Los lugares de fundador ya se agotaron.": "The founder places are sold out.",
  "No se pudo abrir el pago.": "I couldn't open the payment.",
  "No se pudo abrir tu suscripción.": "I couldn't open your subscription.",
  "Confirmando tu pago": "Confirming your payment",
  "Stripe ya cobró. Estamos esperando su aviso para encender tu plan; suele tardar un par de segundos.":
    "Stripe has charged you. We're waiting for its notice to switch your plan on; it usually takes a couple of seconds.",
  "Tu pago se registró": "Your payment went through",
  "El aviso de Stripe está tardando más de lo normal. Tu plan se encenderá solo en cuanto llegue: no hay que volver a pagar ni hacer nada. Si al recargar la app en unos minutos sigue igual, escríbenos.":
    "Stripe's notice is taking longer than usual. Your plan will switch on by itself as soon as it arrives: there's nothing to pay again and nothing to do. If it's still the same after reloading the app in a few minutes, write to us.",
  "Ya eres fundador": "You're already a founder",
  "Pago único, sin fecha y sin renovaciones. Tu lugar está guardado y la app queda abierta entera.":
    "A single payment, with no date and no renewals. Your place is saved and the whole app stays open.",
  "Tu plan está activo. Todo lo que sigue ya está encendido, y lo que tenías escrito sigue donde estaba.":
    "Your plan is active. Everything below is already on, and what you had written is right where it was.",
  "Las ramas de talentos que quieras": "As many talent branches as you want",
  "Más ramas de talentos": "More talent branches",
  "Talentos sin tope dentro de cada rama": "No cap on talents inside each branch",
  "Más talentos por rama": "More talents per branch",
  "Los resúmenes del mes y del año": "The monthly and yearly summaries",
  "Tu distintivo: Reliquia, el anillo lila y tu propia insignia":
    "Your badge: Relic, the lilac ring and your own emblem",
  "Sin costo": "Free",
  "Es tuyo para siempre y sin fecha. Norata entera funciona así; Pro solo quita los topes.":
    "It's yours forever and with no date. All of Norata works like this; Pro only removes the caps.",
  "Tienes Norata entera abierta por sostenerla, no por una compra. No hay ningún cobro asociado a esta cuenta.":
    "You have all of Norata open for supporting it, not for a purchase. There's no billing tied to this account.",
  "No pudimos cobrar tu último recibo. Revisa tu tarjeta para que no se interrumpa; hay tres días de margen desde la fecha de cobro.":
    "We couldn't charge your last invoice. Check your card so it isn't interrupted; there are three days of margin from the billing date.",
  "Lo pagaste una vez y es para siempre. No hay nada que renovar ni que cancelar.":
    "You paid once and it's forever. There's nothing to renew and nothing to cancel.",
  "Ramas de talentos": "Talent branches",
  "Talentos por rama": "Talents per branch",
  "De la semana, del mes y del año": "Weekly, monthly and yearly",
  "El panel de tu día": "Your day's panel",
  "Las paletas que vayas desbloqueando": "The palettes you unlock along the way",
  "Misiones, habilidades y proyectos": "Missions, skills and projects",
  "Sincronía entre dispositivos": "Syncing between devices",
  "Qué tienes abierto": "What you have open",
  "Qué tienes ahora": "What you have now",
  "Qué pagas": "What you pay",
  "Hasta cuándo": "Until when",
  "Para siempre": "Forever",
  "Termina el": "Ends on",
  "Editar suscripción": "Edit subscription",
  "Cuesta menos que un año del anual.": "It costs less than a year of the annual plan.",
  "dos": "two",
  "tres": "three",
  "El plan anual sale dos meses más barato.": "The annual plan comes out two months cheaper.",
  "Estás ahorrando dos meses frente al mensual.":
    "You're saving two months against the monthly plan.",
  "Pro entero y sin límites, para siempre": "All of Pro with no limits, forever",
  "Todo lo que Norata añada a Pro": "Everything Norata adds to Pro",
  "Reliquia, el mundo que solo tienen los fundadores": "Relic, the world only founders have",
  "Anillo lila en tu perfil y tu propia insignia":
    "A lilac ring on your profile and your own emblem",
  "Sin tope": "No cap",
  "La otra sigue": "The other one stays",
  "Pro abre las que quieras y deja de contar los talentos de cada una.":
    "Pro opens as many as you want and stops counting the talents in each one.",
  "contar los talentos de cada una.": "counting the talents in each one.",
  "Tu única rama": "Your only branch",
  "Ahí puedes consultar y descargar el comprobante de tu pago.":
    "There you can view and download your payment receipt.",
  "Ahí puedes actualizar tu método de pago, consultar tus recibos y cancelar la renovación cuando lo decidas.":
    "There you can update your payment method, check your invoices and cancel the renewal whenever you decide.",
  "Pagos procesados por Stripe": "Payments processed by Stripe",
  "Datos cifrados de extremo a extremo": "End-to-end encrypted data",
  "Ocultar la comparación": "Hide the comparison",
  "Comparar los planes": "Compare the plans",
  "Semana, mes y año": "Week, month and year",
  "Solo el panel del día": "Only the day's panel",
  "Todas, y Reliquia": "All of them, and Relic",
  "Tu progreso y tu XP": "Your progress and your XP",
  "Cómo se paga": "How you pay",
  "Es gratis": "It's free",
  "Pago único": "One-time payment",
  "Distintivo de fundador": "Founder badge",
  "Se renueva solo. Cancelas cuando quieras.": "It renews by itself. Cancel whenever you want.",
  "al año": "a year",
  "Se renueva cada año. Cancelas cuando quieras.":
    "It renews every year. Cancel whenever you want.",
  "una sola vez": "just once",
  "Para quienes llegaron al principio y confiaron en Norata.":
    "For the people who arrived at the beginning and trusted Norata.",
  "Pro cancelándose": "Pro, canceling",
  "Pro sin pagar": "Pro, unpaid",
  "Las {0} ramas del plan Gratuito, llenas. Con {1} abres las que quieras, y cada una lleva su propio camino.":
    "The Free plan's {0} branches are full. With {1} you open as many as you want, and each one carries its own path.",
  "Los {0} proyectos del plan Gratuito, ocupados. Con {1} llevas a la vez los que quieras.":
    "The Free plan's {0} projects are taken. With {1} you run as many at once as you want.",
  "Los {0} encargos del plan Gratuito, puestos. Con {1} este proyecto sigue creciendo sin contar.":
    "The Free plan's {0} assignments are in place. With {1} this project keeps growing without counting.",
  "Las {0} habilidades del plan Gratuito, en marcha. Con {1} añades las que quieras, y todas siguen subiendo igual.":
    "The Free plan's {0} skills are under way. With {1} you add as many as you want, and they all keep rising the same.",
  "Los {0} talentos del plan Gratuito, completos. Con {1} esta rama sigue creciendo sin contar.":
    "The Free plan's {0} talents are complete. With {1} this branch keeps growing without counting.",
  "Tu día lo ves siempre en el panel de cada módulo. Los informes empiezan en la semana y vienen con {0}.":
    "You always see your day in each module's panel. Reports start at the week and come with {0}.",
  "Subir de nivel abre ambientes: la misma Norata con otra luz. Con {0} se abren todos, y además los mundos, que cambian el material entero — la letra, las texturas y hasta cómo se llama tu camino.":
    "Leveling up unlocks ambiences: the same Norata in another light. With {0} they all open, plus the worlds, which change the whole material — the type, the textures and even what your path is called.",
  "Esto viene con {0}": "This comes with {0}",
  "Tu plan {0} terminó": "Your {0} plan has ended",
  "Gratuito · una rama y {0} talentos": "Free · one branch and {0} talents",
  "{0} · Termina el {1}": "{0} · Ends on {1}",
  "Ya tienes {0}": "You already have {0}",
  "Tu plan {0} terminó. No se borró nada: lo que pasa del plan Gratuito sigue a la vista, en solo lectura, y vuelve a moverse en cuanto renueves.":
    "Your {0} plan has ended. Nothing was deleted: whatever goes past the Free plan is still visible, read-only, and moves again as soon as you renew.",
  "Cancelaste, y sigue funcionando hasta el {0}":
    "You canceled, and it keeps working until {0}",
  "Se renueva por su cuenta el {0}, sin que tengas que hacer nada.":
    "It renews on its own on {0}, with nothing for you to do.",
  "Cuesta menos que {0} años del plan anual.":
    "It costs less than {0} years of the annual plan.",
  "Te quedan {0}": "{0} left",
  "Viendo la app como {0}": "Viewing the app as {0}",
  "Hasta el {0}": "Until {0}",
  "Lo que abre {0}": "What {0} opens",

  /* ---- El ejemplo completo ----
     El perfil de mentira que ensena «Ver un ejemplo completo»: un corredor con
     su rama de talentos, sus tres proyectos y sus misiones. Es contenido, no
     interfaz, y se reescribe en ingles en vez de traducirse palabra por palabra.
  */

  "Tenis para correr": "Running shoes",
  "Comprarlos es el primer paso: son tuyos desde que los pagas, sin plazo que cumplir.":
    "Buying them is the first step: they're yours from the moment you pay, with no deadline to meet.",
  "Comprada y asegurada ($1,800)": "Bought and secured ($1,800)",
  "Talento creado en la rama Salud": "Talent created in the Health branch",
  "Salir a correr una vez": "Go for one run",
  "Un hito: una acción puntual que se cierra en sí misma. Se marca con un toque.":
    "A milestone: a one-off action that closes in itself. You check it with one tap.",
  "Correr 3 veces por semana": "Run 3 times a week",
  "Una meta: tienes 3 meses y avanza marcando sus etapas.":
    "A goal: you have 3 months and it moves as you check off its stages.",
  "Las doce semanas": "The twelve weeks",
  "Inversión de $0 — plan de 3 meses iniciado": "Investment of $0 — 3-month plan started",
  "Reloj con pulsómetro": "Watch with a heart rate monitor",
  "Para saber si corres al ritmo que crees que corres.":
    "To know whether you run at the pace you think you run.",
  "Corregir mi técnica": "Fix my form",
  "Tres sesiones grabándome y ajustando la zancada.":
    "Three sessions filming myself and adjusting my stride.",
  "Comparar con una referencia": "Compare against a reference",
  "Tres salidas aplicando el cambio": "Three runs applying the change",
  "Correr mi primera carrera de 5 km": "Run my first 5 km race",
  "La meta grande: hace falta el hábito Y la técnica. Es un talento que corona dos caminos.":
    "The big goal: it takes the habit AND the form. It's a talent that crowns two paths.",
  "Entrar a un club de corredores": "Join a running club",
  "Basta con tener el hábito O haber corrido una carrera: cualquiera de los dos te abre la puerta.":
    "Having the habit OR having run a race is enough: either one opens the door.",
  "Revisión médica": "Medical check-up",
  "Antes de empezar a correr en serio, saber cómo estoy.":
    "Before starting to run seriously, know where I stand.",
  "Bicicleta de segunda mano": "Second-hand bike",
  "El intento anterior. Sirvió para descubrir que lo mío es correr.":
    "The previous attempt. It served to find out that running is my thing.",
  "Comprada y asegurada ($3,200)": "Bought and secured ($3,200)",
  "Natación dos veces por semana": "Swimming twice a week",
  "Se quedó a medias, y por eso viaja en la caja: guardar el trimestre no juzga lo que no terminaste.":
    "It was left halfway, and that's why it travels in the box: putting those three months away doesn't judge what you didn't finish.",
  "Plan de 3 meses iniciado": "3-month plan started",
  "Curso de cocina básica": "Basic cooking course",
  "Aprender diez recetas que puedas hacer sin receta.":
    "Learn ten recipes you can make without the recipe.",
  "Cocinar para amigos": "Cook for friends",
  "Invitar a alguien y cocinarle. Sin plazo: se logra o no se logra.":
    "Invite someone and cook for them. No deadline: you do it or you don't.",
  "Fondo de emergencia": "Emergency fund",
  "Juntar tres meses de gastos. Un año de plazo para lograrlo.":
    "Put together three months of expenses. A year to get there.",
  "Curso de inversión": "Investing course",
  "Entender en qué invertir antes de invertir.":
    "Understand what to invest in before investing.",
  "Cuenta cualquier caminata seguida de 20 min o más.":
    "Any unbroken walk of 20 minutes or more counts.",
  "Ocho vasos a lo largo del día.": "Eight glasses through the day.",
  "Lecciones, video o conversación.": "Lessons, video or conversation.",
  "Una receta que nunca hayas hecho.": "A recipe you've never made.",
  "Cancelar lo que ya no uso.": "Cancel what I no longer use.",
  "Renovar la cocina": "Redo the kitchen",
  "Dejar la cocina funcional y ordenada, sin obra mayor.":
    "Leave the kitchen working and tidy, with no major remodeling.",
  "Medir y hacer lista de lo que falta": "Measure and list what's missing",
  "Cambiar la iluminación": "Change the lighting",
  "Encargo creado en el proyecto Casa": "Assignment created in the Home project",
  "Curso de inglés en línea": "Online Spanish course",
  "Terminar los módulos y presentar la evaluación final.":
    "Finish the modules and take the final assessment.",
  "Módulos 1 a 4": "Modules 1 to 4",
  "Módulos 5 a 8": "Modules 5 to 8",
  "Práctica de conversación": "Conversation practice",
  "Evaluación final": "Final assessment",
  "Etapa completada: Práctica de conversación": "Stage completed: Conversation practice",
  "Encargo creado en el proyecto Aprender": "Assignment created in the Learning project",
  "Tienda en línea de artesanías": "Online craft shop",
  "Vender lo que hago sin depender de redes sociales.":
    "Sell what I make without depending on social media.",
  "Definir catálogo": "Define the catalog",
  "Fotos de producto": "Product photos",
  "Montar la tienda": "Set up the shop",
  "Etapa completada: Definir catálogo": "Stage completed: Define the catalog",
  "Encargo creado en el proyecto Negocio": "Assignment created in the Business project",
  "Se van tus habilidades, misiones, talentos, proyectos y todo el progreso que llevas. Esta acción no se puede deshacer.":
    "Your skills, missions, talents, projects and all the progress you've made are gone. This action can't be undone.",
  "Vas a vaciar la app.": "You're about to empty the app.",
  "Sí, borrar": "Yes, delete",
  "Esta es tu cuenta real. Escribe {0} para confirmar que quieres borrar todo su progreso.":
    "This is your real account. Type {0} to confirm you want to delete all its progress.",

  /* ---- Los informes ----
     Los titulos, las preguntas que encabeza cada bloque y los casos vacios. Casi
     todo son PREGUNTAS -«¿Que dia se te cae la semana?»- porque un informe que
     solo ensena cifras no dice nada.
  */

  "Todavía no hay nada que dibujar aquí.": "There's nothing to draw here yet.",
  "Todavía no hay nada que repartir.": "There's nothing to break down yet.",
  "Todavía no hay días que pintar.": "There are no days to paint yet.",
  "En cuanto cumplas misiones, aquí se llena el calendario.":
    "As soon as you complete missions, the calendar fills up here.",
  "Todavía no hay suficiente historia para dibujar una curva.":
    "There isn't enough history to draw a curve yet.",
  "Todavía sin movimiento. Esto se llena solo en cuanto empieces a marcar.":
    "No movement yet. This fills itself as soon as you start checking things off.",
  "Es tu primer periodo con datos: a partir de aquí ya hay con qué comparar.":
    "It's your first period with data: from here on there's something to compare against.",
  "Igual que el periodo anterior. Sostener también es un resultado.":
    "The same as the previous period. Holding steady is a result too.",
  "Fue mejor que el periodo anterior.": "It was better than the previous period.",
  "Fue más flojo que el periodo anterior, y eso no borra lo de antes.":
    "It was weaker than the previous period, and that doesn't erase what came before.",
  "Práctica suelta": "Loose practice",
  "¿Dónde pusiste la energía?": "Where did you put your energy?",
  "Es la única pregunta que ningún módulo puede contestar solo.":
    "It's the only question no single module can answer on its own.",
  "Tu constancia": "Your consistency",
  "De todo lo que tocaba hacer, ¿cuánto hiciste?":
    "Of everything that was due, how much did you do?",
  "Todavía no ha cerrado ningún día con misiones": "No day with missions has closed yet",
  "Frente al periodo anterior": "Against the previous period",
  "Tus días": "Your days",
  "¿Qué día se te cae la semana?": "Which day does your week fall apart?",
  "Hace falta más de una semana para que esto signifique algo.":
    "It takes more than a week for this to mean anything.",
  "En cuanto cumplas misiones, aquí se verá en qué días.":
    "As soon as you complete missions, you'll see which days here.",
  "Qué sostiene tu periodo": "What holds your period up",
  "Las cinco que más veces cumpliste.": "The five you completed most often.",
  "Aquí saldrán tus misiones más cumplidas.": "Your most-completed missions will show up here.",
  "¿A qué hora cumples?": "What time do you get things done?",
  "Sirve para saber a qué hora ponerte lo que más te cuesta.":
    "It helps you know what time to schedule the thing you find hardest.",
  "La hora se empezó a guardar hace poco, y no se puede reconstruir hacia atrás. Esto se llena solo con las misiones que cumplas de ahora en adelante.":
    "The time only started being saved recently, and it can't be rebuilt backwards. This fills only with the missions you complete from now on.",
  "¿De dónde sale tu XP?": "Where does your XP come from?",
  "Si casi todo viene de un solo sitio, ya sabes qué parte de la app estás usando de verdad.":
    "If almost all of it comes from one place, you know which part of the app you're really using.",
  "¿Ganas o pierdes?": "Are you gaining or losing?",
  "Lo perdido es desgaste por dejar una habilidad sin practicar.":
    "What's lost is decay from leaving a skill unpracticed.",
  "La curva de cada una": "Each one's curve",
  "Las cinco que más se movieron, sumando desde el principio del periodo.":
    "The five that moved most, adding up from the start of the period.",
  "Con un poco más de historia aquí se verá la forma de cada habilidad.":
    "With a little more history you'll see the shape of each skill here.",
  "Dónde creciste": "Where you grew",
  "Las cinco habilidades que más se movieron.": "The five skills that moved most.",
  "Aquí saldrán las habilidades que más suban.": "The skills that rise most will show up here.",
  "Lo que llevas puesto": "What you've put in",
  "En qué se te va el dinero": "Where your money goes",
  "Lo invertido en este periodo, por rama.": "What was invested this period, by branch.",
  "En cuanto abras un talento con importe, aquí se ve en qué rama cayó.":
    "As soon as you open a talent with an amount, you'll see which branch it landed in here.",
  "Cómo va lo que abriste": "How what you opened is going",
  "En qué trimestre gastaste": "Which quarter you spent in",
  "Aquí se reparte por trimestre lo que inviertas este año.":
    "What you invest this year is broken down by quarter here.",
  "¿Cierras lo que abres?": "Do you close what you open?",
  "Cuando completes un talento con fecha, aquí verás cuánto tardaste.":
    "When you complete a talent with a deadline, you'll see how long you took here.",
  "Lo que se te vence": "What's running out",
  "Cuanto más llena la barra, menos tiempo queda.":
    "The fuller the bar, the less time is left.",
  "No tienes ningún plan con fecha corriendo.": "You have no dated plan running.",
  "Cómo está lo que llevas": "How what you're carrying is doing",
  "De un vistazo: qué sigue vivo y qué se está apagando.":
    "At a glance: what's still alive and what's going out.",
  "Cuando tengas encargos en marcha, aquí se ve su estado.":
    "When you have assignments under way, you'll see their status here.",
  "Tu ritmo": "Your pace",
  "Etapas cerradas a lo largo del periodo.": "Stages closed over the period.",
  "Aquí se verá el ritmo en cuanto cierres etapas.":
    "You'll see the pace here as soon as you close stages.",
  "Cuánto tarda un encargo": "How long an assignment takes",
  "De crearlo a cerrarlo.": "From creating it to closing it.",
  "Cuando termines un encargo, aquí verás cuánto te llevó.":
    "When you finish an assignment, you'll see how long it took here.",
  "Lo que cerraste y lo que soltaste": "What you closed and what you let go",
  "En qué día de la semana se te cae el ritmo": "Which day of the week your pace drops",
  "De dónde sale tu XP: misiones, talentos, proyectos o práctica":
    "Where your XP comes from: missions, talents, projects or practice",
  "En qué se te va el dinero y qué se te vence": "Where your money goes and what's running out",
  "Qué encargos llevan semanas quietos": "Which assignments have been still for weeks",
  "El mes y el año enteros, con el mapa de tus días":
    "The whole month and year, with the map of your days",

  /* ---- El mapa, el detalle y la puerta ----
     Las herramientas del lienzo -el menu del clic derecho, las pistas de abajo y
     los avisos de deshacer-, las columnas de Misiones y el formulario de entrada.
  */

  "reacomodar la rama": "rearrange the branch",
  "Tus proyectos": "Your projects",
  "Tus ramas": "Your branches",
  "Editar el mapa": "Edit the map",
  "Editar el mapa: conectar y cortar": "Edit the map: connect and cut",
  "Elegir varios para moverlos juntos o agruparlos": "Pick several to move together or group",
  "encargos en este proyecto": "assignments in this project",
  "talentos en esta rama": "talents in this branch",
  "arrastra el fondo para recorrer": "drag the background to pan",
  "Tira del punto ▸ hacia otro encargo para ponerlo después · toca una línea para cortarla · el círculo <b>Y/O</b> cambia si hacen falta todos sus requisitos o basta uno":
    "Pull the ▸ dot onto another assignment to put it after · tap a line to cut it · the <b>Y/O</b> circle switches between needing all its requirements or just one",
  "Tira del punto ▸ hacia otro nodo para conectarlos · toca una línea para cortarla · <b>Shift</b> y clic elige varios · el círculo <b>Y/O</b> cambia la regla de entrada":
    "Pull the ▸ dot onto another node to connect them · tap a line to cut it · <b>Shift</b> and click picks several · the <b>Y/O</b> circle changes the entry rule",
  "duplicar un talento": "duplicate a talent",
  "crear un encargo": "create an assignment",
  "dejar de esperar": "stop waiting",
  "esperar el turno": "wait its turn",
  "Espera a que terminen sus requisitos": "Waits for its requirements to finish",
  "Ya no espera: se puede avanzar antes de tiempo":
    "It no longer waits: it can move ahead early",
  "Abrir el encargo": "Open the assignment",
  "Sus etapas, su ritmo y su historial": "Its stages, its pace and its history",
  "Dejar de esperar": "Stop waiting",
  "Podrás avanzarlo aunque lo anterior no esté":
    "You'll be able to move it forward even if the earlier ones aren't done",
  "No se abrirá hasta que terminen sus requisitos":
    "It won't open until its requirements are finished",
  "Nuevo encargo aquí": "New assignment here",
  "Se crea donde hiciste clic": "It's created where you clicked",
  "Salir de edición": "Leave editing",
  "Vuelve al modo normal": "Back to normal mode",
  "Conecta y corta hilos": "Connect and cut threads",
  "Recorre el proyecto con sitio de sobra": "Move around the project with room to spare",
  "Renombrar la caja": "Rename the box",
  "Ponle el nombre de lo que fue esa época": "Name it after what that stretch was",
  "Todo vuelve donde estaba": "Everything goes back where it was",
  "Borrar la caja": "Delete the box",
  "Copia su forma, sin el progreso": "Copies its shape, without the progress",
  "Ver y editar sus datos": "See and edit its details",
  "Se sostiene en el tiempo y avanza por etapas":
    "It holds up over time and moves stage by stage",
  "Una llave que se paga y abre el paso": "A key you pay for that opens the way",
  "Una acción puntual que se cierra en sí misma": "A one-off action that closes in itself",
  "Edición: arrastra, conecta y corta": "Editing: drag, connect and cut",
  "Edición: Q, W y E crean · C para salir": "Editing: Q, W and E create · C to leave",
  "Modo edición: arrastra y conecta": "Edit mode: drag and connect",
  "toca para ver qué lleva": "tap to see what's inside",
  "cortar una conexión": "cut a connection",
  "mover una caja": "move a box",
  "mover un encargo": "move an assignment",
  "mover un talento": "move a talent",
  "cambiar la regla de entrada": "change the entry rule",
  "Listo, ya no estás eligiendo": "Done, you're no longer selecting",
  "Quitar la selección": "Clear the selection",
  "bájame la racha": "drop my streak",
  "quita una vez de hoy": "remove one of today's",
  "Arrastra aquí la misión que quieras.": "Drag any mission here.",
  "Aquí van apareciendo las que cumples hoy.": "The ones you complete today show up here.",
  "Arrastra aquí la misión que quieras dar por terminada.":
    "Drag here any mission you want to finish for good.",
  "Borrar este tablero": "Delete this board",
  "Sus misiones vuelven a su sitio": "Its missions go back where they belong",
  "Está vacío": "It's empty",
  "Día completo": "Full day",
  "Todas las misiones cumplidas": "Every mission completed",
  "Sin misiones hoy": "No missions today",
  "Crea una o descansa": "Create one or take a break",
  "Nada en marcha": "Nothing under way",
  "Crea un encargo cuando quieras": "Create an assignment whenever you want",
  "Verlo como lista": "See it as a list",
  "Verlo como mapa": "See it as a map",
  "Vuelve a las tarjetas de siempre": "Back to the usual cards",
  "Dibuja los encargos y en qué orden van": "Draws the assignments and what order they go in",
  "Arrastra una cabecera para reordenar las ramas": "Drag a header to reorder the branches",
  "Mantén pulsada una cabecera para reordenar las ramas":
    "Press and hold a header to reorder the branches",
  "misión diaria": "daily mission",
  "Sigo un rato": "I'll keep going",
  "Lo dejo por hoy": "I'm done for today",
  "Nivel retirado por registro abusivo": "Level removed for abusive logging",
  "la habilidad que tenía": "the skill it had",
  "Sin planes en curso": "No plans running",
  "Abre un talento cuando quieras": "Open a talent whenever you want",
  "Ver en pantalla completa": "See it full screen",
  "Recorre la rama con sitio de sobra": "Move around the branch with room to spare",
  "Ocultar la contraseña": "Hide the password",
  "Un momento…": "One moment…",
  "Cambiando tema…": "Changing theme…",
  "Norata se va a cerrar para aplicar los ajustes finales. Vuelve a abrirla cuando se cierre.": "Norata is about to close to apply the final settings. Open it again once it closes.",
  "Se cierra en": "Closing in",
  "Cerrando…": "Closing…",
  "Norata necesita cerrarse": "Norata needs to close",
  "Cerrar ahora": "Close now",
  "Para terminar de mudarnos al nuevo mundo que elegiste, la aplicación necesita cerrarse y aplicar todos los ajustes correctamente. Vuelve a abrirla cuando se cierre.": "To finish moving into the new world you picked, the app needs to close and apply every change correctly. Open it again once it closes.",
  "Secretos": "Secrets",
  "Va encima de tu ambiente: cambia la letra, las esquinas, el movimiento y los sonidos, y los colores siguen siendo los tuyos.": "It goes on top of your ambience: it changes the type, the corners, the motion and the sounds, and the colors are still yours.",
  "Cambiando de mundo…": "Switching worlds…",
  "Mundo": "World",
  "Tema": "Theme",
  "Poniendo tu tema…": "Applying your theme…",
  "Reiniciando…": "Restarting…",
  "Norata necesita reiniciarse": "Norata needs to restart",
  "Para terminar de mudarnos al nuevo mundo que elegiste, la aplicación necesita reiniciarse un instante y aplicar todos los ajustes correctamente.": "To finish moving into the new world you picked, the app needs to restart for a moment and apply every change correctly.",
  "Reiniciar ahora": "Restart now",
  "Se cierra en {0}": "Closes in {0}",
  "dentro de unos días": "in a few days",
  "Volver sin iniciar sesión": "Go back without signing in",
  "Probar sin cuenta": "Try it without an account",
  "Seguirás guardando solo en este dispositivo.": "You'll keep saving only on this device.",
  "Sin cuenta, tu progreso se guarda solo en este dispositivo. Puedes crear una cuenta cuando quieras y llevártelo.":
    "Without an account, your progress is saved only on this device. You can create an account whenever you want and take it with you.",
  "Si lo dejas en blanco usaremos tu nombre.": "If you leave it blank we'll use your name.",
  "Escribe tu correo y tu contraseña.": "Type your email and your password.",
  "Dime cómo te llamas: es lo que usaré para hablarte.":
    "Tell me your name: it's what I'll use to talk to you.",
  "Escribe el correo con el que quieres entrar.": "Type the email you want to sign in with.",
  "Ese correo no parece completo. Revísalo.": "That email doesn't look complete. Check it.",
  "Las dos contraseñas no coinciden. Muéstralas para compararlas.":
    "The two passwords don't match. Reveal them to compare.",
  "Ir a iniciar sesión": "Go to sign in",
  "Escribe arriba tu correo y vuelve a pulsar: ahí te mando el enlace.":
    "Type your email above and tap again: that's where I'll send the link.",
  "Para poner una contraseña nueva, comprueba que el correo de abajo es el tuyo y pulsa «¿Olvidaste tu contraseña?».":
    "To set a new password, check that the email below is yours and tap «Forgot your password?».",
  "Escribe arriba tu correo.": "Type your email above.",
  "Las dos no coinciden. Muéstralas para comprobarlo.":
    "The two don't match. Reveal them to check.",
  "Contraseña cambiada. Cerré la sesión en los demás dispositivos":
    "Password changed. I signed you out on your other devices",
  "Ese enlace ya caducó o se usó. Pide uno nuevo con «¿Olvidaste tu contraseña?».":
    "That link has expired or been used. Ask for a new one with «Forgot your password?».",
  "no pude leer la cuenta": "I couldn't read the account",
  "El enlace era válido pero no pude terminar de entrar. Inténtalo otra vez.":
    "The link was valid but I couldn't finish signing you in. Try again.",
  "Cuenta de pruebas": "Test account",
  "Estás viendo un ejemplo": "You're looking at an example",

  /* ---- Mi expedicion, el tablero, el panel, la racha y los datos de ejemplo ----
     Los cinco rangos y sus pistas, los acomodos sugeridos del Resumen, las
     preguntas que la app le hace a una habilidad abandonada, y los nombres del
     perfil de ejemplo del panel de numeros.
  */

  "Tu cielo está por escribirse": "Your sky is waiting to be written",
  "Cielo completo · las cinco constelaciones": "Full sky · all five constellations",
  "Aquí estás": "You are here",
  "Todavía nada": "Nothing yet",
  "El principio. Se cruza en semanas y casi todo lo que haces suma.":
    "The beginning. You cross it in weeks and almost everything you do counts.",
  "Ya hay un rastro que seguir: se nota a qué le dedicas los días.":
    "There's a trail to follow now: you can tell what you give your days to.",
  "Aquí se ve lo que sostienes, no lo que empezaste.":
    "Here you see what you hold up, not what you started.",
  "El mapa ya es tuyo: habilidades, talentos y proyectos con historia detrás.":
    "The map is yours now: skills, talents and projects with history behind them.",
  "El último de los cinco. El nivel sigue subiendo después: la cuenta no se acaba.":
    "The last of the five. Your level keeps rising after it: the count doesn't end.",
  "Destello propio al cumplir una misión": "Its own flash when you complete a mission",
  /* El nombre corto, el que cabe en una tarjeta de premio. Faltaba desde que
     existe `corto`: la celebración de subir de nivel usa ese y no el largo, así
     que la app en inglés anunciaba «Destello propio» en español. */
  "Destello propio": "Its own flash",
  "Celebración de pantalla completa": "Full-screen celebration",
  "Celebración grande": "Big celebration",
  /* Los cinco peldaños de rango de la escalera. Van con el nombre entero
     escrito porque `EXP_ESCALERA` guarda la frase completa, no el rango suelto
     —«Rango {0}» de más abajo es para `nombreDeRango()`, que es otra cosa—.
     Estaban solo tres de los cinco, así que la escalera en inglés enseñaba dos
     peldaños en español. */
  "Rango Andante": "Wayfarer rank",
  "Rango Vigía": "Scout rank",
  "Rango Guía": "Guide rank",
  "Rango Líder": "Leader rank",
  "Rango Navegante": "Navigator rank",
  "Días con actividad": "Days with activity",
  "Niveles de habilidad": "Skill levels",
  "Hitos de racha": "Streak milestones",
  "Nivel de pruebas": "Test level",
  "Los dos primeros días de cada semana valen mucho más que los siguientes. Premia volver, no marcar.":
    "The first two days of each week are worth far more than the rest. It rewards coming back, not checking things off.",
  "Hasta cinco misiones distintas por día. Doce no valen seis veces más que dos.":
    "Up to five different missions a day. Twelve aren't worth six times as much as two.",
  "Cuenta el nivel más alto que alcanzó cada habilidad, aunque hoy haya bajado.":
    "It counts the highest level each skill reached, even if it's dropped since.",
  "Cada talento que cierras.": "Every talent you close.",
  "Cada proyecto que das por terminado.": "Every project you mark as finished.",
  "Cada etapa marcada, en talentos y en proyectos.":
    "Every stage checked off, in talents and in projects.",
  "Los hitos que cierras en el árbol de talentos.":
    "The milestones you close in the talent tree.",
  "Los días redondos de racha que ya cruzaste. No se pierden al romperse.":
    "The round streak days you've already crossed. They aren't lost when it breaks.",
  "Por estrenar cada módulo: tu primera habilidad, tu primera misión, tu primer talento, tu primer proyecto.":
    "For opening each module: your first skill, your first mission, your first talent, your first project.",
  "Un nivel fingido desde la trastienda. No es tu recorrido real.":
    "A level faked from the back office. It isn't your real journey.",
  "Hoy no te toca ninguna": "None are due today",
  "Todavía no tienes ninguna": "You don't have any yet",
  "Crear una": "Create one",
  "Un día sin misiones programadas también cuenta. Si quieres adelantar algo, tráelo a hoy desde Misiones.":
    "A day with no missions scheduled counts too. If you want to get ahead, bring something to today from Missions.",
  "Una misión es algo que haces hoy y que suma a una habilidad. La primera es la que echa a andar la racha.":
    "A mission is something you do today that adds to a skill. The first one is what gets the streak going.",
  "Arrastra las tarjetas para reacomodarlas": "Drag the cards to rearrange them",
  "Elige un acomodo para tu Resumen": "Pick a layout for your Summary",
  "Todo al máximo": "Everything maxed out",
  "No queda nivel por subir": "There's no level left to gain",
  "Sin categoría": "No category",
  "una de ellas tiene": "one of them has",
  "Nueva rama de talentos": "New talent branch",
  "Nueva rama de proyectos": "New project branch",
  "Un ámbito donde agrupar talentos: un oficio, un instrumento, un plan.":
    "A place to group talents: a craft, an instrument, a plan.",
  "Algo que estás construyendo: una mudanza, un lanzamiento, un trámite largo. Dentro van los encargos que lo hacen avanzar.":
    "Something you're building: a move, a launch, a long piece of paperwork. Inside go the assignments that move it forward.",
  "Esto no se puede deshacer.": "This can't be undone.",
  "Borrar la rama": "Delete the branch",
  "Borrar el proyecto": "Delete the project",
  "Se reescribe en todos sus talentos y en sus cajas.":
    "It's rewritten across all its talents and boxes.",
  "Se reescribe en todos sus encargos.": "It's rewritten across all its assignments.",
  "Proyectos y talentos al frente; el día, después":
    "Projects and talents up front; the day after",
  "El día": "The day",
  "Lo de hoy primero: misiones, racha y lo que urge":
    "Today first: missions, streak and what's urgent",
  "La racha arriba, y debajo lo que la alimenta": "The streak on top, and below what feeds it",
  "Lo que construyo": "What I'm building",
  "Sin ubicar": "Unplaced",
  "Verás un marco punteado amarillo mientras la uses, y borrar todo no pedirá confirmación extra.":
    "You'll see a yellow dotted frame while you use it, and deleting everything won't ask for extra confirmation.",
  "Borrar todo te pedirá escribir tu correo. Es a propósito: obliga a mirar en qué cuenta estás.":
    "Deleting everything will ask you to type your email. That's on purpose: it forces you to look at which account you're in.",
  "Guitarra sube de nivel": "Guitar levels up",
  "Un ambiente nuevo": "A new ambience",
  "Siguen tras 30 días": "Still here after 30 days",
  "Volvieron otro día": "Came back another day",
  "Días de uso por persona": "Days of use per person",
  "de 200": "of 200",
  "Nivel con rango": "Level with a rank",
  "Nivel con premio": "Level with a reward",
  "Hito de racha": "Streak milestone",
  "La chica": "The small one",
  "Celebración nueva": "New celebration",
  "Ver Mi expedición": "See My journey",
  "Un año entero sin soltarlo. Esto ya no es fuerza de voluntad, es quién eres.":
    "A whole year without letting go. This isn't willpower anymore, it's who you are.",
  "Doscientos días. Muy poca gente llega hasta aquí.":
    "Two hundred days. Very few people get this far.",
  "Cien días seguidos. El hábito ya se sostiene solo.":
    "A hundred days in a row. The habit holds itself up now.",
  "Cincuenta días. Medio centenar de veces que elegiste aparecer.":
    "Fifty days. Fifty times you chose to show up.",
  "Un mes completo sin fallar un solo día.": "A whole month without missing a single day.",
  "Dos semanas seguidas. Ya no es suerte.": "Two weeks in a row. It isn't luck anymore.",
  "¡Semana perfecta! Siete de siete.": "A perfect week. Seven out of seven.",
  "Tres días seguidos: así es como empieza todo hábito.":
    "Three days in a row: that's how every habit starts.",
  "Decaimiento por inactividad": "Decay from inactivity",
  "¿Y si hoy la estrenas? Con un rato corto ya cuenta.":
    "What if you started it today? A short while already counts.",
  "¿Sigue siendo algo que te gustaría aprender?": "Is it still something you'd like to learn?",
  "¿Por dónde sería lo más fácil de empezar?": "Where would be the easiest place to start?",
  "¿Le damos una oportunidad esta semana?": "Shall we give it a shot this week?",
  "¿Qué haría falta para dar el primer paso?": "What would it take to make the first move?",
  "¿La probamos una vez y vemos qué tal se siente?":
    "Shall we try it once and see how it feels?",
  "¿Qué te llamó la atención de esto cuando la anotaste?":
    "What caught your eye about this when you wrote it down?",
  "¿Existe una versión pequeña de esto que quepa hoy?":
    "Is there a small version of this that fits today?",
  "¿Sería más fácil con alguien más?": "Would it be easier with someone else?",
  "¿Hay algo que estés esperando para empezar?":
    "Is there something you're waiting for to start?",
  "¿Cuál sería el primer paso, aunque fuera diminuto?":
    "What would the first step be, however tiny?",
  "¿Te gustaría que esto formara parte de tu semana?":
    "Would you like this to be part of your week?",
  "¿Cuándo te quedaría mejor probarla?": "When would suit you best to try it?",
  "¿Qué se te ocurre hacer con esto en diez minutos?":
    "What could you do with this in ten minutes?",
  "¿Te sigue dando curiosidad?": "Are you still curious about it?",
  "¿Qué necesitarías tener a mano para arrancar?": "What would you need at hand to get going?",
  "¿Hay un día de la semana donde encajaría bien?":
    "Is there a day of the week where it would fit well?",
  "¿Prefieres empezarla en serio o solo asomarte?":
    "Would you rather start it properly or just peek in?",
  "¿La dejamos aquí un tiempo más o le buscamos hueco?":
    "Shall we leave it here a while longer or make room for it?",
  "¿Qué versión de esto te gustaría estar haciendo dentro de un año?":
    "What version of this would you like to be doing a year from now?",
  "Práctica libre": "Free practice",
  "Talento completado: Bici de ciudad": "Talent completed: City bike",
  "Talento · Bici de ciudad": "Talent · City bike",
  "Proyecto terminado: Regalo de mamá": "Project finished: Mom's present",
  "Proyecto · Regalo de mamá": "Project · Mom's present",
  "Talento completado: Curso de acuarela": "Talent completed: Watercolor course",
  "Talento · Curso de acuarela": "Talent · Watercolor course",
  "Proyecto terminado: Ordenar la cocina": "Project finished: Sort out the kitchen",
  "Proyecto · Ordenar la cocina": "Project · Sort out the kitchen",
  "Curso de acuarela": "Watercolor course",
  "Bici de ciudad": "City bike",
  "Sartén de hierro": "Cast iron pan",
  "Curso de finanzas": "Finance course",
  "Huerto del patio": "Backyard garden",
  "Trámite del coche": "Car paperwork",
  "Cambiar de banco": "Switch banks",
  "Ordenar la cocina": "Sort out the kitchen",
  "Regalo de mamá": "Mom's present",

  /* ---- Lo que quedaba: los mundos, las lecturas y los mensajes del servidor ----
     Los ocho ambientes y los mundos con sus premisas, las lecturas que arma la
     app sobre tus datos, y los errores que devuelve Supabase \u2014que son los que
     alguien lee justo cuando algo no le funciona.
     Las dos lineas de LEXICO son terminos de BUSQUEDA, no rotulos: sirven para
     reconocer una habilidad por lo que alguien escribe. Se traducen a los terminos
     ingleses, no palabra por palabra.
  */

  "Sí, lo logré": "Yes, I made it",
  "Lo perdí": "I lost it",
  "Plan vencido sin lograr la meta": "Plan ran out without reaching the goal",
  "Ver qué lleva": "See what's inside",
  "¿Cómo quieres llamar a esta caja?": "What do you want to call this box?",
  "sacar un talento de la caja": "take a talent out of the box",
  "El nombre del grupo. Puedes cambiarlo después.":
    "The group's name. You can change it later.",
  "Está desplegada: sus talentos viven en el mapa, dentro del recinto del grupo.":
    "It's spread out: its talents live on the map, inside the group's enclosure.",
  "En progreso": "In progress",
  "Un sitio donde apartar misiones: un proyecto, un ámbito, lo que quieras.":
    "A place to set missions aside: a project, an area, whatever you want.",
  "La misión que tiene dentro no se pierde: vuelve a su sitio de siempre, según toque hoy o no.":
    "The mission inside isn't lost: it goes back where it belongs, whether it's due today or not.",
  "Borrar el tablero": "Delete the board",
  "Arrastra para reordenar": "Drag to reorder",
  "Mantén pulsada una para reordenar": "Press and hold one to reorder",
  "No se abre hasta que termine.": "It doesn't open until that one finishes.",
  "No se abre hasta que terminen.": "It doesn't open until those finish.",
  "Le diste avance hoy.": "You moved it forward today.",
  "Retomado al avanzar una etapa": "Picked back up by moving a stage forward",
  "¿Retomar este encargo?": "Pick this assignment back up?",
  "¿Poner el encargo en pausa? No contará como abandonado mientras esté pausado.":
    "Pause the assignment? It won't count as abandoned while it's paused.",
  "¿Dar por terminado este encargo? Se guardará en tu historial y ganarás el XP.":
    "Mark this assignment as finished? It'll be kept in your history and you'll earn the XP.",
  "¿Descartar este encargo? Deja de pedirte atención, pero queda guardado por si lo retomas.":
    "Discard this assignment? It stops asking for your attention, but it's kept in case you pick it back up.",
  "Encargo en pausa": "Assignment paused",
  "También se pierden las conexiones que llegaban a esos talentos desde otras ramas.\n\n":
    "The connections reaching those talents from other branches are lost too.\n\n",
  "Basta con uno": "Any one will do",
  "Se desbloquea al completar:": "It unlocks when you complete:",
  "Sin requisitos: estará disponible desde el principio.":
    "No requirements: it'll be available from the start.",
  "Quedará bloqueado (y conectado en el mapa) hasta completar ese talento.":
    "It'll stay locked (and connected on the map) until you complete that talent.",
  "Obligatorio: una compra es una llave que se paga.":
    "Required: a purchase is a key you pay for.",
  "Si la meta te costó dinero, anótalo aquí.":
    "If the goal cost you money, write it down here.",
  "Editar misión": "Edit mission",
  "la versión del otro dispositivo": "the other device's version",
  "la versión de este dispositivo": "this device's version",
  "lo que había antes de cambiar de moneda": "what was there before the currency changed",
  "El otro dispositivo usa una versión más nueva de Norata. Actualiza esta (recarga la página) antes de sincronizar.":
    "The other device is using a newer version of Norata. Update this one (reload the page) before syncing.",
  "[motivo de baja, aun sin enviar]": "[reason for leaving, not sent yet]",
  "1 año": "1 year",
  "Correo o contraseña incorrectos. Si entraste con Google la primera vez, usa ese botón; y si todavía no tienes cuenta, créala abajo.":
    "Wrong email or password. If you signed in with Google the first time, use that button; and if you don't have an account yet, create one below.",
  "Falta confirmar tu correo. Abre el mensaje que te mandamos y pulsa el enlace; luego vuelve aquí.":
    "Your email still needs confirming. Open the message we sent and tap the link; then come back here.",
  "Ya hay una cuenta con ese correo. Entra con tu contraseña, o usa «¿Olvidaste tu contraseña?» si no la recuerdas.":
    "There's already an account with that email. Sign in with your password, or use «Forgot your password?» if you don't remember it.",
  "Demasiados intentos seguidos. Espera unos minutos y vuelve a probar.":
    "Too many tries in a row. Wait a few minutes and try again.",
  "Esa es la contraseña que ya tenías. Elige otra distinta.":
    "That's the password you already had. Pick a different one.",
  "No hay sesión iniciada. Vuelve a conectar.": "You're not signed in. Connect again.",
  "Tu sesión caducó. Entra otra vez con tu correo y contraseña.":
    "Your session expired. Sign in again with your email and password.",
  "Falta activar el borrado de cuentas en el servidor. Es un paso de una sola vez; hasta entonces no puedo tocar la cuenta desde aquí.":
    "Account deletion still needs switching on in the server. It's a one-time step; until then I can't touch the account from here.",
  "Esta cuenta no tiene permiso para ver el panel.":
    "This account isn't allowed to see the panel.",
  "No hay sesión iniciada. Entra con tu correo y contraseña.":
    "You're not signed in. Sign in with your email and password.",
  "Tu sesión ya no vale. Entra otra vez con tu correo y contraseña.":
    "Your session is no longer valid. Sign in again with your email and password.",
  "Solo tú puedes verlo, y tu contraseña no se queda guardada aquí.":
    "Only you can see it, and your password isn't kept here.",
  "Hola de nuevo": "Good to see you again",
  " No se abre con el plan mensual ni con el anual.":
    " It doesn't open with the monthly or the annual plan.",
  "Tu rango": "Your rank",
  "Suelta para actualizar": "Let go to refresh",
  "Desliza para actualizar": "Pull to refresh",
  "Ya tienes la última versión": "You already have the latest version",
  "No pude comprobar si hay versión nueva: Norata no contestó":
    "I couldn't check for a new version: Norata didn't answer",
  "Hay una versión nueva de Norata": "There's a new version of Norata",
  "Niveles {0} a {1}.": "Levels {0} to {1}.",
  "Práctica de {0}": "{0} practice",
  "+{0} XP al lograrlo": "+{0} XP when you get it",
  "Quedará bloqueado hasta completar los {0}. Es el talento que corona varios caminos.":
    "It'll stay locked until you complete all {0}. It's the talent that crowns several paths.",
  "Se desbloquea en cuanto completes cualquiera de los {0}. Son caminos alternativos.":
    "It unlocks as soon as you complete any of the {0}. They're alternative paths.",
  "Te llamaremos {0}": "We'll call you {0}",
  "Te llamaremos {0}.": "We'll call you {0}.",
  "Si lo dejas en blanco te llamaremos {0}.": "If you leave it blank we'll call you {0}.",
  "La contraseña necesita al menos {0} caracteres.":
    "The password needs at least {0} characters.",
  "La contraseña es muy corta. Usa al menos {0} caracteres.":
    "That password is too short. Use at least {0} characters.",
  "Esa contraseña no cumple el mínimo. Usa al menos {0} caracteres.":
    "That password doesn't meet the minimum. Use at least {0} characters.",
  "Necesita al menos {0} caracteres.": "It needs at least {0} characters.",
  "El servidor respondió: {0}": "The server replied: {0}",
  "Tus datos": "Your details",
  "Tu cuenta": "Your account",
  "Actual": "Current",
  "el <b>{0}</b>": "on <b>{0}</b>",
  "Si hay una cuenta con {0}, te acaba de llegar un enlace para poner una contraseña nueva. Revisa también la carpeta de no deseado.":
    "If there's an account with {0}, a link to set a new password has just arrived. Check your spam folder too.",
  "Te reenvié el correo de confirmación a {0}. Míralo también en no deseado.":
    "I resent the confirmation email to {0}. Check your spam folder too.",
  "· viendo como {0}": "· viewing as {0}",
  ", hasta el {0}": ", until {0}",
  "· señal buena: {0}%": "· a good sign: {0}%",
  "Misión cumplida: {0}": "Mission completed: {0}",
  "Misión · {0}": "Mission · {0}",
  "{0} de cada 10": "{0} out of 10",
  "Apariencia de prueba: {0}": "Test look: {0}",
  "Nivel {0}": "Level {0}",
  "Al llegar arriba se enciende con {0}.": "Once you get there it switches on with {0}.",
  "{0} es lo único que {1} tiene además de Pro": "{0} is the only thing {1} has beyond Pro",
  ": un pago único de {0}, sin fecha y sin renovaciones.":
    ": a single payment of {0}, with no date and no renewals.",
  "El nivel ya lo tienes; lo que falta es el plan. Con {0} se abren todas las apariencias, las de hoy y las que vengan.":
    "You already have the level; what's missing is the plan. With {0} every look opens, today's and the ones to come.",
  "Tu rango en {0}": "Your rank in {0}",
  "Actualizar a la versión {0}": "Update to version {0}",
  "Ya está lista la versión {0}": "Version {0} is ready",
  "Una llave: la pagas y te abre el paso a lo que sigue. Equipo, licencias, cursos.":
    "A key: you pay for it and it opens the way to what's next. Gear, licenses, courses.",
  "Una acción puntual que se cierra en sí misma: publicar un dibujo, dar una clase de prueba.":
    "A one-off action that closes in itself: posting a drawing, teaching a trial class.",
  "Algo que sostienes en el tiempo. Avanza por etapas, y el plazo es opcional.":
    "Something you hold up over time. It moves stage by stage, and the deadline is optional.",
  "!beber !hidratarme !dormir !cepillarme !lavarme !descansar !estirarme agua vasos dientes cepillo hilo dental piel crema protector solar higiene rutina sueño siesta uñas cabello ducha":
    "!drink !hydrate !sleep !brush !wash !rest !stretch water glasses teeth toothbrush floss skin cream sunscreen hygiene routine sleep nap nails hair shower",
  "!pescar pesca caña anzuelo carnada rio muelle": "!fish fishing rod hook bait river pier",
  "día seguido": "day in a row",
  "días seguidos": "days in a row",
  "por la mañana": "in the morning",
  "por la tarde": "in the afternoon",
  "por la noche": "at night",
  "práctica suelta": "loose practice",
  "un día completo": "a full day",
  "días completos": "full days",
  "talento se le pasó": "talent ran past its date",
  "talentos se les pasó": "talents ran past their dates",
  "talento con fecha": "dated talent",
  "talentos con fecha": "dated talents",
  "la práctica suelta": "loose practice",
  /* El «Todos» del selector de requisitos: hacen falta TODOS los talentos
     de los que cuelga. Va aparte del «Todas» del catálogo porque en español
     son dos palabras y en inglés la misma — y una clave por frase, siempre. */
  "Todos": "All",
  /* Los mundos y los recolores: la reja de «Mi apariencia». Los nombres se
    traducen —un mundo te RENOMBRA lo que llevas recorrido, y dejarlo a
    medias es lo peor de las dos lenguas— salvo los que ya son iguales en
    las dos (Adobe, Blueprint) y los nombres propios de un sitio. */
 "Musgo": "Moss",
 "Arboleda": "Grove",
 "Consola": "Console",
 "Nuevo": "New",
 "Predeterminado": "Default",
 /* La etiqueta del hueco de arriba y el rótulo del plegable (0.7.148.5). */
 "Mundo actual": "Current world",
 "Ambiente actual": "Current ambience",
 /* Las novedades y el aviso de versión lista (0.7.149). */
 "Novedades": "What's new",
 /* La clase de una novedad (0.7.151). */
 "Nueva etapa": "New stage",
 "Por subir": "Ready to ship",
 "Antes": "Before",
 "Lo que ya había": "What was already there",
 "Lo nuevo": "What's new",
 "Expansión": "Expansion",
 "Mejora": "Improvement",
 "Arreglo": "Fix",
 /* Los hitos: la beta y la 1.0 (0.7.152). */
 "Probar el anuncio de la beta": "Preview the beta announcement",
 "Probar el anuncio de la 1.0": "Preview the 1.0 announcement",
 "Prueba: así saldrá. No se apunta como visto.": "Preview: this is how it will look. It isn't marked as seen.",
 "Seguir la expedición": "Keep exploring",
 "Seguir adelante": "Keep going",
 "misión cumplida": "mission completed",
 "misiones cumplidas": "missions completed",
 "Lanzamiento": "Launch",
 "día desde que empezaste": "day since you started",
 "días desde que empezaste": "days since you started",
 "desde el {0}": "since {0}",
 "día con algo hecho": "day with something done",
 "días con algo hecho": "days with something done",
 "{0}% de tus días": "{0}% of your days",
 "días seguidos, tu mejor racha": "days in a row, your best streak",
 "de expedición · {0}": "expedition · {0}",
 "Todo empezó con": "It all started with",
 "Tus últimas {0} semanas, un punto por día": "Your last {0} weeks, one dot per day",
 "Tus últimas {0} semanas, un cuadro por día": "Your last {0} weeks, one square per day",
 "de {0}": "of {0}",
 "Con algo hecho": "Something done",
 "Sin nada": "Nothing done",
 "Antes de que empezaras": "Before you started",
 "Tu camino hasta la 1.0": "Your road to 1.0",
 "Tu alpha, en números": "Your alpha, in numbers",
 "Abajo, lo que recorriste": "Below, how far you came",
 "Expedición alpha": "Alpha expedition",
 "Expedición beta": "Beta expedition",
 "Llegaste cuando Norata todavía era alpha.": "You arrived when Norata was still in alpha.",
 "Llegaste antes de la beta, cuando todo esto apenas se estaba armando.": "You arrived before the beta, while all this was still being built.",
 "Llegaste en la beta, antes de que Norata estuviera en la tienda.": "You arrived in the beta, before Norata was in the store.",
 "Lo que ha cambiado en Norata": "What has changed in Norata",
 "Novedades de Norata": "What's new in Norata",
 "Por aprobar": "Awaiting approval",
 "Y un retoque": "And one touch-up",
 "Y {0} retoques": "And {0} touch-ups",
 "Hay una novedad más que no habías visto.": "There's one more update you hadn't seen.",
 "Hay {0} novedades más que no habías visto.": "There are {0} more updates you hadn't seen.",
 "Ver todas las novedades": "See everything new",
 "Herramientas de prueba": "Test tools",
 "Destacada": "Featured",
 "Solo en esta pestaña. Lo que está por aprobar se revisa en el Puesto de mando, nunca aquí.": "Only in this tab. What awaits approval is reviewed in the Command post, never here.",
 "Ver la ventana de la más reciente": "Preview the latest window",
 "Lo que ha ido cambiando en Norata, de lo más nuevo a lo más viejo.": "What has been changing in Norata, newest first.",
 "Todavía no hay novedades publicadas.": "No updates published yet.",
 "Actualiza y te cuento qué trae.": "Update and I'll tell you what it brings.",
 /* Las versiones en la app de Android (0.7.148.9). */
 "Norata se actualizó a la versión {0}": "Norata updated to version {0}",
 "Actualizando…": "Updating…",
 "Cambiando de cuenta…": "Switching accounts…",
 "Versión": "Version",
 "No pude estrenar la versión nueva. Se pondrá sola al cerrar la app.": "I couldn't switch to the new version. It will apply when you close the app.",
 "Vista previa": "Preview",
 "Paletas": "Palettes",
 "Solo Fundador": "Founder only",
 "Solo {0} tiene {1}": "Only {0} has {1}",
 "Con {0}": "With {0}",
 "{0} viene con {1}": "{0} comes with {1}",
 "Tu camino en {0}": "Your path in {0}",
 "Semilla": "Seed",
 "Brote": "Sprout",
 "Refugio": "Shelter",
 "Cima": "Summit",
 "Norte": "North",
 "Ceniza": "Ash",
 "Sello": "Seal",
 "Leviatán": "Leviathan",
 "Legión": "Legion",
 "Abadón": "Abaddon",
 "Aprendiz": "Apprentice",
 "Dibujante": "Drafter",
 "Proyectista": "Designer",
 "Contratista": "Contractor",
 /* Aquí iba «Guía», el quinto rango de Blueprint. Desde 0.7.111 es también el
    tercero de la casa, así que se declara UNA sola vez con los cinco de la
    casa, más abajo. Repetirla no traducía nada dos veces: dejaba dos llaves
    iguales en el mismo objeto, y de dos llaves iguales gana la última — quien
    cambiara esta se habría quedado mirando por qué no pasaba nada. */
 "Hallazgo": "Find",
 "Pieza": "Piece",
 "Colección": "Collection",
 "Sala": "Hall",
 "Legado": "Legacy",
 /* La tanda del 4 de septiembre: lo que seguía en español con la app en
    inglés. Salió de recorrer las nueve pantallas con la app puesta en
    inglés y recoger el texto visible que aún tenía pinta de español. */
 "Nuevo tablero": "New board",
 "Nueva rama": "New branch",
 "Tus ramas de proyectos": "Your project branches",
 "Añadir misión a {0}": "Add a mission to {0}",
 "Añadir encargo a {0}": "Add a task to {0}",
 "Añadir una etapa a {0}": "Add a stage to {0}",
 "Añadir talento a {0}": "Add a skill path to {0}",
 "Nivel de zoom, en porcentaje": "Zoom level, as a percentage",
 "Ajustar todo a la pantalla": "Fit everything on screen",
 "clic derecho: crear, editar y pantalla completa": "right click: create, edit and full screen",
 "clic derecho: crear y más acciones": "right click: create and more",
 "Estancado {0} días": "Stalled for {0} days",
 "Estancado {0} días — retómalo o suéltalo": "Stalled for {0} days — pick it back up or let it go",
 "{0} días sin avance · {1}% hecho": "{0} days without progress · {1}% done",
 "{0}% hecho, lo más avanzado": "{0}% done, the furthest along",
 "Vence en 1 día": "Due in 1 day",
 "Vence en {0} días": "Due in {0} days",
 "Días de los últimos {0} en que apareció cada una.": "Days out of the last {0} each one showed up.",
 "Esto es con lo que nacen las habilidades nuevas.": "This is what new skills start with.",
 "Una de las tuyas va con otros números, porque la creaste antes o la ajustaste a mano.": "One of yours runs on different numbers, because you created it earlier or tuned it by hand.",
 "{0} de las tuyas van con otros números, porque las creaste antes o las ajustaste una por una.": "{0} of yours run on different numbers, because you created them earlier or tuned them one by one.",
 "Aplicarlo también a esa habilidad": "Apply it to that skill too",
 "Aplicarlo también a esas {0} habilidades": "Apply it to those {0} skills too",
 /* Los cinco rangos de la casa. El inglés SIGUE al español —Scout, Guide,
    Leader— en vez de quedarse con Tracker, Explorer y Cartographer: lo pidió
    Eduardo para que un rango signifique lo mismo en los dos idiomas, porque si
    no, quien cambia de idioma cambia de oficio.

    Y «Lookout», que era la traducción literal de Vigía, se descartó: en inglés
    esa palabra es casi más un LUGAR que una persona —un mirador—, y en una
    chapa al lado de Guide y Navigator se leería como el sitio desde donde
    miras. «Scout» es persona, se mueve, y deja la escalera contando algo:
    andas, te adelantas, llevas a otros, decides, cruzas. */
 "Andante": "Wayfarer",
 "Vigía": "Scout",
 "Guía": "Guide",
 "Líder": "Leader",
 "Navegante": "Navigator",
 "Rango {0}": "{0} rank",
 "Conseguido": "Earned",
 "Ambiente nuevo": "New ambience",
 "Alcanzaste el nivel {0} de tu expedición": "You reached level {0} of your expedition",
 "Rango {0} conseguido": "{0} rank earned",
 "Empiezas a trazar {0}": "You start charting {0}",
 "Aviso de privacidad": "Privacy notice",
 "Términos y condiciones": "Terms and conditions",
 "Vista previa de la apariencia": "Preview of the look",
 "Ahí son las {0}. Tu día en la app: {1}.": "It's {0} there. Your day in the app: {1}.",
 "Escritura": "Writing",
 /* El escaparate de pantallas del panel de administración. */
 "Ensayo · nada de lo que toques aquí se guarda": "Rehearsal · nothing you touch here is saved",
 "Cerrar el ensayo": "Close the rehearsal",
 "Era un ensayo: tu idioma, tu moneda y tus datos siguen como estaban.": "That was a rehearsal: your language, your currency and your data are as they were.",
 "Idioma y moneda": "Language and currency",
 "Nivel a secas": "Level, plain",
 /* La sección de la cuenta y la etiqueta «beta» del inglés. Las anclas
    sugeridas de una misión estaban también aquí, en infinitivo, y desde
    abajo le ganaban a las de arriba: ver la regla 5 de la cabecera. */
 "beta": "beta",
 "Cambiar a otra cuenta de este dispositivo": "Switch to another account on this device",
 "Ver la rama completa": "See the whole branch",
 "Desplegar {0}": "Expand {0}",
 "Plegar {0}": "Collapse {0}",
 "el ＋ de cada tablero crea una misión ya puesta ahí": "the ＋ on each board creates a mission already placed there",
 "Cada cuánto se cobra Pro": "How often Pro is charged",
 /* Las tarjetas del escaparate de planes. */
 "Si no es para ti, te devolvemos los primeros {0} días. Sin explicaciones.": "If it isn't for you, we refund the first {0} days. No questions asked.",
 "Y si no es para ti, te devolvemos los primeros {0} días.": "And if it isn't for you, we refund the first {0} days.",
 "Norata Clásico": "Norata Classic",
  "El carbón azulado y la menta de siempre. Es donde empiezas, y es lo que queda al quitarte un recolor.":
    "The blue-black charcoal and the usual mint. It's where you start, and what's left when you take a recolor off.",
  "Tinta china sobre papel. Sin más color que el amarillo y el coral, para que lo que avisa se vea desde la otra punta del cuarto.":
    "India ink on paper. No color but the yellow and the coral, so that what warns you can be seen from across the room.",
  "Verde hondo de bosque cerrado de noche, y luz entre hojas de día.":
    "The deep green of thick forest at night, and light through leaves by day.",
  "Verdiazul de agua honda, con la menta de la casa vista desde el fondo.":
    "The blue-green of deep water, with the house mint seen from the bottom.",
  "Barro cocido: terracota apagada con cal encima, el color de una pared vieja.":
    "Fired clay: muted terracotta with lime over it, the color of an old wall.",
  "La menta se vuelve celeste y la app pasa de festejar a acompañar.":
    "The mint turns sky blue and the app goes from celebrating to keeping you company.",
  "El desierto cuando se mete el sol: el cielo en violeta y la arena en lavanda.":
    "The desert as the sun goes down: the sky in violet and the sand in lavender.",
  "Un castillo gótico en pixel art: piedra labrada, hierro y la luz que entra por el vitral. Demonología de la que se lee, no de la que se disfraza.":
    "A gothic castle in pixel art: carved stone, iron and the light coming in through stained glass. The demonology you read, not the kind you dress up as.",
  "Me arrepiento en polvo y ceniza.": "I repent in dust and ashes.",
  "Lo ató, y puso su sello sobre él.": "He bound him, and set a seal upon him.",
  "No hay sobre la tierra quien se le parezca.": "Upon earth there is not his like.",
  "Legión me llamo, porque somos muchos.": "My name is Legion, for we are many.",
  "Su rey es el ángel del abismo, cuyo nombre es Abadón.":
    "Their king is the angel of the abyss, whose name is Abaddon.",
  "El papel de plano: retícula de dos pesos, cotas con puntas de flecha y marcas de sección. Todo lo tuyo, todavía en obra.":
    "Blueprint paper: a two-weight grid, dimensions with arrowheads and section marks. Everything of yours, still under construction.",
  "Una pieza en su vitrina: forro de terciopelo, marco de latón y el vidrio por encima.":
    "A piece in its display case: velvet lining, a brass frame and glass over the top.",
  "Noche de expedición": "Expedition night",
  "El mundo de partida: el material original de Norata, sin forro ni marco. Elegirlo te quita el mundo y el recolor que lleves puestos.":
    "The starting world: Norata's original material, with no lining and no frame. Choosing it takes off whatever world and recolor you're wearing.",

  /* ---- Los nombres de los ambientes y los mundos ----
     SE TRADUCEN, y es una decision que se puede deshacer en una linea: son
     palabras evocadoras y no una marca. Ademas el texto del plan ya dice «Relic,
     the world only founders have», asi que dejar «Reliquia» en la reja los
     dejaria discrepando en la misma pantalla. «Adobe» y «Blueprint» se quedan
     igual porque en ingles se dicen igual.
  */

  "Adobe": "Adobe",
  "Duna": "Dune",
  "Escarcha": "Frost",
  "Marea": "Tide",
  "Reliquia": "Relic",
  "Averno": "Inferno",
  "Blueprint": "Blueprint",
  "Bosque": "Forest",
  "Tinta": "Ink",

  /* ---- El cierre ----
     Las quince que quedaban, todas partidas en varias lineas: ninguna herramienta
     que mire UNA linea puede verlas enteras, y por eso fueron las ultimas.
  */

  " · se deshizo lo cumplido": " · what was completed was undone",
  "Las habilidades que crees a partir de ahora nacen así.":
    "The skills you create from now on are born like this.",
  " Las que ya tienes también van con esta exigencia.":
    " The ones you already have run at this setting too.",
  "Guarda tu progreso en tu cuenta para que la computadora y el teléfono vean lo mismo.":
    "Save your progress to your account so your computer and your phone see the same thing.",
  "una rama": "one branch",
  "{0} ramas": "{0} branches",
  " a la vista y en solo lectura; no se borró nada.":
    " visible and read-only; nothing was deleted.",
  "Pro la vuelve a poner en marcha y deja de contar los talentos de cada una.":
    "Pro puts it back in motion and stops counting the talents in each one.",
  "Pro las vuelve a poner en marcha y deja de contar los talentos de cada una.":
    "Pro puts them back in motion and stops counting the talents in each one.",
  "Estás en Gratuito. Pro abre las ramas que quieras y deja de contar los talentos de cada una.":
    "You're on Free. Pro opens as many branches as you want and stops counting the talents in each one.",
  "Estás en Gratuito, que incluye {0}.": "You're on Free, which includes {0}.",
  "Las otras {0} siguen": "The other {0} stay",
  "Estás en Gratuito: {0}, y ya la tienes.": "You're on Free: {0}, and you already have it.",
  "Estás en Gratuito: {0}, y ya las tienes.": "You're on Free: {0}, and you already have them.",
  "El servidor no encontró algo que la consulta necesita. Suele ser que falta correr un SQL de la carpeta supabase/ — mira su LEEME. Detalle: {0}":
    "The server couldn't find something the query needs. It usually means a SQL file from the supabase/ folder hasn't been run — see its LEEME. Detail: {0}",
  "Desde {0} al mes. Cancelas cuando quieras.": "From {0} a month. Cancel whenever you want.",
  "{0}, una sola vez": "{0}, just once",
  "Un mundo es la app hecha de otro material: su tipografía, sus texturas, su marco y sus propios nombres para cada rango del camino. Con {0} se abren los tres construidos y los que lleguen después.":
    "A world is the app made of another material: its type, its textures, its frame and its own names for each rank of the path. With {0} the three that are built open, and the ones that come later.",
  "Ver {0}": "See {0}",
  "Un año": "One year",
  "Dos": "Two",
  "Tres": "Three",
  "Cuatro": "Four",
  "Cinco": "Five",
  "{0} años": "{0} years",
  "primer": "first",
  "segundo": "second",
  "tercer": "third",
  "cuarto": "fourth",
  "quinto": "fifth",
  "Un año de expedición": "One year of expedition",
  "{0} años de expedición": "{0} years of expedition",
  "días desde que empezaste": "days since you started",
  "Fue el {0}. Esto es lo que pasó desde entonces.": "It was {0}. Here's what happened since.",
  "Todo empezó aquí": "It all started here",
  "Así abriste tu {0} año": "How you opened your {0} year",
  "Tu primera misión. La que abrió el mapa entero.": "Your first mission. The one that opened the whole map.",
  "La primera misión que cumpliste este año. Con ella empezó un capítulo nuevo.": "The first mission you completed this year. A new chapter started with it.",
  "Tu mejor mes fue {0}, con {1} misiones terminadas.": "Your best month was {0}, with {1} missions done.",
  "Tu hora fuerte": "Your power hours",
  "De medianoche a las 2": "Midnight to 2 AM",
  "De 2 a 4 de la madrugada": "2 to 4 in the morning",
  "De 4 a 6 de la mañana": "4 to 6 AM",
  "De 6 a 8 de la mañana": "6 to 8 AM",
  "De 8 a 10 de la mañana": "8 to 10 AM",
  "De 10 de la mañana a mediodía": "10 AM to noon",
  "De mediodía a las 2": "Noon to 2 PM",
  "De 2 a 4 de la tarde": "2 to 4 PM",
  "De 4 a 6 de la tarde": "4 to 6 PM",
  "De 6 a 8 de la tarde": "6 to 8 PM",
  "De 8 a 10 de la noche": "8 to 10 PM",
  "De 10 de la noche a medianoche": "10 PM to midnight",
  "El día ya había terminado oficialmente. Tú todavía no.": "The day was officially over. You weren't.",
  "Mientras el mundo entero dormía, tú ya ibas avanzando en lo tuyo.": "While the whole world slept, you were already moving your own things forward.",
  "Antes que el sol, antes que la alarma, antes que nadie: tú.": "Before the sun, before the alarm, before anyone: you.",
  "El día apenas estiraba los brazos y tú ya le llevabas ventaja.": "The day was still stretching and you were already ahead of it.",
  "El café todavía estaba caliente y tú ya ibas por la segunda misión.": "The coffee was still hot and you were already on your second mission.",
  "Cuando la mañana agarra ritmo, tú ya ibas con todo.": "By the time the morning picked up pace, you were already in full swing.",
  "Entre la comida y tus actividades diarias, siempre encontraste un hueco para lo tuyo.": "Between lunch and everything else in your day, you always found room for your own things.",
  "En plena tarde, con mil cosas encima, tú seguías cumpliendo.": "Mid-afternoon, with a thousand things going on, you kept delivering.",
  "Al cerrar tu jornada, todavía te hacías un tiempo para ti. Eso se llama saber organizarse.": "As your workday wrapped up, you still made time for yourself. That's what being organized looks like.",
  "Mientras el día de todos terminaba, el tuyo seguía sumando.": "While everyone else's day was ending, yours kept adding up.",
  "Cuando el día ya se había ido, tú todavía le sacabas algo.": "When the day was already gone, you still got something out of it.",
  "Antes de apagar la luz, siempre un último paso.": "Before lights out, always one last step.",
  "Tu mejor racha": "Your best streak",
  "Más de un mes sin soltar el hilo. Eso ya tiene nombre: constancia.": "Over a month without letting go. That has a name: consistency.",
  "Días enteros encadenados, uno detrás de otro.": "Whole days linked together, one after another.",
  "La que más creció": "The one that grew the most",
  "Nivel": "Level",
  "Del nivel {0} al {1}. Hoy «{2}» ya es parte de quien eres.": "From level {0} to {1}. Today «{2}» is part of who you are.",
  "Días encendidos": "Days lit up",
  "Cada estrella es un día en que hiciste algo. Juntas dibujan algo que antes no estaba.": "Each star is a day you did something. Together they draw something that wasn't there before.",
  "Lo que construiste": "What you built",
  "talento terminado": "talent completed",
  "talentos terminados": "talents completed",
  "etapa cerrada en tus proyectos": "project stage closed",
  "etapas cerradas en tus proyectos": "project stages closed",
  "Cosas que hace un año solo eran ideas. Ahora son realidad.": "Things that were only ideas a year ago. Now they're real.",
  "Quién eras, quién eres": "Who you were, who you are",
  "hace un año": "a year ago",
  "Este año cerraste una constelación y ya dibujas la de {0}.": "This year you closed a constellation and you're already drawing {0}'s.",
  "Este año cerraste {0} constelaciones y ya dibujas la de {1}.": "This year you closed {0} constellations and you're already drawing {1}'s.",
  "Tu constelación de {0} ya brilla con {1} de sus {2} estrellas. Las que faltan se encienden con cada nivel que subas.": "Your {0} constellation already shines with {1} of its {2} stars. The rest light up with every level you climb.",
  "{0} juntos. Lo mejor de este viaje todavía está por escribirse.": "{0} together. The best part of this journey is still to be written.",
  "{0} juntos. Vamos por más.": "{0} together. Here's to more.",
  "Gracias por darnos un lugar en tu año. Aquí seguimos, con el mapa abierto y muchas ganas de ver lo que viene.": "Thanks for giving us a place in your year. We're still here, map open, excited to see what comes next.",
  "Gracias por dejarnos acompañarte este año. Verte avanzar, día a día, es la mejor parte de hacer Norata.": "Thanks for letting us walk with you this year. Watching you move forward, day by day, is the best part of making Norata.",
  "Gracias por dejarnos acompañarte estos {0} años. Verte avanzar, día a día, es la mejor parte de hacer Norata.": "Thanks for letting us walk with you these {0} years. Watching you move forward, day by day, is the best part of making Norata.",
  "Seguir mi expedición": "Continue my expedition",
  "Lo puedes volver a ver en Mi expedición.": "You can watch it again in My expedition.",
  "Aniversario de expedición": "Expedition anniversary",
  "Anterior": "Previous",
  "Seis meses de expedición": "Six months of expedition",
  "Medio año de expedición. Lo mejor del viaje todavía no se escribe.": "Half a year of expedition. The best of the journey is yet to be written.",
  "Medio año desde tu primera misión, «{0}». Lo mejor del viaje todavía no se escribe.": "Half a year since your first mission, «{0}». The best of the journey is yet to be written.",
  "Medio año desde tu primera misión, «{0}». Hoy llevas {1} cumplidas.": "Half a year since your first mission, «{0}». You've completed {1} so far.",
  "Tu {0} año": "Your {0} year",
  "A esta hora solo quedamos las luciérnagas y quien jura que ya se iba a dormir.": "At this hour it's just us fireflies and whoever swears they were about to go to bed.",
  "Brillamos unas pocas semanas al año, y esta noche nos tocó brillar contigo.": "We only glow a few weeks a year, and tonight we got to glow with you.",
  "Solo salimos cuando el mundo está dormido. Por eso nos sorprendió verte.": "We only come out when the world is asleep. That's why seeing you surprised us.",
  "Qué reflejos para ser {0}.": "Pretty good reflexes for {0}.",
  "Las únicas que seguimos trabajando somos nosotras. Y, por lo visto, tú.": "We're the only ones still working. And, apparently, you.",
  "Una luz encendida a {0}. Ya somos dos.": "A light still on at {0}. That makes two of us.",
  "Luciérnaga nº {0}": "Firefly #{0}",
  "1 luciérnaga atrapada": "1 firefly caught",
  "{0} luciérnagas atrapadas": "{0} fireflies caught",

  /* ---- Lo que trajo la fusion con origin/main (0.7.74 -> 0.7.83) ----
     El cajon de los caminos, el cambio de cuenta con un toque, la rama de pie y
     los enlaces legales. Nueve versiones que entraron mientras esto se traducia.
     Lo que NO esta aqui es el CONTENIDO de los diez caminos: 363 frases en
     caminos/caminos.json, que ademas lo genera caminos/app.py desde
     plantillas/LEEME.md. Traducir el JSON a mano lo borraria el generador la
     proxima vez que corra. Es una tanda aparte y hay que decidir como.
  */

  "Ver la rama de pie": "See the branch upright",
  "Volver a lo ancho, como estaba": "Back to landscape, as it was",
  "Quitar de este dispositivo": "Remove from this device",
  "términos": "terms",
  "aviso de privacidad": "privacy notice",
  "Entrar con otra cuenta": "Sign in with another account",
  "La cuenta en la que estás ahora se queda guardada en este dispositivo: podrás volver a ella con un toque.":
    "The account you're in now stays saved on this device: you'll be able to come back to it with one tap.",
  "Ya entraste aquí con:": "You've signed in here with:",
  "o entra con otra": "or sign in with another",
  "o escribe tu correo": "or type your email",
  "Esa cuenta ya no está guardada en este dispositivo.":
    "That account is no longer saved on this device.",
  "Guardando lo último…": "Saving the last of it…",
  "No cambié de cuenta, para no dejarte atrás lo que falta por subir. ":
    "I didn't switch accounts, so as not to leave behind what's still to upload. ",
  "Revisa la conexión e inténtalo otra vez.": "Check your connection and try again.",
  "La sesión guardada de ": "The saved session for ",
  "Se quita ": "Removing ",
  "Quitada de este dispositivo": "Removed from this device",
  "Me quedé aquí, para no dejarte atrás lo que falta por subir. ":
    "I stayed here, so as not to leave behind what's still to upload. ",
  "Este navegador no me deja guardar el paso intermedio. Cierra sesión y entra con la otra cuenta.":
    "This browser won't let me save the step in between. Sign out and sign in with the other account.",
  "Abriendo la entrada…": "Opening the sign-in…",
  "Sin cerrar la de ahora": "Without closing the current one",
  "Diez caminos ya armados": "Ten ready-made paths",
  "Darlo por atendido": "Mark as handled",
  "Empiezas por": "You start with",
  "Trayendo los caminos…": "Fetching the paths…",
  "No se pudieron traer": "I couldn't fetch them",
  "Hace falta conexión para verlos la primera vez. Después ya se quedan.":
    "You need a connection to see them the first time. After that they stay.",
  "Un proyecto nuevo": "A new project",
  "Una rama nueva": "A new branch",
  "De cero": "From scratch",
  "Por lo que elegiste al empezar": "Based on what you picked at the start",
  "Los demás": "The rest",
  "Los caminos": "The paths",
  "abierto desde el día uno": "open from day one",
  "Ponerlo en mi tablero": "Put it on my board",
  "Tu camino ya está puesto": "Your path is in place",
  "El primero ya está abierto.": "The first one is already open.",

  /* ---- Las dos frases largas del cajon de caminos ----
  */

  "Algo que estás construyendo: una mudanza, un lanzamiento, un trámite largo. Un camino lo trae armado, con <b>los encargos en el orden en que se pueden hacer de verdad</b>.":
    "Something you're building: a move, a launch, a long piece of paperwork. A path brings it ready-made, with <b>the assignments in the order they can actually be done</b>.",
  "Un camino la trae armada: <b>peldaños encadenados</b>, con sus pasos, sus plazos y las misiones que la alimentan. Todos salen de métodos publicados, y lo que entre se edita como cualquier cosa tuya.":
    "A path brings it ready-made: <b>chained rungs</b>, with their steps, their deadlines and the missions that feed them. They all come from published methods, and whatever lands is edited like anything else of yours.",

  /* ---- Lo que cambio en la segunda fusion ----
     «Aqui estas» paso a «Estas aqui» en origin/main mientras esto se fusionaba.
  */

  "Estás aquí": "You are here",
  "Añadir otra cuenta": "Add another account",

  /* ================= Los caminos: el contenido =================
     Los diez caminos que se sueltan en el tablero. El JSON se queda en espanol y
     se traduce al DIBUJAR, como todas las tablas — pero aqui hay un motivo mas:
     caminos/caminos.json lo GENERA caminos/app.py desde plantillas/LEEME.md, asi
     que un JSON traducido a mano lo borraria el generador la proxima vez.
     Y un sitio mas que en las otras tablas: los caminos no solo se pintan, se
     COPIAN al tablero. Lo que se guarda -el nombre del peldano, sus pasos, la
     rama, las misiones- es el rotulo que esa cosa va a llevar para siempre.
  */

  "Correr 10K sin parar": "Run 10K without stopping",
  "9 semanas hasta 5K, 16 hasta 10K": "9 weeks to 5K, 16 to 10K",
  "plan de intervalos progresivos": "progressive interval plan",
  "Tres caminatas de 30 minutos": "Three 30-minute walks",
  "Elegir tres días fijos de la semana": "Pick three fixed days of the week",
  "Salir la primera vez": "Go out the first time",
  "Repetirla dos veces más": "Do it twice more",
  "Que las tres sean de 30 minutos": "Make all three 30 minutes long",
  "Calzado para correr": "Running shoes",
  "Semana 1: correr 1 minuto y caminar 90 segundos, ocho veces":
    "Week 1: run 1 minute, walk 90 seconds, eight times",
  "Cinco minutos de caminata rápida antes": "Five minutes of brisk walking first",
  "Un minuto corriendo, 90 caminando": "One minute running, 90 seconds walking",
  "Repetirlo ocho veces": "Repeat it eight times",
  "Hacerlo tres días de la semana": "Do it three days a week",
  "Semana 2: correr 90 segundos y caminar 2 minutos, seis veces":
    "Week 2: run 90 seconds, walk 2 minutes, six times",
  "Semana 3: dos rondas de 90 segundos y de 3 minutos":
    "Week 3: two rounds of 90 seconds and of 3 minutes",
  "Semana 4: 3 y 5 minutos, dos veces cada uno": "Week 4: 3 and 5 minutes, twice each",
  "Semana 5: tus primeros 20 minutos sin parar":
    "Week 5: your first 20 minutes without stopping",
  "Los dos primeros días de la semana siguen con intervalos":
    "The week's first two days stay on intervals",
  "El tercero son 20 minutos seguidos": "The third is 20 minutes straight",
  "Ir al ritmo que te deje hablar": "Go at a pace that still lets you talk",
  "Tres salidas por semana, cuatro semanas seguidas": "Three runs a week, four weeks in a row",
  "Semana 6: 25 minutos sin parar": "Week 6: 25 minutes without stopping",
  "Semanas 7 y 8: 25 y 28 minutos, tres veces cada una":
    "Weeks 7 and 8: 25 and 28 minutes, three times each",
  "Semana 9: 30 minutos seguidos, que son tus 5K":
    "Week 9: 30 minutes straight, which is your 5K",
  "Subir la distancia un 10% por semana, no más": "Raise the distance 10% a week, no more",
  "Anotar la distancia de la semana": "Write down the week's distance",
  "Subirla un 10% y ni un metro más": "Raise it 10% and not a meter more",
  "Repetir la misma distancia si una semana se hizo cuesta arriba":
    "Repeat the same distance if a week felt uphill",
  "Correr 8 kilómetros de una tirada": "Run 8 kilometers in one go",
  "Los 10 kilómetros, el día que elegiste": "The 10 kilometers, on the day you chose",
  "Elegir la carrera y apuntar la fecha": "Pick the race and write down the date",
  "Correr 9 km dos semanas antes": "Run 9 km two weeks before",
  "Bajar el ritmo la última semana": "Ease off the last week",
  "Salir a correr": "Go for a run",
  "Estirar 10 minutos": "Stretch for 10 minutes",
  "Un idioma hasta poder conversar": "A language until you can hold a conversation",
  "12 a 18 meses": "12 to 18 months",
  "por horas acumuladas": "by hours accumulated",
  "Presentarte y pedir algo sin pensarlo":
    "Introduce yourself and order something without thinking",
  "Decir tu nombre y de dónde eres": "Say your name and where you're from",
  "Pedir algo en un lugar": "Order something somewhere",
  "Preguntar por un precio": "Ask how much something costs",
  "Decir que no entendiste": "Say you didn't understand",
  "El método que vas a terminar": "The method you're going to finish",
  "Las primeras 70 horas: te defiendes en lo básico":
    "The first 70 hours: you get by on the basics",
  "Llevar la cuenta de las horas, no de los días": "Count the hours, not the days",
  "Saludos y presentaciones": "Greetings and introductions",
  "Números y horas": "Numbers and telling the time",
  "Pedir y comprar cosas": "Ordering and buying things",
  "Repaso espaciado: lo de ayer, lo de hace tres días y lo de la semana pasada":
    "Spaced review: what you saw yesterday, three days ago and last week",
  "Tres montones: hoy, hace tres días, la semana pasada":
    "Three piles: today, three days ago, last week",
  "Cada día se repasa uno": "Each day you review one",
  "Lo que fallas vuelve al montón de hoy": "What you get wrong goes back to today's pile",
  "Mil palabras que recuerdas antes de mirarlas":
    "A thousand words you recall before looking them up",
  "Apuntar las que te salgan al paso": "Write down the ones you come across",
  "*Intentar recordarlas antes de mirar la respuesta*, siempre":
    "*Try to recall them before looking at the answer*, always",
  "Lo que recuerdas sin ayuda, sale del montón": "What you recall unaided leaves the pile",
  "Tu primera conversación de cinco minutos": "Your first five-minute conversation",
  "Las 180 horas: te mueves solo en una conversación sencilla":
    "180 hours: you hold your own in a simple conversation",
  "Entender un video corto sin subtítulos": "Understand a short video without subtitles",
  "Leer un libro entero en ese idioma": "Read a whole book in that language",
  "Media hora de conversación sin cambiar de idioma":
    "Half an hour of conversation without switching languages",
  "Media hora sin preparar temas": "Half an hour with no prepared topics",
  "Sin cambiar de idioma al trabarte": "No switching languages when you get stuck",
  "Repetirlo con otra persona": "Do it again with someone else",
  "Seguir una película sin subtítulos": "Follow a movie without subtitles",
  "Las 350 horas: sostienes una charla de verdad":
    "350 hours: you can hold a real conversation",
  "Un simulacro del examen, con reloj": "A mock exam, against the clock",
  "Aprobar el examen oficial que elijas": "Pass the official exam you choose",
  "Elegir el examen y la fecha": "Pick the exam and the date",
  "Un simulacro completo": "A full mock",
  "Repasar lo que fallaste": "Review what you got wrong",
  "Presentarlo": "Take it",
  "Estudiar 20 minutos": "Study for 20 minutes",
  "Escuchar algo en ese idioma": "Listen to something in that language",
  "Un instrumento desde cero": "An instrument from scratch",
  "Música": "Music",
  "12 meses": "12 months",
  "acordes abiertos y cambios cronometrados": "open chords and timed changes",
  "El instrumento y lo que hace falta": "The instrument and what it needs",
  "Afinarlo tú, sin la aplicación": "Tune it yourself, without the app",
  "G, C y D: tres acordes que suenan limpios": "G, C and D: three chords that ring clean",
  "Aprender la forma de cada uno": "Learn each shape",
  "Que suenen las seis cuerdas": "Get all six strings to sound",
  "Sin mirar la mano": "Without looking at your hand",
  "Quince minutos, cinco días por semana, un mes":
    "Fifteen minutes, five days a week, one month",
  "Diez cambios limpios en un minuto": "Ten clean changes in a minute",
  "Elegir dos acordes": "Pick two chords",
  "Poner sesenta segundos": "Set sixty seconds",
  "Contar solo los cambios limpios": "Count only the clean changes",
  "Apuntar el número": "Write down the number",
  "Sesenta cambios limpios en un minuto": "Sixty clean changes in a minute",
  "Un cambio por segundo es la meta": "One change a second is the goal",
  "Subir de uno en uno": "Go up one at a time",
  "Cambiar la pareja de acordes cuando llegues": "Change the pair of chords once you get there",
  "Una canción entera de tres acordes": "A whole three-chord song",
  "Tocar a tiempo con el metrónomo, sin frenar":
    "Play in time with the metronome, without slowing",
  "La cejilla del F, sin que zumbe ninguna cuerda": "The F barre, with no string buzzing",
  "El dedo índice plano sobre el traste": "Index finger flat across the fret",
  "Presionar con el brazo, no con la fuerza del dedo":
    "Press with your arm, not with finger strength",
  "Cuerda por cuerda hasta que ninguna zumbe": "String by string until none buzz",
  "Cinco canciones que te salgan de memoria": "Five songs you can play from memory",
  "Tocarle a alguien, en vivo": "Play for someone, live",
  "Una canción con cejilla, entera": "A whole song with a barre chord",
  "Acompañarte cantando al mismo tiempo": "Sing along while you play",
  "Cantar la letra sin tocar": "Sing the words without playing",
  "Tocar sin cantar": "Play without singing",
  "Las dos a la vez, despacio": "Both at once, slowly",
  "A velocidad": "Up to speed",
  "Practicar 15 minutos": "Practice for 15 minutes",
  "El cambio de un minuto": "The one-minute change drill",
  "18 meses": "18 months",
  "la deuda más pequeña primero": "smallest debt first",
  "Todas tus deudas en una sola hoja": "Every debt on a single sheet",
  "Juntar todos los estados de cuenta": "Gather every statement",
  "Apuntar cuánto debes en cada una": "Write down what you owe on each",
  "Apuntar cuánto cobra cada una": "Write down what each one charges",
  "Sumar el total": "Add up the total",
  "Saber cuánto te queda libre cada mes": "Know how much is left over each month",
  "Elegir el orden: bola de nieve o avalancha": "Pick the order: snowball or avalanche",
  "De la más chica a la más grande, o de la que más interés cobra":
    "Smallest to largest, or highest interest first",
  "Escribir el orden y no cambiarlo a media carrera":
    "Write the order down and don't change it midway",
  "Pagar el mínimo en todas, sin fallar un mes":
    "Pay the minimum on all of them, without missing a month",
  "Poner los mínimos en automático": "Put the minimums on autopay",
  "Que ninguna se te pase de fecha": "Don't let any of them go past their date",
  "Todo lo que sobre va a la primera de la lista":
    "Everything left over goes to the first on the list",
  "Un mes anotando cada gasto": "A month writing down every expense",
  "Cerrar la primera deuda": "Close the first debt",
  "Rodar ese pago entero a la siguiente": "Roll that whole payment onto the next one",
  "Sumar lo que pagabas a la que cerraste al mínimo de la siguiente":
    "Add what you were paying on the closed one to the next one's minimum",
  "Ese es tu pago nuevo": "That's your new payment",
  "No bajarlo aunque te sobre el dinero": "Don't lower it even if you have money to spare",
  "Tres meses sin deuda nueva": "Three months with no new debt",
  "Renegociar la que más intereses cobra": "Renegotiate the one charging the most interest",
  "Cerrar la segunda": "Close the second",
  "Bajar el total a la mitad": "Cut the total in half",
  "Cerrar la última": "Close the last one",
  "El último pago": "The final payment",
  "Pedir la carta de que no debes nada": "Ask for the letter saying you owe nothing",
  "Guardarla": "Keep it",
  "Un mes de gastos guardado": "One month of expenses saved",
  "Anotar los gastos del día": "Write down today's spending",
  "Revisar cómo va la bola": "Check how the snowball is going",

  /* ---- Los caminos, segunda mitad ----
  */

  "Programar y llegar al primer trabajo": "Learn to code and land your first job",
  "Carrera": "Career",
  "un lenguaje, y postular desde el primer proyecto":
    "one language, and apply from the first project",
  "Elegir un lenguaje y no cambiarlo en seis meses":
    "Pick one language and don't switch for six months",
  "El curso que vas a terminar": "The course you're going to finish",
  "Tu primer programa que hace algo útil": "Your first program that does something useful",
  "Instalar lo que hace falta": "Install what you need",
  "Que corra y salga algo en pantalla": "Get it running with something on screen",
  "Cambiarlo y que siga corriendo": "Change it and keep it running",
  "Enseñárselo a alguien": "Show it to someone",
  "Una hora al día, cinco días, dos meses": "One hour a day, five days a week, two months",
  "Escribir una función tuya sin copiarla": "Write a function of your own without copying it",
  "Tu primer proyecto publicado en internet": "Your first project published online",
  "Elegir algo pequeño que resuelva un problema tuyo":
    "Pick something small that solves a problem of yours",
  "Terminarlo aunque quede feo": "Finish it even if it comes out ugly",
  "Subirlo": "Put it online",
  "Que otra persona pueda abrirlo": "Make sure someone else can open it",
  "Usar control de versiones todos los días": "Use version control every day",
  "Tres proyectos propios, no del curso": "Three projects of your own, not from the course",
  "Diez postulaciones enviadas": "Ten applications sent",
  "Currículum de una página": "A one-page CV",
  "Elegir diez lugares": "Pick ten places",
  "Mandar las diez": "Send all ten",
  "Anotar cuáles contestan": "Write down which ones reply",
  "Tu portafolio en línea, con tu nombre": "Your portfolio online, under your name",
  "La primera entrevista técnica": "The first technical interview",
  "Repasar lo básico que siempre preguntan": "Review the basics they always ask",
  "Una entrevista de práctica con alguien": "A practice interview with someone",
  "La de verdad": "The real one",
  "Apuntar qué no supiste": "Write down what you didn't know",
  "Cincuenta postulaciones y un registro de cuáles contestan":
    "Fifty applications and a record of which reply",
  "Diez por semana": "Ten a week",
  "Anotar fecha, lugar y respuesta": "Note the date, the place and the reply",
  "Mirar el registro cada mes y cambiar lo que no funciona":
    "Look at the record each month and change what isn't working",
  "El primer trabajo": "The first job",
  "Programar una hora": "Code for an hour",
  "Mandar postulaciones": "Send applications",
  "6 meses": "6 months",
  "simulacros con reloj": "mocks against the clock",
  "la de tu campo": "the one from your field",
  "Elegir cuál y apuntar la fecha del examen": "Pick which one and write down the exam date",
  "Contar hacia atrás las semanas que te quedan": "Count backwards the weeks you have left",
  "Apuntar la fecha": "Write down the date",
  "Contar las semanas": "Count the weeks",
  "Repartir el temario entre ellas": "Spread the syllabus across them",
  "Dejar las dos últimas para repasar": "Leave the last two for review",
  "La inscripción al examen": "The exam registration",
  "Leer el temario oficial completo, una vez": "Read the whole official syllabus, once",
  "Bajar el temario oficial y no un resumen de internet":
    "Download the official syllabus, not a summary off the internet",
  "Leerlo entero sin estudiar": "Read it end to end without studying",
  "Marcar lo que no entiendes": "Mark what you don't understand",
  "El primer simulacro, salga como salga": "The first mock, however it goes",
  "Buscar un simulacro completo": "Find a full mock",
  "Hacerlo con reloj y sin consultar nada":
    "Take it against the clock and without looking anything up",
  "Anotar el resultado sin juzgarlo": "Write down the score without judging it",
  "Saber tu porcentaje de partida": "Know your starting percentage",
  "Una hora al día, tres meses": "One hour a day, three months",
  "Repasar solo lo que fallas, un mes": "Review only what you get wrong, for a month",
  "Sacar la lista de lo que fallaste": "Pull the list of what you got wrong",
  "Estudiar solo eso": "Study only that",
  "Volver a medir con otro simulacro": "Measure again with another mock",
  "Un simulacro aprobado": "A mock passed",
  "Tres simulacros seguidos aprobados": "Three mocks passed in a row",
  "Un simulacro en las condiciones del examen real": "A mock under real exam conditions",
  "Presentarlo y aprobar": "Take it and pass",
  "Dormir la noche antes": "Sleep the night before",
  "Estudiar una hora": "Study for an hour",
  "Un simulacro con reloj": "A mock against the clock",
  "Escribir un libro": "Write a book",
  "cuota diaria de palabras": "a daily word count",
  "Una frase que diga de qué va": "One sentence that says what it's about",
  "Escribirla en una línea": "Write it in one line",
  "Leérsela a alguien": "Read it out to someone",
  "Que la entienda sin que expliques": "Have them understand it without you explaining",
  "La escaleta: qué pasa y en qué orden": "The outline: what happens and in what order",
  "Apuntar el principio y el final": "Write down the beginning and the end",
  "Los cinco o seis momentos de en medio": "The five or six moments in between",
  "Ponerlos en orden": "Put them in order",
  "Elegir tu cuota diaria y escribirla en la pared":
    "Pick your daily count and write it on the wall",
  "1 667 palabras al día, treinta días": "1,667 words a day, thirty days",
  "La cuota antes de cualquier otra cosa del día": "The count before anything else in the day",
  "No volver atrás a arreglar": "Don't go back to fix things",
  "Anotar el número cada noche": "Write down the number every night",
  "Las primeras diez mil palabras": "The first ten thousand words",
  "Cincuenta mil palabras: el primer mes completo":
    "Fifty thousand words: the first full month",
  "La mitad del borrador": "Half the draft",
  "Terminar el primer borrador, malo o bueno": "Finish the first draft, good or bad",
  "Escribir el último capítulo aunque falten cosas en medio":
    "Write the last chapter even if things are missing in the middle",
  "Poner la palabra fin": "Write the word end",
  "Un mes sin tocarlo": "A month without touching it",
  "Leerlo entero de un tirón, sin corregir": "Read it end to end in one go, without correcting",
  "La primera corrección, de principio a fin": "The first revision, beginning to end",
  "Dárselo a leer a tres personas": "Give it to three people to read",
  "Elegir a tres que te digan la verdad": "Pick three who'll tell you the truth",
  "Darles algo concreto que mirar": "Give them something specific to look at",
  "Escuchar sin defenderte": "Listen without defending yourself",
  "La versión que sí enseñarías": "The version you'd actually show",
  "Escribir la cuota del día": "Write the day's count",
  "Leer media hora": "Read for half an hour",
  "Abrir mi negocio pequeño": "Start my small business",
  "Mi negocio": "My business",
  "validación por compromisos": "validation by commitments",
  "Escribir qué vendes y a quién, en un párrafo":
    "Write what you sell and to whom, in one paragraph",
  "Diez conversaciones sin mencionar tu idea": "Ten conversations without mentioning your idea",
  "Hacer la lista de diez": "Make the list of ten",
  "Hablar de su vida, no de tu idea": "Talk about their life, not your idea",
  "No pedir opiniones": "Don't ask for opinions",
  "Anotar lo que dijeron, no lo que interpretaste":
    "Write down what they said, not what you read into it",
  "Preguntar qué hacen hoy y qué les cuesta": "Ask what they do today and what it costs them",
  "Cómo lo resuelven hoy": "How they solve it today",
  "Cuánto tiempo o dinero les cuesta": "How much time or money it costs them",
  "Qué han intentado ya": "What they've already tried",
  "Qué pasó la última vez que les pasó": "What happened the last time it came up",
  "Conseguir el primer compromiso: tiempo, nombre o dinero":
    "Get the first commitment: time, name or money",
  "Pedir algo concreto: una reunión, una presentación, un anticipo":
    "Ask for something concrete: a meeting, an introduction, a deposit",
  "Si no sueltan nada, no es validación": "If they give up nothing, it isn't validation",
  "Apuntar quién sí": "Write down who did",
  "Poner el precio con las cuentas hechas": "Set the price with the sums done",
  "Comprar lo mínimo para empezar": "Buy the minimum to start",
  "La primera venta": "The first sale",
  "Un cliente que repite": "A customer who comes back",
  "Diez ventas": "Ten sales",
  "Saber cuánto te deja cada venta, ya descontado todo":
    "Know what each sale leaves you, once everything is deducted",
  "Cuánto te cuesta hacerlo": "What it costs you to make",
  "Cuánto vale tu tiempo": "What your time is worth",
  "Restarlo del precio": "Subtract it from the price",
  "Ver si el número sigue teniendo sentido": "See whether the number still makes sense",
  "Tres meses seguidos vendiendo": "Three months in a row selling",
  "Que cubra sus propios gastos": "Have it cover its own costs",
  "Sumar lo que gastas al mes": "Add up what you spend each month",
  "Sumar lo que entra": "Add up what comes in",
  "Ver la diferencia sin maquillarla": "Look at the difference without dressing it up",
  "Que te pague un mes de tu vida": "Have it pay for a month of your life",
  "Buscar un cliente": "Look for a customer",
  "Revisar los números": "Go over the numbers",
  "La casa": "The house",
  "3 meses": "3 months",
  "orden por categorías": "tidying by category",
  "Categoría 1: la ropa, toda junta en un sitio": "Category 1: clothes, all in one place",
  "Sacarla toda a un solo sitio, de toda la casa":
    "Bring it all to one spot, from the whole house",
  "Decidir prenda por prenda": "Decide item by item",
  "Guardar solo lo que se queda": "Put away only what stays",
  "Sacar el resto de la habitación": "Get the rest out of the room",
  "Categoría 2: los libros": "Category 2: books",
  "Categoría 3: los papeles, que casi todos se van":
    "Category 3: papers, nearly all of which go",
  "Casi todo se va": "Nearly everything goes",
  "Se quedan los que usas ahora, los de un trámite abierto y los que la ley pide":
    "You keep the ones you use now, the ones for open paperwork and the ones the law requires",
  "Lo demás no se guarda por si acaso": "The rest isn't kept just in case",
  "Categoría 4: komono, lo de la cocina y el baño":
    "Category 4: komono, the kitchen and bathroom",
  "Categoría 4: komono, lo demás": "Category 4: komono, everything else",
  "Vaciar la categoría entera sobre la mesa": "Empty the whole category onto the table",
  "No volver a meter nada por costumbre": "Don't put anything back out of habit",
  "Lo que no tiene sitio, no se queda": "What has no place doesn't stay",
  "Categoría 5: lo sentimental, que va al final":
    "Category 5: sentimental things, which come last",
  "Sacar de casa lo que decidiste soltar": "Get what you decided to let go out of the house",
  "Separar lo que se dona, lo que se vende y lo que se tira":
    "Separate what's donated, what's sold and what's thrown out",
  "Ponerle fecha a cada cosa": "Give each one a date",
  "Que salga de casa esa semana": "Have it leave the house that week",
  "Cada cosa con su sitio fijo": "Everything with a fixed place",
  "Que todo se vea de un vistazo al abrir": "See everything at a glance when you open it",
  "Nada apilado detrás de otra cosa": "Nothing stacked behind something else",
  "Que puedas devolverlo en un gesto": "So you can put it back in one motion",
  "Que un vistazo baste para saber qué hay": "So one glance tells you what's there",
  "Quince minutos al día durante un mes": "Fifteen minutes a day for a month",
  "Una revisión al mes": "One check a month",
  "Tres meses sin que se vuelva a acumular": "Three months without it piling up again",
  "Quince minutos de recoger": "Fifteen minutes of tidying",
  "Una categoría a fondo": "One category properly",
  "Mudarme de país": "Move to another country",
  "La mudanza": "The move",
  "requisitos oficiales, en orden": "official requirements, in order",
  "Elegir el país y el tipo de permiso": "Pick the country and the kind of permit",
  "La lista de requisitos, de la fuente oficial":
    "The list of requirements, from the official source",
  "Buscar la página oficial del gobierno y no un blog":
    "Find the official government page, not a blog",
  "Bajar la lista": "Download the list",
  "Guardar la fecha en que la bajaste": "Save the date you downloaded it",
  "Apuntar qué caduca y en cuánto tiempo": "Write down what expires and how soon",
  "Cuánto vale cada documento": "What each document costs",
  "Cuánto tarda en salir": "How long it takes to come through",
  "Cuánto dura antes de caducar": "How long it lasts before it expires",
  "Ponerlos en una línea de tiempo hacia atrás": "Lay them on a timeline running backwards",
  "Juntar los papeles que ya tienes": "Gather the papers you already have",
  "Pedir los que faltan": "Request the ones you're missing",
  "Apostillar y traducir": "Apostille and translate",
  "Apostillar cada uno": "Apostille each one",
  "Traducir con traductor reconocido allá": "Translate with a translator recognized there",
  "Comprobar que ninguno caducó mientras esperabas": "Check that none expired while you waited",
  "Presentar la solicitud y pagar": "Submit the application and pay",
  "El colchón de los primeros tres meses": "The cushion for the first three months",
  "Calcular tres meses de gastos en el país nuevo":
    "Work out three months of expenses in the new country",
  "Ponerle fecha": "Give it a date",
  "Guardarlo aparte y no tocarlo": "Keep it separate and don't touch it",
  "Resolver el día a día en el idioma": "Handle day-to-day life in the language",
  "Qué se va, qué se vende y qué se queda": "What goes, what's sold and what stays",
  "Dónde vas a dormir el primer mes": "Where you'll sleep the first month",
  "Reservar algo para las primeras semanas": "Book something for the first few weeks",
  "Que se pueda cancelar": "Make sure it can be canceled",
  "No firmar nada de un año sin haber estado":
    "Don't sign anything for a year without having been there",
  "El vuelo y la mudanza": "The flight and the move",
  "Los trámites de los primeros treinta días allá":
    "The paperwork for the first thirty days there",
  "Estar en regla para trabajar": "Be legal to work",
  "Un trámite avanzado": "One piece of paperwork moved forward",
  "Practicar el idioma": "Practice the language",

  /* ---- El cajon de los caminos: los rotulos ----
  */

  "Ya lo tienes": "You already have it",
  "encargos": "assignments",
  "peldaños": "rungs",
  "misiones": "missions",
  "proyecto nuevo": "new project",
  "rama nueva": "new branch",
  "datos tocados": "data touched",
  "Esto es lo que va a entrar en tu tablero. Nada se guarda hasta que lo aceptes, y una vez dentro lo cambias como cualquier cosa tuya.":
    "This is what's going onto your board. Nothing is saved until you accept it, and once it's in you change it like anything else of yours.",
  "El primer peldaño está abierto": "The first rung is open",
  "; el resto espera su turno.": "; the rest wait their turn.",
  ", pero se puede adelantar": ", but it can be moved up",
  "Norata no está afiliada a los autores citados ni cuenta con su aval.":
    "Norata isn't affiliated with the authors cited, nor endorsed by them.",
  "General": "General",
  "pide {0}": "needs {0}",
  "y {0} más, hasta «{1}»": "and {0} more, up to «{1}»",
  "{0} peldaños abiertos": "{0} rungs open",
  "Entra en <b>{0}</b>": "It goes into <b>{0}</b>",
  " — «{0}» ya está ocupada, así que la nueva va aparte y la de antes se queda entera":
    " — «{0}» is already taken, so the new one goes separately and the old one stays whole",
  "{0}: {1} peldaños, el primero abierto y el resto con candado.":
    "{0}: {1} rungs, the first open and the rest locked.",
  "Empiezas por: {0}": "You start with: {0}",

  /* 
  */

  "— «{0}» ya está ocupada, así que la nueva va aparte y la de antes se queda entera":
    "— «{0}» is already taken, so the new one goes separately and the old one stays whole",
  "Encargo creado en el proyecto {0}": "Assignment created in the {0} project",

  /* ---- La bienvenida de la primera pantalla ----
     Es lo PRIMERO que ve alguien que abre Norata. El saludo es distinto al del
     tutorial a proposito: son dos momentos, no dos veces el mismo.
  */

  "Qué gusto tenerte aquí": "Good to have you here",
  "Norata trata tu vida como un videojuego: misiones que haces hoy, habilidades que suben con la práctica, talentos y proyectos.":
    "Norata treats your life like a video game: missions you do today, skills that rise with practice, talents and projects.",
  "Antes de empezar, dos cosas para que la app hable como tú. Las dos se cambian después en Ajustes, cuando quieras.":
    "Before you start, two things so the app speaks the way you do. You can change both later in Settings, whenever you want.",

  /* ---- La Jornada (en prueba, 0.7.101) ---- */
  "Jornada": "Day",
  "Prueba": "Beta",
  "En prueba: tu día en una rueda, con reloj de enfoque": "Beta: your day on a wheel, with a focus timer",
  "Jornada encendida: ya está en tu menú": "Day is on: it's now in your menu",
  "Jornada apagada": "Day is off",
  "Dormir": "Sleep",
  "Bloque libre": "Free block",
  "Talentos en curso": "Talents in progress",
  "Encargos en curso": "Assignments in progress",
  "Misión": "Mission",
  "{0} min": "{0} min",
  "{0} h {1} min": "{0} h {1} min",
  "{0} h": "{0} h",
  "Tramo {0} de {1} listo": "Session {0} of {1} done",
  "{0} min de foco. Toca descansar.": "{0} min of focus. Time for a break.",
  "Se acabó el descanso": "Break's over",
  "Sigue el tramo {0}.": "Session {0} is next.",
  "Sin atar": "Unlinked",
  "Abandonado · sin XP": "Abandoned · no XP",
  "Queda en tu registro": "Saved in your log",
  "Sin tocar ningún módulo.": "Without touching any module.",
  "{0} min de foco en «{1}»": "{0} min of focus on «{1}»",
  "La misión ya estaba cumplida hoy.": "The mission was already done today.",
  "Misión cumplida": "Mission accomplished",
  "Y su habilidad recibe {0} XP.": "And its skill gets {0} XP.",
  "Con {0} min de foco.": "With {0} min of focus.",
  "{0} min de foco apuntados": "{0} min of focus logged",
  "La misión sigue abierta.": "The mission stays open.",
  "Queda en el registro de tu Jornada.": "It stays in your Day log.",
  "Ya llegaste al tope de práctica de hoy.": "You already hit today's practice cap.",
  "+{0} XP a {1}": "+{0} XP to {1}",
  "Cuenta como práctica de hoy: no baja.": "It counts as today's practice: it won't drop.",
  "Por «{0}», que la entrena.": "Through «{0}», which trains it.",
  "Enfoque: {0}": "Focus: {0}",
  "{0} sube de nivel": "{0} levels up",
  "{0} · terminaste los {1} tramos": "{0} · you finished all {1} sessions",
  "La rueda está llena: quita o acorta un bloque": "The wheel is full: remove or shorten a block",
  "Tu día en una rueda de 24 horas": "Your day on a 24-hour wheel",
  "Por acomodar": "Still to place",
  "Toca un bloque para elegirlo, arrastra sus puntas para cambiar la hora y arrástralo entero para moverlo, aunque haya otro en medio. Tócalo otra vez para editarlo.": "Tap a block to select it, drag its ends to change the time and drag the whole block to move it, even if another one is in the way. Tap it again to edit it.",
  "{0} min de foco": "{0} min of focus",
  "Ahora": "Now",
  "Todas tus misiones de hoy ya tienen hora.": "All of today's missions already have a time.",
  "Libre": "Free",
  "Iniciar": "Start",
  "Crear bloque": "Create block",
  "Tramo {0} de {1}": "Session {0} of {1}",
  "Terminar por hoy": "Done for today",
  "Pausa": "Pause",
  "Seguir": "Resume",
  "Terminar": "Finish",
  "Abandonar": "Abandon",
  "Saltar el descanso": "Skip the break",
  "Saltar lo que queda": "Skip the rest",
  "Reiniciar fase": "Restart phase",
  "La fase vuelve a empezar": "The phase starts over",
  "Acabas a las {0}": "Ends at {0}",
  "Si sigues, acabas a las {0}": "If you resume, ends at {0}",
  "Guardar el tramo": "Save the session",
  "Sin atar: solo queda en tu registro.": "Unlinked: it only goes into your log.",
  "Al acabar el tramo te pregunta si la terminaste.": "When the session ends it asks whether you finished it.",
  "Cada tramo cuenta como práctica y le da XP.": "Each session counts as practice and gives it XP.",
  "Cada tramo le da XP a {0}, la habilidad que entrena.": "Each session gives XP to {0}, the skill it trains.",
  "Nada a esta hora": "Nothing at this hour",
  "Enfoque libre": "Free focus",
  "Foco · {0} de {1}": "Focus · {0} of {1}",
  "Descanso": "Break",
  "Luego, tramo {0}": "Next, session {0}",
  "Tramo listo": "Session done",
  "Toca para guardar el tramo": "Tap to save the session",
  "Ritmo": "Rhythm",
  "¿Cómo quieres ir?": "What pace do you want?",
  "Clásico": "Classic",
  "Profundo": "Deep",
  "Cuenta hacia arriba hasta que tú lo pares. El reloj se voltea solo cada 25 minutos.": "It counts up until you stop it. The hourglass flips on its own every 25 minutes.",
  "Foco": "Focus",
  "Tramos": "Sessions",
  "Seguir solo": "Keep going on its own",
  "El siguiente tramo arranca sin tocar nada": "The next session starts without you touching anything",
  "Sonido": "Sound",
  "Avisarme en otra pestaña": "Notify me in another tab",
  "Con la app abierta en segundo plano": "With the app open in the background",
  "Enfocar en": "Focus on",
  "¿En qué?": "On what?",
  "Lo que toca ahora": "What to do now",
  "No hay nada a esta hora": "There's nothing at this hour",
  "Solo queda en tu registro": "It only goes into your log",
  "Bloque": "Block",
  "Nuevo bloque": "New block",
  "Empieza": "Starts",
  "Acaba": "Ends",
  "Se encima con «{0}». Muévelo o acórtalo.": "It overlaps «{0}». Move it or shorten it.",
  "Dura {0}.": "Lasts {0}.",
  "Guardar": "Save",
  "Toca otra vez para quitarlo": "Tap again to remove it",
  "Quitar de la rueda": "Remove from the wheel",
  "¿La terminaste?": "Did you finish it?",
  "Sí": "Yes",
  "Todavía no": "Not yet",
  "¿Cómo te fue?": "How did it go?",
  "Disperso": "Scattered",
  "Bien": "Good",
  "Muy enfocado": "Very focused",
  "Guardar y terminar": "Save and finish",
  "Descansar {0} min": "Rest {0} min",
  "Seguir sin descanso": "Keep going without a break",
  "Sin permiso para avisar: el navegador lo tiene bloqueado": "No permission to notify: the browser has it blocked",
  /* Los moldes de los avisos de Android (0.7.163): lo que se lee dentro de cada aviso. */
  "Acaba a las {0}": "Ends at {0}",
  "Vuelves a las {0}": "Back at {0}",
  "Cuando quieras": "Whenever you like",
  "Descanso de {0} min": "{0}-min break",
  "Dura": "Lasts",
  "Duró": "Lasted",
  "En foco": "Focusing",
  "Falta": "In",
  "Hiciste": "You did",
  "Llevas": "So far",
  "Quedan": "Left",
  "Respira un poco": "Take a breath",
  "Sigue cuando quieras": "Pick it up whenever you like",
  "Sigue el tramo {0} de {1}": "Session {0} of {1} is next",
  "Sin final: lo terminas tú cuando quieras": "No end: you finish it whenever you like",
  "Tramo libre listo": "Open session done",
  "Tu bloque empieza a las {0}": "Your block starts at {0}",
  "Tu día · {0}": "Your day · {0}",
  "de descanso": "of break",
  "empieza ahora": "starts now",
  "listo": "ready",
  "llevas": "so far",
  "quedan": "left",
  "{0} de {1} hechos": "{0} of {1} done",
  "{0} de {1} hechos · sigue el {2}": "{0} of {1} done · {2} is next",
  "{0} min de corrido, sin descanso": "{0} min straight, no break",
  "{0} min de foco · {1} de descanso": "{0} min focus · {1} break",
  "{0} min · {1} de descanso": "{0} min · {1} break",
  "{0} tramos de {1} min": "{0} sessions of {1} min",
  "¿Cómo te fue? Apúntalo y el avance sube.": "How did it go? Log it and your progress goes up.",
  "¿cómo te fue?": "how did it go?",
  /* Los avisos de la app de Android (0.7.150): los botones y los canales que
     Android enseña en sus ajustes, y lo que dice la cortina. */
  "Pomodoro en curso": "Pomodoro running",
  /* El widget Hoy de la pantalla de inicio (js/13c-widgets.js). `{a}`, `{b}`,
     `{h}` y `{n}` los rellena quien los usa, no una plantilla: se quedan tal cual. */
  "Todo cumplido": "All done",
  "{a} de {b}": "{a} of {b}",
  "Sigue": "Next",
  "hasta {h}": "until {h}",
  "Hoy no tienes misiones.": "No missions today.",
  "Apuntar una": "Add one",
  "Abre Norata para ver tu día.": "Open Norata to see your day.",
  "Abrir": "Open",
  "Lo que sigue": "Up next",
  "Quedan {n} hoy": "{n} left today",
  "Es la última de hoy": "Last one for today",
  "Nada pendiente. Hoy ya quedó.": "Nothing pending. Today is done.",
  "Sin misiones para hoy": "No missions for today",
  "Luciérnagas": "Fireflies",
  "de {n}": "of {n}",
  "encendidas hoy": "lit today",
  "Hoy descansan": "Resting today",
  "semana\nencendida": "week\nlit",
  "semanas\nencendidas": "weeks\nlit",
  "Semana encendida": "Week lit",
  "Tu semana empieza con el primer día": "Your week starts with the first day",
  "Falta 1 día para encender esta semana": "1 more day to light this week",
  "Faltan {n} días para encender esta semana": "{n} more days to light this week",
  "nivel": "level",
  "+{n} por cobrar": "+{n} to collect",
  "Apuntar": "Add",
  "Reloj": "Timer",
  "Por cuidar": "Needs care",
  "Tu primera habilidad aparecerá aquí cuando la practiques.": "Your first skill will show up here once you practice it.",
  "Al día": "Up to date",
  "Hoy ya practicaste": "You practiced today",
  "Marcar práctica": "Log practice",
  "1 día sin práctica": "1 day without practice",
  "{n} días sin práctica": "{n} days without practice",
  "Ya está bajando": "Already dropping",
  "Empieza a bajar mañana": "Starts dropping tomorrow",
  "Empieza a bajar en 1 día": "Starts dropping in 1 day",
  "Empieza a bajar en {n} días": "Starts dropping in {n} days",
  "Nivel {n}": "Level {n}",
  "{m} en el nivel {n}": "{m} at level {n}",
  "Enfoque": "Focus",
  "Tiempo libre": "Free time",
  "Iniciar enfoque": "Start focus",
  "Te levantas a las {h}": "You get up at {h}",
  "A dormir": "Off to bed",
  "Tramo {a} de {b}": "Session {a} of {b}",
  "Hasta las {h}": "Until {h}",
  "Sigue {n}, {h}": "Next: {n}, {h}",
  "{r} · siguiente nodo": "{r} · next node",
  "Tu siguiente nodo aparecerá aquí.": "Your next node will show up here.",
  "Tus ramas están apagadas": "Your branches are off",
  "Se aplicó 1 marca del widget": "Applied 1 check from the widget",
  "Se aplicaron {n} marcas del widget": "Applied {n} checks from the widget",
  "Avisos del Pomodoro": "Pomodoro alerts",
  "Inicio de actividad": "Activity start",
  "Pausar": "Pause",
  "En 5 min": "In 5 min",
  "Tramo libre": "Open session",
  "Toca para cerrarlo y apuntar tu avance": "Tap to wrap it up and log your progress",
  "Empieza {0}": "{0} starts now",
  "Alarma al empezar cada actividad": "Alarm when each activity starts",
  "Suena a su hora aunque la app esté cerrada, con un botón para iniciar": "Rings on time even with the app closed, with a button to start",
  "Sin permiso para avisar: actívalo en los ajustes de Android": "No permission to notify: turn it on in Android settings",
  "Para que suene a la hora justa, permite las alarmas": "To ring right on time, allow alarms",
  "Permitir": "Allow",
  "Otra vez para abandonar": "Again to abandon",

  /* ---- El Pomodoro: descansos y dormir (0.7.102) ---- */
  "Pomodoro": "Pomodoro",
  "En prueba: tu día en una rueda, con tramos de enfoque": "Beta: your day on a wheel, with focus sessions",
  "Pomodoro encendido: ya está en tu menú": "Pomodoro is on: it's now in your menu",
  "Pomodoro apagado": "Pomodoro is off",
  "Queda en tu registro del Pomodoro.": "It stays in your Pomodoro log.",
  "Comer": "Eat",
  "Traslado": "Commute",
  "Hora de dormir": "Bedtime",
  "Hora de comer": "Mealtime",
  "En camino": "On the way",
  "Tramo abandonado": "Session abandoned",
  "Deshacer": "Undo",
  "El tramo sigue, en pausa": "The session is back, paused",
  "Que descanses. Al despertar, toca «Buenos días».": "Rest well. When you wake up, tap «Good morning».",
  "Buenos días · dormiste {0}": "Good morning · you slept {0}",
  "En {0} min toca dormir": "Bedtime in {0} min",
  "Tu bloque de dormir empieza a las {0}.": "Your sleep block starts at {0}.",
  "dormiste {0}": "you slept {0}",
  "Buenas noches, a dormir": "Good night, off to bed",
  "Bloque de descanso: no lleva tramos.": "Rest block: no sessions here.",
  "Enfocar de todos modos": "Focus anyway",
  "Tócalo al despertar y queda apuntado cuánto dormiste.": "Tap it when you wake up and it logs how long you slept.",
  "Toca al irte a dormir y al despertar: así sabes cuánto dormiste.": "Tap when you go to sleep and when you wake up: that's how you know how long you slept.",
  "Durmiendo": "Sleeping",
  "Desde las {0}": "Since {0}",
  "Te levantas a las {0}": "You get up at {0}",
  "Hasta las {0}": "Until {0}",
  "Toca para guardarlo": "Tap to save it",
  "Sin tramos": "No sessions",
  "Pre alpha": "Pre-alpha",
  "Pre alpha: tu día en una rueda, con tramos de enfoque": "Pre-alpha: your day on a wheel, with focus sessions",
  "Automático": "Automatic",

  /* ---- El Pomodoro: informe, modo rápido y «Sin vincular» (0.7.104) ---- */
  "Mi día": "My day",
  "Solo enfocar": "Just focus",
  "Cómo usar el Pomodoro": "How to use the Pomodoro",
  "Hiperfoco": "Hyperfocus",
  "Un reloj y nada más": "A timer and nothing else",
  "Sin límite": "No limit",
  "Luego, otro tramo si quieres": "Then another session if you want",
  "{0} min de hiperfoco": "{0} min of hyperfocus",
  "{0} min de hiperfoco.": "{0} min of hyperfocus.",
  "Cuando quieras, otro tramo.": "Another session whenever you want.",
  "{0} min de hiperfoco apuntados": "{0} min of hyperfocus logged",
  "Menos de un minuto: no queda apuntado": "Less than a minute: nothing logged",
  "Enfocar": "Focus",
  "Sin elegir nada: solo tú y el reloj.": "Nothing to choose: just you and the timer.",
  "Parar": "Stop",
  "{n} min": "{n} min",
  "Otro tramo": "Another session",
  "Ver el informe del Pomodoro": "See the Pomodoro report",
  "{0} de {1} con foco": "{0} of {1} with focus",
  "Sin vincular": "Unlinked",
  "Sin vincular: solo queda en tu registro.": "Unlinked: it only goes into your log.",
  "Y su habilidad recibe {0} XP, a nombre del Pomodoro.": "And its skill gets {0} XP, credited to the Pomodoro.",
  "Tramo {0}": "Session {0}",
  "Tu foco": "Your focus",
  "Lo que de verdad le dedicaste, sin contar las pausas.": "What you actually put in, not counting pauses.",
  "De foco": "Of focus",
  "Tramos hechos": "Sessions done",
  "Terminadas con el Pomodoro": "Finished with the Pomodoro",
  "Y un tramo abandonado, que no dio XP.": "And one abandoned session, which gave no XP.",
  "Y {0} tramos abandonados, que no dieron XP.": "And {0} abandoned sessions, which gave no XP.",
  "Le dio {0} XP a tus habilidades.": "It gave {0} XP to your skills.",
  "¿Cuándo te enfocaste?": "When did you focus?",
  "Cuando hagas tu primer tramo, aquí se verá en qué días.": "Once you do your first session, you'll see which days here.",
  "Hubo foco {0} días de este periodo.": "You focused on {0} days this period.",
  "Cuando hagas tu primer tramo, aquí se llena el calendario.": "Once you do your first session, the calendar fills up here.",
  "¿Cumpliste lo que planeaste?": "Did you do what you planned?",
  "De los bloques de enfoque de tu rueda, cuántos tuvieron al menos un tramo.": "Of the focus blocks on your wheel, how many got at least one session.",
  "Cuando acomodes tu día en la rueda, aquí se verá cuánto de lo planeado tuvo foco.": "Once you lay out your day on the wheel, you'll see here how much of the plan got focus.",
  "{0} de {1} bloques con foco": "{0} of {1} blocks with focus",
  "Toca «Buenas noches» al irte a dormir y «Buenos días» al despertar, y aquí se verá cuánto duermes.": "Tap «Good night» when you go to bed and «Good morning» when you wake up, and you'll see here how much you sleep.",
  "Promedio por noche": "Average per night",
  "Noches registradas": "Nights logged",
  "¿Cuánto dormiste?": "How much did you sleep?",
  "Las noches de menos de seis horas van en coral.": "Nights under six hours are in coral.",
  "Lo que contestaste al cerrar cada tramo.": "What you answered when closing each session.",
  "1 tramo": "1 session",
  "{0} tramos": "{0} sessions",
  "Al cerrar tus tramos, aquí se verá cómo te fue.": "Once you close your sessions, you'll see here how they went.",
  "¿En qué pusiste el foco?": "What did you focus on?",
  "Las cinco cosas a las que más tiempo le diste.": "The five things you gave the most time to.",
  "Aquí saldrá a qué le dedicas más foco.": "What you focus on most will show up here.",
  "Dormiste en promedio {0} por noche, menos de seis horas. El foco de mañana sale de ahí.": "You slept {0} a night on average, under six hours. Tomorrow's focus comes from there.",
  "Dormiste en promedio {0} por noche. Con eso el foco tiene de dónde salir.": "You slept {0} a night on average. That gives your focus something to run on.",
  "Abandonaste {0} tramos. Prueba tramos más cortos: quince o veinte minutos que terminas pesan más que veinticinco que no.": "You abandoned {0} sessions. Try shorter ones: fifteen or twenty minutes you finish count for more than twenty-five you don't.",
  "Solo {0} de {1} bloques planeados tuvieron foco. Quizá la rueda pide menos bloques, no más ganas.": "Only {0} of {1} planned blocks got focus. Maybe the wheel needs fewer blocks, not more willpower.",

  /* ---- El Hiperfoco: tres maneras (0.7.105) ---- */
  "Rutina diaria": "Daily routine",
  "Travesía": "Journey",
  "Inmersión": "Deep dive",
  "Respiro": "Breather",
  "{0} / {1} min · {2} rondas": "{0} / {1} min · {2} rounds",
  "{0} min sin pausa": "{0} min nonstop",
  "{0} min de calma": "{0} min of calm",
  "Sumergirme": "Dive in",
  "Respirar": "Breathe",
  "Ronda {0} de {1} lista": "Round {0} of {1} done",
  "Descansa {0} min.": "Rest {0} min.",
  "Terminaste tus {0} rondas.": "You finished your {0} rounds.",
  "Tu respiro terminó": "Your breather is over",
  "Vuelve cuando quieras.": "Come back whenever you want.",
  "De vuelta al foco": "Back to focus",
  "Ronda {0} de {1}.": "Round {0} of {1}.",
  "Ronda {0} de {1}": "Round {0} of {1}",
  "Sin pausas": "No breaks",
  "Nada que hacer: solo respirar": "Nothing to do: just breathe",
  "Luego, ronda {0} de {1}": "Next, round {0} of {1}",
  "¿Cómo quieres llamarlo?": "What do you want to call it?",
  "Déjalo vacío para volver al nombre de siempre.": "Leave it empty to go back to the usual name.",
  "Cambiar el nombre": "Rename",
  "Otra vez": "Again",
  "Rondas": "Rounds",
  "{0} min de respiro apuntados": "{0} min of breather logged",
  "Ver": "View",
  "Mientras no estabas · {0}": "While you were away · {0}",
  "Avisarme fuera de la app": "Notify me outside the app",
  "Con un aviso del sistema que dice qué pasó": "With a system notification that says what happened",

  "Cómo se llama": "What it's called",
  "Dónde queda en tu día": "Where it lands in your day",
  "No cabe: a esa hora la rueda está llena": "It doesn't fit: the wheel is full at that time",

  /* ---- La rejilla de iconos, plegada (0.7.110) ---- */
  "Ver más iconos": "More icons",
  "Ver menos": "Fewer icons",
  "Mientras duermes, la rueda se queda quieta. Toca «Buenos días» para acomodar tu día.": "While you sleep, the wheel stays put. Tap «Good morning» to arrange your day.",
  "Con un tramo en curso los bloques no se mueven. Termínalo o abandónalo para acomodar tu día.": "With a stretch running, blocks don't move. Finish it or drop it to arrange your day.",
  "Ya desperté": "I'm awake",
  "Buenos días, ya desperté": "Good morning, I'm awake",
  "Vincular entre semana y fin de semana": "Link weekdays and weekend",
  "Vinculado: una rutina para los cinco días hábiles y otra para el fin de semana": "Linked: one routine for the five weekdays and another for the weekend",
  "Sin vincular: cada día lleva la suya, siete en total": "Not linked: each day has its own, seven in total",
  "Día de la rutina": "Routine day",
  "Lo que cambies aquí se copia a sábado y domingo.": "What you change here is copied to Saturday and Sunday.",
  "Lo que cambies aquí se copia a los cinco días hábiles.": "What you change here is copied to the five weekdays.",
  "Estás viendo tu {0}. Los tramos se inician en el día de hoy.": "You're looking at your {0}. Stretches start on today.",
  "Hoy, {0}.": "Today, {0}.",
  "Estás acomodando tu {0}.": "You're arranging your {0}.",
  "Para iniciar un tramo, vuelve al día de hoy.": "To start a stretch, go back to today.",
  "Vincular": "Link",
  "¿Con cuál rutina te quedas?": "Which routine do you keep?",
  "Vincular deja una rutina para los cinco días hábiles y otra para el fin de semana. Los días que no elijas se sobrescriben, y desvincular después no lo deshace.": "Linking leaves one routine for the five weekdays and another for the weekend. The days you don't pick get overwritten, and unlinking later doesn't undo it.",
  "Entre semana": "Weekdays",
  "Fin de semana": "Weekend",
  "Vincular y sobrescribir": "Link and overwrite",
  "Desvinculado: cada día se queda como está": "Unlinked: each day stays as it is",
  "Vinculado: dos rutinas, entre semana y fin de semana": "Linked: two routines, weekdays and weekend",
  "Domingo": "Sunday",
  "Lunes": "Monday",
  "Martes": "Tuesday",
  "Miércoles": "Wednesday",
  "Jueves": "Thursday",
  "Viernes": "Friday",
  "Sábado": "Saturday",
  "D": "S",
  "L": "M",
  "M": "T",
  "X": "W",
  "J": "T",
  "V": "F",
  "S": "S",
  "bloque": "block",
  "bloques": "blocks",
  "sin foco": "no focus",
  "{0} de foco": "{0} of focus",
  "1 bloque de foco": "1 focus block",
  "{0} bloques de foco": "{0} focus blocks",
  "Sin bloques de foco": "No focus blocks",
  "Del plan": "Of the plan",
  "Sueño por noche": "Sleep per night",
  "Foco · {0} días": "Focus · {0} days",
  "Minutos de foco {0}": "Focus minutes {0}",
  "Tramos {0}": "Stretches {0}",
  "Del plan cumplido {0}": "Of the plan met {0}",
  "Sueño por noche {0}": "Sleep per night {0}",
  "de foco hoy": "of focus today",
  "Ahora toca": "Now it's",
  "Ahora, descanso": "Now, a break",
  "Lo siguiente": "Up next",
  "{0} · {1}": "{0} · {1}",
  "Acomoda un bloque o enfoca sin vincular": "Add a block or focus without linking",
  "Tu día, en una rueda": "Your day, on a wheel",
  "Acomoda tus bloques en las 24 horas y enfoca en uno: el Pomodoro cuenta el tiempo y apunta lo que hiciste. Y si solo quieres el reloj, el Hiperfoco cuenta sin planear nada.": "Arrange your blocks across the 24 hours and focus on one: the Pomodoro counts the time and logs what you did. And if you just want the clock, Hyperfocus counts without any planning.",
  "Empezar un tramo": "Start a stretch",
  "Acomodar mi día": "Arrange my day",
  "Ajustes de la rutina": "Routine settings",
  "Rutina por día": "Routine by day",
  "Ver los números": "See the numbers",
  "Escribir el número": "Type the number",
  "Entre {0} y {1}": "Between {0} and {1}",
  "A «{0}» le quedan {1}.": "«{0}» has {1} left.",
  "«{0}» dura {1}.": "«{0}» lasts {1}.",
  "Tu ritmo no cabe ahí.": "Your rhythm doesn't fit there.",
  "Cuadrar: {0} × {1} min": "Fit: {0} × {1} min",
  "¡Módulo «{0}» desbloqueado!": "«{0}» module unlocked!",
  "{0} no te esperaba tan pronto.": "{0} wasn't expecting you this soon.",
  "Tu rama de {0} ya está dentro.": "Your {0} branch is already inside.",
  "Tus ramas de {0} ya están dentro.": "Your {0} branches are already inside.",
  "«{0}» ya está dentro.": "«{0}» is already inside.",
  "Tu sesión caducó": "Your session expired",
  "Para que tu progreso siga llegando a tus otros dispositivos, entra otra vez. Lo que hiciste aquí no se pierde: se sube solo en cuanto entres.": "To keep your progress reaching your other devices, sign in again. What you did here isn't lost: it uploads on its own as soon as you're in.",
  "Esta sesión caducó": "This session expired",
  "Lo que hagas aquí se guarda en este dispositivo y se sube cuando vuelvas a entrar.": "What you do here is saved on this device and uploads when you sign back in.",
  "Esta sesión caducó · toca para volver a entrar": "This session expired · tap to sign back in",
  "Sesión actual": "Current session",
  "Caducada": "Expired",
  "Sincronizado con nuestros servidores": "Synced with our servers",
  /* Arcade, el mundo secreto (0.7.131). Al traducir la pista se salvó la
     vuelta y no las palabras: «lo sabe quien creció con un control». */
  "Cargando Arcade…": "Loading Arcade…",
  "Secreto": "Secret",
  "Arcade no sale en ningún menú: está aquí porque lo encontraste. Va encima de tu ambiente: cambia la letra, las esquinas, el movimiento y los sonidos, y los colores siguen siendo los tuyos.": "Arcade isn't in any menu: it's here because you found it. It sits on top of your theme: it changes the lettering, the corners, the motion and the sounds, and the colors stay yours.",
  "Llevas un mundo puesto: al ponerte Arcade, vuelves a tu ambiente.": "You're wearing a world: putting on Arcade takes you back to your theme.",
  "Lo llevas puesto": "You're wearing it",
  "La cuadrícula manda": "The grid rules",
  "Quitar": "Remove",
  "Ponerlo": "Put it on",
  "Sonidos de 8 bits": "8-bit sounds",
  "Al cumplir una misión, al subir de nivel y al terminar un tramo del Pomodoro.": "When you complete a mission, level up or finish a Pomodoro block.",
  "Encontraste un mundo que no sale en ningún menú. Ya es tuyo.": "You found a world that isn't in any menu. It's yours now.",
  "Ya es tuyo, y lo llevas puesto.": "It's yours, and you're wearing it.",
  "Ya era tuyo. Se vuelve a poner.": "It was already yours. Putting it back on.",
  "Mundo Arcade": "Arcade world",
  "MUNDO ARCADE": "ARCADE WORLD",
  "Se cambia cuando quieras en Ajustes → Mi apariencia.": "Change it anytime in Settings → My appearance.",
  "Arriba, arriba, abajo, abajo… lo demás lo sabe quien creció con un control en las manos.": "Up, up, down, down… anyone who grew up with a controller in their hands knows the rest.",
  "Un píxel": "A pixel",
  "Arriba": "Up",
  "Abajo": "Down",
  "Izquierda": "Left",
  "Derecha": "Right",
  "Mando": "Controller",
  "Aspirante": "Newcomer",
  "Constante": "Steady",
  "Estratega": "Strategist",
  "Imparable": "Unstoppable",
  "Leyenda": "Legend",
  /* La salida y la cuenta del descanso del Pomodoro (0.7.132). */
  "Tu siguiente tramo empieza en": "Your next block starts in",
  "Tu respiro termina en": "Your breather ends in",
  "Tu descanso termina en": "Your break ends in",
  /* El aviso de atrapar una luciérnaga (0.7.133.2). */
  "¡Atrapaste una luciérnaga!": "You caught a firefly!",
  /* Las paletas de un mundo, en Mi apariencia (Averno, 0.7.136). Los nombres
     de las paletas se traducen: son palabras, no marcas. */
  "Paletas de {0}": "{0} palettes",
  "{0} trae sus propias luces, y aquí sustituyen a los ambientes. Cada paleta tiene su cara de día y de noche.":
    "{0} brings its own light, and here it takes the place of the ambiences. Each palette has a day and a night side.",
  "De partida": "Default",
  "Vitral": "Stained glass",
  "Hueso": "Bone",
  "Hierro": "Iron",
  "Espectro": "Specter",
  "Alabastro": "Alabaster",
  "Bronce": "Bronze",
  "Sangre": "Blood",
  "Lamento": "Lament",
  "Plaga": "Plague",
  "Tormento": "Torment",
  /* Las paletas de la 0.7.147: cinco por mundo, y los ambientes nuevos. */
  "Rosetón": "Rose window",
  "Ruina": "Ruin",
  "Estigia": "Styx",
  "Cian": "Cyan",
  "Archivo": "Archive",
  "Prisma": "Prism",
  "Acero": "Steel",
  "Láser": "Laser",
  "Visor": "Visor",
  "Ácido": "Acid",
  "Cobalto": "Cobalt",
  "Ultravioleta": "Ultraviolet",
  "Voltaje": "Voltage",
  "Señal": "Signal",
  "Enlace": "Link",
  "Protocolo": "Protocol",
  "Núcleo": "Core",
  "El visor, no el letrero: cuatro escuadras y una regla de marcas en vez de marco, la esquina cortada en chaflán y el título desdoblado como una señal mal sincronizada.": "The visor, not the sign: four corner brackets and a tick ruler instead of a frame, the corner cut in a chamfer and the title doubled like an out-of-sync signal.",
  "Terciopelo": "Velvet",
  "Granate": "Garnet",
  "Lapislázuli": "Lapis lazuli",
  "Esmeralda": "Emerald",
  "Obsidiana": "Obsidian",
  "Cobre": "Copper",
  "Zafiro": "Sapphire",
  "Oliva": "Olive",
  "La pátina del cobre viejo: suelo verde cardenillo y el cobre asomando.":
    "The patina of old copper: a verdigris ground with the copper showing through.",
  "Azul de piedra preciosa, con un acento azul aciano.":
    "Gemstone blue, with a cornflower accent.",
  "El desierto de verdad: arena, y el índigo del cielo cuando se mete el sol.":
    "A real desert: sand, and the indigo of the sky as the sun goes down.",
  "Oliva oscuro con un lavanda de segundo tono.":
    "Dark olive with a lavender second tone.",
  "Se gana con el rango {0}, en el nivel {1}.": "Earned with the {0} rank, at level {1}.",
  "Se gana en el nivel {0}.": "Earned at level {0}.",

  /* ---- La tanda que faltaba (0.7.138) ----
     Salieron de cruzar cada `tx()` y cada `T` del código contra este archivo,
     no de recorrer la app a mano. Lo que NO está aquí y sigue en español es
     deliberado: las seis frases de la pregunta de género viven detrás de
     `preguntaGenero()`, que devuelve `false` en inglés, así que no se pueden
     ver nunca — traducirlas sería escribir para nadie. */
  "Tu día: arrastra el bloque o toca otro para editarlo": "Your day: drag a block, or tap another one to edit it",
  "Guarda este bloque antes de pasar a otro": "Save this block before you move to another",
  "«{0}» ya ocupa esa hora, y no hay ningún hueco de {1} libre. Tu bloque volvió a las {2}.": "\"{0}\" already has that hour, and there is no free gap of {1}. Your block went back to {2}.",
  "«{0}» ya ocupa esa hora. Tu bloque se acomodó en el hueco libre de las {1}.": "\"{0}\" already has that hour. Your block moved into the free gap at {1}.",

  "o": "or",

  "Todo lo de Pro, sin fecha y sin renovaciones": "Everything in Pro, with no end date and no renewals",
  "Tu distintivo: el anillo lila y tu propia insignia": "Your mark: the violet ring and a badge of your own",

  "· nivel {0} de {1}": "· level {0} of {1}",
  "· racha {0}": "· streak {0}",
  "El módulo de {0} se desbloquea en el nivel {1} de": "The {0} module unlocks at level {1} of",

  "· {0} de {1} días con actividad": "· {0} of {1} days with activity",

  /* El sonido de toda la app (0.7.140). */
  "Sonido de Norata": "Norata sound",
  "Silencio": "Muted",
  "Con sonido": "Sound on",
  "Volumen de Norata": "Norata volume",
  "Esto que oíste es Norata": "That was Norata",
  "Suenan tus logros, nunca los botones. Ajusta el volumen y pruébalo las veces que quieras; si prefieres el silencio, se apaga aquí. Lo tienes siempre a la mano en Ajustes, junto al modo oscuro y claro.": "Your wins make a sound, never the buttons. Set the volume and try it as many times as you like; if you'd rather have silence, turn it off here. It's always at hand in Settings, next to dark and light mode.",
  "Escuchar otra vez": "Play it again",

  /* ---- Ramas: el módulo unido, la ficha del nodo y Acumular (0.7.145) ---- */
  "Empezó": "Started",
  "Empezó al marcar su primera etapa": "Started when you checked its first stage",
  "Se logró solo, por su conexión": "Achieved on its own, through its link",
  "Escribe cuánto sumas": "Type how much you're adding",
  "Primero completa lo que necesita": "First finish what it needs",
  "Objetivo alcanzado": "Target reached",
  "Meta lograda: talento permanente": "Goal achieved: a permanent talent",
  "Talento desbloqueado": "Talent unlocked",
  "Soltado": "Let go",
  "Retomado": "Picked back up",
  "quitar una conexión": "remove a link",
  "Conexión quitada": "Link removed",
  "Eso cerraría un círculo: ese nodo ya va después de este": "That would close a loop: that node already comes after this one",
  "añadir una conexión": "add a link",
  "sacar un nodo de la caja": "take a node out of the box",
  "Elige al menos dos nodos": "Pick at least two nodes",
  "Está desplegada: sus nodos viven en el mapa, dentro del recinto del grupo.": "It's unfolded: its nodes live on the map, inside the group's outline.",
  "la rama que estás viendo": "the branch you're looking at",
  "Un talento que quieres hacer crecer, o un proyecto que quieres terminar": "A talent you want to grow, or a project you want to finish",
  "Rama de talento": "Talent branch",
  "Algo que quieres hacer crecer: un oficio, tu salud. Lo que logres es tuyo para siempre.": "Something you want to grow: a craft, your health. What you achieve is yours for good.",
  "Rama de proyecto": "Project branch",
  "Algo que quieres terminar: una mudanza, un lanzamiento. Vigila su ritmo y avisa si se estanca.": "Something you want to finish: a move, a launch. It keeps an eye on the pace and tells you if it stalls.",
  "¿Qué clase de rama?": "What kind of branch?",
  "Ramas": "Branches",
  "nodo logrado": "node achieved",
  "nodos logrados": "nodes achieved",
  "Estos nodos están abiertos y esperando. Empieza uno para ponerlo en marcha.": "These nodes are open and waiting. Start one to get it going.",
  "Nueva rama de proyecto": "New project branch",
  "Nueva rama de talento": "New talent branch",
  "Algo que quieres terminar: una mudanza, un lanzamiento, un trámite largo. Dentro van sus nodos, por etapas.": "Something you want to finish: a move, a launch, a long paperwork trail. Its nodes go inside, stage by stage.",
  "Algo que quieres hacer crecer: un oficio, un instrumento, tu salud. Lo que logres ahí es tuyo para siempre.": "Something you want to grow: a craft, an instrument, your health. What you achieve there is yours for good.",
  "También se pierden las conexiones que llegaban a esos nodos desde otras ramas. Lo ya logrado no te quita XP.": "Links reaching those nodes from other branches go too. What you already achieved doesn't cost you XP.",
  "Renombrar": "Rename",
  "Se reescribe en todos sus nodos y en sus cajas.": "It's rewritten in all its nodes and boxes.",
  "Juntarlas": "Merge them",
  "Nada apunta aquí todavía. Cuando vincules una misión o un nodo a": "Nothing points here yet. When you link a mission or a node to",
  "Crear un nodo": "Create a node",
  "Te falta:": "Still to go:",
  "y": "and",
  "Queda 1 día": "1 day left",
  "Abre:": "Opens:",
  "Desmarcar": "Uncheck",
  "Marcar": "Check",
  "Ahora puedes": "You can now",
  "Se abre después": "Opens later",
  "Fuera del camino": "Off the path",
  "Ya es tuyo": "Already yours",
  "Toca un nodo para abrirlo. Lo gris se abre cuando terminas lo que tiene antes. Cada rama se ve como mapa o como lista.": "Tap a node to open it. What's gray opens once you finish what comes before it. Each branch can be seen as a map or as a list.",
  "Cómo ver esta rama": "How to view this branch",
  "Mapa": "Map",
  "Lista": "List",
  "Tus ramas están por trazarse": "Your branches are waiting to be drawn",
  "Una rama es algo que quieres hacer crecer —un oficio, tu salud— o terminar —una mudanza, un lanzamiento—. Dentro van sus nodos, que se abren unos a otros como en un árbol de habilidades.": "A branch is something you want to grow —a craft, your health— or to finish —a move, a launch—. Its nodes go inside, and they open one another like a skill tree.",
  "Crear mi primera rama": "Create my first branch",
  "Abre un nodo cuando quieras": "Open a node whenever you like",
  "Logrado": "Achieved",
  "nodo": "node",
  "nodos": "nodes",
  "Cómo ver las ramas": "How to view branches",
  "Amplio: una rama por fila": "Wide: one branch per row",
  "Amplio": "Wide",
  "Grande: dos por fila": "Large: two per row",
  "Grande": "Large",
  "Todavía no hay nodos en esta rama.": "No nodes in this branch yet.",
  "1 estancado": "1 stalled",
  "Los nodos de la rama": "The branch's nodes",
  "Verla como mapa": "View as a map",
  "Verla como lista": "View as a list",
  "Los nodos en su árbol, con sus caminos": "The nodes in their tree, with their paths",
  "Lo que toca primero, de arriba abajo": "What's up first, from top to bottom",
  "Salir de elegir": "Stop picking",
  "Elegir varios nodos": "Pick several nodes",
  "Vuelve a tocar para abrir fichas": "Taps open cards again",
  "Para agruparlos, moverlos juntos o borrarlos": "To group them, move them together or delete them",
  "Centrar en lo que sigue": "Center on what's next",
  "Te lleva al nodo en curso o al siguiente por abrir": "Takes you to the node in progress or the next one to open",
  "Verla en horizontal": "View it sideways",
  "Vuelve a lo ancho, como estaba": "Back to wide, as it was",
  "El primer nodo abajo y el camino subiendo": "The first node at the bottom and the path climbing up",
  "Terminar de editar": "Done editing",
  "Mueve y conecta los nodos": "Move and link the nodes",
  "Convertir en rama de talento": "Turn into a talent branch",
  "Convertir en proyecto": "Turn into a project",
  "Lo logrado se vuelve permanente y deja de vigilarse su ritmo": "What's achieved becomes permanent and the pace stops being watched",
  "Algo que se termina: se vigila su ritmo y avisa si se estanca": "Something that ends: the pace is watched and you're told if it stalls",
  "Borrar esta rama": "Delete this branch",
  "Está vacía": "It's empty",
  "Se va también su único nodo": "Its only node goes too",
  "Tus nodos": "Your nodes",
  "nodos en esta rama": "nodes in this branch",
  "Sostén un nodo para elegir varios · el ＋ crea": "Hold a node to pick several · the ＋ creates",
  "duplicar un nodo": "duplicate a node",
  "Una cifra que crece hasta un objetivo": "A number that grows to a target",
  "Duplicar nodo": "Duplicate node",
  "Abrir nodo": "Open node",
  "mover un nodo": "move a node",
  "Toca los nodos que quieras juntar": "Tap the nodes you want to bring together",
  "Elegido. Toca otros para sumarlos": "Picked. Tap others to add them",
  "Las cajas se borran desde su propio menú": "Boxes are deleted from their own menu",
  "1 día sin moverse": "1 day without moving",
  "El plazo está congelado: este nodo está guardado en una caja del ático.": "The deadline is frozen: this node is stored in a box in the attic.",
  "En pausa, el plazo no corre: al retomarlo se corre la fecha límite.": "While paused the deadline doesn't run: when you pick it back up, the due date moves forward.",
  "¿Cuánto sumas?": "How much are you adding?",
  "Sumar": "Add",
  "Se abre en cuanto termines cualquiera de estos:": "Opens as soon as you finish any of these:",
  "Se abre cuando termines:": "Opens when you finish:",
  "Una compra es una llave que se paga: ponle cuánto cuesta y podrás asegurarla.": "A purchase is a key you pay for: set how much it costs and you'll be able to secure it.",
  "Ponerle importe": "Set an amount",
  "Marcarlo a mano": "Check it by hand",
  "Lo logré": "I did it",
  "El plazo terminó. Sé honesto: ¿lo lograste?": "The deadline is up. Be honest: did you make it?",
  "No lo logré": "I didn't make it",
  "Lo pausaste tú. No cuenta como estancado ni te lo recuerda.": "You paused it. It doesn't count as stalled and won't remind you.",
  "Lo soltaste. Soltar no es fallar: sigue aquí por si un día vuelves.": "You let it go. Letting go isn't failing: it stays here in case you come back one day.",
  "Retomarlo": "Pick it back up",
  "El plazo venció sin lograrlo. Puedes volver a intentarlo.": "The deadline passed without making it. You can try again.",
  "Reintentar": "Try again",
  "Quitar la etapa": "Remove the stage",
  "Sin etapas, se cierra de una vez. Añade las que quieras y el avance se cuenta solo.": "Without stages it's closed in one go. Add as many as you like and progress counts itself.",
  "Las etapas se marcan cuando se abra.": "Stages can be checked once it opens.",
  "no cuenta para el avance": "doesn't count toward progress",
  "Algo más…": "Something else…",
  "Quitar la lista": "Remove the list",
  "Añadir una lista": "Add a list",
  "Para apuntar lo que quieras. Es opcional y no cuenta para el avance.": "To jot down whatever you like. It's optional and doesn't count toward progress.",
  "Se conecta con": "Linked to",
  "Lo que tenía conectado ya no existe.": "What it was linked to no longer exists.",
  "Quitar la conexión": "Remove the link",
  "Conectar con Misiones o Habilidades": "Link to Missions or Skills",
  "Opcional: que avance solo con lo que ya haces.": "Optional: let it move forward on its own with what you already do.",
  "Quitar esta conexión": "Remove this link",
  "Necesita": "Needs",
  "Nada: está abierto desde el principio.": "Nothing: it's open from the start.",
  "Añadir algo que necesita": "Add something it needs",
  "Añadir lo que necesita…": "Add what it needs…",
  "Abre": "Opens",
  "Todavía no abre nada.": "It doesn't open anything yet.",
  "Tipo": "Type",
  "Objetivo": "Target",
  "Cuesta": "Costs",
  "Plazo": "Deadline",
  "Sin plazo": "No deadline",
  "Creado": "Created",
  "Datos": "Details",
  "Nombre, icono, color, plazo y recompensa": "Name, icon, color, deadline and reward",
  "Cambiar de tipo": "Change type",
  "Antes te dice qué se conserva y qué no": "First it tells you what's kept and what isn't",
  "Vuelve a donde lo dejaste": "Back to where you left it",
  "No cuenta como estancado; el plazo se congela": "Doesn't count as stalled; the deadline freezes",
  "Vuelve al camino": "Back on the path",
  "Soltar": "Let go",
  "Se queda en tu historial, sin fallar": "It stays in your history, without failing",
  "Me rindo": "I give up",
  "Lo pierdes; puedes reintentarlo después": "You lose it; you can try again later",
  "Deshacer: no llegó a pasar": "Undo: it didn't actually happen",
  "Devuelve también el XP y el dinero": "Also returns the XP and the money",
  "Se puede deshacer justo después": "Can be undone right after",
  "proyecto": "project",
  "rama": "branch",
  "Se logra solo al llegar a ese nivel. Puedes seguir marcándolo a mano.": "It's achieved on its own when you reach that level. You can still check it by hand.",
  "Todavía no tienes habilidades a las que conectarlo.": "You don't have any skills to link it to yet.",
  "Cada vez que cumplas la misión avanza uno. Sus etapas pasan a su lista.": "Each time you complete the mission it moves forward one. Its stages go to its list.",
  "Cada vez que cumplas la misión avanza uno.": "Each time you complete the mission it moves forward one.",
  "Cada vez que cumplas la misión suma esa cantidad. También puedes sumar a mano.": "Each time you complete the mission it adds that amount. You can also add by hand.",
  "Cuántas veces": "How many times",
  "Cuánto suma cada vez": "How much it adds each time",
  "Todavía no tienes misiones a las que conectarlo.": "You don't have any missions to link it to yet.",
  "Conectar con una habilidad": "Link to a skill",
  "Conectar con una misión": "Link to a mission",
  "Conectar": "Link",
  "Crear una habilidad": "Create a skill",
  "Crear una misión": "Create a mission",
  "Conectado con otro módulo": "Linked to another section",
  "Conectado: ahora avanza solo": "Linked: now it moves forward on its own",
  "Su etapa pasa a su lista: no se pierde, pero deja de contar para el avance.": "Its stage goes to its list: it isn't lost, but it stops counting toward progress.",
  "Se quita su conexión con otro módulo.": "Its link to another section is removed.",
  "La cuenta de veces vuelve a empezar.": "The count of times starts over.",
  "Lo que llevaba en curso vuelve a empezar.": "What was in progress starts over.",
  "Después te pedirá cuánto cuesta.": "Next it'll ask how much it costs.",
  "Después te pedirá hasta dónde quieres llegar.": "Next it'll ask how far you want to go.",
  "Se conservan el nombre, la rama, sus conexiones, su lista y el historial.": "The name, the branch, its links, its list and the history are kept.",
  "Elige un tipo": "Pick a type",
  "Editar nodo": "Edit node",
  "Nuevo nodo": "New node",
  "Todavía no hay otros nodos a los que encadenarlo.": "There are no other nodes to chain it to yet.",
  "Quedará cerrado (y conectado en el mapa) hasta completar ese nodo.": "It'll stay closed (and linked on the map) until that node is done.",
  "Otro": "Other",
  "Al empezar corre el plazo. Cuando termina confirmas si lo lograste.": "The deadline starts when you begin. When it ends you confirm whether you made it.",
  "Sin plazo no vence nunca: avanza a tu ritmo.": "With no deadline it never expires: go at your own pace.",
  "Ponle un nombre": "Give it a name",
  "Guardado": "Saved",
  "Borrado": "Deleted",
  "Hogar": "Home",
  "Proyectos en curso": "Projects in progress",
  "Ramas ilimitadas": "Unlimited branches",
  "Nodos ilimitados en cada rama": "Unlimited nodes in each branch",
  "Las ramas que quieras": "As many branches as you like",
  "Más ramas": "More branches",
  "Nodos sin tope dentro de cada rama": "No cap on nodes inside each branch",
  "Más nodos por rama": "More nodes per branch",
  "Nodos por rama": "Nodes per branch",
  "Misiones y habilidades": "Missions and skills",
  "Disponibles": "Available",
  "Se logró solo: {0}": "Achieved on its own: {0}",
  "Sumaste {0}": "You added {0}",
  "{0}: {1} de {2}": "{0}: {1} of {2}",
  "¿Lograste «{0}»?": "Did you achieve “{0}”?",
  "«{0}» en pausa. No cuenta como estancado.": "“{0}” paused. It doesn't count as stalled.",
  "«{0}» soltado. Sigue aquí por si vuelves.": "“{0}” let go. It stays here in case you come back.",
  "«{0}» retomado": "“{0}” picked back up",
  "¿Quitar la lista de «{0}»? Se van sus {1} puntos.": "Remove the list from “{0}”? Its {1} items go with it.",
  "¿Borrar «{0}»? Lo que dependía de él se queda sin ese requisito. Lo ya logrado no te quita XP.": "Delete “{0}”? Whatever depended on it loses that requirement. What you already achieved doesn't cost you XP.",
  "borrar {0}": "delete {0}",
  "Borrado: {0}": "Deleted: {0}",
  "Un nodo en {0}": "A node in {0}",
  "Rama de proyecto · se abre en el nivel {0}": "Project branch · opens at level {0}",
  "Ya tienes una rama \"{0}\"": "You already have a branch called \"{0}\"",
  "Rama \"{0}\" creada": "Branch \"{0}\" created",
  "Se borrará la rama \"{0}\" y con ella {1}.": "The branch \"{0}\" will be deleted, and {1} with it.",
  "Se borrará la rama \"{0}\", que está vacía.": "The branch \"{0}\" will be deleted. It's empty.",
  "Rama \"{0}\" borrada": "Branch \"{0}\" deleted",
  "Renombrar la rama \"{0}\"": "Rename the branch \"{0}\"",
  "Ya tienes una rama llamada \"{0}\". Los nodos de \"{1}\" se van a juntar con los suyos en una sola rama.": "You already have a branch called \"{0}\". The nodes in \"{1}\" will join its nodes in a single branch.",
  "Quedan {0} días": "{0} days left",
  "\"{0}\" ahora es un proyecto": "\"{0}\" is now a project",
  "\"{0}\" ahora es una rama de talento": "\"{0}\" is now a talent branch",
  "{0} estancados": "{0} stalled",
  "Guardar el {0}": "Store the {0}",
  "{0} nodo al ático": "{0} node to the attic",
  "{0} nodos al ático": "{0} nodes to the attic",
  "Se van también sus {0} nodos": "Its {0} nodes go too",
  "Añadir un nodo a {0}": "Add a node to {0}",
  "{0}% de la rama": "{0}% of the branch",
  "{0} nuevo en {1}": "New {0} in {1}",
  "«{0}» creado en {1}": "“{0}” created in {1}",
  "{0} nodos guardados": "{0} nodes stored",
  "Borrar {0}": "Delete {0}",
  "estos {0} nodos": "these {0} nodes",
  "¿Borrar {0}? Lo que dependía de ellos se queda sin ese requisito. Lo ya logrado no te quita XP.": "Delete {0}? Whatever depended on them loses that requirement. What you already achieved doesn't cost you XP.",
  "borrar {0} nodos": "delete {0} nodes",
  "Borrados {0} nodos": "{0} nodes deleted",
  "{0} de {1} veces": "{0} of {1} times",
  "{0} de 1 etapa": "{0} of 1 stage",
  "{0} días sin moverse": "{0} days without moving",
  "El plazo venció el {0}.": "The deadline passed on {0}.",
  "Queda 1 día (hasta el {0}).": "1 day left (until {0}).",
  "Quedan {0} días (hasta el {1}).": "{0} days left (until {1}).",
  "Comprar · {0}": "Buy · {0}",
  "Se logra solo cuando <b>{0}</b> llegue al nivel {1}. Vas en el {2}.": "It's achieved on its own when <b>{0}</b> reaches level {1}. You're at {2}.",
  "Suma {0} cada vez que cumples <b>{1}</b>. También puedes sumar a mano.": "Adds {0} each time you complete <b>{1}</b>. You can also add by hand.",
  "Comenzar · {0}": "Start · {0}",
  "Al comenzar corre un plazo de {0}.": "Starting it sets a deadline of {0}.",
  "Avanza sola cada vez que cumples <b>{0}</b>. No hay nada que marcar aquí.": "It moves forward on its own each time you complete <b>{0}</b>. Nothing to check here.",
  "Marcar: {0}": "Check: {0}",
  "Terminado el {0}.": "Finished on {0}.",
  "Tuyo desde el {0}. Nadie te lo quita.": "Yours since {0}. Nobody can take it away.",
  "Reintentar · {0}": "Try again · {0}",
  "La misión <b>{0}</b>: cada vez que la cumples avanza uno, hasta {1} veces.": "The mission <b>{0}</b>: each time you complete it, this moves forward one, up to {1} times.",
  "La misión <b>{0}</b>: cada vez que la cumples suma {1}.": "The mission <b>{0}</b>: each time you complete it, this adds {1}.",
  "La habilidad <b>{0}</b>: se logra al llegar al nivel {1}.": "The skill <b>{0}</b>: achieved when it reaches level {1}.",
  "nivel {0}": "level {0}",
  "Sus {0} etapas pasan a su lista: no se pierden, pero dejan de contar para el avance.": "Its {0} stages go to its list: they aren't lost, but they stop counting toward progress.",
  "Se pierde el importe ({0}). Queda escrito en el historial.": "The amount ({0}) is lost. It stays written in the history.",
  "Se pierde lo acumulado ({0}). Queda escrito en el historial.": "What was built up ({0}) is lost. It stays written in the history.",
  "«{0}» es {1}. ¿Qué quieres que sea?": "“{0}” is a {1}. What do you want it to be?",
  "Cambiar a {0} de todos modos": "Change to {0} anyway",
  "Cambiar a {0}": "Change to {0}",
  "Cambió de {0} a {1}": "Changed from {0} to {1}",
  "(costaba {0})": "(it cost {0})",
  "(llevaba {0})": "(it was at {0})",
  "Ahora es {0}": "Now it's a {0}",
  "Creado en la rama {0}": "Created in the {0} branch",
  "¿Borrar «{0}»? Lo que dependía de él se queda sin ese requisito.": "Delete “{0}”? Whatever depended on it loses that requirement.",
  "Tus {0} ramas están llenas. Puedes mirarlos y quedarte con uno para cuando abras otra.": "Your {0} branches are full. You can look through them and keep one for when you open another.",
  "Acumular": "Build up",
  "Una cifra que crece hasta un objetivo: pesos ahorrados, kilómetros, libros, horas.": "A number that grows to a target: money saved, kilometers, books, hours.",
  "1 mes": "1 month",
  "Nuevo en Ramas": "New in Branches",
  "Ramas de proyecto": "Project branches",
  "Nodo": "Node",
  "Hasta dónde": "How far",
  "De qué": "Of what",
  "libros": "books",
  "horas": "hours",
  "veces": "times",
  "Qué es": "What it is",
  "Primero la rama: es donde vivirá este nodo. Escribe una nueva o elige una existente.": "Branch first: it's where this node will live. Type a new one or pick an existing one.",
  "¿Qué quieres lograr, en concreto?": "What do you want to achieve, exactly?",
  "Talentos y proyectos, en ramas que se abren": "Talents and projects, in branches that open up",
  "Ya no sigues un camino: escribes el tuyo. Habilidades, talentos y proyectos con historia detrás.": "You're no longer following a path: you're writing yours. Skills, talents and projects with a story behind them.",
  "Busca en todas tus ramas": "Search all your branches",
  "Nada se llama así en tus ramas.": "Nothing in your branches goes by that name.",
  "etapa": "stage",
  "Subir esta rama": "Move this branch up",
  "Un lugar más arriba en la lista": "One spot higher in the list",
  "Bajar esta rama": "Move this branch down",
  "Un lugar más abajo en la lista": "One spot lower in the list",
  "Ir a {0}": "Go to {0}",
  "esta rama": "this branch",
  "¿Cuánto cuesta? ({0})": "How much does it cost? ({0})",
  "¿Hasta dónde quieres llegar?": "How far do you want to go?",
  "Una compra es una llave que se paga.": "A purchase is a key you pay for.",
  "La cifra a la que quieres llegar. La unidad se cambia después en su ficha.": "The number you want to reach. You can change the unit later on its card.",
  "Escribe una cifra mayor que cero": "Type a number greater than zero",
  "salir de pantalla completa": "exit full screen",
  /* La burbuja de la computadora (0.7.207, en prueba). */
  "Flotar": "Float",
  "Abrir la burbuja": "Open the bubble",
  "Abrir una ventanita que se queda encima de todo": "Open a small window that stays on top of everything",
  "Abrir": "Open",
  "Saltar": "Skip",
  "Después · {0}": "Next · {0}",
  "Hoy · {0} de {1}": "Today · {0} of {1}",
  "Nada programado para hoy.": "Nothing scheduled for today.",
  "Todo lo de hoy, cumplido.": "Everything for today, done.",
  "y {0} más": "and {0} more",
  "Tu navegador no dejó abrir la burbuja.": "Your browser didn't let the bubble open.",
  /* El formulario de misión, los recordatorios y lo que cumple el teléfono (0.7.213) */
  "Crear misión": "Create mission",
  "el último día": "the last day",
  "Fines de semana": "Weekends",
  "Icono y color": "Icon and color",
  "Sin habilidad": "No skill",
  "Tu teléfono registra tus pasos": "Your phone tracks your steps",
  "Tu teléfono registra tu sueño": "Your phone tracks your sleep",
  "Tu teléfono registra tus entrenamientos": "Your phone tracks your workouts",
  "Tipo de ejercicio": "Workout type",
  "Ajustado por ti.": "Set by you.",
  "Salió del nombre.": "Taken from the name.",
  "Sin historial todavía: 8,000 de partida.": "No history yet: 8,000 to start.",
  "Cuenta para el día que empieza.": "It counts for the day that starts.",
  "Es lo que suelen durar tus sesiones de fuerza.": "That’s how long your strength sessions usually last.",
  "Es lo que suelen durar tus carreras.": "That’s how long your runs usually last.",
  "Es lo que suelen durar tus entrenamientos.": "That’s how long your workouts usually last.",
  "Se cumple automáticamente": "Completes automatically",
  "Solo en la app de Android": "Only in the Android app",
  "tus pasos": "your steps",
  "tu sueño": "your sleep",
  "tus entrenamientos": "your workouts",
  "Se configuró en tu teléfono, y es él quien la marca.": "It was set up on your phone, and your phone checks it off.",
  "Activarlo": "Turn it on",
  "Cambiar con qué se cumple": "Change what completes it",
  "Escribir otra cantidad": "Type another amount",
  "Por semana": "Weekly",
  "Una vez al mes": "Once a month",
  "O toca los días que sí": "Or tap the days you want",
  "¿Qué día de cada mes?": "Which day of the month?",
  "Último día": "Last day",
  "En los meses que no llegan a ese día, sale el último día del mes.": "In months that don’t reach that day, it shows up on the last day of the month.",
  "Sale en tu lista ese día, y se queda hasta que la cumplas o termine el mes.": "It shows up on your list that day, and stays until you complete it or the month ends.",
  "Desaparece de tu lista cuando la cumples.": "It leaves your list once you complete it.",
  "Para beber agua, hacer pausas…": "For drinking water, taking breaks…",
  "Recordarme": "Remind me",
  "Un aviso por cada vez": "One reminder each time",
  "Un aviso a esta hora": "One reminder at this time",
  "Un aviso a la hora que elijas": "A reminder at the time you choose",
  "A las": "At",
  "Repartidas entre que despiertas y te duermes, según tu rueda.": "Spread between when you wake up and when you sleep, based on your wheel.",
  "Nunca suena mientras duermes, y si ya la cumpliste no suena.": "It never rings while you sleep, and it stays quiet if you already did it.",
  "En la web avisa mientras Norata esté abierta.": "On the web it reminds you while Norata is open.",
  "propuesta": "suggested",
  "Ninguna": "None",
  "¿Qué habilidad sube?": "Which skill does it raise?",
  "Habilidades nuevas que podrías sumar": "New skills you could add",
  "Aún no las tienes. Al agregar una, entra a tus habilidades y queda elegida para esta misión.": "You don’t have these yet. Adding one puts it in your skills and picks it for this mission.",
  "Agregar": "Add",
  "Deja que tus pasos tachen la misión": "Let your steps check off the mission",
  "Deja que tu sueño tache la misión": "Let your sleep check off the mission",
  "Deja que tus entrenamientos tachen la misión": "Let your workouts check off the mission",
  "Conectar con tu teléfono": "Connect your phone",
  "Para esto hace falta Health Connect, la app de Google donde tu teléfono guarda tu salud. Ábrela o instálala y vuelve aquí.": "This needs Health Connect, Google’s app where your phone keeps your health data. Open or install it and come back here.",
  "Abrir Health Connect": "Open Health Connect",
  "Sin permiso todavía": "No permission yet",
  "Activar": "Turn on",
  "¿Con qué se cumple?": "What completes it?",
  "Próximamente": "Coming soon",
  "Pronto": "Soon",
  "Tus datos de salud permanecen en tu teléfono. Puedes revocar el acceso desde Ajustes.": "Your health data stays on your phone. You can revoke access from Settings.",
  "Deja al menos un día": "Keep at least one day",
  "Sin permiso, por ahora. Puedes activarlo cuando quieras.": "No permission for now. You can turn it on whenever you like.",
  "el día {0}": "day {0}",
  "Cada mes, {0}": "Monthly, {0}",
  "{0} veces": "{0} times",
  "Sube <b>{0}</b>": "Raises <b>{0}</b>",
  "Al recorrer {0}": "When you cover {0}",
  "Al llegar a {0} pasos": "When you reach {0} steps",
  "Acostarme antes de las {0}": "In bed before {0}",
  "Al dormir {0} o más": "When you sleep {0} or more",
  "Al {0} {1}": "When you {0} {1}",
  "Con una sesión de {0} de {1}": "With a {0} session of {1}",
  "Tu promedio de 2 semanas: {0} pasos. Propongo un poco más.": "Your 2-week average: {0} steps. I suggest a bit more.",
  "Tu promedio: {0}.": "Your average: {0}.",
  "Sin historial de este tipo: {0} min de partida.": "No history of this kind: {0} min to start.",
  "Tu teléfono todavía no deja leer {0}.": "Your phone doesn’t let Norata read {0} yet.",
  "{0}ª vez": "Time {0}",
  "Norata le pedirá a Android permiso para leer, solo leer, {0}. Nada sale de tu teléfono: a tu cuenta solo llega qué misión se cumplió y a qué hora.": "Norata will ask Android for permission to read, only read, {0}. Nothing leaves your phone: your account only gets which mission was completed and when.",
  "{0} agregada a tus habilidades": "{0} added to your skills",
  "Listo: tu teléfono ya comparte {0} con Norata": "Done: your phone now shares {0} with Norata",
  "Es hora de tu misión": "Time for your mission",
  "Ya la hice": "Done it",
  "del teléfono": "from your phone",
  "Después de {0}": "After {0}",
  "sin sueño registrado anoche": "no sleep recorded last night",
  "Pasos y distancia": "Steps and distance",
  "Sueño": "Sleep",
  "Con permiso, tu teléfono marca solo las misiones que se cumplen automáticamente. Tus datos de salud permanecen en tu teléfono: a tu cuenta solo llega qué misión se cumplió y a qué hora.": "With permission, your phone checks off the missions that complete automatically. Your health data stays on your phone: your account only gets which mission was completed and when.",
  "Compartiendo con Norata": "Sharing with Norata",
  "1 misión se cumple automáticamente.": "1 mission completes automatically.",
  "Todavía ninguna misión se cumple automáticamente. Se enciende al crearla, si su nombre habla de pasos, sueño o ejercicio.": "No mission completes automatically yet. You turn it on when you create one whose name mentions steps, sleep or exercise.",
  "Listo: ya comparte con Norata": "Done: now sharing with Norata",
  "{0} de {1} km": "{0} of {1} km",
  "{0} de {1} pasos": "{0} of {1} steps",
  "te acostaste a las {0}": "you went to bed at {0}",
  "sesión de {0} de {1} min": "{0}-min session of {1}",
  "esperando una sesión de {0} min": "waiting for a {0}-min session",
  "{0} misiones se cumplen automáticamente.": "{0} missions complete automatically.",
  "Caminar 8,000 pasos": "Walk 8,000 steps",
  "Ir al gym": "Go to the gym",
  "Dormir antes de las 11": "In bed before 11",
  "Beber 8 vasos de agua": "Drink 8 glasses of water",
  "Leer 20 páginas": "Read 20 pages",
  "Meditar 10 minutos": "Meditate 10 minutes",
  "Llamar a mi mamá": "Call my mom",
  "Practicar 15 min de inglés": "Practice 15 min of Spanish",
  "Escribir una página": "Write one page",
  "Ordenar mi escritorio": "Tidy my desk",
  "Apartar algo para el ahorro": "Set something aside for savings",
  "Estirarme 5 minutos": "Stretch for 5 minutes",
  "Tocar la guitarra": "Play the guitar",
  "Dibujar algo": "Draw something",
  "Caminar, recorrer km": "Walking, covering km",
  "Gym, correr, nadar, bici, yoga": "Gym, running, swimming, biking, yoga",
  "Horas dormidas, hora de acostarte": "Hours slept, bedtime",
  "Agua": "Water",
  "Vasos registrados en otra app": "Glasses logged in another app",
  "Sesiones de Calm, Headspace o el reloj": "Sessions from Calm, Headspace or your watch",
  "Peso": "Weight",
  "Para un nodo meta en Ramas": "For a goal node in Branches",
  "cualquier tipo": "any kind",
  "fuerza": "strength",
  "correr": "running",
  "nadar": "swimming",
  "bici": "biking",
  "yoga": "yoga",
  "cada mes, el último día": "monthly, last day",
  "cada mes, día {0}": "monthly, day {0}",
  "{0} meses seguidos": "{0} months in a row",
  "Más opciones": "More options",
  "Recordatorios de misiones": "Mission reminders",
  "Tu teléfono": "Your phone",
  "Lo que tu teléfono puede cumplir por ti": "What your phone can complete for you",

  /* El modo proyectos (js/05e-proyectos.js). */
  "Modo proyectos": "Projects mode",
  "Una cosa por hacer al abrir, y tus proyectos a la mano. Tus habilidades suben con cada etapa y no bajan; la racha y la expedición descansan.":
    "One thing to do when you open the app, with your projects close by. Your skills go up with every stage and never drop; the streak and the journey take a break.",
  "Modo proyectos encendido": "Projects mode is on",
  "Modo proyectos apagado: todo sigue donde estaba": "Projects mode is off: everything is where you left it",
  "Empieza por aquí": "Start here",
  "¿Qué quieres sacar adelante?": "What do you want to get done?",
  "Escribe un proyecto tuyo y lo primero que harías. Con eso basta para empezar.":
    "Write down one of your projects and the first thing you'd do. That's enough to start.",
  "Agregar un proyecto": "Add a project",
  "Tus otros proyectos": "Your other projects",
  "Elegir": "Pick",
  "Dedicarle {0} min": "Spend {0} min on it",
  "Empezar con reloj": "Start with a timer",
  "Solo 5 min": "Just 5 min",
  "Marcar hecha": "Mark as done",
  "Tu proyecto de hoy": "Your project today",
  "Después": "Next",
  "Sigue: {0}": "Next: {0}",
  "{0} de {1} etapas hechas": "{0} of {1} stages done",
  "1 etapa por delante": "1 stage ahead",
  "{0} etapas por delante": "{0} stages ahead",
  "Agregar la que sigue": "Add what comes next",
  "Elegir cuándo": "Pick a time for it",
  "Elegir cuándo: {0}": "Pick a time for: {0}",
  "Cambiar cuándo: {0}": "Change when: {0}",
  "¿Cuándo la vas a hacer?": "When will you do it?",
  "En qué momento": "At what point",
  "Algo que ya haces a diario": "Something you already do every day",
  "Con el primer café": "With my first coffee",
  "Al terminar de comer": "Right after lunch",
  "Al llegar a casa": "When I get home",
  "Después de cenar": "After dinner",
  "Cuántos minutos": "How many minutes",
  "Recordarme a las": "Remind me at",
  "Si le pones hora, te avisa cada día hasta que la hagas.": "Set a time and it reminds you every day until it's done.",
  "Quitar el momento": "Remove the time",
  "¿Qué sigue después?": "What comes next?",
  "¿Cómo quieres seguir?": "How do you want to continue?",
  "Van {0} días desde la última vez": "It's been {0} days since last time",
  "Con una etapa más chica": "With a smaller stage",
  "Algo de 5 o 10 minutos para empezar": "Something that takes 5 or 10 minutes, to get going",
  "Sale de aquí hasta que lo retomes": "It leaves this screen until you pick it back up",
  "Queda guardado por si un día vuelves": "It stays saved in case you come back someday",
  "Seguir igual": "Keep it as is",
  "¿Qué es lo más chico que harías hoy?": "What's the smallest thing you'd do today?",
  "Por ejemplo: abrirlo y ver dónde te quedaste.": "For example: open it and see where you left off.",
  "«{0}» en pausa": "“{0}” paused",
  "«{0}» soltado": "“{0}” let go",
  "1 en pausa": "1 paused",
  "{0} en pausa": "{0} paused",
  "Cierre del día": "Wrap up your day",
  "Cierre de ayer": "Wrap up yesterday",
  "Día cerrado": "Day wrapped up",
  "Cerrar el día": "Wrap up",
  "Al terminar, deja aquí una nota para mañana.": "When you're done, leave a note here for tomorrow.",
  "Para mañana:": "For tomorrow:",
  "Editar nota": "Edit note",
  "Ver bitácora": "View log",
  "Bitácora": "Log",
  "Ayer": "Yesterday",
  "Hoy no hay nada apuntado. Con tu nota para mañana basta.": "Nothing logged today. Your note for tomorrow is enough.",
  "Una nota para mañana": "A note for tomorrow",
  "Por dónde quieres empezar": "Where you want to start",
  "Tu nota de ayer": "Your note from yesterday",
  "Tu nota del {0}": "Your note from {0}",
  "1 etapa": "1 stage",
  "{0} etapas": "{0} stages",
  "1 misión": "1 mission",
  "{0} misiones": "{0} missions",
  "Dar por terminado": "Call it done",
  "Hiciste todas sus etapas. ¿Qué sigue?": "You finished every stage. What's next?",
  "¿Qué es lo primero que harías?": "What's the first thing you'd do?",
  "Algo que quepa en media hora": "Something that fits in half an hour",
  "Falta elegir qué sigue": "Choose what's next",
  "Se cumplió su plazo": "Its time is up",
  "Se cumplió su plazo: decide si lo lograste": "Its time is up: decide if you made it",
  "Ábrelo para comenzar": "Open it to start",
  "Ábrelo para avanzar": "Open it to move forward",
  "Sube tu habilidad <b>{0}</b> · nivel {1}": "Raises your skill <b>{0}</b> · level {1}",
  "Un proyecto tuyo": "A project of yours",
  "¿Qué quieres terminar?": "What do you want to finish?",
  "¿Qué practicas con esto?": "What are you practicing with this?",
  "Nada en especial": "Nothing in particular",
  "Tus habilidades": "Your skills",
  "Su símbolo": "Its symbol",
  "Mis proyectos": "My projects",
  "Etapa: {0}": "Stage: {0}",
  "Etapa reabierta: {0}": "Stage reopened: {0}",
  "¿Terminaste «{0}»?": "Did you finish “{0}”?",
  "Sube con cada etapa, misión o rato de foco que la entrena, y se queda donde la dejes.":
    "It goes up with every stage, mission or focus session that trains it, and stays where you leave it.",
  "Ya tienes un tramo en curso. Termínalo y vuelve a intentarlo.":
    "You already have a session running. Finish it and try again.",
  "Lo de hoy, lo que estás practicando y lo urgente": "Today, what you're practicing and what's urgent",
  "Tu día en una rueda, con tramos de enfoque": "Your day on a wheel, with focus sessions",
  "Una misión es algo que haces hoy y no es de ningún proyecto: tender la cama, salir a caminar.":
    "A mission is something you do today that isn't part of a project: making the bed, going for a walk.",
  /* Los widgets con el modo proyectos (js/13c-widgets.js). Los \n parten el
     rótulo en dos renglones, como los de la racha. */
  "Mi proyecto": "My project",
  "Enciende el modo proyectos en Ajustes.": "Turn on projects mode in Settings.",
  "Después: {n}": "Next: {n}",
  "Hecha: {n}": "Done: {n}",
  "{a} de {b} etapas hechas": "{a} of {b} stages done",
  "de {n} etapas": "of {n} stages",
  "Estás practicando": "You're practicing",
  "Sube con tu proyecto": "Goes up with your project",
  "Practicaste ayer": "You practiced yesterday",
  "Practicaste hace {n} días": "You practiced {n} days ago",
  "Esta semana": "This week",
  "día\ncon avance": "day of\nprogress",
  "días\ncon avance": "days of\nprogress",
  "Hoy ya avanzaste": "You moved forward today",
  "Una etapa o una misión y sumas hoy": "One stage or mission and today counts",

  /* ---- Avisos y preguntas que se saltaban el traductor (0.7.220) ---- */
  "Costo: {0}.": "Cost: {0}.",
  "¿Comenzar \"{0}\"? {1}Tendrás {2} para lograrla.": "Start \"{0}\"? {1}You'll have {2} to reach it.",
  "¿Comprar \"{0}\"? {1}Quedará asegurada de inmediato.": "Buy \"{0}\"? {1}It's yours right away.",
  "Plan iniciado: {0}": "Plan started: {0}",
  "¿Dar por hecho \"{0}\"?": "Mark \"{0}\" as done?",
  "¿Confirmas que lograste la meta de \"{0}\"? Se volverá permanente.": "Did you reach the goal of \"{0}\"? It becomes permanent.",
  "El talento \"{0}\" se perdió. Puedes reintentarlo.": "The talent \"{0}\" was lost. You can try again.",
  "{0} XP a {1}": "{0} XP to {1}",
  "Se devolverá {0}.": "You'll get back {0}.",
  "¿Deshacer \"{0}\"? Volverá al estado en el que estaba.{1}": "Undo \"{0}\"? It goes back to how it was.{1}",
  "\"{0}\" vuelve a estar pendiente": "\"{0}\" is pending again",
  "¿Quitar la etapa \"{0}\"? El avance se recalcula con las que queden.": "Remove the stage \"{0}\"? Progress is recalculated with the ones left.",
  "{0}º trim. {1}": "Q{0} {1}",
  "Hechos: {0}. Sin terminar: {1}. Los plazos de lo pendiente se congelan mientras esté guardado.": "Done: {0}. Unfinished: {1}. Pending deadlines are frozen while it's stored.",
  "Entra 1 talento, ya hecho.": "1 talent goes in, already done.",
  "Entran {0} talentos, todos hechos.": "{0} talents go in, all done.",
  "¿Guardar el {0} de \"{1}\" en el ático? {2}": "Store {0} of \"{1}\" in the attic? {2}",
  "{0} guardado · 1 talento": "{0} stored · 1 talent",
  "{0} guardado · {1} talentos": "{0} stored · {1} talents",
  "{0} desplegado · el grupo sigue marcado en el mapa": "{0} unpacked · the group is still marked on the map",
  "{0} guardado de nuevo": "{0} stored again",
  "Ahora se llama {0}": "It's now called {0}",
  "{0} salió de la caja": "{0} left the box",
  "{0} ya está en otro grupo": "{0} is already in another group",
  "{0} · {1} talentos agrupados": "{0} · {1} talents grouped",
  "{0} deshecho · sus talentos siguen ahí": "{0} ungrouped · its talents are still there",
  "\"{0}\" borrada": "\"{0}\" deleted",
  "¿Marcar \"{0}\" como perdido? Podrás reintentarlo más adelante (volviendo a invertir).": "Mark \"{0}\" as lost? You can try again later (investing again).",
  "Agrupar {0} talentos": "Group {0} talents",
  "¿Borrar \"{0}\"? Se va su nodo y no se puede deshacer.": "Delete \"{0}\"? Its node goes too, and it can't be undone.",
  "¿Borrar \"{0}\"? Se van sus {1} nodos y no se puede deshacer.": "Delete \"{0}\"? Its {1} nodes go too, and it can't be undone.",
  "El XP que ya te dieron se queda en tus habilidades.": "The XP they already gave you stays in your skills.",
  "Tablero \"{0}\" creado": "Board \"{0}\" created",
  "Ahora se llama \"{0}\"": "It's now called \"{0}\"",
  "Tablero \"{0}\" borrado": "Board \"{0}\" deleted",
  "Renombrar \"{0}\"": "Rename \"{0}\"",
  "Déjalo vacío para volver a \"{0}\".": "Leave it empty to go back to \"{0}\".",
  "{0} cumplida": "{0} done",
  "· tras {0} esperando": "· after waiting {0}",
  "1 habilidad añadida": "1 skill added",
  "{0} habilidades añadidas": "{0} skills added",
  "1 habilidad borrada": "1 skill deleted",
  "{0} habilidades borradas": "{0} skills deleted",
  "Se va 1 habilidad.": "1 skill will be deleted.",
  "Se van {0} habilidades.": "{0} skills will be deleted.",
  "Se pierde el progreso que tenía una de ellas.": "The progress one of them had will be lost.",
  "Se pierde el progreso que tenían {0} de ellas.": "The progress {0} of them had will be lost.",
  "Borrar la habilidad": "Delete the skill",
  "Borrar las {0}": "Delete all {0}",
  "Ir al reloj": "Go to the timer",
  "{0} ahora vive en {1}": "{0} now lives in {1}",
  "+{0} XP · práctica {1}": "+{0} XP · {1} practice",
  "suave": "light",
  "moderada": "moderate",
  "intensiva": "intensive",
  "Se quitará 1 movimiento de {0}.": "1 entry will be removed from {0}.",
  "Se quitarán {0} movimientos de {1}.": "{0} entries will be removed from {1}.",
  "Se restarán {0} XP.": "{0} XP will be taken away.",
  "Se devolverán {0} XP.": "{0} XP will be given back.",
  "1 movimiento quitado": "1 entry removed",
  "{0} movimientos quitados": "{0} entries removed",
  "Es el segundo día seguido registrando más de medio día de práctica en una sola habilidad.": "This is the second day in a row logging more than half a day of practice in a single skill.",
  "El sistema de habilidades solo sirve si refleja algo real, así que se retira un nivel completo en la habilidad que tenía nivel para recuperar.": "The skill system only works if it reflects something real, so a full level is removed from the skill that had one to win back.",
  "El sistema de habilidades solo sirve si refleja algo real, así que se retira un nivel completo en las {0} habilidades que tenían nivel para recuperar.": "The skill system only works if it reflects something real, so a full level is removed from the {0} skills that had one to win back.",
  "Ninguna baja de cero. Mañana puedes volver a registrar con normalidad.": "None drops below zero. Tomorrow you can log as usual.",
  "Nivel máximo: práctica registrada, decaimiento frenado": "Top level: practice logged, decay on hold",
  "Centrado en: {0}": "Centered on: {0}",
  "Esto va a reordenar automáticamente todos los nodos de \"{0}\". Si habías acomodado esta rama a mano, ese orden se pierde.": "This will automatically rearrange every node in \"{0}\". If you had arranged this branch by hand, that order is lost.",
  "No se puede deshacer: «{0}» ya está logrado": "Can't undo: “{0}” is already achieved",
  "Duplicado: {0}": "Duplicated: {0}",
  "{0} añadida a tu expedición ✨": "{0} added to your expedition ✨",
  "¿Eliminar \"{0}\" y todo su historial? Esta acción no se puede deshacer.": "Delete \"{0}\" and its whole history? This can't be undone.",
  "Misión \"{0}\" añadida 🎯": "Mission \"{0}\" added 🎯",
  "¿Eliminar la misión \"{0}\" y su historial de rachas?": "Delete the mission \"{0}\" and its streak history?",
  "Exigencia: {0}": "Difficulty: {0}",
  "1 habilidad con la exigencia {0}": "1 skill set to {0}",
  "{0} habilidades con la exigencia {1}": "{0} skills set to {1}",
  "El respaldo tiene {0}, y reemplazará tus datos actuales. ¿Continuar?": "The backup has {0}, and it will replace your current data. Continue?",
  "Se pondrá esta copia ({0}) en lugar de lo que tienes ahora ({1}).": "This copy ({0}) will replace what you have now ({1}).",
  "Lo de ahora se guarda como otra copia antes de cambiar nada.": "What you have now is saved as another copy before anything changes.",
  "sin datos": "no data",
  "habilidades: {0}, misiones: {1}, nodos: {2}": "skills: {0}, missions: {1}, nodes: {2}",
  "La sesión guardada de {0} ya no vale. Entra con su contraseña.": "The saved session for {0} no longer works. Sign in with its password.",
  "Se quita {0} de este dispositivo. Su progreso sigue entero en su cuenta; para volver a entrar habrá que escribir la contraseña.": "{0} will be removed from this device. Their progress stays safe in their account; signing in again will need the password.",
  "{0} meses": "{0} months",
  "{0} días": "{0} days",
  "Comenzar": "Start",
  "Comprar": "Buy",
  "Agrupar": "Group",
  "Exportar": "Export",
  "Volver a guardar": "Store again",
  "Reacomodar": "Rearrange",
  "Eliminar": "Delete",
  "Importar": "Import",
  "Borrar todo": "Delete everything",
  "Borrarla ahora": "Delete it now",
  "Habilidad actualizada": "Skill updated",
  "Habilidad eliminada": "Skill deleted",
  "Respaldo importado": "Backup imported",
  "Datos borrados": "Data deleted",
  "Sincronizado": "Synced",
  "Copia restaurada": "Copy restored",
  "Copia borrada": "Copy deleted",
  "Cuenta borrada": "Account deleted",
  "{0} de {1} terminados": "{0} of {1} finished",
  "{0} de {1} logrados": "{0} of {1} achieved",
  "Hoy no tienes misiones": "No missions today",
  "1 pendiente": "1 left",
  "1 practicada hoy": "1 practiced today",
  "{0} practicadas hoy": "{0} practiced today",
  "{0} en práctica": "{0} in practice",
  "Tus proyectos y talentos": "Your projects and talents",
  "Quedan {0}": "{0} left",
  "{0} min de enfoque": "{0} min of focus",
  "Moonbar, tu widget de escritorio, y Claude": "Moonbar, your desktop widget, and Claude",
  "Muestra en tu computadora tus misiones y las etapas de tus proyectos de los próximos 7 días. Lo que marques ahí y el tiempo que midas se guardan aquí la próxima vez que abras Norata.":
    "It shows your missions and your projects' stages for the next 7 days on your computer. What you check off there and the time you track are saved here the next time you open Norata.",
  "Se guardó 1 apunte de Moonbar": "Saved 1 entry from Moonbar",
  "Se guardaron {0} apuntes de Moonbar": "Saved {0} entries from Moonbar",
  "Crear clave": "Create key",
  "Crear otra clave": "Create another key",
  "Copiar clave": "Copy key",
  "Quitar clave": "Remove key",
  "Tu clave": "Your key",
  "Cópiala ahora y pégala en Moonbar: después ya no se puede ver.": "Copy it now and paste it into Moonbar: you won't be able to see it again.",
  "Clave terminada en {0}": "Key ending in {0}",
  "Creada el {0}, sin usar todavía": "Created on {0}, not used yet",
  "{0} la usó por última vez el {1}": "{0} last used it on {1}",
  "La clave de ahora deja de funcionar y habrá que pegar la nueva en Moonbar.": "Your current key stops working and you'll need to paste the new one into Moonbar.",
  "Moonbar deja de ver tus misiones y tus proyectos al instante.": "Moonbar stops seeing your missions and projects right away.",
  "Clave quitada": "Key removed",
  "Clave copiada": "Key copied",
  "Selecciona el texto y cópialo a mano": "Select the text and copy it by hand",
  "Ve tus misiones, tus proyectos y tu bitácora. Pídele que te diga cómo vas, que arme un plan o que agregue un proyecto. Lo que haga se guarda aquí la próxima vez que abras Norata.":
    "It sees your missions, your projects and your log. Ask it how you're doing, to put together a plan or to add a project. Whatever it does is saved here the next time you open Norata.",
  "La clave de ahora deja de funcionar y habrá que quitar el conector en Claude y agregarlo con la nueva.": "Your current key stops working and you'll need to remove the connector in Claude and add it again with the new one.",
  "Claude deja de ver tus misiones, tus proyectos y tu bitácora al instante.": "Claude stops seeing your missions, projects and log right away.",
  "Se guardó lo que le pediste a Claude": "Saved what you asked Claude for",
  "Falta lugar para «{0}»: tu plan llegó a su tope": "No room for \"{0}\": your plan reached its limit",
  "1. La dirección": "1. The address",
  "2. Tu clave": "2. Your key",
  "En Claude, ve a Conectores, agrega uno personalizado y pégala.": "In Claude, go to Connectors, add a custom one and paste it.",
  "Ahí mismo elige clave de API y pégala. Cópiala ahora: después ya no se puede ver.": "Right there, choose API key and paste it. Copy it now: you won't be able to see it again.",
  "Copiar dirección": "Copy address",
  "Dirección copiada": "Address copied"
};
