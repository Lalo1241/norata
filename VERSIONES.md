# Versiones de Norata

El número que se ve debajo de Ajustes es el de esta lista. Sirve para dos
cosas: saber si lo que estás viendo ya es lo último que se subió, y poder
nombrar una tanda de trabajo en vez de decir «lo de ayer».

## Cómo se cuenta

```
0 . 6 . 2 . 1
│   │   │   └─ un retoque suelto: un rótulo, un color, un arreglo
│   │   └───── una tanda: varias cosas de una sentada
│   └───────── la app hace algo que antes no hacía
└───────────── 0 hasta la Play Store; 1 el día del lanzamiento
```

| Tramo | Cuándo sube |
| --- | --- |
| **el 4º** | Pule o arregla **lo que trajo su 3º**, y nada más. Ver «El 4º es del tema de su 3º», abajo. |
| **el 3º** | Una tanda, o **cualquier tema nuevo aunque sea chico**. Al subirlo, el 4º vuelve a 0. |
| **el 2º** | La app hace algo que antes no hacía, o cambia la forma de usarla: un módulo nuevo, una pantalla nueva. Vuelven el 3º y el 4º a 0. |
| **el 1º** | El lanzamiento en la Play Store. Lo decide Eduardo, no se llega solo. |

**Ningún tramo se para en 9.** No son décimas de verdad, son casillas: después
de `0.6.9` viene `0.6.10`, y `0.6.14.23` es un número perfectamente válido.
Nunca hay que subir de nivel porque el de abajo «se haya llenado» — no se
llena. Se sube de nivel cuando lo que se hizo lo merece, y solo entonces.

La prueba para el 2º: **si el salto no se cuenta en una frase, no es un 2º.**
Diez tandas de arreglos siguen siendo arreglos.

### El 4º es del tema de su 3º (0.7.149)

La pregunta que decide no es «¿es chico?», sino **«¿esto pule lo que trajo la
X.Y.Z?»**. Si sí, es un 4º de la X.Y.Z. Si es otro tema —aunque sea un rótulo—,
sube el 3º.

Es de Eduardo, y salió de medir un solo día: el 30 de septiembre de 2026 hubo
27 publicaciones, y de la 0.7.148.1 a la .9 casi nada era de la 0.7.148
(Cyberpunk): la barra de abajo, Mi apariencia, el logo del menú, las paletas,
el aviso de reinicio del APK, las actualizaciones del APK. Siete temas
colgados del número de otro, porque cada sesión leía «retoque suelto» por
TAMAÑO y cogía el siguiente 4º libre. Con eso el 4º dejaba de decir nada, y el
changelog público no podría agruparlos: sus retoques no hablaban de él.

- **Se mira el tema del 3º vigente antes de numerar.** Si la sesión trabaja en
  otra cosa, el suyo es un 3º nuevo.
- **Dos sesiones a la vez con temas distintos son dos 3º**, no dos 4º del mismo.
- **Los números de antes no se tocan.** La 0.7.148.1–.9 se quedan como están:
  renumerar historia rompe los enlaces y los paquetes del APK.
- **Si su 3º ya no es el último publicado, el retoque sube el 3º** (0.7.187).
  Un número no puede bajar: la app de Android solo se actualiza a uno mayor, y
  desde la 0.7.184 la barrera se niega a publicarlo. La entrada dice de quién
  es el retoque.

Cada 3º es además **una entrada de `novedades/novedades.json`**, y sus 4º van
dentro como `retoques` (ver `novedades/LEEME.md`).

## `0.8` está apartado: es la beta

El único número reservado de antemano. **`0.8` no se coge por acumulación** —
ni por diez tandas, ni por un módulo nuevo, ni porque `0.7` «lleve mucho»—:
es la puerta de la beta, y a partir de ahí el salto es grande.

Así que mientras tanto la cuenta sigue por dentro de `0.7`: después de `0.7`
viene `0.7.1`, y luego `0.7.2`, `0.7.3`… Un módulo nuevo o una pantalla nueva
que en otro momento habría subido el 2º sube el 3º y ya está. Lo decide
Eduardo, igual que el `1.0`.

## Al subir la versión

Cinco sitios, y son cinco a propósito:

1. `VERSION` en `js/01-base.js`
2. `VERSION_FECHA`, ahí mismo
3. `CACHE` en `sw.js`, con el mismo número — es lo que obliga a los dispositivos
   ya instalados a soltar la copia vieja
4. Una línea en esta lista
5. Desde 0.7.149, **su novedad en `novedades/novedades.json`**, en borrador: una
   entrada si es un 3º, un retoque dentro de la de su 3º si es un 4º. Nada de
   eso sale hasta que Eduardo lo aprueba (`novedades/LEEME.md`). Lo que no le
   importa a quien usa la app no lleva novedad.

**El número se coge al PUBLICAR, no al empezar a trabajar.** Con dos ramas
abiertas a la vez pasó lo que tenía que pasar: una iba por el Pomodoro y otra
por los iconos, las dos escribieron `0.7.109` en `js/01-base.js`, y al juntarlas
había dos versiones distintas con el mismo nombre y dos entradas `0.7.109` en
esta lista. El número no se reserva: se mira `main` justo antes de subir y se
coge el siguiente que esté libre.

Y una tanda que se trabaja a trompicones —diez retoques sobre lo mismo, pedidos
uno detrás de otro— **es UNA línea de esta lista y no diez**, si ninguno de esos
pasos llegó a publicarse. Lo que la lista cuenta es lo que llegó a un
dispositivo; lo demás es cómo se llegó, y eso va dentro de la entrada.

## Las fechas van en hora de México. Siempre.

No en UTC, no en la del reloj de la máquina que tocó subirlo: **en la de quien
desarrolla, que es de aquí.** Vale para las dos fechas, la de `VERSION_FECHA` y
la de esta lista.

No es una manía: ya se coló. Una sesión que commiteaba en UTC fechó tres
entradas un día por delante —la 0.7.56.1 decía «2 sep» y se escribió a las 20:33
del 1; la 0.7.49 y la 0.7.50 decían «31 ago» y son del 30—. Con eso la lista
deja de leerse en orden: una entrada nueva puede quedar encima de otra fechada
un día **después**, y a partir de ahí nadie sabe qué se hizo cuándo.

Solo se nota entre las 00:00 y las 06:00 UTC, que en México son las seis horas
anteriores del día de antes. Justo la franja en la que se trabaja de noche.

**Cómo salir de dudas**, y ojo aquí, porque **el comando depende de DÓNDE
estés corriendo** y cada entorno rompe con el que al otro le funciona:

| Dónde | Qué usar | Por qué |
| --- | --- | --- |
| El Git Bash de Eduardo (Windows) | `date` a secas | El reloj del sistema YA está en México —Windows lo llama «Central Standard Time (Mexico)»— y este Bash **no trae la base de husos**: ignora `TZ` en silencio y contesta en UTC |
| Una sesión en la nube (Linux) | `TZ=America/Mexico_City date` | Ahí el reloj de la máquina **es UTC**, así que `date` a secas es justo lo que esta regla prohíbe |

Se pregunta primero cuál de los dos es, que cuesta un comando:

```
TZ=Asia/Tokyo date "+%z"      # +0900 → TZ funciona; +0000 → TZ se ignora
```

Y con la respuesta, la hora:

```
TZ=America/Mexico_City date "+%-d %b %Y | %H:%M %z"    # si dijo +0900
date "+%-d %b %Y | %H:%M %z"                           # si dijo +0000
```

En los dos casos se confirma igual: **el desfase tiene que decir `-0600`**. Si
dice otra cosa, la fecha que ibas a escribir está mal.

Las dos mitades de esa tabla las descubrió cada una su sesión, y cada una
escribió aquí que la suya era la buena. La versión de la 0.7.93.1 decía que `TZ`
no sirve y punto: una sesión en la nube que la siguiera al pie de la letra
fecharía en UTC —el día siguiente entre las 18:00 y la medianoche—, que es
exactamente el fallo del que avisa el párrafo de arriba.

México es **UTC-6 todo el año**: el país quitó el horario de verano en 2022, así
que no hay que acordarse de ningún cambio de estación.

## Apuntado y sin hacer

Lo que se vio, se entendió y NO se arregló todavía. Vive aquí y no en la cabeza
de nadie: una decisión que solo existe en una conversación se vuelve a discutir
desde cero dentro de tres semanas.

**Lo que sale de aquí, sale con su entrada en la lista.** De las cuatro cosas
de la puerta que Eduardo apuntó el 16 de septiembre, tres se hicieron en la
0.7.122 —la pantalla de error propia con el arreglo de la mayúscula, los
títulos con la flecha en los dos sentidos, y la frase legal al pie— y también
se cerró la pregunta de «Probar sin cuenta», que se apagó para quien llega
nuevo. Queda una.

### `/crear-cuenta/` se queda como desvío — CERRADO el 22 sep 2026

**Sale de esta lista porque ya no es un pendiente: es una decisión.** Eduardo
pidió hacerla página de verdad, y al ir a construirla salió el dato que cambia
el veredicto — **el desvío YA cumple lo que se quería**.

`/crear-cuenta/` manda a `/login/?nuevo`, y ese `?nuevo` hace que la puerta abra
**directamente en el formulario de crear cuenta** en vez del de entrar
(`puertaEsNueva` → `mostrarPortada("crear")`, `js/12-login.js`). O sea que el
camino partido de la landing funciona hoy. Lo único que cambiaría una página de
verdad es lo que se lee en la barra de direcciones.

Y cuesta cuatro cosas, tres de ellas para siempre:

1. Otro HTML casi idéntico al de la puerta, que es como se desincronizan las
   cosas.
2. Dos altas más en `ASSETS` (`./crear-cuenta/` y `./crear-cuenta/index.html`).
3. Un tercer sitio que enseñar a `logotipoSrc()` y a `legalBase()`, que resuelven
   su ruta mirando dónde están.
4. Y la de Supabase: `redirect_to` sale de `location.pathname` (`sbVuelta`, en
   `js/10b-supabase.js`), así que habría que dar de alta otra dirección de vuelta
   fuera de este repositorio, o clavar `sbVuelta()` en `/login/` — que cambia a
   dónde vuelven los enlaces de recuperación de TODA la app.

**Hay salida para la cuarta y no la hay para las tres primeras**, y son las que
se pagan cada vez que se toca la puerta. Cambiar eso por una dirección más bonita
es mal negocio.

**Si algún día se retoma**, que sea por una razón que no existe hoy: que
`/crear-cuenta/` tenga que decir algo DISTINTO de `/login/` —otro panel, otro
texto, otra prueba A/B—. Mientras las dos pantallas sean la misma, el desvío es
la forma correcta y no un apaño.

### Cambiar `WEB_NORATA` el día que el dominio esté en alta

`www.norata.app` todavía no responde, así que la constante `WEB_NORATA`
(`js/01-base.js`) apunta a `https://norata.framer.website`. La enlazan la marca
de la esquina de la puerta y el botón de la pantalla de despedida, y las dos
salen de ahí: **es una línea, no dos.**

Lo que hay que comprobar ese día, y en este orden: que el dominio contesta,
cambiar la línea, subir la versión —toca un archivo de `ASSETS`— y volver a
mirar los dos enlaces.

### La confirmación del correo, ahora que no hay salida sin cuenta

No es un pendiente de código, es una decisión que quedó a la vista al cerrar la
puerta en la 0.7.122. La confirmación está **encendida** —ver la entrada de esa
versión para la prueba, que es de comportamiento observado y no de suposición—,
así que quien llega nuevo tiene dos peajes seguidos: crear la cuenta y volver
del buzón. Antes uno de los dos era opcional.

**Eduardo lo decidió el 21 de septiembre: se apaga.** No por él —él ya tiene su
cuenta— sino para que quien llegue nuevo no se tope con dos peajes seguidos.

**Y el interruptor NO está en el panel, que es lo que costó la sesión entera.**
Este documento decía «Authentication → Providers → Email» y ahí ya no existe: ese
modal salta de «Enable email provider» a «Secure email change» sin nada en medio.
Tampoco está en Authentication → Emails, que solo trae las plantillas, ni lo
encuentra el buscador del panel con `Ctrl+K` — «confirm» no devuelve nada. Se
buscó por los tres sitios antes de rendirse, así que no hay que repetir la ronda.

Donde sí está es en la **API de administración**, y ahí el ajuste tiene nombre
fijo: **`mailer_autoconfirm`**, que en `true` significa «da la cuenta por
confirmada al crearla». El proyecto es `wifffghnyrqfuwqlatci`, hace falta un token
personal de `supabase.com/dashboard/account/tokens`, y son dos comandos — leer
antes de escribir, que así se comprueba de paso que el token sirve:

```sh
curl -s -X GET   "https://api.supabase.com/v1/projects/wifffghnyrqfuwqlatci/config/auth" \
  -H "Authorization: Bearer $SBPAT" | grep -o '"mailer_autoconfirm":[^,]*'

curl -s -X PATCH "https://api.supabase.com/v1/projects/wifffghnyrqfuwqlatci/config/auth" \
  -H "Authorization: Bearer $SBPAT" -H "Content-Type: application/json" \
  -d '{"mailer_autoconfirm": true}' | grep -o '"mailer_autoconfirm":[^,]*'
```

**No hay nada que programar después, y está comprobado leyendo el código, no
supuesto.** `portadaRegistrar` (`js/10c-portada.js`) ya bifurca —`if (!sesion)`
manda a la pantalla «enviado», y con sesión entra directo—, así que los dos
caminos llevan funcionando desde siempre. Y el correo de bienvenida no se cae:
`avisarBienvenida` (`js/10a-perfil.js`) se dispara **al entrar**, no al confirmar,
y quién decide si toca mandarlo es la función del servidor con su propia marca.
Solo llegará antes.

**Lo que sí hay que mirar después**, y es un fallo conocido de Supabase
—[supabase/supabase#29632](https://github.com/supabase/supabase/issues/29632)—:
apagarlo **no desbloquea a quien ya se registró y nunca confirmó**. Esas cuentas
siguen sin poder entrar y se arreglan a mano con una consulta. Hoy da igual
porque el único usuario es Eduardo, pero el día que haya gente registrada antes
de este cambio, hay que acordarse.

**Y el número que faltaba desde la 0.7.121 ya está: el enlace dura una hora.**
Es el `Email OTP expiration` del panel, 3600 segundos, leído de la pantalla y no
deducido. La pantalla del alta dice «no dura para siempre» sin cifra; ahora se
puede escribir el dato si se quiere.

### El captcha de la puerta, para una sesión de escritorio

Salió del repaso de seguridad del 25 de septiembre de 2026 y es lo único de
aquel reporte que sigue abierto. **No hay captcha en ningún sitio**: ni al crear
cuenta, ni al entrar, ni al recuperar la contraseña. Supabase lo trae de fábrica
—hCaptcha o Turnstile—: se enciende en su panel y el cliente manda el token en
el cuerpo de la petición.

Lo que hoy está abierto, y son dos cosas distintas:

- **Alta masiva por bots.** Cada alta dispara la función de bienvenida, así que
  no es solo coste: es la **reputación del dominio en Gmail**, que es lo que no
  se recupera.
- **Credential stuffing** contra `/auth/v1/token`. `CLAVE_MIN` son 8 caracteres
  y no hay comprobación contra contraseñas ya filtradas.

**Por qué no se hizo aquí:** pide elegir proveedor y tocar el panel de Supabase,
y Eduardo lo movió a una conversación desde su computadora. Turnstile es gratis
y sin cookies; hCaptcha también está integrado. **Cuando se retome, el paso de
Supabase va además a la lista «Pendiente de pegar» de `supabase/LEEME.md`**, que
es donde vive lo que el repositorio ya dice y la base de datos todavía no.

Lo demás de aquel reporte está cerrado: el respaldo trucado y el marco ajeno en
la 0.7.139, y el buzón de tropiezos el mismo día sin subir versión.

### «Norata por dentro»: lo que el boceto tenía y todavía no existe

La 0.7.167 conecta lo que el servidor ya da, la 0.7.170 trajo el formulario con
cuatro tipos y la 0.7.171 los estados del buzón y los rangos de 30 y 90 días
—esos dos, a la espera de que se pegue su SQL (`supabase/LEEME.md`)—. Lo demás
se diseñó con Eduardo sobre el boceto
(`https://claude.ai/artifact/A7bwfCvJSRdFhTGbKBDHoi`) y espera esto, en el orden
en que conviene hacerlo:

- **La respuesta de vuelta** («Lo que me contaste», en Ajustes): hay que atar el
  reporte a la cuenta, y solo si quien reporta marca «Avísame cuando lo revises».
- **El histórico del cobro** con sus devoluciones: el cobro solo sabe cómo está
  cada suscripción ahora. Pide apuntar cada pago desde la función `cobro`, que
  hay que volver a desplegar.
- **Beta testers**: una tabla con el rol, la invitación por enlace y un botón
  en su menú. Hoy una prueba solo se enciende con su enlace, en la pestaña.
- **Lo que le falta a la barrera** (existe desde la 0.7.173, ver su entrada):
  - ~~El corte~~ y ~~proteger `vivo`~~: **hechos el 2 oct 2026**. GitHub Pages
    publica `vivo`; la regla «Vivo» de GitHub le prohíbe a todos actualizarla,
    borrarla o forzarla, y solo se salta con la llave de despliegue «Barrera
    vivo», cuya mitad privada vive en el secreto de Actions `LLAVE_VIVO` y en
    ningún otro sitio. Desde ahí el trabajo ya no pide a Pages una segunda
    construcción (salían dos por subida, una «fallida»).
  - **El regreso a una versión sana**, que es lo que hacía el «cierre de
    emergencia» del boceto: republicar el contenido de una versión anterior con
    número nuevo, y negarse si cambió el formato de los datos.
  - **Que los mundos pintan igual que antes**, como comprobación: pide un
    navegador dentro del trabajo de GitHub.
  - **Aprobar una novedad desde el panel**, en el mismo paso que su subida.
  - `herramientas/comprobar-publicado.py` sigue leyendo `sw.js` del árbol de
    trabajo: después del corte tiene que compararse con `vivo`.

  **Y cada sesión tiene que saber en qué estado está, y decírselo** (Eduardo,
  2 oct 2026): con la barrera puesta, que lo que suba va al panel de aprobación
  y no al vivo; con el grifo abierto, que sube solo, para que nadie le pida una
  aprobación que no hace falta. Eso pide que el estado se pueda LEER desde
  fuera de la app —un comando, igual que el de la hora— y que CLAUDE.md mande
  correrlo antes de decir «ya está subido». Una frase escrita aquí no sirve:
  el grifo cambia y la frase no.

## La lista

### 0.7.222 · 29 dic 2026

Dos cosas que salieron al instalar el APK final encima del anterior, en el
emulador:

- **La hora y la batería se leen siempre en la app de Android.** Seguían el modo
  del teléfono y no el de Norata: con el teléfono de día y la app de noche,
  negro sobre negro. Lo decide `pintarFondo` (IconoPlugin.java) con el mismo
  color del arranque, así que pide el APK nuevo. La primera versión lo hacía
  desde la página con `SystemBars.setStyle` y dejaba una franja gris arriba:
  esa llamada repinta la ventana con el color del tema de Android.
- **La puerta respeta el idioma del teléfono en la segunda apertura.** Sin haber
  entrado, quien tiene el teléfono en inglés la veía en inglés la primera vez y
  en español las siguientes (`sincronizarIdioma`).

**Comprobado en el emulador**, con el teléfono de día y de noche y la app de día
y de noche: la hora se lee en las cuatro y la franja de arriba lleva el color
del tema.

### 0.7.221 · 29 dic 2026

**La Cápsula: el menú lateral de la computadora, en prueba.** Eduardo lo sentía
obsoleto y pidió tres conceptos; eligió este. El menú se despega del borde y se
queda en una cápsula de iconos, una luz viaja al módulo que abres, el amarillo
dice cuántas misiones faltan y al pasar el ratón cada módulo cuenta cómo va.
Nace apagada: sin el enlace, la app es la de siempre.

- **El ＋ no puede empujar nada.** En el boceto aparecía con `display: none` y la
  cápsula entera brincaba hacia arriba: «salió de una forma bien tosca». Ahora
  su hueco está guardado siempre y el botón baja de detrás de la cápsula cuando
  la luz ya va llegando, y vuelve a ella donde no se crea nada.
- **Por eso el rótulo del ＋ ya no se vacía al esconderlo** (`showView`): se iba
  de golpe mientras el botón todavía se estaba retirando.
- **Los mundos que recortan sus botones** (Averno, Catedral, Arcade) se
  llevaban el número y el globo. Dentro de la cápsula no recortan.
- **Los globos se escriben al mirarlos**, no en cada guardado.
- En el teléfono no cambia nada, ni con el enlace puesto.

**Cómo se prueba:** `?capsula=si` la enciende y `?capsula=no` la apaga; está en
el Puesto de mando → Laboratorio. Dura lo que dure la pestaña.

**Para encenderla para todos, se borra por nombre:** su bloque en el script de
arriba de `index.html` (y la clase `menu-capsula` pasa a ir puesta en `<html>`),
el `<div id="rotulo-capsula">`, `html.menu-capsula #rotulo-capsula` en las
reglas de `css/estilos.css` y la fila `capsula` de `DN_PRUEBAS`. **Para
descartarla:** todo eso, más `css/capsula.css`, `js/13f-capsula.js`, sus altas en
`index.html` y `sw.js`, y las dos llamadas a `capsulaPintar`. No lleva novedad
hasta que se encienda.

**Comprobado en Chromium**, con el ejemplo sembrado: sin el enlace, 57 000
elementos de siete pantallas, de noche y de día, abierta y plegada, contra la
0.7.220. Solo difieren el número de versión, el reloj del Pomodoro, la cámara
del mapa y el margen del Pomodoro plegado —los tres cambian también entre dos
fotos de la misma versión— y el rótulo del botón escondido. En el teléfono, con
el enlace puesto, 24 000 más y lo mismo. Con ella: los cinco mundos y Arcade,
perfil nuevo con candados, 600 px de alto, inglés y menos movimiento.

### 0.7.220 · 29 dic 2026

**Un parche de correcciones antes de que Eduardo instale el APK.** Lo pidió
así: que se busquen los errores «por todos lados» y se arreglen de una vez, sin
esperar a que los encuentre él. Se revisó con un recorrido por todas las
pantallas (teléfono de 320 y 375 px, tableta y PC; de día y de noche; vacío y
con textos larguísimos; en inglés y con el modo apagado), una lectura del código
hecha aparte y el emulador de Android.

- **Lo marcado en un widget o un aviso ya no se pierde si la app se cierra
  enseguida.** El complemento olvidaba la marca al entregarla y el WebView tarda
  segundos en escribir el disco. Ahora la guarda hasta que la página avisa que
  está a salvo (`norataRecoger`, js/13-nativo.js; `entregar` y `recibidas` en los
  dos complementos). Pide el APK nuevo; con uno de antes sigue como estaba.
- **Exportar el respaldo desde la app de Android guarda el archivo**
  (`nativo/respaldo/`). Decía «Respaldo exportado» y no había archivo.
- **La sincronía conserva qué dio cada etapa** (`dio`), así que desmarcarla en
  otro dispositivo devuelve el XP justo; una etapa reabierta ya no vuelve marcada;
  y un dispositivo rezagado no cuela el desgaste con el modo encendido.
- **El widget «Mi proyecto»** ofrece «Abrir» al acabar un tramo, cambia de día
  bien con una etapa marcada ayer, y deshacerla la quita.
- **Con el modo**: «Ir al reloj» en vez de un botón que no hacía nada con el
  tramo en marcha; subir y bajar una rama mueve entre las de su clase; agregar un
  proyecto no cae en una rama de talentos; encenderlo no siembra las ramas de la
  bienvenida; y al crear una habilidad ya no pregunta cuánto baja al día.
- **Encuadre**: filas del Resumen parejas en PC, la ficha del nodo sin hueco,
  «Crear misión» separado y alineado, la etiqueta BETA dentro de su caja, y
  palabras enormes que se parten en vez de salirse. Las casillas y las ✕ de las
  etapas se tocan más fácil sin verse más grandes.
- **Inglés**: más de cien avisos y preguntas salían en español. Lo vigila
  `herramientas/comprobar-traducciones.js`.
- `regreso.yml`, el regreso de emergencia, tenía un renglón que GitHub no podía
  leer.

Conocido y sin tocar: la misma etapa marcada en dos dispositivos sin conexión
suma dos veces al juntarse.

### 0.7.219 · 29 dic 2026

**Los widgets de Android siguen al modo proyectos, y hay uno nuevo: «Mi
proyecto».** Lo pidió Eduardo al publicar la 0.7.218: con el modo puesto, cuatro
widgets hablaban de lo que descansa y ninguno enseñaba su proyecto.

- **«Mi proyecto» (4×2)** es la tarjeta de arriba del Resumen en la pantalla de
  inicio: qué toca, «Dedicarle 25 min» y «Marcar hecha», sin abrir la app. Al
  marcar sale la siguiente, y abajo queda «Deshacer».
- **La etapa de hoy es la primera fila del día**, con la forma de una misión, y
  por eso Hoy, Lo que sigue y Luciérnagas la enseñan y la marcan sin saber qué
  es. Es una al día: con la siguiente siempre pendiente, el día no se
  completaría nunca.
- **Los que hablaban de lo que descansa cambian de tema** con el modo puesto:
  Racha cuenta días con avance; Expedición, las etapas de tu proyecto; Por
  cuidar, la habilidad que practicas; Siguiente nodo, tu proyecto con su
  símbolo; Apuntar abre un proyecto nuevo. Apagarlo los devuelve como estaban.
- **Una etapa marcada fuera se pone hecha o sin hacer, no se alterna**
  (`aplicarEtapa`, `js/13c-widgets.js`): la misma en dos widgets es una sola.
- Pide reinstalar el APK: lo de Hoy, Lo que sigue y Luciérnagas llega solo; el
  widget nuevo y lo demás, no.

### 0.7.218 · 29 dic 2026

**El modo proyectos: al abrir, una sola cosa por hacer.** Es la etapa 1 de
`RENACER.md`, que Norata le sirva primero a Eduardo. Se enciende en Ajustes → Mis
módulos y nace apagado: quien no lo encienda ve la app de siempre.

- **Arriba del Resumen, un proyecto y no una lista** (`js/05e-proyectos.js`):
  qué toca ahora, con sus botones dentro, y qué va después. Los demás
  proyectos quedan debajo, para elegir. La primera versión enseñaba la
  siguiente etapa de todos y Eduardo dijo que no lo movía a hacer nada.
- **Cada texto lleva su rótulo** (Ahora, Después). «Renovar la cocina» y
  «Ordenar alacena» seguidos no decían cuál era el proyecto.
- **Enfocarse es empezar**: un toque y el tramo corre, ligado a la etapa, con
  la pantalla puesta en el reloj. Al acabar pregunta si la terminaste.
- **Las habilidades suben 15 XP por etapa y no bajan.** Quitarlas del todo fue
  lo primero que se probó, y no le convenció. La racha, la expedición y los
  candados por nivel descansan mientras el modo está puesto.
- **No borra nada**: apagarlo devuelve todo como estaba. Se guarda con su hora
  y en la fusión gana el toque más reciente (`js/10-fusion.js`).
- **«Vaciar la app» con el modo puesto es empezar en limpio**: conserva las
  preferencias y no regresa la bienvenida, que es la que siembra ejemplos.

**Y tres cosas para todos:**

- Se va el aviso «Norata tiene sonido» del primer sonido: Eduardo no le vio
  sentido. El interruptor sigue en Ajustes.
- La presentación del Pomodoro ya no tapa un tramo que está corriendo.
- Con «menos movimiento», el reloj de arena ya no se voltea sin fin.

### 0.7.217 · 11 dic 2026

**El botón «Pausa» de la burbuja de «Flotar» (0.7.207) vuelve a llevar su
icono.** Lleva número de 3º y no un 4º de la 0.7.207: la última publicada era
la 0.7.216, y un número no puede bajar.

- El icono de pausa son dos rayas sin relleno, y su trazo lo ponían las reglas
  de `.jor-grande` (`css/jornada.css`), que dentro de la burbuja no aplican.
  Sin trazo, el SVG salía invisible y el botón quedaba con el hueco del icono.
  Ahora `FLT_CSS` (`js/13d-flotante.js`) declara el trazo, y el de «Iniciar»
  (`svg.lleno`) se rellena con el color del texto en vez del negro por defecto.
- Lo vio la sesión que hizo el banner de la novedad 0.7.207, al montar la
  burbuja real dentro de la captura. Se comprobó midiendo el `stroke` calculado
  del icono dentro de la burbuja: antes `none`, ahora el color del botón.
- Sin novedad: la burbuja sigue en prueba, solo para la cuenta de pruebas y la
  administradora (`?flotante=si`).

### 0.7.216 · 27 oct 2026

**Dos textos que no cumplían la guía de voz (`VOZ.md`), cambiados con el visto
bueno de Eduardo.** Los encontró la guía al escribirse.

- **«Mandarme otro» pasa a «Mandar otro»** (pantalla de confirmar el correo,
  `js/10c-portada.js`). Un botón dice qué hace y no habla en primera persona:
  la misma regla por la que «Ponérmelo» pasó a «Aplicar». En inglés, «Send
  another one»; la clave vieja se quitó del diccionario.
- **El asunto del correo de bienvenida pasa a «Te damos la bienvenida a
  Norata».** «Bienvenido» le suponía género a todos, y la regla de la app es
  que sin saberlo no se supone. Va en `supabase/functions/bienvenida/index.ts`
  (y el `<title>` de `correos/04-bienvenida.html`, que no se ve pero se queda
  parejo). **No llega solo: hay que desplegar la función** con
  `supabase functions deploy bienvenida`. Hasta entonces sale el asunto viejo.
- Sin novedad: no es algo que quien usa la app vaya a notar (`novedades/LEEME.md`).

### 0.7.215.1 · 14 oct 2026

**Las dos cosas que la 0.7.215 dejó abiertas, cerradas con el visto bueno de
Eduardo.**

- **Aprobar una novedad ya no atora la cola.** La comprobación 5 de la barrera
  (`.github/workflows/barrera.yml`) no cuenta `novedades/novedades.json` como
  «cambio de la app»: la app lo pide a la red al abrir (`novedadesDeLaRed`),
  así que llega sin versión nueva, que es como se diseñó el botón de aprobar
  en la 0.7.183. Con eso deja de valer lo que decía la 0.7.200.1 («cambiar
  una ficha YA publicada pide subir el número»). Cualquier otro archivo de
  `ASSETS` sigue pidiéndolo.
- **El panel dice POR QUÉ no pasó una subida.** La función `barrera` lee el
  registro de las dos últimas corridas que fallaron y saca sus líneas
  `::error::` (`motivo`); sale del registro y no de las anotaciones porque la
  llave solo tiene permiso de Actions. El aviso de «Detenida por…», el aviso
  al terminar y la lista de «Las últimas veces que pasó algo por la barrera»
  lo enseñan, en coral. Sin motivo (función vieja, registro caído) el aviso
  dice dónde buscarlo, en vez de mandar a una sala que no lo tenía.
  **La función se desplegó a mano** (`supabase functions deploy barrera`,
  versión 9): un cambio en `supabase/functions/` no llega solo.

Se probó con la corrida real que falló (38684442355): el motivo que sale es
«Cambia la app (novedades/novedades.json) sin subir el número 0.7.214: ningún
dispositivo lo recibiría.»

### 0.7.215 · 14 oct 2026

**La tira de «Subiendo al vivo…» del Puesto de mando ya no se aplasta.** La
sala es una columna de alto fijo con scroll, y la tira lleva `overflow:
hidden` (por la raya que corre debajo): eso le quita el alto mínimo, y cuando
la sala no cabía se encogía por debajo de su texto, con la rueda y las dos
líneas cortadas por el borde. Eduardo lo mandó en una captura. Ahora ningún
bloque de la sala se encoge (`#dentro .dn-sala > *`), no solo la tira.

**Y por qué hacía falta subir el número para destrabar la cola.** Desde el
7 oct 2026 la barrera rechazaba todo: las dos novedades que Eduardo aprobó ese
día desde el Puesto de mando («mision-nueva» y «tiempo-una-forma») cambian
`novedades/novedades.json`, que está en `ASSETS`, sin subir el número, y la
comprobación 5 de la barrera («cambia la app sin subir el número») las
paraba. Como el vivo solo avanza en orden, detrás se quedaron también las
cabeceras de los correos. Esta versión pasa de la 0.7.214 y lleva las cuatro.

**Lo que queda abierto:** el botón de aprobar (0.7.183) se diseñó para
publicar sin versión nueva —la app lee las novedades de la red al abrir—, y la
comprobación 5 llegó después sin esa excepción, así que **la próxima
aprobación volverá a atorar la cola**. La salida propuesta es que la
comprobación 5 no cuente `novedades.json`; espera el visto bueno de Eduardo,
porque la barrera es su regla más dura. Y el aviso «el motivo está en "Las
últimas veces"» no lleva a ningún motivo: esa sala solo dice «Falló» y enlaza
a GitHub.

Interno: no lleva novedad.

### 0.7.214 · 5 oct 2026

**El tiempo del Pomodoro se escribe de UNA forma en la app, en el aviso y en
el widget.** Eduardo mandó tres capturas de la misma Inmersión de 90 minutos:
«86:23» en la app, «1:26:23» en el aviso y «87 min» en el widget. Cada sitio
tenía su regla. Eligió la del widget para los tres: **con una hora o más, en
minutos y sin segundos («87 min»); por debajo, al segundo («26:23»)**. No es
«86:23» en todos porque fuera de la app la cuenta la lleva el cronómetro de
Android, que no sabe escribir más de 59 minutos sin pasar a horas; hacerlo a
mano pedía un servicio nuestro repintando cada segundo (permiso nuevo, batería,
y MagicOS lo cierra y la cuenta se congela).

- **La regla vive en tres funciones gemelas**: `jCuenta` (`js/09d-jornada.js`,
  donde está contada), `Avisos.cuenta` y `Widgets.cuenta`. Lo que falta redondea
  hacia arriba; lo que llevas, hacia abajo. `jMmss` ya no existe.
- **El aviso, por encima de la hora, se repinta al minuto**
  (`Avisos.programarRepinta`) con una alarma que no despierta el teléfono, y al
  cruzar la hora entra el cronómetro. Antes el cronómetro corría siempre.
- **Los avisos ya no llevan icono**: el de la actividad a la izquierda y el que
  Android repetía a la derecha dejaban el texto en un tercio del ancho. Con eso
  y con los dos rótulos en su propio renglón, «Inmersión» ya no se parte.
- **Fuera «Acaba a las…» y «Vuelves a las…»** del aviso: con «Quedan» al lado
  era el mismo dato dos veces. En la app sigue («Acabas a las…»).
- **El «null» del pie** era un campo vacío: Android lee un `null` de JSON como
  la palabra. La página ya no manda campos vacíos (`conIconos`) y el APK los
  lee con `AvisosVista.cad`.
- **El rótulo de arriba no repite el título**: un Hiperfoco sin rondas decía
  «Inmersión» dos veces; arriba va «Hiperfoco».
- **El reloj de arena del widget se mueve**: da la vuelta al empezar (un
  `ViewFlipper` de dos caras iguales, `anim/widget_voltear`) y el chorro cae
  mientras corre (una barra de progreso sin fin con cuatro cuadros,
  `drawable/widget_chorro`). Parado, el Hiperfoco tiene la arena abajo, como en
  la app. **`animateFirstView="false"` se come el primer giro**: se probó y no
  va.
- Probado en el emulador, con el aviso y el widget puestos: minutos por encima
  de la hora, pausa, el cruce a «59:47», el giro y el chorro, cuadro a cuadro.

**Pide reinstalar el APK** (avisos y widgets cambiaron en lo nativo):
`armar-apk.ps1`. Con el APK de antes la app ya escribe la cifra nueva y el
aviso sigue como estaba.

### 0.7.213 · 5 oct 2026

**El formulario de misión nuevo, la misión mensual con recordatorios y «Se
cumple automáticamente» con Health Connect.** Son las tres entregas de la
maqueta «Nueva misión, lado a lado» que Eduardo aprobó pieza por pieza; las
pidió «directo al live» porque hoy la única cuenta es la suya y va a reiniciar
sus datos. Por eso van en un solo 3º y sin prueba con enlace.

- **El formulario** (`js/08b-mision.js`, que sustituye al de
  `js/08-formularios.js`). A la vista solo el nombre; debajo, cuatro pastillas
  con lo predicho —icono y color, cada cuándo, la habilidad y el XP— y cada
  una abre su hoja en `#hoja-crear`. Lo predicho nunca pisa lo tocado
  (`tocado`); una cifra ajustada a mano se olvida si el nombre cambia de
  fuente (8,000 pasos no son una hora de acostarse). Las ideas de debajo del
  nombre cambian: prefieren una habilidad tuya sin misión, quitan las que ya
  tienes y rotan por día. XP: número grande, deslizador 0–30 y el lápiz para
  escribir hasta 500. Habilidad: las tuyas con la «propuesta» y «Habilidades
  nuevas que podrías sumar» del catálogo, que se crean de verdad con el tope
  del plan. El ancla y el detalle, en «Más opciones». La predicción entiende
  también inglés.
- **El diccionario**: `puntosDelLexico` sale de `sugerirHabilidades` para
  puntuar también lo que aún no tienes, y Ejercicio gana «!caminar pasos
  caminata» (caía en Senderismo).
- **Una vez al mes** (`cadence: "monthly"`, `diaMes` 1–31 o `"ult"`). Sale el
  día elegido y se queda hasta cumplirse o acabar el mes; un 31 en un mes de 30
  cae en el último. Su racha se cuenta en meses (`rachaMensual`) y el informe
  no la juzga por día. Ojo: `diasDelMes` ya existía en `js/10g-informe.js` con
  otra firma y la pisaba; la nuestra es `diasDeEseMes`.
- **Recordarme** (`m.avisos`, `js/04b-avisos-mision.js`). En el APK van en la
  agenda de los avisos (`misionesAgenda`, junto a la del Pomodoro) con su canal
  «Recordatorios de misiones», «Ya la hice» (`cumplir` → `jAplicarAvisos` →
  `logMission` con su hora) y «En 5 min»; `desde` los calla si ya se cumplió y
  `fecha` hace los mensuales. **Solo se mandan si el APK dice `capacidades`**:
  uno de antes los pintaría como la alarma del Pomodoro. En la web avisan
  mientras Norata esté abierta. Ninguno suena dentro del bloque de dormir.
- **Se cumple automáticamente** (`m.auto`, `js/13e-salud.js`, Alpha). Pasos,
  distancia, ejercicio (por tipo) y sueño desde Health Connect con
  `@capgo/capacitor-health`; se lee al abrir, al volver y cada 15 min, y marca
  por `logMission` sin sonido. Desmarcarla la deja quieta ese día (`autoNo`).
  La tarjeta dice «del teléfono» y lo que lleva con su barra. Ajustes → Tu
  teléfono (solo en el APK). El aviso de privacidad gana su sección `#salud`,
  que Health Connect exige.
- **Iconos nuevos**: `pasos`, `bici`, `ola`, `gota`, `tel` en la rejilla, y
  `campana`, `lapiz`, `movil`, `bajar` para la interfaz.
- **Lo nativo** pide reinstalar el APK: `nativo/salud/instalar-salud.js` (nuevo)
  y volver a correr `nativo/avisos/instalar-avisos.js` (canal, «Ya la hice»,
  `desde`, `fecha`, un aviso por misión y un código por destino en `abrir`, que
  antes compartían todos y el último pisaba adónde llevaba el anterior).

**Cómo se probó.** En Chromium midiendo el DOM: las cinco hojas, guardar y
editar, la mensual día a día (14 no, 15 sí, cumplida el 17 → el 18 no; 31 en
septiembre; «último» en febrero), la racha mensual, la agenda que sale de cada
misión y el «Ya la hice» con su hora, con el puente de Health Connect imitado.
Contraste ≥ 4,5 en el formulario y ≥ 3 en las hojas en la casa, Averno,
Catedral, Cyberpunk, Plano y Reliquia, de noche y de día, sin desborde. Salió y
se arregló: el `blur` del campo de XP repetía el repintado y rompía la hoja.
**Lo nativo no se pudo compilar aquí** (no hay SDK de Android): falta probarlo
en el teléfono.

**Falta para la novedad**: la imagen de la expansión (las capturas no componen
aquí). La ficha está en borrador sin imagen.

### 0.7.212 · 5 oct 2026

**En el buzón, cada reporte dice de quién es: su apodo y una clave corta.** Lo
pidió Eduardo para reconocer cuándo varios reportes vienen de la misma persona.
Cambia lo que se decidió en la 0.7.190, donde el panel solo contaba cuántas
cuentas había detrás: ahora enseña el apodo —o cómo se le saluda, si no puso
uno— y cuatro letras sacadas de su id, que distinguen a dos personas con el
mismo apodo. **Ni el correo ni el nombre salen del servidor.**

Sale en la lista, en la ficha del reporte y en el buscador; «Ver sus reportes»
filtra el buzón por esa persona. Lo mandado sin sesión sigue sin dueño.

**Trae SQL** (`metricas()`, en «Pendiente de pegar»). Sin pegarlo el buzón
sigue igual: el panel solo lo pinta si el dato viene.

**Cómo se probó.** El panel con la respuesta imitada: dos personas, una con dos
reportes, y uno sin sesión. **El SQL no se probó contra una base.**

### 0.7.211 · 5 oct 2026

**«Mis reportes» y el acuse de envío, en verde y con contexto.** Eduardo lo
probó de punta a punta —mandar, contestar desde el Puesto de mando, leer la
respuesta: funciona— y pidió cuatro cosas. Lleva 3º propio porque su 0.7.208
ya no era la última publicada.

- **Verde, no oro.** Las dos ventanas heredaban el tono del cuadro de reportar,
  y mandar un mensaje o leer una respuesta no son un aviso. Van en el verde de
  «hecho», que ningún mundo cambia.
- **Otro icono**: un sobre (`carta`, nuevo) en «Mis reportes» y la palomita en
  «Mensaje enviado». El bicho se queda para reportar un error.
- **Lo que mandaste, a la vista.** El acuse solo decía «recibimos tu mensaje»;
  ahora enseña la ficha entera —tipo, sección, el texto y el «antes»—, la misma
  que saldrá en «Mis reportes» (`repFichaHTML`), donde cada mensaje dice además
  de qué tipo era, en su color, y sobre qué sección.
- **«Respuesta del equipo de Norata»**, en lugar de «Respuesta de Norata».

De paso, el texto de cada mensaje salía centrado dentro de su caja: la ventana
centra lo suyo y la ficha no lo deshacía. Va a la izquierda.

**Cómo se probó.** Con los reportes de ejemplo y un envío con el servidor
imitado: el color leído en el marco, el icono y la respuesta; el tipo de cada
mensaje en su tono; y que el acuse trae lo escrito.

### 0.7.210.2 · 5 oct 2026

**Con la app cerrada, una Travesía ya pasa sola de la ronda al descanso y a la
ronda siguiente.** Era lo que la 0.7.210 dejó apuntado como «lo que no hace»:
al acabar la primera ronda sonaba su aviso y ahí se quedaba hasta abrir la app.

- **La página deja escrito lo que sigue** (`jCadenaLite`): cada fase que
  falta, con sus textos, sus dos caras y lo que se dice al acabar. Va en el
  reloj que se manda a los avisos y en el arranque del widget
  (`jIniciosDeFuera`). Los iconos van una vez, no en cada eslabón.
- **El receptor la va poniendo** (`siguienteDeLaCadena`,
  `nativo/avisos/AvisosReceptor.java`): dice lo que acabó, pone la fase
  siguiente con su alarma y lo apunta en la cola como `fase`. Con la app a la
  vista no lo hace, para que no haya dos manos sobre el mismo reloj.
- **La página lo repite al abrir** (`jAplicarAvisos`): el mismo paso de
  `jFinFase`, en la hora en que pasó y con el id de fase de la alarma, sin
  sonar. La ronda hecha queda apuntada.
- **La imagen de muestra del Pomodoro** en el selector de widgets ya trae las
  dos pestañas.

**Cómo se probó**, en el emulador: una Travesía de dos rondas de un minuto,
encendida y con la app matada. Sola pasó a descanso, a la ronda 2 y a «Listo»,
con su aviso en cada paso; al abrir la app, las dos rondas estaban apuntadas y
el reloj en «listo». **Sin probar:** en el teléfono de Eduardo, y con el
teléfono dormido mucho rato. **Ojo:** sin el permiso de alarmas exactas el paso
llegó hasta medio minuto tarde.

### 0.7.210.1 · 5 oct 2026

**La ficha del widget del Pomodoro, en su sitio.** Al escribir la novedad de la
0.7.210 cayó dentro de `camino` —la lista de versiones antiguas que recorre el
anuncio de la beta— en vez de en `entradas`: el guion buscaba «la primera ficha
de la 0.7» y la primera del archivo está ahí. No se veía en ningún sitio (iba en
borrador), pero el anuncio de un hito la habría contado como una versión más. Se
cazó al imprimir la lista después de subir. Ya está en `entradas`, y `camino`
tiene las mismas de antes.

### 0.7.210 · 5 oct 2026

**El widget del Pomodoro tiene sus dos modos y funciona sin abrir la app.** Lo
pidió Eduardo al usarlo: tenía que abrir la app para todo, y con un Hiperfoco
en marcha el widget enseñaba la rueda de la Rutina diaria, que es otra cosa.

- **Dos pestañas, Rutina diaria e Hiperfoco**, como en la app. Con un Hiperfoco
  corriendo se enseña la suya. Pidió deslizar de lado, y eso en un widget de
  Android no existe: el gesto es del lanzador. Se cambia tocando la pestaña, y
  la manera (Travesía, Inmersión, Respiro) tocando su nombre.
- **Iniciar, pausar, seguir y parar sin abrir la app**, por el receptor de los
  avisos: el widget manda los mismos toques que la cortina y lee su reloj
  (`Widgets.relojAvisos`), así los dos dicen siempre lo mismo. No se duplicó
  ni la alarma del final ni la cola. Va por nombre y no por clase, para que un
  APK con un complemento y sin el otro siga compilando.
- **`parar` es nuevo en el receptor**, y un `iniciar` puede ser de un
  Hiperfoco: `jIniciarLite(op)` acepta la hora, el id de fase y la manera, y
  `jAplicarAvisos` cierra la cuenta de un «parar» en la hora del toque, no en
  la de abrir la app.
- **`jIniciosDeFuera`** deja escrito, con cada foto, el tramo de la rutina que
  empezaría ahora y las tres maneras del Hiperfoco, con lo que el aviso tiene
  que decir mientras corre y al acabar. Con la app cerrada no hay quien lo
  escriba.
- **Los minutos, como en la app: seguidos.** Dos horas son 120 minutos. El
  cronómetro del sistema escribe «2:00:00» y no hay forma de cambiárselo, así
  que con una hora o más se dice «118 min» (al minuto) y por debajo corre por
  segundos. El sueño vuelve a «07:05», como lo escribe la app (`jHm`).
- **Por qué no había ninguna notificación en el APK:** el complemento de los
  avisos (0.7.163) nunca se había instalado en el proyecto de Android; solo
  estaban los iconos y los widgets. Ya está instalado.

**Cómo se probó**, en el emulador (`norata-prueba`, versión de depuración con
los dos complementos): el aviso fijo sale al encender un Hiperfoco; con la app
cerrada, desde el widget, se enciende una Inmersión, se pausa y se sigue, y al
abrir la app el tramo está ahí con su hora de inicio y su pausa; parar quita el
aviso y la app apunta los minutos. El widget se puso en la pantalla de inicio y
se tocó: pestañas, cambio de manera, iniciar y parar. **Sin probar:** iniciar un
tramo de la Rutina desde el widget (va por el mismo camino que el de una alarma
de la agenda), los tamaños 4×2 y 4×4 con las pestañas, y todo ello en el
teléfono de Eduardo.

**Lo que no hacía (lo cierra la 0.7.210.2):** con la app cerrada, una Travesía no pasa sola a su
descanso (igual que con el aviso de la cortina); y apuntar el sueño y cerrar un
tramo siguen pidiendo abrir la app.

### 0.7.209 · 4 oct 2026

**Con el APK nuevo, cambiar de mundo ya no cierra la app: el icono cambia
cuando sales de ella.** Eduardo pidió el APK con lo nativo pendiente del video
(el cierre que no reabría, el gris al abrir). Se reprodujo en el emulador, por
primera vez con la app de verdad y no leyendo el código.

- **Por qué la app no volvía**: Android cierra la tarea de una app cuando se
  apaga la entrada (el icono) por la que se abrió. El reinicio SÍ arrancaba la
  app otra vez, y un segundo después Android la cerraba. Apagar antes,
  apagar después de reabrir y reabrir en otra tarea: las tres, igual.
- **Lo que se hace ahora** (`IconoPlugin.java`): `poner({ icono, alFondo })`
  apunta el icono y `handleOnStop` lo cambia al irse la app al fondo. La
  página (`apuntarIcono`, `js/13-nativo.js`) le dice cuál toca en cada carga.
  Con ese APK no hay aviso, ni cuenta atrás, ni ventana; `norataIconoPendiente`
  contesta siempre que no hay nada que cerrar.
- **El gris al abrir**: el complemento no enseña la app hasta que la página
  llama a `pintado` (tope 2,5 s).
- **Los APK de antes no cambian**: siguen con el aviso de cierre.

**Probado en el emulador (Android 16)**: apuntar el icono no cierra nada, al
pulsar Inicio cambia en menos de dos segundos y la app vuelve a abrir. **Sin
probar en el teléfono de Eduardo**, que es otro Android y otro lanzador.

### 0.7.208 · 4 oct 2026

**«Mis reportes» y el cuadro nuevo de reportar, para todos.** Estuvieron en
pruebas detrás de `?contaste=` desde la 0.7.190, mientras Eduardo revisaba los
textos; los aprobó y pidió encenderlo. Quien manda un reporte con su sesión
iniciada ve ahora su estado y la respuesta que se le escriba desde el Puesto de
mando, y el cuadro de reportar habla como un área de soporte: título, icono,
color y frase de entrada por tipo, y el aviso de no poner datos personales.

**Lo que se borró, por nombre:** `contasteOn()`, `REP_FORMAL` (sus textos son
ahora los de `REP_TIPOS`), las ramas del cuadro de antes en `reportarFallo`, y
25 claves del diccionario en inglés que ya no usa nadie —se comprobó una por
una que no aparecen en ningún otro archivo—. La fila `contaste` de `DN_PRUEBAS`
se queda como herramienta: `?contaste=demo` sigue enseñando la ventana con
reportes de ejemplo.

**El aviso de «Tienes una respuesta» sale en fila** (`enTurno`), como todo lo
que se abre solo: no encima de la carga ni de otra escena.

**Cómo se probó.** Como usuario sin permisos de administrador y sin ningún
parámetro: los cuatro tipos con su título, color, frase y pregunta; enviar una
sugerencia con el servidor imitado y el acuse; y «Mis reportes» vacío. Sin
errores en consola. **Con un reporte y una respuesta de verdad, de punta a
punta, no se ha probado**: lo hará Eduardo.

### 0.7.207 · 3 oct 2026

**La burbuja de la computadora, en prueba.** Lo pidió Eduardo: algo que te siga
en la PC como la burbuja de Messenger, sin la barra del navegador encima y que
se sienta parte de Norata; en el teléfono y la tableta se quedan los avisos del
sistema. Un botón «Flotar» en la barra lateral abre una ventanita que se queda
encima de todo, con el Pomodoro (la cuenta, Iniciar, Pausa en amarillo y
Seguir), lo que sigue en la rueda y las misiones de hoy para tacharlas ahí. Se escribió como 0.7.193 en `js/13c-flotante.js`; al fusionar, otras sesiones ya
habían estrenado `13c-widgets.js` y llegado hasta la 0.7.206, así que pasó a ser
la 0.7.207 y el archivo `13d-flotante.js`.

- **Es Picture-in-Picture de documento** (`documentPictureInPicture`, Chrome y
  Edge de escritorio). Tres límites que no se pueden cambiar desde una página y
  están escritos arriba de `js/13d-flotante.js`: lleva una tira mínima del
  navegador arriba, solo se abre con un clic y vive mientras Norata esté
  abierta. Quitar la tira del todo pide una app de escritorio (Tauri): se habló
  y se dejó para después de ver si la burbuja se usa.
- **No tiene estado propio**: pinta con `jEstadoCentro`, `jSiguienteBloque` y
  las funciones de Misiones, y sus botones llaman a `jIniciar`, `jPausa`,
  `jSiguiente` y `logMission`. Copia las hojas de la app y los atributos de
  `<html>`, así que va vestida del mundo y del modo puestos.
- **Se repinta por partes y solo lo que cambió**: con todo rehecho cada
  segundo, un clic que empieza en un botón y acaba en el nuevo se pierde.
  Medido: el botón es el mismo elemento tres segundos después con el reloj
  corriendo.
- **Su reloj corre en su ventana** y, con la pestaña escondida, empuja
  `jPaso`: Chrome frena los relojes de una pestaña de fondo hasta uno por
  minuto, y el final de una fase llegaba tarde.
- Sin la salida de «3, 2, 1» al iniciar (se dibuja en la ventana de la app) y
  sin Abandonar: una ventanita encima de otra cosa es el peor sitio para un
  botón sin vuelta.

**Solo para la casa** (Eduardo: «se debiera ver solo en la cuenta admin de
pruebas»): sale sola en la cuenta de pruebas, en la administradora con el
enlace, y para nadie más aunque escriba el parámetro (`fltParaEstaCuenta`).
Como `esAdmin` contesta después de arrancar, `revisarAdmin` vuelve a pintar el
botón. Medido: sin ser admin, con el enlace, ni sale el botón ni abre.

**Cómo se prueba:** `?flotante=si` la enciende y `?flotante=no` la apaga; está
en el Puesto de mando → Laboratorio. **Para encenderla para todos, se borra
por nombre:** la clase `flotante-prueba` y su bloque en el script de arriba de
`index.html`, el `<div id="rotulo-flotante">`, `html.flotante-prueba
#rotulo-flotante` en las cuatro reglas de `css/estilos.css`, `fltEnPrueba()` y
`fltParaEstaCuenta()` en `js/13d-flotante.js` (y su llamada en `revisarAdmin`) y la fila `flotante` de
`DN_PRUEBAS`. Y se aprueba su novedad, que está en borrador.

**Comprobado en Chromium**, con el ejemplo sembrado: la burbuja abre con el
reloj, lo que sigue y las cuatro misiones de hoy; Iniciar, Pausa y Seguir
cambian el tramo de la app; tachar una misión pasa de «0 de 4» a «1 de 4»; en
modo claro toma los tonos de día; en un teléfono el botón no sale. Sin errores
en la consola. **Sin probar:** el tamaño de la ventana (sin pantalla, Chromium
la abre del tamaño de la página) y cómo se ve en cada mundo.
### 0.7.206 · 3 oct 2026

**Ocho arreglos de las cargas, sacados de un video del teléfono de Eduardo
revisado cuadro por cuadro.** Mandó 87 segundos con tres cambios de mundo y
pidió la tabla de todo lo que fallaba. Lo que se arregla desde la app:

- **El cambio de mundo salía sin su pieza cuando había una versión esperando.**
  `estrenar` (`js/13-nativo.js`) la ponía al cargar la página: una segunda
  recarga, y a esa ya no le quedaba lo apuntado. Salía la entrada de siempre y,
  detrás, la ventana vieja de los diez segundos. Ahora quien recarga con la
  carga puesta deja `norata-no-estrenar`, y esa carga no estrena. Cambiar de
  cuenta tenía el mismo hueco.
- **Un cuadro con el Resumen entero al arrancar el zoom** (y media app al
  asentarse la llegada): la carga se volvía transparente en el mismo cuadro en
  que nacía su telón. `cargaZoom` le deja el color escrito mientras el hueco
  esté cerrado.
- **Al volver del cierre salía «Abriendo Norata…» con el fundido corto**: la
  vuelta rápida pedía que la carga fuera una «entrada», y en el teléfono vuelve
  como refresco. Ya no lo pide.
- **Un cuadro vacío al pasar de Resumen a Ajustes**: `viewIn` empieza en 0,35.
- **El 4 de la cuenta atrás** salía con el aviso, duraba 1,7 s y daba un brinco
  sin cambiar. Ahora el renglón entra cuando empieza a contar.
- **La tarjeta «Ya está lista la versión» tapaba la cabecera de Ajustes**: la
  página baja lo que mide la tarjeta (`--alto-aviso-version`).
- **Las tarjetas del Resumen se borraban dos cuadros después de entrar**: el
  plan repintaba aunque fuera el mismo que ya estaba pintado.
- **La raya de desplazamiento encima de la carga**, en pantallas de dedo.

**Lo que no se arregla desde aquí** (es de Android, pide APK): el fondo gris
0,3 s al abrir en Averno, el color liso sin logo al cerrarse, el icono que
tarda 1,5 s en cambiar en la pantalla de inicio y que la app no se reabra
sola. **Sin causa todavía**: el logo y el aviso bajan 8 px de golpe con la
cuenta en «1» (48,6 s del video).

**Sin probar en el teléfono.** El de la versión esperando y el del telón no se
pueden reproducir en local: se comprobaron leyendo el código contra el video.

### 0.7.205.3 · 3 oct 2026

**La frase de «Comentario» cierra amable**: «…qué conservar y qué mejorar para
ti». De Eduardo, con una condición que no se escribe en pantalla pero manda al
redactar aquí: nada que suene a promesa, porque no todo lo que se pide se
agrega. Por eso «mejorar» y no «agregar». Los demás textos del cuadro quedaron
aprobados.

### 0.7.205.2 · 3 oct 2026

**En el cuadro de reportar (en pruebas), la frase de entrada también sigue a
la opción**, y «Fallo» pasa a llamarse «Error/Bug». Los dos son de Eduardo: la
frase tiene que decir para qué sirve ESA opción, no el cuadro. Cuatro frases,
una por tipo, en `REP_FORMAL`.

### 0.7.205.1 · 3 oct 2026

**En el cuadro de reportar (en pruebas), el título y el icono siguen a la
opción elegida.** Lo pidió Eduardo: «Reportar un fallo» con el bicho, «Enviar
una sugerencia» con la bombilla, «Hacer una pregunta» con su signo —icono
nuevo, `duda`— y «Dejar un comentario» con el corazón. El aviso de privacidad
va centrado, como la frase de entrada.

**Y quien administra lo ve sin enlace.** El parámetro vive en la pestaña, y
Eduardo abría la app instalada —otra pestaña— y se encontraba el cuadro de
siempre: mandó la captura del viejo pidiendo que se actualizara. Ahora
`contasteOn()` vale también con sesión de administrador; `?contaste=0` se lo
apaga. Para todos los demás sigue apagado.

### 0.7.205 · 3 oct 2026

**El cuadro de reportar, en tono de soporte, con color por tipo y aviso de
privacidad. En pruebas, como «Mis reportes».** Eduardo, al verlo dentro de la
app: «sé más formal, no un Cuéntame», un aviso de no poner información personal,
que cambie de color según cuál de los cuatro se elige, y los textos bien
acomodados.

- **Textos**: «Reportar o sugerir» de título; Fallo, Sugerencia, Pregunta y
  Comentario; rótulos y ejemplos sin la primera persona (`REP_FORMAL`).
- **Color**: el marco, el icono, la opción encendida y el foco toman el tono
  del tipo, que es el mismo que tiene en el buzón del Puesto de mando. Fallo y
  comentario van en los tonos de estado, que ningún mundo cambia. Sin
  transición: son variables.
- **Aviso de privacidad**, en su caja al pie, y debajo el enlace a «Mis
  reportes», que deja de colgar de la frase de entrada.
- **Al enviar**: «Mensaje enviado», y dónde consultar la respuesta.

**Para todos sigue saliendo el de siempre**: lo nuevo solo se ve con
`?contaste=demo` (o `=1`). Al aprobarlo, `REP_FORMAL` pasa a ser lo único y se
borran los rótulos de antes de `REP_TIPOS` y sus claves en inglés.

**Cómo se probó.** Con la prueba encendida: los cuatro tipos, su color leído en
el marco, el icono y la opción, y el orden de las piezas. Con la prueba apagada:
el cuadro idéntico al de antes, también al cambiar de tipo.

### 0.7.204 · 3 oct 2026

**Lo que sale solo va en fila: nada se abre pegado a una carga ni encima de
otra escena.** Eduardo abrió la app y la celebración de subir de nivel salió
dentro del zoom de la carga: la escena aleja la app de detrás justo cuando el
zoom la enseña por el hueco del logo, y «parpadeó mil veces». Pidió una cola,
y que una pantalla de nivel y el aviso de versión tampoco salgan juntos.

- **`enTurno`** (`js/01-base.js`): una fila para todo lo que se abre solo.
  Espera a que no haya carga, portada ni otra escena, y deja un segundo entre
  una cosa y la siguiente. Sin nada delante, sale en el acto.
- **Pasan por ella**: subir de nivel de expedición (`revisarNivelExpedicion`),
  el hito de racha, la tarjeta de `celebrate` (solo espera a la carga), el
  aniversario, la ventana de vuelta, las novedades (`cuandoNadaTape` ya es la
  fila) y «Ya está lista la versión».
- **La causa del choque**: `revisarNivelExpedicion` corre al arrancar y al
  bajar la sincronía, y llamaba a `celebrarNivel` sin mirar si la carga seguía
  puesta. Era la única de las que salen solas que no preguntaba.

**Medido en local**: con la carga puesta, un nivel pendiente y un aviso de
versión esperan; la escena sale un segundo después de irse la carga y el aviso
un segundo después de cerrarla. **Sin probar en el teléfono.** El parpadeo de
Reliquia no se reprodujo aquí: sigue abierto.

### 0.7.203 · 3 oct 2026

**«Mis reportes» habla como un área de soporte, y se puede ver con ejemplos.**
Eduardo leyó los textos de «Lo que me contaste» (0.7.190) y los devolvió:
«demasiado informal, no deja de ser más como área de soporte». Se reescribieron
sin la primera persona —«Mis reportes», «Respuesta de Norata», «En revisión»,
«Atendido», «Cerrado sin cambios», «Tienes una respuesta a tu reporte»—. El
cuadro de REPORTAR no se tocó.

Y pidió verlo en la app, no en una lámina: `?contaste=demo` enseña la ventana y
el aviso de verdad con cuatro reportes de ejemplo, sin tocar el servidor.

**Sigue apagado para todos.** Falta su visto bueno.

### 0.7.202 · 3 oct 2026

**Una tarjeta ya vista no vuelve a salir por culpa de la sincronía.** Eduardo
mandó una captura del teléfono: la presentación de «Ramas de proyecto» le
salía otra vez, después de haberla cerrado.

**La causa.** La marca se guarda bien (`marcarPresentado` + `save()`), pero al
juntar dos dispositivos `ui` y `settings` salen ENTEROS del lado que hace de
base. Si manda un dispositivo que aún no había visto la tarjeta, la marca del
otro se tira; el otro baja el resultado y la vuelve a enseñar. Lo mismo le
pasaba a todo lo que se apunta como visto.

**Lo que cambia** (`fusionarEstados`, `js/10-fusion.js`): las marcas de «ya
visto» solo crecen, así que se unen en vez de competir.

| Marca | Cómo se junta |
| --- | --- |
| `ui.modulosPresentados`, `settings.hitosVistos` | se unen las dos listas |
| `ui.tutorialVisto`, `settings.sonidoAvisado` | gana el sí |
| `ui.expNivelVisto` | gana el mayor; si sobra, `revisarNivel` lo baja sin fiesta |
| `ui.vueltaVista` | gana la fecha más tardía |

**Medido** con dos estados —un teléfono que ya vio la tarjeta de proyectos y
una computadora que no—: mande quien mande, el resultado lleva las dos
tarjetas vistas, el nivel 7, los dos hitos y el tutorial; el resto de `ui`
(el tablero) sigue saliendo de la base; y fusionar dos veces da lo mismo.

**Al añadir una marca nueva de «ya visto», va en ese bloque**, o volverá a
salir en el dispositivo que no manda.

**Lo que no arregla:** una marca que ya se perdió no vuelve; la tarjeta puede
salir una vez más en cada dispositivo, y al cerrarla ya se queda cerrada.

### 0.7.201 · 3 oct 2026

**Los nueve widgets de la pantalla de inicio, en la app de Android.** A Hoy
(0.7.197) se le suman los otros ocho del boceto que aprobó Eduardo: Lo que
sigue, Pomodoro, Luciérnagas, Racha, Por cuidar, Expedición, Apuntar y
Siguiente nodo. La tabla de qué enseña y qué hace cada uno está en
`nativo/widgets/LEEME.md`.

- **Hoy vuelve a deslizarse.** La lista por páginas de la 0.7.197.1 no le
  gustó a Eduardo al verla en el boceto: en un 4×2 cabían dos filas por
  página. Prefiere el deslizado aunque el lanzador de su Honor deforme el
  widget al arrastrar. Las esquinas se quedan en 20 dp.
- **Una clase por widget y un solo sitio donde se pintan.** Android pide una
  clase por cada entrada de su selector; son de seis líneas y lo que hacen está
  en `Pinta.java`. Lo que no se puede pintar con un molde —aros, la semana de
  la racha, la figura de un nodo, las luciérnagas, el reloj de arena, la rueda
  de 24 horas— se dibuja en `Dibujos.java` y viaja como imagen.
- **La foto crece**: además de los siete días, lleva la racha de semanas, el
  nivel con el próximo módulo, la habilidad por cuidar, el nodo que toca y el
  tramo del Pomodoro. **Nada de lo que la arma escribe**: se lee `state.jornada`
  sin `jDatos()`, y no se llama a `applyDecay()` ni a `ramasDe()`, que siembran
  o guardan. Cada dato va envuelto (`sinFallo`): si uno falla, ese widget se
  queda sin él y los demás siguen.
- **El Pomodoro crece con el widget** (2×2, 4×2, 4×4) y elige su molde por el
  tamaño que el lanzador le dice a Android. **Su botón abre la app y arranca
  ahí**, no en segundo plano: un tramo con la app cerrada necesita una alarma
  al acabar, y esa es la de los avisos; ponerla aquí también serían dos relojes.
- **En el Pomodoro, lo que cuenta va en tiempo real.** Eduardo lo pidió al
  leer que la aguja avanzaba cada cinco minutos: «me preocupa que no maneje
  tiempo real visible». La cuenta del tramo y la de «cuánto falta para
  despertar» corren por segundos con el cronómetro del sistema, y la hora de la
  cabecera con su reloj (`TextClock`), en la zona del perfil. Lo que es dibujo
  —aguja, arena, aro— avanza con el latido: cada 20 segundos con un tramo en
  marcha y al cambiar el minuto con un Pomodoro puesto.
- **El latido** (`Widgets.armarTic`) es una alarma que no despierta el
  teléfono. Android puede retrasarla unos segundos; por eso nada que tenga que
  ir al segundo depende de ella.
- **Dos ajustes se hacen en lo nativo** porque pasan con la app cerrada: una
  misión marcada en un widget enciende hoy en Racha y pone «Al día» en Por
  cuidar, y a partir del domingo Racha empieza otra semana.
- **El instalador añade solo lo que falte**: quien ya tenía Hoy se lleva los
  demás sin que el suyo se mueva.

**Cómo se probó.** El APK entero se arma con Gradle, firmado, desde el
proyecto de Android. La página, con un complemento de mentira: manda los datos
de los nueve y cada destino abre su sitio (el formulario de habilidad, «Tu
racha», Mi expedición, Ramas, nueva misión). **Sin probar:** los ocho widgets
nuevos pintados en un teléfono, el Pomodoro con un tramo corriendo (en la
prueba estaba cerrado por nivel) y qué tamaños reporta el lanzador de MagicOS.

Todos los widgets son gratis de momento; qué pide Pro lo decide Eduardo después.

### 0.7.200.1 · 3 oct 2026

**Las fichas de Cyberpunk (0.7.148) y de las paletas (0.7.147), reescritas en
dos párrafos**, con el mismo tono que la del Pomodoro; Eduardo revisó los
textos y quitó «el más eléctrico hasta ahora» y que «Cyberpunk» saliera tan
seguido (sus dos pies ya dicen «el mundo»). En el sitio, el segundo párrafo
lleva el ancho del primero (68ch). Es un 4º de la 0.7.200.

**Cambiar una ficha YA publicada pide subir el número**: `novedades.json` está
en `ASSETS`, y la barrera se negó a subir el commit 8a34a56, que lo cambiaba
con el número de vivo («cambia la app sin subir el número»).

### 0.7.200 · 3 oct 2026

**El resumen de una novedad puede llevar más de un párrafo, y la ficha del
Pomodoro (0.7.163) se reescribió.** Eduardo: «trata de extenderte un poco más
con los copys que acompañan estas subidas, para hacerlas más humanas», y que
la ficha diga que la app ya manda notificaciones en el teléfono y que la app
de Android todavía no es para todo público. Ahora se titula «Norata ya te
avisa en tu teléfono» y cierra con «cuando esté disponible para todos»; el
texto lo aprobó él antes de subir.

Los párrafos del resumen se separan con una línea en blanco. En la app cada
uno es un `<p class="nov-res">`; en el sitio, el primero va en la columna
Resumen y los demás abren el Cuerpo con su estilo en línea (`parrafos()` en el
exportador), porque el campo de Framer es texto plano.

### 0.7.199 · 3 oct 2026

**El paquete de la semana.** Lo pidió Eduardo con la barrera: que las subidas
no sean «spam de mini updates». Con el grifo cerrado, la cola pasa a llamarse
así y dice cuándo sale: lo terminado se junta y sube de una vez, y para quien
usa la app es una sola versión —la última de la tanda—.

- **El día es un recordatorio, no un reloj.** Nada sube sin su aprobación; el
  día del paquete (jueves de partida, se elige ahí mismo) solo avisa: «sale el
  jueves 8», y el día que toca, «Hoy toca el paquete» en Subidas y en Hoy. Se
  guarda en el dispositivo: es una preferencia de quien administra.
- **Dice cuántas versiones llegaron al vivo en siete días**, que es la medida
  de lo que el paquete evita.
- **Lo que el boceto tenía y aquí no existe, porque no puede:** meter y sacar
  cambios sueltos del paquete. `main` es la cola y `vivo` avanza en orden.

Con el grifo abierto nada de esto sale: ahí no hay paquete.

**Y `herramientas/comprobar-publicado.py` lee la lista de la rama `vivo`**, que
es lo publicado desde la barrera, y no de la carpeta: con cambios en la cola
habría dado por roto un sitio que estaba bien. Corrida hoy contra el sitio: 70
archivos, ninguno falla; 13 documentos, ninguno abierto.

### 0.7.198 · 3 oct 2026

**El aviso del cambio de mundo dice «cerrar», y Arcade entra en la familia de
los mundos.** Eduardo probó la 0.7.194 en su teléfono: la app no se reinicia,
se cierra y hay que abrirla. No le parece mal, pero «el texto dice una cosa y
el APK hace otra».

- **El aviso**: «Norata se va a cerrar para aplicar los ajustes finales. Vuelve a abrirla cuando se cierre.» y «Se cierra en 4, 3, 2, 1». La ventana vieja
  (`avisarRenacer`) también: «Norata necesita cerrarse», «Cerrar ahora», y su
  texto dice que hay que volver a abrirla. «Reiniciando…» pasa a «Cerrando…».
- **Al volver a abrirla**, la carga de vuelta (logo quieto, zoom a los 0,9 s)
  vale diez minutos y no treinta segundos: ya no la abre el sistema en el
  acto, la abre la persona.
- **Arcade usa la misma pieza** que un mundo: `cambiarDeMundo` pasó a ser
  `cambiarDeUnaPieza`, que recibe qué aplicar y los dos nombres, y
  `arcadeAlternar` la llama. Antes se quedaba con la carga suelta y la
  ventana aparte.
- **En Mi apariencia, Arcade es un renglón más de la lista de mundos**, con
  su plegable, debajo de un rótulo: «Secretos». Se fueron la sección aparte,
  su párrafo y la tarjeta de borde punteado. Con Arcade puesto, la palomita
  de la lista es la suya y no la del mundo de partida.

**Por qué no se reabre sola no se investigó**: Eduardo prefirió ajustar el
texto. Sin probar en el teléfono lo de Arcade.

### 0.7.197.1 · 3 oct 2026

**El widget Hoy va por páginas, y con las esquinas menos redondas.** Eduardo lo
puso en su teléfono —la primera vez que se veía pintado— y salieron dos cosas.

- **La lista ya no se desliza.** Su lanzador inclina y deforma el widget entero
  mientras hay un dedo arrastrando encima, y ese es justo el gesto de deslizar
  una lista: «se mueve tan tosco». Esa animación es del lanzador y desde un
  widget no se apaga. Ahora cada widget enseña las filas que le caben y un pie
  que pasa a las siguientes con un toque: «3 más», y al final «Volver arriba».
  Cuántas caben sale del alto que Android dice que mide el widget
  (`OPTION_APPWIDGET_MAX_HEIGHT`) y de las medidas del molde, y se vuelve a
  contar al estirarlo.
- **Las esquinas bajan de 28 a 20 dp**: al lado de otros widgets se veían de más.

Dos textos nuevos viajan en la foto, y por eso sube el número: lo demás es
nativo y pide volver a armar el APK. **Sin probar en el teléfono**: que el alto
que da su lanzador cuadre con lo que de verdad cabe.

### 0.7.197 · 3 oct 2026

**El primer widget de la pantalla de inicio: Hoy.** En la app de Android, las
misiones del día se marcan sin abrir la app. Lo pidió Eduardo, sobre un boceto
con nueve widgets; este es el primero que se construye.

**La regla que lo ordena todo: el widget apunta, la app aplica.** Un widget
vive fuera de la página y no puede sumar XP, mover la racha ni sincronizar. Lo
que se marca queda en una cola con su día y su hora, y la app lo aplica al
abrirse —o al momento, si estaba viva de fondo—. Es el mecanismo de los avisos
del Pomodoro (`jAplicarAvisos`).

- **Lo nativo, en `nativo/widgets/`**: el complemento `WidgetsNorata` (cuatro
  archivos Java), los moldes, el instalador y su `LEEME.md`. No depende de los
  avisos; solo comparten las letras. **No llega solo: pide reinstalar el APK
  una vez.** Sin él, `js/13c-widgets.js` se sale en su primera línea.
- **La página manda una «foto»** cada vez que pasa por `save()`: siete días
  con sus misiones y las actividades de la rueda del Pomodoro, los textos en el
  idioma de la app y cada color leído del CSS de verdad. Siete días y no uno
  porque a medianoche el widget cambia de día sin que nadie abra la app. La
  rueda se lee SIN `jDatos()`, que la sembraría en quien nunca la abrió.
- **`logMission` acepta `dia`, `hora` y `mudo`.** Una marca de anoche a las
  23:50 es de ayer aunque la app se abra hoy; apuntarla en la hora de la
  apertura le mentiría a la racha de la misión y al informe de horas. `mudo`
  calla el sonido y la moneda de Arcade: suenan a lo que ves pasar. Así el
  widget entra por la misma puerta que un toque dentro y no hay un segundo
  camino para cumplir una misión.
- **Se dice una vez**: «Se aplicaron 3 marcas del widget», y entonces se
  pregunta por la racha y el nivel. Una celebración que salga al abrir tiene al
  lado el aviso que explica de dónde vino.
- **Marcar y desmarcar seguido se anula en el widget** y no llega a la app:
  aplicar las dos daría y quitaría el XP por algo que no pasó.
- **`pendientes` vacía la cola**, así que no se pide hasta que la app está en
  pie: pedirla sobre la pantalla de carga sería perder las marcas.

**Cómo se probó.** El Java compila con `javac` contra Android 16 y Capacitor 8.
La página, con un complemento de mentira: seis marcas, cuatro aplicadas con su
día y su hora y las dos inválidas —una misión que no existe y una fecha
futura— descartadas; el XP entró y marcar dentro de la app sigue igual.
**Sin probar:** el widget pintado en un teléfono, el instalador contra el
proyecto de Android y las actividades de la rueda con datos reales.

**Lo que no hace:** la tira de «Ahora» puede ir hasta media hora atrasada (es
lo mínimo que Android deja repintar sin una alarma propia), y una marca del
widget no llega a otros dispositivos hasta abrir la app en este. Todos los
widgets son gratis de momento; qué pide Pro lo decide Eduardo después.

### 0.7.196 · 3 oct 2026

**La sala de Subidas dice que está subiendo, y se refresca sola.** Después de
aprobar algo la sala se quedaba igual hasta volver a entrar: la subida tarda
uno o dos minutos en GitHub y aquí no se movía nada. Lo pidió Eduardo.

- **«Subiendo al vivo…»**: una tira arriba, con su rueda, desde que se manda la
  orden hasta que GitHub termina. Mientras dura, los botones de subir se apagan
  —un segundo toque mandaría otra subida detrás—.
- **Un latido** mientras la sala está a la vista: cada 6 segundos con una
  subida en marcha, cada 30 sin ella. No late con la sala cerrada, con otra
  sala abierta ni con la pestaña escondida: cada pregunta son varias llamadas
  a GitHub con la llave, y la llave tiene cupo.
- **Solo se repinta si algo cambió**, y nunca con la llave del grifo en la mano.
- **Al terminar avisa**: «Ya está en vivo», o que no terminó bien, y vuelve a
  leer las novedades por si lo aprobado las cambió.

GitHub tarda unos segundos en dar de alta una corrida, así que recién mandada
la orden no se da por terminada hasta pasados veinte segundos sin ninguna en
marcha; a los cinco minutos se suelta pase lo que pase.

**Cómo se probó.** Con el servidor imitado: mandar una subida, ver la tira y
los botones apagados, que pregunte solo a los seis segundos, y que al terminar
quite la tira, vacíe la cola y avise. Dos fallos salieron ahí y se corrigieron:
el latido lento que ya esperaba no se aceleraba al empezar la subida, y una
pregunta suelta no sabía dar la subida por terminada.

### 0.7.195 · 3 oct 2026

**Una novedad de una versión que todavía no existe no se puede publicar.**
«Aprobar todas» (0.7.192) aprobó de un jalón las dieciocho fichas en borrador,
y entre ellas iban la de la beta (0.8) y la del lanzamiento (1.0): anuncios de
dos etapas a las que les falta mucho, escritos de antemano. **No llegaron al
vivo**, y fue de milagro: la cola estaba detenida por el SQL de la 0.7.193.
Eduardo: «imposibilita que se suban y que no se suban jamás ni con ese botón».
El fallo fue mío: el botón trataba igual todo lo que estuviera en borrador.

Esta versión las devuelve a borrador y pone tres candados, con una regla que
no depende de acordarse de dos números: **una ficha cuya versión es mayor que
`VERSION` no se publica.** El día que la app llegue a la 0.8, la suya deja de
ser futura sola.

- **La barrera** (`herramientas/novedades-futuras.py`, dentro de la 4ª
  comprobación): no sube nada al vivo si hay una publicada. Es el que de verdad
  lo impide, pase lo que pase en los otros dos.
- **`aprobar-novedad.py`** se niega a aprobarla, y el trabajo de GitHub la
  salta y sigue con las demás.
- **El Puesto de mando** no las enseña entre las que se pueden aprobar: salen
  en una línea aparte, «guardadas para su versión».

**Cómo se probó.** El guion, contra la cola tal como estaba (se niega y nombra
las dos) y contra el arreglo (pasa); aprobar la 1.0 a mano sale rechazado. En
vivo se comprobó que las dos seguían en borrador antes de tocar nada.

### 0.7.194 · 3 oct 2026

**Cambiar de mundo es una sola pieza, y el reinicio del APK va dentro, con su
aviso.** Eduardo: en el teléfono, elegir un mundo acababa en una ventana aparte
(«Norata necesita reiniciarse», diez segundos) y otra carga entera; «no
debería pedirlo después, debería hacerlo durante esa misma animación». Se
trabajó en el boceto de las cargas hasta que lo aprobó.

- **Antes de recargar** (`cambiarDeMundo`, `js/10i-apariencia.js`): el logo
  llega con el zoom al revés en el mundo que se deja, se apaga el texto y el
  mundo nuevo se pone detrás, con los tonos de la carga fijados a mano para
  que no salte de color ahí.
- **Después de recargar** (`cargaMundo`, `js/10c-portada.js`): el dibujo de
  «Cambiar de cuenta» —aro de 2,6 s, color fundiéndose— con la ruleta girando
  de un mundo al otro. En la web, «Listo» y el zoom.
- **En el APK, si el icono cambia**: bajo el nombre sale «Norata se va a
  reiniciar para aplicar los ajustes finales» y «Se reinicia en 4, 3, 2, 1»,
  con el aro vaciándose. Al llegar a cero la app se reinicia. El aviso lo
  pidió Eduardo al ver la primera versión, que reiniciaba callada: «no le
  explica por qué demonios se reinició la app».
- **Al volver**, la carga nace con el logo quieto y sin texto, en los tonos
  del mundo (`norata-renacido`, en `localStorage`), y entra con el zoom a los
  0,9 s en vez de a los 3.
- **Lo de antes sigue** para Arcade, la paleta y la conciliación del
  arranque: `recargarApp` y, si cambia el icono, `avisarRenacer`.

**Sin probar en el teléfono.** En local se midió la secuencia entera con un
complemento de mentira. **Y falta lo nativo**: durante el reinicio la pantalla
de arranque de Android pinta solo el color del mundo, sin logo; que pinte la
marca en su sitio pide tocar el instalador y un APK nuevo.

### 0.7.193 · 3 oct 2026

**El cobro tiene historia: las ventas por fecha.** El servidor solo sabía cómo
está cada suscripción AHORA; no se podía saber cuánto entró en un mes, ni
cuánto fue Fundador y cuánto suscripción, ni cuánto se devolvió. Lo pidió
Eduardo al rehacer el panel.

**El libro de pagos** (`pagos`, en `supabase/planes.sql`): una fila por cobro y
una por cargo devuelto, escritas por la función `cobro` con cada aviso de
Stripe. Tres decisiones que no se deshacen sin saber por qué están:

- **Apuntar un pago nunca puede tumbar un aviso.** Lo que importa de `cobro` es
  que quien pagó tenga su plan. El apunte va en su propio `try`, no lanza, y si
  la tabla no existe o la base no contesta deja una línea en el registro y ya.
- **Sin dueño.** No guarda de quién fue: para dibujar las ventas no hace falta.
- **El id es el del objeto de Stripe**, así que un aviso repetido reescribe la
  misma fila. En una devolución, el importe es lo devuelto en total de ese
  cargo: dos reembolsos parciales son una fila que crece.

Mensual o anual se decide por lo que dura el periodo de la factura, no por el
precio: dónde vive el intervalo ha cambiado entre versiones de la API de
Stripe, y el periodo no.

**En Números → Cobro**: los periodos de 15, 30, 60, 90 y 180 días, dos fechas a
gusto, lo que entró, suscripciones contra Fundador —lo que se repite y lo que
entra una vez—, lo devuelto y lo que queda, y una gráfica con las tres líneas.
`metricas()` manda la historia entera sumada por día y el panel recorta: cambiar
de periodo no vuelve a preguntar. Pasado de 200 días va semana a semana.

**El libro empieza vacío**: lo cobrado antes de pegar el SQL no está, y la sala
lo dice con la fecha del primer apunte. Traerlo de Stripe es otra tanda.

**Trae SQL**, en «Pendiente de pegar». La función `cobro` ya está desplegada
(3 oct 2026): sin firma sigue contestando 400, que es lo que hacía.

**Cómo se probó.** La sala, con un libro imitado: los cinco periodos, las
fechas a gusto, el libro vacío y el servidor sin la tabla; las sumas se
contaron a mano. La función se comprobó de sintaxis y de que arranca. **Un
cobro de verdad no ha pasado por aquí, y el SQL no se probó contra una base.**

### 0.7.192.1 · 3 oct 2026

**La cola dice qué la detiene.** Eduardo vio seis cambios parados con el grifo
abierto y preguntó por qué: era el primero, que traía SQL, y los de detrás
esperaban por el orden. La sala no lo decía. Ahora, con el grifo abierto, un
aviso arriba de la cola nombra el cambio que la tiene parada y el motivo, ese
cambio dice «Detiene la cola» y los demás «Espera al de arriba». La tarjeta del
grifo avisa de lo mismo de antemano. Con el grifo cerrado no sale nada de esto:
ahí todo espera, y no hay un culpable.

### 0.7.192 · 3 oct 2026

**«Aprobar todas», en Novedades por aprobar.** Lo pidió Eduardo: aprobarlas una
por una eran tantas ventanas como novedades. El botón sale cuando hay más de
una, y su ventana enseña la lista entera antes de darle —cuáles se anuncian,
cuáles no, y cuáles se anunciarían sin imágenes—, porque aprobar es anunciar y
aquí no se abre la ficha de cada una.

**Viajan juntas, en una corrida y un solo commit** (`novedades-aprobar.yml`
acepta varias, separadas por comas). Mandarlas como corridas sueltas no sirve:
de las que esperan turno en la misma fila, GitHub solo conserva la última, y
las de en medio se perderían sin avisar.

**Cómo se probó.** La ventana y lo que manda, con el servidor imitado. El
trabajo de GitHub con varias no se ha corrido: la primera vez que se use.

### 0.7.191.2 · 3 oct 2026

**Un punto sin imagen que va antes de la primera imagen se queda encima de la
rejilla.** La 0.7.191 mandaba todos los puntos sueltos debajo, y con eso la
tarjeta de Cyberpunk —la referencia de Eduardo para el acomodo— perdía su
punto de arriba. En el sitio (`cuerpo()`) y en la app (`novedadCuerpoHTML`).

### 0.7.191.1 · 3 oct 2026

**En la app, el gráfico de una novedad es una pieza más de la rejilla.** La
referencia de Eduardo para el acomodo es la tarjeta de Cyberpunk del sitio: la
captura a un lado y el gráfico al otro; «las portadas no cuentan para estas
sumatorias». En la app el gráfico se dibuja en vez de ser una imagen, y la
0.7.191 lo dejó fuera de la rejilla, con la captura sola a todo lo ancho. Ahora
los bloques que comparten punto van en una celda, con su pie
(`.nov-pieza-graf`), y el punto de un gráfico tampoco se escribe. Es un 4º:
pule lo que trajo la 0.7.191. Medido a 1440: Cyberpunk, dos piezas en una
fila; las paletas, cuatro en dos. La celda del gráfico sale más alta que la de
la captura; el pie de cada una queda pegado a lo suyo.

### 0.7.191 · 3 oct 2026

**Las imágenes de una novedad van en una sola rejilla, de dos en dos, y el
punto que acompañaban ya no se escribe.** Eduardo, con el sitio recién
publicado: «se rompieron las tarjetas, dan información repetida. El texto con
bolita se tendría que ir… y en PC tienen que salir sí o sí de 2 en dos… cuando
sean número impar busca otra solución, como una imagen extra». El pie de la
0.7.185 decía lo mismo que el punto de debajo, y como cada punto abría su
tramo con una sola imagen, salían de una en una a todo lo ancho.

- **Sitio** (`cuerpo()` del exportador): una rejilla con todas, con las
  columnas en línea para no depender de volver a pegar el componente; los
  puntos sin imagen van debajo. **Con un número impar, el exportador avisa.**
- **App** (`novedadCuerpoHTML`): lo mismo; aquí el gráfico se dibuja y no
  cuenta como imagen, así que con impar la última ocupa la fila.
- **El Pomodoro** llevaba tres: se le sumó el aviso en pausa.

Medido en la app a 1440: dos columnas de 320 px, cuatro imágenes en dos filas.

**El commit 123c570 salió con el número mal** («0.7.189», por debajo de la
0.7.190 que ya estaba en `main`): el guion leyó la versión, pero el texto que
escribía llevaba el número fijo. Este lo corrige; aquel no llegó a publicarse.

### 0.7.190 · 3 oct 2026

**El buzón ya puede contestar.** Un reporte era un buzón de ida: se mandaba y no
volvía nada. Ahora Eduardo escribe una respuesta en el Puesto de mando y quien
lo mandó la lee en la app, en «Lo que me contaste».

**Los reportes dejan de ser anónimos del todo, y lo decidió Eduardo.** Para
contestarle a alguien hay que saber de quién fue: lo que escribe una persona
con su sesión iniciada se manda ahora CON esa sesión, y el servidor apunta de
quién es en una tabla aparte (`reportes_de`). Tres límites, a propósito:

- **El panel no enseña quién fue.** Solo cuántas cuentas hay detrás, para saber
  si la respuesta le va a llegar a alguien.
- **Los avisos automáticos y lo que se manda sin sesión siguen anónimos.** Si
  la sesión falla al mandar, el reporte sale igual sin ella.
- **Cada quien lee solo lo suyo**: `mis_reportes()` no acepta argumentos. Al
  borrar una cuenta, sus ligas se van con ella.

**En el panel**, en el detalle de un reporte: el campo de la respuesta con su
botón de enviar —no se guarda al salir del campo, como la nota: esto le llega a
otra persona—, y cuándo se envió. Si no hay cuenta detrás, lo dice en vez de
dejar escribir una respuesta que nadie va a leer.

**En la app, apagado para todos** (`?contaste=1`): un enlace en el cuadro de
reportar que abre la lista de lo contado, con su estado y la respuesta, y un
aviso al abrir cuando hay una sin leer. **Va detrás del parámetro porque sus
textos no los ha revisado Eduardo.** Para sacarlo: `contasteOn()` devuelve
`true` a secas, se borra la fila `contaste` de `DN_PRUEBAS`, y se le escribe su
novedad.

**Trae SQL** (`supabase/administracion.sql`, en «Pendiente de pegar»). Todo
funciona sin él: el panel no enseña el campo y la app no enseña nada.

**Cómo se probó.** El panel y la ventana, con el servidor imitado: enviar,
cambiar una respuesta, el reporte sin cuenta, la lista con y sin respuesta, y
que se den por leídas al abrir. **El SQL no se probó contra una base de
verdad**: aquí no hay Postgres.
### 0.7.189.1 · 3 oct 2026

**Con un dispositivo rezagado se queda la cuenta, entera y sin preguntar.**
La 0.7.189 juntaba los dos lados con la cuenta de base. Eduardo pidió primero
que preguntara con cuál quedarse; se construyó el cuadro —dos versiones lado a
lado y tres salidas— y al verlo lo descartó: «casi nadie va a elegir volver…
mejor mátalo y que siempre siga estando la versión más reciente». **No volver
a proponer la pregunta.**

Así que cuando este dispositivo lleva más de tres días sin hablar con la
cuenta y la cuenta cambió (`rezagado && visto` en `syncOnce`), ya no hay
fusión: se aparta lo de aquí en una copia «previo» —sigue en Ajustes, por si
había algo sin subir— y se adopta la cuenta, por el mismo camino que cuando
no hay nada pendiente. Con eso sobran `sinLoYaBorrado` y `nacioEn`, que se
quitan: sin fusión no hay nada borrado que pueda volver.

**El coste, y se acepta:** lo hecho sin conexión en un dispositivo durante
más de tres días, si mientras tanto la cuenta se usó desde otro, ya no se
suma solo; queda en la copia. Entre dispositivos al día todo sigue igual.

Sin fecha de última sincronía —un dispositivo que vuelve a ENTRAR y no la
traía— se sigue juntando con la cuenta de base, como en la 0.7.189.

**Medido** con el navegador sembrado de la 0.7.189: queda en pantalla lo de
la cuenta y nada más, no se sube nada, y la copia guarda las tres habilidades
de este lado. Un dispositivo al día sigue fusionando.

### 0.7.189 · 3 oct 2026

**Un dispositivo rezagado ya no pisa la cuenta.** Eduardo abrió su cuenta en
otro navegador de la misma computadora, uno con semanas sin usarse, y lo viejo
de ahí —el apodo «Galleta Oreo», los ajustes, las habilidades de entonces—
acabó encima de la cuenta. Es pérdida de datos, y por eso va sola y urgente.

**La causa.** La fusión elige qué lado es la BASE —de dónde salen `settings`,
`ui` y los campos sueltos— comparando la fecha de la cuenta contra
`sync.dirtyAt`. Y `dirtyAt` lo sellaba cualquier `save()`, también los que la
app hace sola: si la primera sincronía del arranque falla (sin red, sesión
caducada, la app aún sin actualizar y por eso con un formato más viejo),
`applyDecay()` corre igual, guarda, y deja `dirtyAt` en la hora de ahora. En
la siguiente sincronía el navegador viejo pasaba por ser el más reciente.
Reproducido en local con un almacén de mentira: la versión publicada devolvía
el nombre viejo, los ajustes viejos y una habilidad que la cuenta ya no tenía.

**Lo que cambia** (`js/10-sincronia.js`, nota larga junto a `SYNC_REZAGO`):

- **`dirtyAt` solo avanza si alguien tocó la pantalla** en los últimos veinte
  segundos (`syncGestoAt`; los oyentes viven en `js/11-arranque.js`, porque
  la puerta también carga la sincronía y ahí nada corre al cargarse).
- **Un rezagado no puede ser la base**: si la cuenta se movió más de tres días
  después de la última vez que este dispositivo habló con ella —o si no se
  sabe cuándo fue—, manda la cuenta. El progreso del rezagado se suma igual.
- **Lo que la cuenta ya borró no vuelve** (`sinLoYaBorrado`): lo que nació
  antes de la última sincronía de este dispositivo y ya no está en la cuenta,
  se borró desde otro lado. La fecha sale del id. Solo para un rezagado, y lo
  quitado queda en la copia «previo». La marca nueva es `sync.baseAt`, con el
  reloj de aquí; se suelta al importar un respaldo, al restaurar una copia y
  al entrar otra cuenta.
- **Cuando sí manda lo de aquí, se aparta lo de la cuenta** (copia «remoto»).
  Antes solo se guardaba el lado de este dispositivo, o sea el que ganaba.
- **El perfil se pone al día al renovar la sesión** (`sbRenovar`): venía en la
  respuesta y se tiraba, así que el navegador viejo seguía con el apodo de
  entonces, y guardar ahí el color habría devuelto el nombre viejo.

**Medido**, sobre un navegador sembrado con treinta días de rezago: antes
quedaba «Nombre viejo», género de antes y la habilidad borrada de vuelta;
ahora queda el nombre y los ajustes de la cuenta, la borrada no vuelve, lo
creado aquí sin subir se conserva y el XP de los dos lados se suma (80). Y el
caso normal no cambia: un dispositivo al día que edita después sigue mandando.

**Lo que no arregla:** lo que ya se mezcló en una cuenta no se desmezcla solo.
Y un dispositivo que hoy ya está rezagado y vuelve a ENTRAR (no solo abrir)
llega sin fecha de última sincronía: manda la cuenta, pero sus cosas viejas
sin lápida se suman una vez.

### 0.7.188 · 3 oct 2026

**La ventana de Novedades, el doble de ancha en la computadora, con su letrero
en verde Norata; y las destacadas, con etiqueta.** Número propio y no la 0.7.187, que otra sesión cogió a la vez. Tres cosas de Eduardo sobre
capturas de Averno:

- **El letrero** —la estrella y «Novedades de Norata»— va en `--casa-menta` en
  todos los temas: salía en el rojo del mundo, y ahí habla Norata.
- **La ventana** medía los 460 px de todo cuadro, «dimensiones de móvil en
  PC»: desde 900 px de pantalla mide 920 (`.modal-card.novedades`).
- **«Destacada»**, con su estrella, montada sobre el marco de cada expansión
  de la lista, cerca de la esquina de arriba a la izquierda (`.nov-sello`): el
  marco solo no decía nada. Marco y etiqueta en verde Norata y en `--sans`.

Medido en Averno, Cyberpunk y la casa: letrero `rgb(95, 224, 176)`, ventana de
920 px sin desbordar, y la etiqueta de −10 a 12 px sobre el borde.
### 0.7.187.2 · 3 oct 2026

**El grifo dice que está cambiando, y el ensayo sale del panel.**

- **Un candado tapa la tarjeta mientras el grifo cambia.** Abrir o cerrar tarda
  un segundo o dos —pasa por Supabase y, al abrir, por GitHub—, y en ese rato
  la tarjeta se quedaba igual y de golpe cambiaba: parecía que el toque no
  había hecho nada. Ahora la tarjeta entera lo dice, «Abriendo el grifo…» o
  «Cerrando el grifo…», con el arco del candado moviéndose. Va dibujado en dos
  piezas para que el arco se mueva solo, y es macizo: lo de debajo es el estado
  viejo.
- **«Solo ensayar» se quitó.** Eduardo lo probó y preguntó qué lógica tenía:
  preparaba el regreso sin publicar, y a él solo le devolvía un «Terminó bien».
  Servía para comprobar el mecanismo, no para decidir nada, y de paso le cerró
  el grifo (corregido en la función el mismo día). El trabajo de GitHub
  conserva la opción; el panel ya no la ofrece.

### 0.7.187.1 · 3 oct 2026

**El botón «Cierre de emergencia» lleva marco coral y crece un poco al pasarle
el cursor.** Lo pidió Eduardo: un marco fino (1,5 px) y un 5 % de agrandamiento.
La transición va declarada aparte, porque el Puesto de mando las apaga todas
para que ningún mundo le cuele las suyas.

### 0.7.187 · 3 oct 2026

**Dos retoques del regreso de emergencia (0.7.184).** Lleva número de 3º y no
el 0.7.184.1 que le tocaría: cuando se hizo ya estaba publicada la 0.7.186, y
un número no puede bajar (ver «El 4º es del tema de su 3º»).

- **«De paso».** Una versión que otra reemplazó antes de sus 24 horas se
  quedaba «en vigilancia» para siempre, porque ya no las iba a cumplir. Lo vio
  Eduardo. Ahora la vigilancia es solo de la que está en vivo, y la otra queda
  «De paso», que es definitivo: no le dio tiempo de probarse, así que no cuenta
  como sana para el regreso automático, pero se puede elegir a mano.
- **El botón «Cierre de emergencia» vuelve a ser macizo.** El tenue coral se
  transparentaba sobre las rayas del grifo abierto, y el botón parecía salir
  por detrás de la animación; ya le había pasado una vez en el boceto. El mismo
  tono, puesto sobre la tarjeta.

### 0.7.186 · 3 oct 2026

**Ajustes → Novedades enseña solo lo publicado, siempre, también con la prueba
puesta.** Eduardo vio ahí «Por aprobar» (la 1.0, la beta, la 0.7.185 y la
0.7.181) y lo pidió urgente: «revisa que en Novedades nunca jamás salga lo que
está por aprobar». No era la lista de todos: era su pestaña con
`?novedades=borrador`, que se enciende desde el Laboratorio y dura lo que la
pestaña, así que se olvida puesta. Ahora esa prueba ya no cambia la lista
(`renderPanelNovedades`): solo deja los botones de la ventana y de los dos
anuncios de hito. Lo por aprobar se revisa en el Puesto de mando → Subidas.
Comprobado con la prueba puesta: cero «Por aprobar», las tres publicadas.

### 0.7.185 · 3 oct 2026

**Cada imagen de Novedades lleva su pie, y las de claro contra oscuro dicen
cuál es cuál.** Eduardo, sobre las imágenes del changelog: «coloca siempre uno
en cada imagen que sea alusivo al contenido de la imagen para entenderlo
mejor», centrado; y en las partidas en diagonal, dos cápsulas abajo, «Modo
claro» con el sol y «Modo oscuro» con la luna, los iconos del selector de
Aspecto. Todas las cápsulas, también las de las tiras, más arriba (52 px).

- **El pie (`pie`, con su `en.pie`)** va en cada imagen y en cada lámina de
  gráficos del sitio; dice qué se VE, y el punto del texto sigue diciendo qué
  cambió. En la app, `novedadCuerpoHTML` (`.nov-pieza`, `.nov-leyenda`); en
  el sitio, `figura()` del exportador, con el estilo en línea para que salga
  bien antes de volver a pegar `TarjetaNovedad` en Framer.
- **La imagen por idioma (`en.src`).** El texto de las cápsulas está dentro
  de la imagen, así que la ficha en inglés lleva la suya (`-en.jpg`). El sitio
  todavía no cambia de idioma; la app sí.
- **Las ya publicadas se rehicieron con `-v2`**, nunca encima: Cyberpunk, las
  paletas y los ambientes. `herramientas/capturas/diagonal.mjs` sustituye a
  `partir.py`, que no rotulaba, y `jpg.py` las deja por debajo de 150 KB.
- **El Pomodoro (0.7.163) sale publicado**, con su banner y una imagen por
  punto, sacadas de la lámina «Avisos de Norata». Lo aprobó Eduardo en la
  conversación («súbelo al live»), no desde el panel.

### 0.7.184 · 2 oct 2026

**El cierre de emergencia ya regresa a una versión sana.** Era la pieza que le
faltaba a la barrera: cerrar el grifo para lo que viene no quita lo que ya está
publicado. Número propio y no un 4º de la 0.7.173: la app (el Puesto de mando)
hace algo que no hacía.

**Cómo funciona** (`.github/workflows/regreso.yml`). Publica otra vez el
contenido de una versión anterior con un número NUEVO —un cuarto tramo encima
de la mala, saltando los que `main` o un paquete ya usaron—, porque una app solo
se actualiza hacia delante. `vivo` recibe un commit encima, siempre hacia
delante, y `main` lo recibe con una fusión `-s ours` que no cambia su contenido:
lo malo sigue ahí, esperando su arreglo, y solo se le añade la entrada de este
documento para que la próxima sesión vea el número cogido. No se regresan los
trabajos de GitHub, los hooks, el SQL, las herramientas ni los documentos:
regresar la barrera junto con la app sería desmontar la red justo cuando se usa.
**Se niega si cambió el formato de los datos** (`SCHEMA`): una app vieja que
abre datos de una más nueva no arranca.

**El grifo se cierra antes**, en la misma orden: con él abierto, lo malo de
`main` volvería a salir solo en la siguiente subida.

**La barrera ganó una comprobación, la del número**: lo que se sube no puede
tener un número menor que el que está en vivo, ni cambiar un archivo de la app
con el mismo número. Las dos cosas dejaban dispositivos sin recibir nada, y la
primera es justo lo que pasa en `main` después de un regreso.

**En la sala de Subidas.** «Lo que estuvo en vivo»: las últimas versiones
publicadas, cada una sana, en vigilancia o con problemas, y «Regresar aquí». El
botón del grifo abierto pasa a ser «Cierre de emergencia», que ofrece solo
cerrar o cerrar y regresar a la última sana. Y «Solo ensayar» prepara el regreso
sin publicar nada. **Sana** es 24 horas o más en vivo sin errores nuevos ni
fallos abiertos; el «abierta por diez dispositivos» del boceto se cayó, porque
los números dicen en qué versión está HOY cada persona, no por cuáles pasó. El
historial sale de los paquetes de Android: hay uno por cada vez que algo llega
a `vivo`.

**Y un arreglo de paso:** las fechas que vienen de GitHub (la cola, las
corridas, lo que está en vivo) se recortaban en UTC y de noche salían un día
adelantadas.

**Cómo se probó.** La sala con la función imitada, en PC y a 375 px: la salud
de cada versión con errores repetidos de antes y nuevos, las dos ventanas y lo
que manda cada botón. El paso del regreso se corrió entero en una copia del
repositorio contra el `vivo` real: preparó la 0.7.183.1 con el contenido de la
0.7.182, tocó solo archivos de la app, y la fusión dejó `main` igual salvo la
entrada. La comprobación del número, con cuatro pares de commits reales. **El
regreso de verdad no se ha corrido**: la primera vez conviene «Solo ensayar».

### 0.7.183 · 2 oct 2026

**Aprobar una novedad es un clic en el Puesto de mando, y desde ahí sale
sola.** Eduardo: «quiero que esté todo full automatizado, la orden se da a
partir de que doy el visto bueno en el Puesto de mando». Hasta aquí aprobar
era pedírselo a una sesión, y la aprobación no llegaba a los dispositivos
hasta la siguiente versión.

- **El botón.** En Subidas, cada novedad por aprobar tiene «Aprobar y
  publicar», con una ventana que dice antes dónde se anunciará y si hay algo
  en la cola por delante.
- **La cadena.** El panel → la función `barrera` (acción `aprobar`, comprueba
  que es administrador) → `.github/workflows/novedades-aprobar.yml`, que cambia
  el estado con `herramientas/aprobar-novedad.py`, rehace el CSV y lo sube a
  `main`. Si nada espera delante en la cola, o el grifo está abierto, dispara
  la barrera y sale al vivo; si hay cambios sin aprobar delante, espera con
  ellos: una novedad no puede adelantar a su propio código.
- **Sin esperar versión.** La app pide las novedades al sitio al abrir
  (`novedadesDeLaRed`), con cuatro segundos de plazo, y si no hay red usa su
  copia. El service worker deja pasar esa petición sin guardarla (`?red=`), y
  la CSP admite `connect-src https://mi.norata.app` para la app de Android.

**Lo que no es automático todavía:** el último paso del sitio. La hoja de
Google baja el CSV cada hora, pero Framer necesita un clic en Sync y publicar.
Quitarlo pide la llave de la API de Framer.

**Medido:** la app lee de la red y, cortando la red, cae a su copia;
`aprobar-novedad.py` cambia solo el estado y rehace el CSV. **Sin probar de
punta a punta:** el trabajo de GitHub y la función solo corren de verdad
cuando Eduardo apruebe la primera.

### 0.7.182 · 2 oct 2026

**Las imágenes de Novedades salen también en la app de Android.** Eduardo
preguntó si en Novedades se ven imágenes: en la web sí, en el APK no. El
paquete lleva el JSON de las novedades pero no la carpeta de sus imágenes, y
cada imagen se quitaba sola al no encontrarse.

Ahora, dentro del APK, una imagen de novedad se pide a mi.norata.app
(`novedadImgSrc`, js/10l-novedades.js). Con red sale; sin red se quita sola,
como antes. En la web nada cambia. La CSP de `index.html` admite por eso
imágenes de mi.norata.app: es nuestro propio sitio. Vale también para las
fichas del Puesto de mando.

**Medido:** simulando el APK en el navegador, las direcciones pasan a
mi.norata.app y las imágenes cargan con la CSP nueva. **Sin probar en el
teléfono**: hace falta que el APK tome esta versión.

### 0.7.181 · 2 oct 2026

**Un servidor lento ya no atasca la carga ni le quita el plan a nadie, y
«Actualizar» no deja un «Reiniciando…» suelto detrás.** Eduardo, en el APK:
cambió de tema, la carga se quedó girando («solo salió el isologo, el aro y el
texto»), y con la cuenta Fundador la app le pedía pagar los mundos — todo
mientras decía «Sincronizando…». Y aparte: después de la animación de
Actualizar le salía la ventana de reiniciar, y pidió que fuera todo una pieza.

- **La sincronía del arranque tiene tope** (`js/11-arranque.js`): se esperaba
  sin límite. Ahora 5 s; después se entra con lo del dispositivo y lo que baje
  repinta solo (`adoptRemote`). Si llega tarde, también se mira entonces si el
  tema de la cuenta es el puesto (`conciliarAspecto`).
- **El plan se pide al empezar**, no detrás de la sincronía: su primera línea
  pone la copia guardada, y eso tiene que pasar antes de cualquier espera.
  Por eso Fundador veía candados: la copia no se ponía hasta que la sincronía
  terminaba.
- **«Reiniciando…» después de actualizar era un icono pendiente**: el aviso
  del icono espera a que se quite la carga, se rendía a los 20 s sin decir
  nada y el pedido salía en la apertura siguiente. Ahora espera hasta dos
  minutos, y si al pulsar «Actualizar» hay un icono pendiente, se hace dentro
  de la actualización: la versión nueva queda puesta para el arranque
  (`act.next`) y la app se reinicia una sola vez, ya con su icono.

**Sin probar** en el teléfono ni con un servidor lento de verdad: en local,
con la sincronía colgada a mano.

### 0.7.180 · 2 oct 2026

**Novedades anuncia lo mismo que el changelog del sitio, y lo enseña igual.**
Eduardo: «depura Novedades, tiene demasiadas notas innecesarias, aplica las
mismas reglas que usas para presentar las del changelog».

- **Qué se anuncia.** Solo lo destacado: expansiones y nuevas etapas, o lo
  que lleve `"sitio": true` (`novedadDestacada`, js/10l-novedades.js, que dice
  lo mismo que `va_al_sitio` del exportador). Vale para la lista de Ajustes y
  para la ventana que sale al abrir. Medido: de 10 publicadas quedan 2, las
  mismas dos que tiene el sitio. Las mejoras y los arreglos siguen en la app;
  solo no llevan nota, y al cambiar de versión sale el aviso chico con el
  número.
- **Cómo se enseña.** Las imágenes de acompañamiento y cada bloque de gráfico
  van con su punto (`tras`), arriba, y el punto debajo de pie, como en la
  tarjeta del sitio (`novedadCuerpoHTML`). La imagen de arriba no se repite.
  Antes la app no enseñaba las `imagenes` y ponía el gráfico entero al final.

Con `?novedades=borrador` se ven todas, también las que no se anuncian. En el
Puesto de mando, cada ficha dice si se anunciará al aprobarla.

No lleva novedad: una mejora, por esta misma regla, no se anuncia.

### 0.7.179 · 2 oct 2026

**Lo que está por aprobar ya no sale en Ajustes → Novedades, y la etiqueta
dice «Por aprobar».** Eduardo, al ver «Borrador» en las novedades: «suena a
que no debiera estar y solo es una prueba de diseño, no de que ese parche sí
sea legítimo». Y después: «en las Novedades que ven los usuarios no tiene
sentido que salga algo así ahí, entonces corrige cómo se publican las cosas».

Eran dos fallos distintos:

- **La palabra.** «Borrador» se leía como que el parche era de mentira. Lo que
  espera es el TEXTO que lo anuncia; el cambio ya está en vivo. Ahora dice
  «Por aprobar», en la app y en el Puesto de mando, que además lo explica.
- **El sitio donde salía.** Desde la 0.7.155 el panel de Ajustes enseñaba los
  borradores a cualquiera (`NOVEDADES_BORRADORES_A_LA_VISTA`), apuntado para
  apagarse antes de la beta. Se quitó entero, no se puso en `false`: Eduardo
  ya no lo necesita, porque los revisa en el Puesto de mando → Subidas
  (0.7.178). Con eso, **lo que está por aprobar no sale en ningún sitio que
  vea un usuario**: ni en la ventana, ni en Ajustes, ni en el changelog.

`?novedades=borrador` sigue valiendo para probar, solo en esa pestaña.

No lleva novedad. **Medido:** sin el parámetro, la lista de Ajustes trae solo
las publicadas; con él, vuelven las demás con la etiqueta nueva. Se cierra
con esto el pendiente «Apagar los borradores a la vista antes de la beta».

### 0.7.178 · 2 oct 2026

**En el Puesto de mando, cada novedad por aprobar se abre entera.** Eduardo
preguntó dónde encontrar una ficha en borrador y pidió tenerla ahí, «con su
imagen y todo», porque es donde revisa los parches. Venía de otra pregunta:
si habría un momento en que él revisara los textos antes de que salieran.

En Subidas → Novedades por aprobar, cada fila tiene ahora «Ver la ficha» y
«Verla en su ventana». La ficha enseña sus imágenes y, debajo, **cada texto en
español y en inglés, renglón contra renglón**: título, resumen, puntos, los
textos de dentro de cada gráfico, los retoques y el pie de cada imagen. Lo que
falta en inglés se marca en oro, porque la app lo sustituye por el español sin
avisar. Dice además si esa ficha irá al changelog del sitio o solo a la app.

El gráfico va en texto y no dibujado: ahí se revisan las palabras, y el dibujo
se ve tal cual con «Verla en su ventana», que abre la ventana de verdad (o la
escena, si es una nueva etapa). Nada usa una clase de la app, como todo lo de
esa capa.

No lleva novedad: solo lo ve quien administra. **Medido** en computadora, de
noche y de día: 13 borradores con sus dos botones, la ficha de la 0.7.147 —la
más larga— sin nada fuera de su caja. **Sin medir:** en teléfono, y con un
mundo puesto.

### 0.7.177 · 2 oct 2026

**Pasar de noche a día se atenúa, en cualquier mundo.** Eduardo: «una
animación de atenuación cuando se cambia del modo claro al oscuro y viceversa
en cualquier mundo, para que no sea un flashazo».

- **Se funden dos fotos, no las propiedades** (`ponerTema`, `js/01-base.js`):
  el navegador retrata la página, el modo cambia de golpe como siempre
  (`ponerTemaYa`) y la foto vieja se funde con la página nueva en 0,45 s
  (`document.startViewTransition`). Una transición de CSS aquí no se puede:
  es la trampa de las variables que se quedan congeladas. Y por ser fotos,
  no depende de qué variables declare cada mundo.
- **Respaldo** donde el navegador no sabe: un velo con el fondo de antes que
  se retira en el mismo tiempo.
- **No se atenúa** con «menos movimiento», con la pestaña en segundo plano,
  detrás de una carga (el cambio ya va tapado) ni si el modo no cambia.

### 0.7.176 · 2 oct 2026

**El logo ya no parpadea al cruzar la recarga de «Actualizar» y «Cambiar de
cuenta».** Eduardo: «hay unos ligeros parpadeos, muy pequeños, donde por
microsegundos desaparece el texto y el anillo con el logo. En el APK de móvil
es más frecuente».

**La causa.** Las dos cargas cruzan una recarga con la marca puesta. La página
que entra esconde el `body` entero hasta que cargan la hoja y las letras del
mundo (el velo de «Ni un cuadro con otro mundo»), y la carga vive dentro: en
ese rato solo había color liso, y la marca desaparecía y volvía. En el
teléfono ese rato es más largo, y por eso se nota más.

- **La marca se pinta desde el primer cuadro** con unas pocas reglas dentro
  del propio velo (script de arriba de `index.html`): mismo sitio, mismo
  tamaño y los tonos que traía la carga anterior, que deja apuntados
  `cargaDespedir` (`norata-carga-tonos`). No espera a ninguna hoja.
- **El texto ya no cruza.** Necesita su letra, y pintarlo antes con una de
  respaldo sería un cuadro con una letra ajena. La página anterior lo apaga
  con un fundido de 0,2 s antes de recargar y al otro lado nace apagado: el
  letrero entra a su hora, como siempre. Se fue `cargaMsgSeVa`, que ya no usa
  nadie.

**Medido:** la marca con solo las reglas del velo cae en el mismo sitio que
con la hoja entera. **Lo que no arregla:** en el APK, entre un paquete y el
siguiente el sistema puede enseñar un instante el fondo nativo; eso es del
APK, y sigue al tema solo con el APK nuevo (0.7.166). Y la PRIMERA
actualización a esta versión todavía cruza con el código viejo.

### 0.7.175 · 2 oct 2026

**El changelog del sitio sale de las mismas fichas que la app, con su tarjeta,
sus imágenes y sus gráficos; y el gráfico de una novedad se rehízo en los dos
sitios.** Es la tanda entera del changelog de norata.framer.website, que se
trabajó con Eduardo en una sola conversación y no llegó a publicarse por
partes: por eso es una línea.

**La cadena.** `novedades.json` → `novedades/framer.csv` (lo rehace el
`pre-commit` cuando entra el JSON y lo vigila `novedades-framer.yml`) →
mi.norata.app → la hoja de Google «Norata · Novedades»
(`herramientas/novedades-hoja.gs`, cada hora) → el plugin Google Sheets de
Framer. Al sitio solo va lo destacado —expansiones y nuevas etapas, o lo que
lleve `"sitio": true`—, porque Framer admite mil filas por colección.

**La tarjeta del sitio es un componente de código**, `TarjetaNovedad` (copia
en `herramientas/framer/`). Eduardo la paró tres veces y de ahí salió: banner
arriba pegado a los cantos, como un parche de Steam; la cápsula de la clase
con su color; las imágenes ENTRE el texto, todas del mismo tamaño y con zoom
al tocarlas; y «Retoques» con su raya y su rótulo. Con capas de Framer no
salía ninguna de las cuatro.

**Las imágenes.** La de acompañamiento ya no repite la del banner: es la misma
pantalla partida en diagonal, de día y de noche (`herramientas/capturas/`), o
varias apariencias en tiras cuando lo que se cuenta son ambientes. Y cada cosa
que el texto menciona lleva su imagen al lado: las fichas ganan `banner`,
`imagenes` y `tras`.

**El gráfico, en el sitio y en la app.** Eduardo: «no tiene la identidad
visual de Norata clásico», las paletas sin esquinas redondas y sin decir en
qué nivel se gana cada una, los números sin un texto que dijera qué contaban,
y la pastilla «+4» de más. Y al aprobarlo: «que a futuro sea siempre este
estilo de diseño». Quedó en renglones: el número con lo que cuenta al lado y
su explicación debajo (`detalle`), cada paleta con cuándo se tiene (`nota`,
`candado`), y el antes y ahora con casillas, sus dos números rotulados y qué
fue lo que llegó. El SVG del sitio lleva Outfit incrustada y la huella de su
contenido en el nombre; la app dibuja lo mismo con sus tonos
(`novedadBloqueHTML`).

**«Hito» se llama «Nueva etapa» y va en morado** (`--casa-lila`), en la app y
en el sitio: es la única excepción a «el lila es de Fundador», y Eduardo la
confirmó porque sale dos veces en la vida de la app.

**Preparado para la sala Subidas:** una ficha puede llevar `id` (por él la
reconocen la app y Framer), y el estado `aprobado` entre borrador y publicado.

**Medido:** la tarjeta, en la vista previa de Framer a 1200, 810 y 390 px, con
el zoom abriendo; el gráfico de la app, de noche y de día, sin nada que se
salga de su caja en 400 px. **Sin medir:** el gráfico de la app con un mundo
puesto, y la ventana de la 0.7.147 en teléfono, que ahora trae cuatro bloques
y es larga.

### 0.7.174 · 2 oct 2026

**Cambiar de cuenta tiene su propia carga, y entra ya en el tema de la otra.**
Eduardo, sobre el boceto: «crea una animación así de Actualizar con lo
aprendido, pero para los cambios de sesión de cuenta… debe precargar el
tema/mundo de esa cuenta… el cambio de color se debe presentar mientras se
carga la animación de rueda». La aprobó («está perfecta») y pidió que funcione
fluida y sin errores, purgando lo que estorbe.

**Lo que se ve.** El logo llega como en Actualizar, en el tema de la cuenta que
se deja. El aro se llena en 2,6 s y, mientras corre (del 15 al 70 %), el color
entero se funde al tema de la otra. Al 50 % sale la cuenta de la que se viene
—su círculo y su nombre, apagados—; cuando el progreso ya bajó da el tic y
entra la nueva, con «Hola de nuevo». Un segundo y telón.

**Lo que hubo que cambiar por dentro, que es la mitad del trabajo:**

- **El tema de cada cuenta se sabe ANTES de entrar a ella.** Hasta hoy solo se
  sabía al bajar su progreso, al otro lado de la recarga, y si no coincidía con
  lo puesto había una SEGUNDA recarga («Poniendo tu tema…»). Ahora va apuntado
  al lado de su permiso (`aspecto`, en `norata-cuentas-v1`; lo escribe
  `cuentaApuntar`, y `apuntarAspecto` lo mantiene al día). La primera vez, que
  no hay nada apuntado, se pregunta al servidor solo ese trozo
  (`sbAspectosDe`, con tope de 2,5 s). Y si no se pudo saber, **no se
  inventa**: se deja lo que hay y decide `conciliarAspecto`, como siempre —
  adivinar «la casa» y marcarla como suya le pisaría el tema a una cuenta que
  sí lo tenía.
- **Una sola carga en vez de tres.** Antes: «Guardando lo último…», «Entrando,
  X…», recarga, «Trayendo tu progreso…», quizá «Poniendo tu tema…» y otra
  recarga, zoom y un aviso de «Hola de nuevo». Ahora es una pieza de principio
  a fin, con una recarga, y el aviso de después ya no sale: el letrero saluda.
- **El progreso baja MIENTRAS el aro corre**, no antes ni después. Si tarda más
  que el aro, la carga lo dice («Trayendo tu progreso…») y el tic espera.
- **El fundido son seis tonos propios de la carga** (`--cg-*`, registrados con
  `@property`), no `--bg` ni `--mint`: registrar los de toda la app para pintar
  una carga era tocar doscientas reglas. La página que entra nace pintada con
  los tonos de la carga de la que se viene (`cargaTonos`, que viajan en
  `norata-cuenta`) y se funde a los suyos. El color liso de antes del primer
  cuadro también es el de la carga anterior, o habría un cuadro del tema nuevo
  antes del fundido.
- Vale igual desde la puerta: lo de leer y escribir el aspecto vive en
  `js/10a-perfil.js`, que se carga en las dos páginas.

**Cómo se probó.** Con una cuenta simulada en local (el permiso y el servidor
imitados): la página nueva abrió en el tema de la otra cuenta, con la marca
del dueño puesta, sin segunda recarga y sin un error. El fundido, cuadro a
cuadro: de `rgb(16,21,29)` a `rgb(220,222,240)` pasando por un tono
intermedio, y el logo igual. **Sin probar:** con dos cuentas de verdad, la
consulta al servidor (`sbAspectosDe`) y el camino desde la puerta.

### 0.7.173 · 2 oct 2026

**La barrera de subidas existe de verdad, y la sala de Subidas ya manda.** La
0.7.167 subió una sala que solo ENSEÑABA cosas, y Eduardo lo dijo al abrirla:
«no entiendo cómo validar una subida en el panel a como me lo pusiste en live».
Tenía razón: aprobar, la cola y el grifo eran del boceto, y para que fueran de
verdad faltaba la pieza de fuera de la app. Esta es esa pieza. Número propio:
cambia cómo se publica Norata, no pule el panel.

**Cómo funciona.** `main` pasa a ser la cola y una rama nueva, `vivo`, lo
publicado. Lo único que mueve `vivo` es `.github/workflows/barrera.yml`, y solo
hacia delante:

- al subir a `main` pregunta por el grifo: abierto, sube solo —como se trabajó
  siempre—; cerrado, se queda en la cola;
- cuando Eduardo aprueba en el panel, sube hasta el commit que diga, esté el
  grifo como esté.

Antes de subir corre cinco comprobaciones: `VERSION` y `CACHE` coinciden, no hay
marcas de conflicto, el JavaScript se puede leer, todo lo que lista `sw.js`
existe y `novedades.json` es válido, y no trae SQL sin pegar. **Un tramo que
toca un `.sql` no sube solo ni con el grifo abierto**: se queda en la cola hasta
que se sube a propósito diciendo que ya está pegado.

**El grifo vive en Supabase** (`supabase/barrera.sql`), no en GitHub: lo tienen
que leer el trabajo de GitHub, el panel y cualquier sesión, y es lo único a lo
que los tres llegan sin llave. Solo una respuesta que diga «cerrado» cierra; si
la función no existe todavía se trabaja como siempre, y cualquier otro fallo NO
publica —un servidor caído no abre el grifo por su cuenta—.

**El panel no habla con GitHub.** La CSP de la app solo deja hablar con
Supabase, y una llave de GitHub en el navegador sería pública. Habla con la
función `barrera`, que comprueba con `soy_admin()` quién pregunta y es quien
tiene la llave: un token que solo puede correr trabajos y leer, no subir código.

**La sala de Subidas.** El grifo con su llave —el seguro solo se quita
arrastrándola a la cerradura, y vuelve solo a los quince segundos—, la cola en
el orden en que se aprueba, con «Subir hasta aquí» en cada cambio y «Subir todo
al vivo», el aviso de lo que lleva cinco días o más esperando, lo que trae SQL
marcado aparte, y las últimas veces que algo pasó por la barrera. Mientras
falte una pieza, dice CUÁL falta en vez de dibujar un grifo que no mueve nada. Y
mientras GitHub Pages siga publicando `main`, lo avisa arriba: la barrera existe
pero todavía no frena.

**Se aprueba en orden**, y está decidido así: `vivo` solo se adelanta a un
commit que la contenga. Sacar un cambio de en medio es revertirlo en `main`.

**Para que una sesión no le diga a Eduardo algo que no es**
(`herramientas/barrera.sh`): con el grifo cerrado, «ya está subido» significa
«está en la cola»; con el grifo abierto, pedirle una aprobación que no hace
falta también es mentirle. Se corre antes de decir nada. Y el `pre-push` local
se niega a subir a `vivo` a mano.

**El paquete de Android sale de `vivo`**, no de la cola: `paquete-app.yml` ya no
se dispara al subir a `main`, lo llama la barrera cuando algo llega a vivo.

**Lo que NO trae, a sabiendas:** el regreso a una versión sana (el «cierre de
emergencia» del boceto; hoy cerrar el grifo es solo cerrar), la comprobación de
que los mundos pintan igual —pide un navegador dentro del trabajo—, y los
paquetes con fecha: la cola no tiene calendario, sube cuando se aprueba.

**Cómo se probó, y hasta dónde.** La sala entera con la función imitada: sin
desplegar, conectada, con cola, subir un tramo con SQL y sin él, la llave, abrir
y cerrar; y la foto de estilos contra los cinco mundos y Arcade, cero
diferencias en 1 098 elementos. **La función y el SQL no se pudieron probar
aquí** —no hay Deno ni Postgres—: se prueban al desplegarlos. El trabajo de
GitHub se probó de verdad al subir esta misma versión.

**Y lo que pasó en esa primera corrida:** preguntó por el grifo, Supabase
contestó que la función no existe —el SQL no estaba pegado— y lo tomó por
abierto; pasaron las cuatro primeras comprobaciones y la quinta la detuvo,
porque el tramo traía `supabase/barrera.sql`. O sea: hizo lo que tenía que
hacer, y por eso mismo `vivo` no nació ahí ni salió el paquete de Android de la
0.7.173. Los dos salieron con el commit siguiente, que no toca SQL. La función
`barrera` quedó desplegada ese mismo día: sin sesión contesta 401, con sesión
que no administra 403.
### 0.7.172.1 · 2 oct 2026

**El cierre de «Actualizar», medio segundo más corto.** Eduardo, ya con la
0.7.172 en vivo: «es después de que se ve el número de versión… siento que se
alarga mucho». El letrero se queda un segundo a la vista en vez de segundo y
medio (`CARGA_ARO` de 3500 a 3000). Es un 4º: pule lo que trajo la 0.7.172.
Su novedad sigue en borrador y se le quitó el punto que hablaba del medio
segundo de más, que ya no es verdad.

### 0.7.172 · 2 oct 2026

**Actualizar enseña de qué versión vienes y a cuál llegas, con un tic.**
Eduardo: «vamos a aprovechar un recurso que ya tenemos en las animaciones de
Beta y 1.0, la ruleta que gira en número de versión». Lo fue ajustando en el
boceto, paso a paso, y lo cerró con «súbelo». Número propio y no un 4º de la
0.7.161: los números no retroceden.

- **La ruleta del letrero** (`.cv-ruleta`, `css/estilos.css`): al 50 % del aro
  sale la versión que tenías, apagada; mientras el aro se cierra la tira sube
  una fila con un tic —se pasa un 14 % y vuelve— y entra la nueva, en el
  acento y a 20 px (antes 13). «Lista para ti» llega con ella. La versión de
  antes la apunta quien pulsa «Actualizar» (`norata-estreno-de`, en
  `js/11-arranque.js` y `js/13-nativo.js`). Sin ella, o si es la misma, va
  una sola fila y no hay tic.
- **Los tiempos son de Eduardo**: letrero al 50 % y no al 60, para que número
  nuevo y aro cerrado lleguen juntos; el tic se pasa 0,1 s del cierre (con 0,3
  «se demora demasiado»); y segundo y medio de lectura en vez de uno. El
  estreno entero pasa de 2,9 a 3,5 s tras recargar.
- **La llegada del logo, más suave al final** (`cargaZoom`, `alReves`): era el
  zoom de la entrada tal cual pero al revés, y su impulso —encogerse a 0,86
  antes de dispararse— se veía al revés como frenar en seco, esperar y volver
  a crecer. Ahora baja apenas a 0,95 y vuelve con una curva pareja; el anillo
  se posa igual. **El recorrido no cambia**: una primera corrección lo cambió
  entero y Eduardo la devolvió («solo la última parte»).
- El letrero va siempre en `--sans`, como los hitos.

**Cómo se midió:** las animaciones en pausa y con `currentTime` a mano, sobre
la carga de estreno montada en local. La tabla de lo medido va en la respuesta
de esta sesión; lo que NO se pudo es verla correr de verdad, porque el estreno
solo ocurre al entrar una versión nueva y el panel no avanza animaciones.

### 0.7.171 · 2 oct 2026

**«Norata por dentro» pasa a llamarse Puesto de mando, se ve siempre en Norata
Clásico y su buzón ya sabe en qué estado está cada reporte.** Es la segunda
tanda del panel, pedida por Eduardo al abrirlo: «métele más diseño, haz que se
vea con la identidad gruesa que maneja ya Norata Clásico», la etiqueta de Alpha
en las versiones, y que avance todo lo que se pueda de lo apuntado, dándole el
SQL para pegar.

**Abre directo.** La fila de Ajustes y la del mini menú abren la capa de un
toque (`mostrarAjuste` y `abrirAjustes` la desvían). Antes el mini menú pasaba
por una sección con un solo botón «Abrir», y Eduardo lo mandó en una captura:
«ya no tendría ningún sentido».

**El nombre.** Puesto de mando, elegido por él entre cuatro. La capa se sigue
llamando `#dentro` y el prefijo sigue siendo `dn-`: renombrarlos era tocar todo
para que nada cambiara.

**Siempre en Norata Clásico, «sí o sí».** Declarar los tonos de la casa sobre la
capa no bastaba, y se midió: con un mundo puesto, Catedral y Averno le cambiaban
el tamaño a los títulos, Cyberpunk les ponía su sombra de dos colores, Blueprint
y Arcade enderezaban los campos y Reliquia aligeraba las negritas. Un mundo no
solo cambia variables: viste `h2`, `b`, `button` y `textarea` a secas. Lo
cierran tres cosas en `css/dentro.css`:

- los tonos de la casa, redeclarados en `#dentro` en sus dos caras;
- **toda regla cuelga de `#dentro`**, y un identificador gana a cualquier
  selector de mundo, que no lleva ninguno;
- y lo que un mundo pueda poner y la hoja no declara pieza por pieza —sombra de
  texto, mayúsculas, marco, interlineado, filtros— se neutraliza de una vez.

Además dejó de usar `.btn`: tiene sus botones (`.dn-btn`).

**Cómo se comprobó, y es la medida que vale:** una foto de 26 propiedades de
cada elemento de las siete pantallas del panel (1 261 elementos), con la casa y
luego con Reliquia, Blueprint, Catedral, Averno, Cyberpunk y Arcade, de noche y
de día. **Cero diferencias en las doce comparaciones.** Antes del arreglo eran
entre 1 y 31 por mundo.

**El diseño.** Tarjetas de burbuja —tres esquinas amplias y una corta—, filas
anchas en la barra con la activa en oro, títulos de 30, cifras de 34 en
negrita, botones en pastilla, campos de 2 px y el fondo de la casa con sus dos
manchas de luz. De día, sin resplandor.

**La versión con su etapa**, igual que al pie de la app: «Alpha V0.7.171 ·
2 oct 2026», en la barra y en Subidas. La etapa sale del número
(`dnEtapa`), así que cambiará sola a Beta.

**Los estados del buzón.** Cuatro —nuevo, en curso, hecho, descartado—, y cada
tipo los nombra a su manera: una idea está «Planeada» y luego «Hecha», una duda
queda «Contestada», un «me gustó» solo se lee. Con ellos, una nota privada y la
versión en que salió. **Piden SQL**, y por eso el panel funciona de las dos
maneras: mientras la respuesta del servidor no traiga `estado`, lo deduce de
`visto` y ofrece lo de antes; al pegar el SQL aparecen solos, sin subir otra
versión. Lo mismo con los números: 14 días hoy, y con el SQL el rango de 30 y
90, la curva de cuántas siguen con los días y, en las versiones, en coral quien
dejó de abrir ahí.

**El SQL está en `supabase/administracion.sql` y en «Pendiente de pegar».** No
se probó contra una base de verdad —aquí no hay Postgres—; va dentro de una
transacción para que un error no deje nada a medias.

**Cómo se probó lo demás.** Con la respuesta del servidor imitada en sus dos
formas, la de hoy y la de después de pegar: cambiar de estado, apuntar la
versión, guardar la nota al salir del campo, los tres rangos, las cinco salas
en computadora y a 375 px sin desbordar ni dejar huecos.

### 0.7.170 · 2 oct 2026

**El formulario de reportar tiene cuatro tipos, y se va el código del panel
viejo.** Es el primer paso de lo que quedó apuntado al subir «Norata por dentro»
(0.7.167): el buzón ya sabía leer sugerencias, dudas y «me gustó», y nadie podía
mandarlas. Eduardo pidió subirlo directo, sin enlace de prueba. Número propio:
cambia lo que ve todo el mundo al reportar, no pule el panel.

**El formulario.** Arriba, cuatro botones en dos filas —«Algo falló», «Tengo
una idea», «Tengo una duda», «Me gustó algo»—; debajo, lo de siempre. Al
cambiar de tipo no se redibuja la ventana, así que lo ya escrito se queda:
solo cambian los rótulos, el ejemplo y si se pregunta por el «justo antes», que
es cosa de un fallo. El título pasa de «¿Qué salió mal?» a «Cuéntame», y los dos
botones que lo abren, de «Reportar un fallo» a «Reportar o sugerir». El acuse
de recibo también cambia: a quien manda una idea no se le dan las gracias «por
avisar de un fallo».

**El tipo viaja dentro del mensaje**, pegado al lugar: `[Misiones|idea] …`. Sin
tocar el servidor, y `donde` se queda en «reporte», que es lo que le da su cupo
aparte. Un fallo no lleva tipo, así que los de siempre se siguen leyendo igual.
**Un tipo nuevo son dos filas**: una en `REP_TIPOS` (`js/09-inicio.js`) y otra
en `DN_TIPOS` (`js/10e-panel.js`).

**Lo que se borró**, y cómo se comprobó que no se llevó nada más:

- Las 143 reglas `.pn-*` de `css/estilos.css` (622 líneas) y `.pn-planes` de
  `DESLIZA_GRUPOS`. Con un guion y no a mano, que es justo donde ya se cortaron
  cuatro bloques ajenos una vez («Antes de tocar lo que se ve», en CLAUDE.md).
  La comprobación no es un diff de texto: se cargaron la hoja de antes y la de
  después en el navegador, se aplanaron sus reglas tal como él las entiende, y
  quitando las `.pn-` de la primera las dos listas son **idénticas, regla por
  regla y en el mismo orden: 3 225 de 3 225**. La primera pasada del guion
  además le quitaba la sangría a algunas líneas al limpiar renglones en blanco;
  se cazó leyendo el diff y se rehízo.
- 75 frases del panel viejo en `js/00b-textos-en.js`: las que estaban en aquel
  archivo y ya no escribe nadie en `js/`, `index.html` ni `login/index.html`.

**«Nueva etapa» va en lila en el panel**, no en oro: lo decidió Eduardo para el
changelog y aquí chocaba con el oro de «hay que mirarlo».

**Cómo se probó.** El formulario entero con el envío imitado: cada tipo cambia
sus rótulos, el «justo antes» se esconde fuera de un fallo, un `<i>` escrito a
mano no llega al mensaje, vacío no se manda y avisa con la frase de su tipo, y
al reabrir vuelve a «Algo falló». Lo enviado se le dio al panel tal cual y cayó
en su pestaña: la idea en Sugerencias, el fallo en Fallos.

### 0.7.169 · 2 oct 2026

**Mi perfil con menos palabras, y sus opciones en fila.** Eduardo: «siento que
hay mares y mares de palabras que nadie lee o habla de más explicando cosas
que deben ser intuitivas de entender», sobre todo en Idioma y Más preferencias.

- **Idioma se queda sin nota**: dos botones que dicen Español y English.
- **Más preferencias**: «Cómo te hablo» y «Dónde se te suele caer» pierden su
  párrafo; Moneda, tiempo y exigencia se quedan con UNA línea, la que avisa de
  una consecuencia (convierte importes; vale desde ahora; qué mide).
- **Cómo te hablo**: sin elegir, una frase corta; con una elegida, solo el
  botón de «Prefiero no decirlo». Antes, un párrafo con ejemplo en cada caso.
- **La exigencia no habla si no hay nada que decidir.** Salía un párrafo
  confirmando que todo iba bien. Ahora solo aparece cuando hay habilidades con
  otros números, con una línea y su botón.
- **Los tres títulos sin acentos, corregidos** («Como te hablo», «Cuanto
  tiempo tienes al dia», «Donde se te suele caer»). No tenían traducción: en
  inglés salían en español. Ya la tienen.
- **Las opciones van en fila dentro de Ajustes** (`#ajustes-cuerpo .ob-pace`):
  todas juntas o una por fila, nunca dos y una suelta. La bienvenida no cambia:
  usa las mismas opciones y allí siguen apiladas.
- Medido con todo desplegado y sin «Tus datos»: 1.707 px de alto en el
  teléfono (400) y 1.213 en la computadora. Nada desborda. El «antes» no se
  midió en las mismas condiciones, así que no se da la diferencia.

### 0.7.168 · 2 oct 2026

**El sonido sale del menú plegable, y en Ajustes pasa a una línea con
perilla.** Lo pidió Eduardo con una captura de los dos sitios: «quita que desde
el menú plegable podamos cambiar el sonido, y en el menú administra bien el
espacio, ya que hay que agregar otro botón para activar o desactivar la música
de fondo». Número propio: no pule la 0.7.167, que es Norata por dentro.

- **El menú del engrane** (`abrirMenuAjustes`, `js/09-inicio.js`) se queda
  solo con Aspecto al final. Con el sonido y su volumen dentro se alargaba, y
  es un menú para llegar a un sitio.
- **El bloque de Sonido de Ajustes**, rehecho (`js/01c-sonido.js`). El par
  «Silencio | Con sonido» medía 206 px en una columna de 274: no cabía junto a
  su rótulo (la 0.7.164.1 lo dejó en dos líneas) y un segundo interruptor con
  esa forma habría llevado el bloque a cinco. Ahora cada cosa es una línea
  —`sonidoLineaHTML`: rótulo, el estado en palabra y la perilla de Mis módulos
  (`.mod-sw`)— y el bloque mide 85 px en vez de 119. Toda la línea es el botón.
- **El estado sigue diciéndose con color**, que era de Eduardo desde la
  0.7.140: «Silencio» va en coral. Antes era el botón entero; ahora es la
  palabra, con la perilla en el acento.
- **La música de fondo NO se añadió**: todavía no existe en la app (la lleva
  la sesión de sonido, en boceto). Un interruptor sin nada detrás sería una
  pieza sin camino. Queda el sitio: otra llamada a `sonidoLineaHTML` debajo
  del volumen. Con una fila de muestra el bloque mide 126 px.
- La perilla se desliza sola con el motor de la 0.7.164, a 2x. La tarjeta de
  la bienvenida usa el mismo bloque y se ve igual.

Medido en la computadora y en el teléfono, en inglés, de día y en los cinco
mundos: nada se pisa ni desborda. Se quitaron dos reglas que quedaban sin
nadie que las usara (`.son-sw .ts-op.on[data-son="off"]` y
`.mm-tema.sonido-hueco .tema-fila`).

### 0.7.167 · 2 oct 2026

**«Norata por dentro» deja de ser una lista dentro de Ajustes y pasa a ser una
consola aparte.** Eduardo pidió «algo completamente distinto, más como un panel
exclusivo»: ver con más atención los reportes, mejor presencia de las gráficas y
todo lo que está en pruebas en un mismo sistema. Se afinó primero en un boceto
funcional, sala por sala, y esto es lo que de ese boceto ya se puede conectar a
datos de verdad. Número propio: es un tema nuevo, no pule los interruptores.

**Lo que hay.** Una capa a pantalla completa (`#dentro`, `--piso-dentro`), con
el menú en el lateral izquierdo en la computadora y cinco pestañas abajo en el
teléfono. La fila de Ajustes la abre de un toque. Cinco salas:

- **Hoy**: lo que hay que atender, en orden y con su número —reportes nuevos,
  errores automáticos, cuentas sin confirmar, novedades en borrador—, cuatro
  cifras y las personas que abrieron en 14 días.
- **Buzón**: lo que escribe la gente y lo que caza la app por la misma puerta,
  con filtro por tipo —cada uno con su color—, buscador, lista y detalle. Un
  error automático dice si sigue activo en la versión publicada o si lleva días
  callado. «Copiar para Claude» deja el reporte listo para pegarlo en una sesión.
- **Subidas**: la versión publicada, cuánta gente la tiene ya y las novedades
  que esperan aprobación, cada una con su etiqueta del changelog y marcada si
  lleva cinco días o más en borrador.
- **Números**: la gente día a día en líneas, el embudo con forma de cono, las
  versiones como puntos —una versión con errores automáticos va sombreada en
  coral— y el cobro en su pestaña.
- **Laboratorio**: una fila por prueba con su enlace, si está encendida aquí y
  un botón para encenderla o apagarla; y las herramientas de siempre (modo de
  pruebas, plan simulado, celebraciones, pantallas de una vez) en una pestaña.

**Solo se dibuja lo que el servidor da.** El boceto tenía más —estados y
respuestas en el buzón, paquetes con su grifo, beta testers, el histórico del
cobro— y nada de eso existe todavía en Supabase ni en GitHub. Un panel de
administración que enseña un número inventado es peor que uno al que le falta
una sala. Lo que falta, y qué pide cada cosa, está en «Apuntado y sin hacer».

**Tres cosas que el boceto tenía mal y aquí están bien**, porque se cazaron al
leer el código en vez de recordarlo: el Pomodoro ya no es una prueba —salió para
todos en la 0.7.103—, así que no está en el Laboratorio; la hora en que se
tomaron los números se leía recortando el texto del servidor, que viene en UTC,
y salía seis horas adelantada; y de día los puntos amarillos de las versiones
daban 1,47 sobre el papel y 2,22 con su tono «de línea», así que se dibujan con
la tinta del oro, que pasa de 5.

**Los colores salen de `--casa-*` y no de `--mint` o `--coral`.** Aquí el color
es un juicio —oro lo que hay que mirar, coral lo que se pierde, menta lo que
llega a la vara— y un mundo de acento rojo lo pondría del revés, igual que pasó
con los estados en la 0.7.143.4.

**Los tipos de reporte viajan dentro del mensaje**, pegados al lugar:
`[Misiones|idea] …`. No hace falta tocar el servidor, y `donde` se queda en
«reporte», que es lo que le da su cupo aparte. El panel ya los entiende; el
formulario de la app todavía manda solo fallos, así que las pestañas de
sugerencias, dudas y «me gustó» no se dibujan hasta que exista al menos uno.

**Sin novedad en `novedades.json`**: solo lo ve la cuenta administradora.

**Lo que quedó muerto y sin borrar**: las reglas `.pn-*` de `css/estilos.css` y
las frases del panel viejo en `js/00b-textos-en.js`. El panel nuevo va solo en
español y sin `tx()` a propósito: envolver sus frases las apuntaría como
pendientes de traducir y ensuciaría la única lista que dice cuánto falta.

**Cómo se comprobó.** Sin sesión de administrador no hay números, así que se
probó con la respuesta del servidor imitada en la consola, con su misma forma:
las cinco salas en computadora y en teléfono, de noche y de día, sin desbordar
de lado y sin huecos dentro de las tarjetas; un reporte con `<b>` dentro sale
escapado; uno sin corchetes cae en «Sin ubicar»; la fila del cupo lleno no
ofrece atenderse porque no tiene `id`; con diez versiones las más viejas se
juntan en una columna, y con 290 personas en una sola cada punto pasa a valer
ocho. **No se probó contra el servidor de verdad**: eso lo ve Eduardo al abrirlo.
### 0.7.166 · 2 oct 2026

**La app de Android abre en el color de tu tema, y sin el logo de Capacitor.**
Eduardo, sobre la brecha que quedaba de «ni un cuadro con otro mundo»: «quitar
el logo que emana de la apertura, porque es otro ajeno a lo nuestro», y el
color, «si se adapta a los del tema y sin parpadeos… que entre de lleno en ese
color y no que haga el cambio a medio camino».

**Pide reinstalar el APK una vez** (`armar-apk.ps1`): casi todo es nativo. Lo
único que llega solo con esta versión es que la página MANDA el color; un APK
de antes no sabe recibirlo y sigue como estaba.

- **El logo ajeno era la imagen de fábrica de Capacitor**: el tema de arranque
  todavía llevaba `android:background` apuntando a `splash.png`, su logo azul
  sobre blanco. El instalador lo quita del tema y saca las once imágenes de
  `res/` (quedan en `res.antes-iconos/`, por si hay que deshacer).
- **El color, en tres sitios**, que son los tres que se ven antes que la
  página (`IconoPlugin.java`, «El color con el que abre la app»):
  1. la pantalla de arranque del sistema: viajan 68 temas `Arranque_<color>`
     (`res/values/arranque.xml`), uno por cada fondo de la app, y el
     complemento elige el del tema puesto con `setSplashScreenTheme`. Android
     lo recuerda para la próxima apertura. **Solo Android 13 o más**;
  2. el fondo de la ventana, que antes era el del tema de Android (blanco con
     el teléfono en modo claro);
  3. el fondo del WebView antes de su primer cuadro.
- **La página lo manda** (`mandarFondo`, `js/13-nativo.js`): el `--bg` leído,
  al terminar de cargar y al irse la app al fondo. Solo si lo que se ve es lo
  guardado.
- **Los 68 colores se midieron en la app**: cada ambiente y cada paleta de
  cada mundo, de noche y de día (98 combinaciones), leyendo `--bg` con las
  hojas cargadas; coinciden con lo que declara cada paleta. Están en
  `mundos/iconos/arranque-colores.json` y los convierte
  `node mundos/iconos/arranque.js`. **Un mundo, paleta o ambiente nuevo suma
  ahí sus dos fondos.** Si se olvida, el complemento toma el más parecido.

**Lo que queda sin cerrar, dicho claro:**
- **Android 12 y anteriores** no dejan elegir el tema de arranque: ahí el
  primer instante sigue en la noche de la casa, y con un tema claro se nota.
- **El primer arranque tras reinstalar** sale en la noche de la casa: el color
  se apunta al abrir y vale desde la siguiente.
- **Sin probar en un teléfono.** Compila y el APK trae los 68 temas (mirado
  con `aapt2`), pero no había teléfono conectado.

### 0.7.165 · 2 oct 2026

**Novedades: cuatro aprobadas y el panel sin lo que parecía de ejemplo.**
Eduardo: «mándalo a Novedades y quita de ahí todos los borradores que no
sirvan y estaban de puro ejemplo».

- **Publicadas** (pasan de borrador a publicado): 0.7.158 (el zoom solo al
  entrar), 0.7.160 (tu tema te sigue), 0.7.161 (actualizar tiene su entrada) y
  0.7.162 (refrescar se alcanza a ver).
- **Los anuncios de la beta y la 1.0 ya no salen en la lista de Ajustes**
  mientras sean borrador (`renderPanelNovedades`, `js/10l-novedades.js`). Con
  los borradores a la vista encabezaban el panel anunciando la Play Store. NO
  se borraron del JSON: son el anuncio de verdad. Se ven y se prueban con
  `?novedades=borrador`, como siempre.
- **Borrada la entrada 0.7.154** («Los interruptores se deslizan»): la 0.7.164
  rehízo ese motor entero y lo que contaba —«en Averno y Catedral va a
  saltos»— ya no es verdad. Ojo: el desfile del número de un hito cuenta un 3º
  menos por esto.
- **Siguen en borrador, sin tocar**, porque son de otras sesiones y Eduardo no
  las ha aprobado: 0.7.157 y 0.7.163.

Sin novedad propia: no cambia nada que contar a quien usa la app.

### 0.7.164.1 · 2 oct 2026

**El rótulo «Sonido» ya no queda pisado por su interruptor, y la novedad de
los interruptores sale publicada.** Es un 4º de la 0.7.164: pule lo que trajo.

- **El rótulo pisado.** En la columna de Ajustes de la computadora (274 px,
  siempre) «Sonido» necesita 43 px y le quedaban 30: el rótulo se encogía por
  debajo de su texto (`min-width: 0`) y el interruptor lo tapaba. Estaba
  apuntado en la 0.7.164 como «ya pasaba antes». Ahora `.tema-fila` deja bajar
  el interruptor a la línea siguiente cuando no cabe, y `.tema-tit` no se
  encoge (`flex: 1 0 auto`). En esa columna «Sonido» queda en dos líneas y
  «Aspecto» en una, que sí cabe. Medido a 320, 360, 1024 y 1440 px, en inglés,
  en Averno y en el mini menú del engrane: nunca se pisa y nada desborda.
- **La novedad de la 0.7.164, aprobada por Eduardo**: pasa de `borrador` a
  `publicado`. Las de las otras sesiones (0.7.154 a 0.7.163) siguen en
  borrador: él aprobó solo esta.

### 0.7.164 · 2 oct 2026

**Los interruptores se deslizan con una sola pastilla que rebota, y el
Hiperfoco tiene un color por modo.** Eduardo mandó una captura del interruptor
de Sonido en Averno con las DOS opciones encendidas a la vez y pidió
animaciones «fluidas, con rebote, sin bugs» y el motor actualizado. Todo lo
demás salió de probarlo él en un boceto con la app dentro, control por control.
Número propio: no pule la 0.7.163, que son los avisos de Android. Se
escribió como 0.7.163 y se renumeró al fusionar: esa sesión publicó antes.

**Lo que fallaba.** El motor de la 0.7.154 no movía nada: destapaba la opción
nueva con un recorte y retiraba una copia de la vieja. A media animación eso
eran dos trozos de pastilla con el hueco del control en medio, y en Averno y
Catedral, con su curva a saltos, cuatro fotos de eso.

**El motor, rehecho** (`instalarDesliza`, `js/01-base.js`):

- **Viaja UNA pastilla**: una copia vacía de la opción encendida, así que la
  pinta el mundo puesto. Los rótulos se funden encima.
- **Rebota sin salirse.** El canto de delante llega y se para; el de atrás se
  pasa hacia dentro y vuelve. Una curva con sobrepaso sacaba la pastilla por
  el borde del control, que es donde acaba casi siempre.
- **Sin parpadeo.** Se animaba con un temporizador, y entre el toque y el
  temporizador se pintaba un cuadro con el control ya en su estado final.
  Ahora un `MutationObserver` anima en el mismo turno del redibujado. Y las
  opciones apagadas se FUNDEN bajo la pastilla: una encendida translúcida
  sustituye el fondo de la apagada, y con la apagada entera debajo el tono
  saltaba en el primer y el último cuadro.
- **El rebote no mueve la velocidad.** Las dos cosas salían de la
  amortiguación del muelle, así que con menos rebote el viaje iba más lento.
  Ahora el muelle es fijo y el rebote solo escala cuánto se pasa.
- **Tocar deprisa no da saltos**: la pastilla sale de donde iba la anterior.
- **Las perillas** rebotan (tres píxeles como mucho) y su carril cambia de
  color con ellas. Sus `transition` de CSS se quitaron: harían el viaje doble.
- **Solo se desliza un grupo con UNA opción encendida.** Con la rutina del
  Pomodoro vinculada hay cinco días encendidos y el cambio va de golpe.

**Los números son de Eduardo**, elegidos en el boceto, y viven en CSS como
variables que se leen del control y se heredan:

| Qué | Variable | Valor |
| --- | --- | --- |
| Rebote, en todos | `--desliza-rebote` | 0,65 |
| Opciones en fila | `--desliza-lento` | 3 (por la base del mundo: 1,08 s en la casa) |
| Perillas de Mis módulos | `.mod-sw` | 2 |
| Hoja de ritmo del Pomodoro | `#jornada-hoja` | 4 |

La base sigue saliendo de `--dur-media` (300-480 ms), así que cada mundo
conserva su peso. La CURVA del mundo ya no se usa aquí: Averno, Catedral y
Arcade se deslizan fluido. Eso Eduardo lo vio en el boceto y no lo objetó,
pero tampoco lo contestó cuando se le preguntó: si lo quiere a saltos, es
volver a leer `--curva` para esos tres.

**Controles que el motor no alcanzaba y ahora sí:** mapa/lista de una rama
(`.vista-seg`), la rejilla de Ramas, los planes del panel, los del Pomodoro
(`.jor-seg`, `.jor-animo`, los días de la rutina, los tres modos del Hiperfoco
y sus dos perillas, que son un `::after`) y la puerta, donde lo enciende
`12-login.js`.

**El Hiperfoco, con color por modo** (Eduardo): Travesía en verde, Inmersión
en coral y Respiro en violeta, en la tarjeta encendida, la arena del reloj, el
botón de empezar y el rótulo de Respiro. Salen de `--paleta-1/3/4` y no de
`--mint`, `--coral` y `--lila`, que cada mundo recolorea: en Averno Travesía
e Inmersión saldrían casi iguales. `jPintarControles` apunta el modo en
`data-hf` de `#jornada-content`; la pausa sigue en coral y el descanso de
Travesía en brasa, que son estados.

**Cómo se midió.** El panel no compone fotogramas, así que las animaciones no
avanzan: se pausan, se les pone `currentTime` a mano y se lee la pastilla
cuadro a cuadro —nunca fuera de la caja del grupo, y el último cuadro igual a
la opción de verdad—. Así en todos los controles alcanzables y en 14
combinaciones de mundo y modo. Sin probar: los planes del panel (piden cuenta
de administrador), «menos movimiento», y el movimiento a velocidad real, que
lo juzgó Eduardo en el boceto. Una trampa que costó dos vueltas: en ese panel
la animación anterior de una perilla se queda colgada en el cuadro 0 y falsea
la medida siguiente; hay que hacer `finish()` antes.

**Apuntado y sin hacer:** en la casa, a 1024 px, el rótulo «Sonido» de
Ajustes queda pisado por su interruptor. Ya pasaba antes y no es del motor.

### 0.7.163 · 2 oct 2026

**Los avisos del Pomodoro en la app de Android: el reloj en la cortina, el
final de cada fase con la app cerrada y una alarma al empezar cada actividad.**
Lo pidió Eduardo: avisos con diseño en el APK, que el Pomodoro se pueda iniciar
y pausar desde el aviso, y que sirva de alarma para el inicio de cada
actividad. Se escribió como 0.7.161 y se renumeró al fusionar: otra sesión
ya había publicado la 0.7.161 y la 0.7.162.

- **Por qué no salía nada:** el Pomodoro avisaba con la API `Notification` del
  navegador (`jAvisar`), y el WebView de Android no la trae; en el APK tampoco
  hay service worker. Con la app de fondo los avisos se quedaban en
  `jPendientes` y se decían al volver. Y una página dormida no puede sonar a
  una hora: eso lo hace `AlarmManager`.
- **Lo nativo, en `nativo/avisos/`**: el complemento `AvisosNorata` (tres
  archivos Java), el isotipo blanco de la barra y `instalar-avisos.js`, que lo
  mete en «Norata App Android» de un comando, como el de los iconos. **Pide
  reinstalar el APK una vez**; sin eso no cambia nada. Pasos en su `LEEME.md`.
- **La página decide y lo nativo pinta.** `js/13b-avisos.js` es el puente:
  manda los textos en el idioma de la app, convierte los iconos de la app en
  PNG sobre su color y pone en fila lo que se manda. El Pomodoro calcula cada
  aviso (`jEstadoAviso`, `jEntradasAgenda`) y lo manda solo cuando cambia
  (`jSincronizarAvisos`, en `jPaso`).
- **Lo que se toca con la app cerrada** se hace en el acto sobre el aviso y se
  apunta en una cola con su hora; la página lo aplica al abrir
  (`jAplicarAvisos`), y no cierra una fase hasta haberla repasado: una pausa
  de hace diez minutos cambia si el tramo ya acabó. Una pausa de una fase que
  ya no corre no se aplica.
- **Cada aviso se dice una vez:** la alarma del final y la página usan la
  misma clave (`fid|fase`). Para eso `jFinFase` saca sus textos de
  `jMensajeFin`, que el aviso fijo guarda por adelantado. `jIniciar` acepta la
  hora, el `fid` y el bloque de un tramo iniciado desde la cortina.
- **La agenda** son las alarmas de la semana: el inicio de cada bloque de
  enfoque (`cfg.alarmas`, interruptor nuevo que solo sale en el APK) y media
  hora antes de dormir. Cada una se vuelve a programar sola al sonar y tras un
  reinicio del teléfono. Van en la zona del perfil (`userTZ`), la misma de la
  rueda.
- **Sin servicio en primer plano:** la cuenta atrás la dibuja el sistema
  (`setUsesChronometer`). Las alarmas son exactas si se permite
  `SCHEDULE_EXACT_ALARM` (desde Android 14 nace apagado; se ofrece un botón).
- **Siguen al mundo puesto** (Eduardo: «tienen que venir de la mano del
  diseño del mundo seleccionado»). Lo que Android deja tocar en su plantilla:
  el tono del círculo del isotipo y de los botones es el acento macizo del
  mundo —la misma regla que la marca en el menú: un mundo recolorea, la casa,
  un ambiente y Arcade se quedan en menta— y el icono grande lleva las
  esquinas del mundo (`--r-factor`). **Salvo un acento rojo** (Catedral,
  Averno): Android pinta con ese tono también los botones, y un «Iniciar» rojo
  se lee como peligro; ahí se queda la menta (`esRojo`, por matiz y no por
  lista de mundos). Una vista propia con el fondo, la letra y
  la cuenta del mundo queda como propuesta: pide meter las letras en el APK y
  un molde por mundo. Las dos, en la lámina «Avisos de Norata».

- **Con el diseño de Norata: dos moldes por aviso.** Eduardo lo trabajó sobre
  la lámina «Avisos de Norata» (un artefacto con cada aviso plegado y abierto,
  a tamaño real, en cada mundo y modo) y lo aprobó así:
  - **Un solo marco para todos los mundos**: relleno liso del fondo del mundo,
    borde de 1,5 en su acento y esquinas de 16. Nada de texturas ni formas
    raras: en la cortina se ven mal y en cada teléfono distinto.
  - **La letra de la Norata clásica, Outfit**, en todos los mundos: las letras
    de mundo cambiaban de medida y desbordaban. Va en el APK en tres pesos
    (`nativo/avisos/fuentes.py`) y trae cifras de ancho fijo: la cuenta no baila.
  - **Los botones hablan como Norata en todos los mundos**: primario menta,
    Pausa en el amarillo de «en curso», Seguir menta suave, mirar de línea,
    posponer neutro. Ninguno coral. **Y con un acento rojo ningún texto va en
    rojo**: se leía como algo malo aunque dijera «En foco».
  - **El plegado tiene aire** (64 dp, dos renglones y una sola cosa a la
    derecha) y el abierto lleva la cifra con su rótulo ENCIMA, los tramos con
    su texto al lado («Tramo 1 de 4») y el ritmo escrito entero.
  - **Con horas la cifra baja de 36 a 28** y ocupa casi lo mismo.
  - **Un renglón con un solo texto va centrado**.
  Las piezas: `AvisosVista.java` y los moldes `res/layout/aviso_corto.xml` y
  `aviso_largo.xml`; la página escribe cada vista (`jVistaCorre`,
  `jVistaListo`, `jVistaCierre`, `jVistaFin` y la agenda) y los tonos
  (`coloresDeAviso`, js/13b-avisos.js). Sin moldes (Android 6, o un APK a
  medias) sale la plantilla de Android, como antes.

**Comprobado:** el Java nuevo compila igual que el resto; un script cruza cada
id y cada dibujo que pide contra los moldes y no falta ninguno; el instalador
copia los 16 archivos de `res/` (las letras, idénticas byte a byte) y
`--deshacer` los quita. En la página, cada aviso lleva sus dos vistas sin un
texto roto, y en Averno el borde sale rojo y los rótulos y botones en menta.
**De la primera parte:** el Java compila contra Android 16 (`android-all` de
Robolectric) y Capacitor 8.5 sin advertencias propias; el instalador, contra
un proyecto de mentira con saltos CRLF (instala, la segunda vez se salta todo,
`--deshacer` lo devuelve); el cálculo de la próxima alarma, con cinco casos y
el cruce de semana. La página, servida en local con un complemento de mentira:
el reloj sale con su fin exacto, la pausa y un «Seguir» de hace 2 s se
aplican, una pausa vieja no, el final con la app de fondo va al sistema con su
clave, el de dormir se calla, iniciar desde la alarma arranca el tramo a la
hora del toque y abre el Pomodoro, y los iconos llegan en PNG. Sin errores en
la consola. **Falta verlo en un teléfono de verdad.**

### 0.7.162 · 2 oct 2026

**Refrescar se queda dos segundos a la vista.** Eduardo: «a veces sale un micro
instante y no se entiende qué pasó». El refresco nació en la 0.7.158 sin
mínimo, y con la app sirviéndose de su copia la carga duraba un parpadeo: se
leía como un fallo, no como rapidez. Número propio y no un 4º de la 0.7.161,
que es el estreno de una versión y no esto.

- `CARGA_REFRESCO = 2000` (`js/10c-portada.js`): la salida corta espera a que
  la página lleve dos segundos abierta. Contado desde que se abrió, como el
  mínimo de la entrada, así que un arranque lento no suma nada encima.
- La entrada (3 s y zoom) y el estreno no cambian.

### 0.7.161 · 2 oct 2026

**Actualizar, de una pieza: el logo llega, el aro se llena y sube el telón.**
Eduardo lo fue armando sobre el boceto, botón a botón: «¿y si la animación de
actualizar generara al inicio lo mismo que Entrar pero inverso?». Tema nuevo y
no un 4º de la 0.7.160: aquello eran los temas por dispositivo, esto es cómo se
estrena una versión.

- **Antes de recargar, la carga LLEGA** (`cargaLlegar`, `js/10c-portada.js`):
  las mismas animaciones del zoom de la entrada, puestas en su final y
  corriendo hacia atrás a 1,25×. La marca viene desde enorme y se asienta en su
  círculo; la app se cierra detrás. Corre a la vez que la espera del worker
  nuevo, y se recarga con la carga ya puesta. En el APK, antes de cambiar de
  paquete.
- **Después de recargar, todo por CSS desde el primer cuadro**
  (`html.carga-estreno`): el aro se llena en 1,9 s (antes 0,9); al 60 % se va
  «Actualizando…» y sale el letrero —«Versión X» arriba, chico y en el acento,
  «Lista para ti» debajo—, y con él un resplandor leve detrás del logo, que
  respira. Un segundo quieto, y la carga sube como un telón (560 ms).
- **Lo que Eduardo quitó por el camino**, apuntado en el código para no
  volver: el latido del logo al cerrar el aro, el logo volviendo a su latido de
  espera al asentarse («hace un mal cambio de color y un salto»), el número en
  grande y el resplandor fuerte («es mucha luz»).
- **De día no hay resplandor** (la regla de siempre), y con «menos movimiento»
  la carga nace terminada: aro cerrado y letrero puesto.
- **Un fallo que venía de la 0.7.158 y nadie había visto**: cuando no se sabía
  qué versión entraba, se apuntaba un «1»; eso pasaba por número de versión,
  no coincidía con la de verdad y el estreno se daba por fallido —salía la
  carga corta con «Abriendo Norata…»—. Ahora se apunta «si», y el letrero
  toma el número de la versión que de verdad cargó.

**Cómo se midió**, que no es mirando: con las animaciones en pausa y
`currentTime` a mano. En 0, 95, 500, 1140, 1300, 1500, 1900 y 2900 ms el aro,
el texto, el letrero y el halo valen lo que dice la tabla del CSS; el logo no
se mueve ni un píxel ni cambia de opacidad en toda la secuencia. La llegada:
cinco animaciones a −1,25, 1 259 ms, y al acabar ninguna queda puesta. El
telón: a mitad la carga va 388 px arriba, al final está fuera entera.

**Sin probar:** con un estreno de verdad (un worker nuevo entrando) y en el
APK. Lo primero se ve solo con la siguiente versión que se publique.

### 0.7.160.2 · 1 oct 2026

**El Fundador de la cuenta administradora, de verdad y no deducido.** Eduardo,
tras la 0.7.160.1: «¿no habría forma de asignarle un plan fundador gratis? Es
una cuenta de testeo, lo lógico es que tenga todo desbloqueado y no pase eso».

- **En el servidor** (`supabase/`, pendiente de pegar: fila 2 de su LEEME): la
  cuenta administradora recibe una fila en `suscripciones` con plan `fundador`
  y un estado nuevo, **`cortesia`**. Así `mi_plan()` contesta Fundador a la
  primera y deja de existir el hueco en el que la app la veía gratuita. La
  0.7.160.1 lo tapaba desde la app; esto lo quita de raíz.
- **Una cortesía no es una venta**: `lugares_fundador()` no la cuenta —no gasta
  uno de los 200—, y las métricas tampoco, porque «pagando» y el MRR ya solo
  miran `estado = 'activa'`. `cobro` no la toca: ya respetaba a un fundador.
- **En la app**, `planConSimulacion` trata `estado: "cortesia"` como plan de
  casa (`deCasa`): Mi plan sigue diciendo «Cuenta administradora… no hay
  ningún cobro asociado» en vez de «$890, una sola vez». Medido con el plan
  puesto a mano: `deCasa` verdadero, Averno y Reliquia disponibles.
- `PLAN_DE_CASA` se queda: es el respaldo mientras el SQL no esté pegado, y
  para una base nueva donde el admin aún no tenga su fila.

### 0.7.160.1 · 1 oct 2026

**El mundo ya no se quita solo al arrancar.** Eduardo, en la PC: «se anima la
salida, se vuelve a cargar, y se quita el tema». Creía que era la sincronía de
temas de la 0.7.160; era otra cosa que entró en esa misma versión.

- **La causa.** La cuenta administradora tiene de plan real «Gratuito»: el
  Fundador se lo pone `PLAN_DE_CASA` por ser admin, y esa respuesta
  (`revisarAdmin`) llega DESPUÉS de la del plan. En el hueco,
  `refrescarApariencia` veía «plan confirmado: gratuito» y bajaba el mundo a
  la casa; al llegar la segunda respuesta lo devolvía. Eso ya pasaba —es el
  «muchas veces me sale la versión de base» de la 0.7.143.2—, pero era un
  parpadeo. La 0.7.160 metió ese cambio detrás de una cortina con una guarda
  que DESCARTABA las llamadas que llegaban mientras estaba puesta, y la que
  se perdía era justo la que devolvía el mundo: se quedaba quitado.
- **No se quita nada hasta saberlo de verdad.** `aparienciaSeSabe()` pide las
  dos respuestas —`PLAN_CONFIRMADO` y el nuevo `adminConfirmado`
  (`js/10e-panel.js`)—. Con una sola, un «no puedes» no es una respuesta. Con
  esto desaparece también el parpadeo de antes.
- **`revisarAdmin` enciende el plan ANTES de revisar la apariencia** cuando la
  cuenta es admin: revisaba primero, con el Gratuito todavía puesto.
- **Ninguna llamada se descarta.** La que llega con la cortina puesta se
  apunta y se repite al retirarla, y lo que toca se vuelve a calcular en el
  momento de cambiar, no se arrastra desde que se pidió.
- **`aspectoPermitido`** (la conciliación) usa la misma pregunta.

**Medido**, reproduciendo las tres secuencias a mano sobre un mundo de Pro:
plan gratuito sin saber aún si es admin, el mundo se queda y la cortina ni
sale; llega el admin, sigue puesto con plan Fundador. La carrera (la buena
llega 100 ms después de decidir quitar) acaba con el mundo puesto. Y una
cuenta que de verdad no lo tiene: cortina, cambio detrás a los 340 ms, y lo
guardado sigue siendo lo elegido.

**No se pudo probar con la sesión real de Eduardo**: las respuestas del
servidor se simularon poniendo `esAdmin`, `adminConfirmado` y el plan a mano.

### 0.7.160 · 1 oct 2026

**El tema viaja con la cuenta, por dispositivo, y la puerta lo lleva puesto.**
Eduardo, tras la 0.7.158: «si ya sabe el dato de la cuenta, debe saber su
configuración previa… siempre en su primera carga, venga de donde venga, tiene
que predecir qué mundo colocar y nunca más enseñar nada de otro mundo si no lo
cambias. No quiero más brechas hoy ni futuras». Y a media obra: quien quiera un
tema distinto en cada dispositivo tiene que poder.

- **El aspecto apuntado en la cuenta, POR DISPOSITIVO.** Mundo o ambiente,
  paletas, modo y Arcade van en `settings.aspectos[idDelDispositivo]`
  (`js/10i-apariencia.js`: `apuntarAspecto`, `conciliarAspecto`). El
  dispositivo manda sobre lo suyo; la cuenta solo decide cuando el dispositivo
  no sabe —es nuevo, o lo guardado era de otra cuenta (`norata-aspecto-de`)—, y
  entonces pone lo último usado ahí o, si nunca se entró, lo último de
  cualquiera. Un solo aspecto compartido habría hecho que dos dispositivos se
  pelearan el tema.
- **Se concilia con la carga puesta**: al arrancar, después de la sincronía, y
  al entrar a una cuenta (`adoptarSesion`). Si hay que cambiar, se cambia
  detrás, se recarga y la app nunca se destapa con un mundo ajeno.
  `cambiarTapado` ya no hace su fundido desde transparente si la carga estaba
  puesta: la habría abierto un instante sobre la app.
- **La fusión une el mapa** (`js/10-fusion.js`): con `settings` entero del lado
  más nuevo, un dispositivo borraba la entrada del otro.
- **Venir de un cambio de tema es una ENTRADA**: `recargarApp` deja
  `norata-entrada` y la carga que sigue lleva el zoom («para que se vea
  apantallante el cambio»). Corrige el reparto de la 0.7.158, donde iba la
  salida corta.
- **La puerta lleva el tema del dispositivo.** `login/index.html` pone el
  atributo, la paleta, las hojas (`ambientes.css` en la cabeza; `mundos.css` y
  `arcade.css` solo si hacen falta) y el mismo candado que la app. La marca
  sigue en menta. `mundos/app.py` y `mundos/arcade.py` sellan ya sus huellas en
  TRES sitios, no dos.
- **El color liso se corrige solo**: con las hojas cargadas, el candado lee el
  `--bg` de verdad y lo usa (y lo apunta) mientras llegan las letras.
- **Un mundo que deja de poderse usar se quita tapado**
  (`refrescarApariencia`): cortina, cambio detrás, cortina fuera. No recarga,
  porque lo guardado sigue siendo lo que la persona eligió.

**Medido:** arranque normal, el dispositivo queda apuntado sin cambio a la
vista. Cambio de tema, la carga se va a los 4,6 s (zoom). Otra cuenta con otro
tema: la carga se queda a opacidad 1 de principio a fin, el tema cambia detrás
a los 8 ms, y tras la recarga sale en claro desde el primer cuadro (velo a los
19 ms, `theme-color` y `norata-fondo` en `#dcdef0`). La puerta en Averno: hoja
bloqueante a los 22 ms, velo a los 36, sin desbordes; en los siete temas y los
dos modos, el peor contraste es el de la letra chica del pie, parecido al de
la casa (3,3), salvo Blueprint oscuro (2,1). La fusión, en los dos sentidos,
conserva los tres dispositivos y gana la entrada más reciente.

**Cazado al escribirlo:** la segunda llamada seguida a `refrescarApariencia`
veía la cortina «puesta» mientras entraba y cambiaba a media opacidad; la
guarda va primero.

**Lo que NO se pudo probar aquí:** una sesión real contra Supabase —la cuenta
de otro se simuló sustituyendo `aspectoCuenta`—, Firefox y Safari, y el APK.

### 0.7.159 · 1 oct 2026

**El anuncio de la 1.0 cabe en 9 segundos, con todo ya en su sitio.** Eduardo
puso el techo y dijo de dónde recortar: de la ruleta. El giro de la 1.0 pasa
de 9 s a 3,8 (`HITO_DESFILE`): empieza a los 2,9 s, para a los 6,7 y lo último
de abajo termina de entrar 2,2 s después. Medido: aterriza a los 6,9 s (el
reloj se retrasa unos 90 ms). Con menos tiempo, menos filas: 44 en vez de 56
(`HITO_FILAS`). La beta no cambia. Es un 3º y no un 4º de la 0.7.157 porque
`main` ya iba en la 0.7.158.

### 0.7.158 · 1 oct 2026

**Tres cargas en vez de una, y ni un cuadro con otro mundo.** Dos encargos de
Eduardo en la misma tanda: que el zoom del logo no se gaste («si entras sale,
le das a actualizar y vuelve a salir»), y que deje de verse «por un frame otro
color o diseño de mundo que no es el mío… lo detesto».

**Las tres cargas** (boceto aprobado: «me parecen excelente»). Cuál toca lo
decide el script de arriba de `index.html` (`window.__carga`) y lo ejecuta
`cargaEntrar(modo)` en `js/10c-portada.js`:

- **Entrada** — primera apertura de la pestaña o de la app, e iniciar sesión
  (`adoptarSesion` y la vuelta de Google la fuerzan): el mínimo de 3 s y el
  zoom de siempre.
- **Refresco** — recargar, tirar para actualizar, cambiar de mundo o paleta:
  sin mínimo y con la salida corta de 0,4 s (`cargaCorta`).
- **Estreno** — pulsar «Actualizar»: «Estrenando la X», el aro se cierra una
  vez (0,9 s, CSS desde el primer cuadro), un latido y la salida corta
  (`cargaEstreno`). Si la versión que se ve no es la anunciada, no lo anuncia.
- La marca es `norata-abierta` en `sessionStorage`: dura lo que la pestaña o la
  app abiertas. El estreno se apunta en `norata-estreno` antes de recargar
  (`norataActualizar` en la web y en `js/13-nativo.js`). En el APK, la versión
  que se estrena sola AL ABRIR quita la marca: para quien abre es su entrada.
- Medido: entrada, la salida empieza a los 3,02 s; refresco, la app de vuelta
  a los 0,49 s; estreno, 1,77 s; entrar a una cuenta, zoom al momento.

**Ni un cuadro con otro mundo.** La hoja del mundo ya bloqueaba el primer
pintado en Chrome (0.7.148.3), pero quedaban tres huecos, medidos:

- **Las letras.** Todas las de los mundos entran con `font-display: swap`: el
  primer cuadro salía con la de respaldo.
- **Firefox y Safari** ignoran `blocking="render"` en una hoja enganchada
  desde un script.
- **`theme-color`** se quedaba en el color de la casa hasta arrancar el JS.

Ahora la página no enseña nada suyo hasta que la hoja del mundo (y la de
Arcade) y las letras que pide ese mundo están cargadas: un `<style>` puesto
arriba deja `body` invisible y pinta `html` de un solo color liso, el fondo del
mundo puesto, que `pintarColorDeBarra` deja apuntado en `norata-fondo` —solo
cuando lo que se ve es lo guardado, no una vista previa—. Ese mismo color va a
`theme-color` antes de que arranque nada. Las letras se leen de `--tipo-titulo`,
`--tipo-cifra` y `--sans` ya calculadas, así que un mundo nuevo entra solo.

- **Con tope de 2,5 s**, y mirando además de escuchar: `js/10k-arcade.js`
  retira la hoja de Arcade cuando la cuenta no lo ha encontrado, y una hoja
  retirada no avisa. La primera versión se quedó 2,5 s en blanco en ese caso.
- Medido (`window.__veloFuera`, ms desde abrir): Averno 36 con la hoja a los 23
  y Silkscreen, Tiny5 y Outfit cargadas; Catedral 60 con `celestibyte.woff2` a
  los 52; Blueprint 58; Cyberpunk 37; Arcade retirado 28; Tinta 23; la casa 38.
- **Y después de destaparse:** foto de los estilos de la barra, los botones y
  las tarjetas al empezar a irse la carga y 2,5 s después, con Averno: cero
  diferencias de color, letra, radio o borde.

**Lo que NO cubre:** la puerta sigue en los colores de la casa por decisión
(«La marca, dentro de un mundo»), y la pantalla de arranque nativa del APK es
un color fijo del sistema; cambiarla pide tocar lo nativo.

### 0.7.157.2 · 1 oct 2026

**La ruleta del anuncio dura lo mismo haya las versiones que haya, y para en
el número.** Eduardo: que no se haga exageradamente larga con cada versión, y
que se vean sí o sí la más vieja, las relevantes, algunas de relleno, la 0.8.0,
la 0.9.0 y aterrice en la 1.0.0; la de la beta, en la 0.8.0.

- **`hitoMuestra`** elige como mucho 36 filas para la beta y 56 para la 1.0
  (`HITO_FILAS`). Fijas: la primera, la primera de cada 2º tramo, las
  expansiones, las de `camino` con `"relevante": true` (0.7.14, 0.7.38,
  0.7.131, 0.7.136, 0.7.140, 0.7.146) y las tres últimas; el hueco que queda
  se reparte a partes iguales entre las demás. El giro sigue durando 4,8 y 9 s.
- **Para en «0.8.0» y en «1.0.0»** (`HITO_ETIQUETA`); «Beta» y «Lanzamiento»
  los dice la etiqueta de arriba. Las versiones se escriben con tres tramos
  (`hitoVer`: «0.8» es «0.8.0»).
- **La 0.8 se vuelve a meter en la ruleta de la 1.0.** `hitoCamino` deja fuera
  las entradas de hito, así que el día de la 1.0 el cruce a la beta no habría
  tenido su número. La prueba de la 1.0 inventa también una 0.9.

### 0.7.157.1 · 1 oct 2026

**El anuncio de un hito gira en el centro de la pantalla.** Eduardo: «al
centro debería salir la animación y el conteo; cerca de los últimos números,
subir a donde están ahora, y al acabar desplegar todo lo demás». El isotipo, la
etiqueta y la ruleta van juntos en `.hito-cabeza`, que nace bajada lo justo
para quedar centrada (`hitoCentrar`, medido después de `.show`). Al 80% del
giro sube a su sitio con la Web Animations API —nada de transiciones, que
aquí se congelan— y llega justo cuando la ruleta para; entonces se despliega
lo de abajo, como antes. Las luciérnagas se bajan lo mismo para posarse en el
isotipo. Medido en teléfono y PC: el centro de la cabeza en 422 de 844 durante
el giro y en 228 al acabar. Con «menos movimiento» no se mueve nada.
### 0.7.157 · 1 oct 2026

**Los paneles del anuncio de hito tienen diseño, y el número de versión deja
de ir en rojo.** Las pidió Eduardo mirando Novedades y el anuncio de la beta
con Averno puesto. Nació como 0.7.156 en la conversación del menú, a la vez que
la otra publicaba la suya; de aquella tanda se quedó fuera la insignia fija que
traía, porque la de `insigniaSVG` (figuras de nodos) es la que decidió él.

- **Los paneles del reporte, rehechos** (`hitoReporteHTML`): casilla llena con
  el icono, cifra de 36 px y el mismo icono de marca de agua en la esquina. Con
  un número impar de tarjetas la última ocupa la fila entera (una cuenta de
  tres días era una tarjeta y media pantalla vacía al lado).
- **El mapa de días**: eran rectángulos del ancho de la columna y los días de
  antes de empezar eran transparentes, así que una cuenta nueva enseñaba una
  caja vacía con tres rayas. Con ocho semanas o menos es un calendario —una
  fila por semana, con la inicial del día arriba—, y con más, una columna por
  semana. Lleva leyenda, el día de hoy marcado y la cuenta de la ventana.
- **El número de versión, neutro** (`.nov-ver`): tinta del mundo sobre un velo
  de ella misma. Iba relleno del acento: rojo sobre rojo en Averno, ilegible, y
  el rojo es «falló». «EXPANSIÓN» pasa al verde de la casa por lo mismo.
- Probado con una cuenta de 3 días y una de 162, a 720 y a 400 px: nada
  desborda.

### 0.7.156 · 1 oct 2026

**Las novedades de la 0.7.147 a la 0.7.151, publicadas, y la insignia de la
beta, rehecha.** Eduardo las aprobó: ya le salen a todos, no solo en su panel (0.7.155). Es un
3º y no un 4º de la 0.7.153 porque `main` ya iba en la 0.7.155.

**La insignia.** La medalla de la 1.0 (cinta, «1.0» y la letra de la etapa)
se cambió por solo el símbolo dentro de una figura de los nodos de Ramas, que
es lo que pidió y lo que ya hacía el sello de la alpha. Queda como lenguaje
para todo logro futuro: `insigniaSVG(tipo, simbolo)` en `js/01-base.js`, la
figura por su significado en el árbol (hexágono = hito, rombo = meta,
triángulo = acumular, círculo = compra). La alpha es hexágono con α; la beta,
rombo con β. En los dos hitos sale la de la etapa en que llegaste. Escrito en
«Las insignias» de `CLAUDE.md`.

**Dos cosas del reporte que se vieron en su captura.** El mapa de puntos con
cuatro semanas (alguien que acaba de empezar) estiraba cada columna a lo ancho
de la tarjeta y se leía como tres barras grises: las columnas miden 9 px. Y
los días desde que empezaste contaban desde `settings.inicio` aunque hubiera
actividad de antes (un respaldo importado): ahora cuentan desde lo más viejo
de las dos cosas.

### 0.7.155 · 1 oct 2026

**Ajustes → Novedades enseña los borradores sin pedir nada en la dirección.**
Eduardo lo abrió en la versión correcta y estaba vacío: todo está en borrador
y solo salía con `?novedades=borrador`. «Evita que sea necesario para poder
verlo siempre, total, solo estoy yo.»

- `NOVEDADES_BORRADORES_A_LA_VISTA` (`js/10l-novedades.js`), en `true`: el
  panel lista también los borradores, cada uno con su etiqueta «Borrador».
- **La ventana que sale sola al abrir no cambia**: solo lo publicado.
- Las herramientas de prueba (ver la ventana, probar los anuncios de la beta y
  la 1.0) siguen detrás de `?novedades=borrador`.
- **Hay que apagarlo antes de la beta**: ver «Apuntado y sin hacer».
- Sin entrada en `novedades.json`: no le cambia nada a quien usa la app.

### 0.7.154 · 1 oct 2026

**Todo interruptor se desliza, y en Averno el menú brilla al pasar el cursor.**
Las dos las pidió Eduardo mirando el menú de la cuenta en la PC con Averno.

- **El deslizamiento es del motor, no de cada pantalla.** Eduardo preguntó si
  cualquier interruptor, de hoy o de mañana y en cualquier mundo, podía enseñar
  su animación «como si fuese parte del motor». No se veía ninguna, y no por
  falta de CSS: casi todos los interruptores se REDIBUJAN al tocarlos
  (`innerHTML`), así que lo encendido deja de existir y aparece otro ya
  encendido; la transición que `.mod-sw i` tenía escrita no corría nunca. Y un
  fondo que sale de una variable se congela con una transición.
- **Cómo**: `instalarDesliza()` (`js/01-base.js`, encendido desde
  `js/11-arranque.js`) pone UN oyente en captura. Apunta dónde estaba lo
  encendido, y un turno después anima sobre el DOM nuevo con la Web Animations
  API. Dos figuras: **opciones** (la nueva se destapa por el lado por el que
  llega la pastilla, y sobre la vieja se retira una copia encendida: juntas son
  una ventana cruzando, con el material del mundo) y **perilla** (viaja con
  `translate`, sin pisar su `transform`).
- **El peso lo pone el mundo**: `--dur-media` y `--curva`. Medido: en la casa
  220 ms `ease`; en Averno 300 ms `steps(4)`. Con «menos movimiento» no anima.
- **Para lo que venga**: tres listas (`DESLIZA_GRUPOS`, `DESLIZA_PUESTO`,
  `DESLIZA_PERILLA`) y los atributos `data-desliza` y `data-perilla`. Está
  escrito en CLAUDE.md, «Los interruptores».
- Probado pulsando de verdad: Oscuro/Claro, Silencio/Con sonido y la perilla de
  Mis módulos. Las copias caen sobre el original al píxel y se retiran solas
  (con temporizador, no con `onfinish`: en una pestaña que no pinta, las
  animaciones no terminan y se quedarían encima).
- **Averno, el cursor sobre el menú**: el icono ya no se rellena ni se pone
  negro. Se aclara hacia el hueso y de noche lleva resplandor; de día no hay
  resplandor y la misma mezcla lo oscurece. Es la tercera vuelta de esto
  (0.7.147.10 sin relleno y negro, 0.7.148.3 con el rombo relleno y aún negro).

### 0.7.153.2 · 1 oct 2026

**El anuncio de la beta y la 1.0: los textos sin relleno y el número en
ruleta.** Eduardo, al leer los borradores: «no seas redundante, festeja, lo
hicimos bien tú y yo, no que vamos y le decimos eso al usuario». Los puntos que
tranquilizaban («no cambia nada de lo tuyo») o que repetían el resumen se
cayeron en las siete entradas; quedó lo que se celebra. El resumen de la beta
dice cuántas versiones hubo con `{versiones}`, que la app rellena contando
`camino` más las entradas de 3º publicadas hasta hoy (`novedadRellenar`): un
número escrito a mano en el borrador se habría quedado viejo el día del hito.

**La vía horizontal se cambió por una ruleta**, que es lo que pidió: el
contador de la primera versión, que giraba de arriba abajo, ahora pasa por
todas las versiones y se para en «Beta» (o en «1.0», pasando por la beta). Una
tira vertical con una fila por versión que se desplaza con `translateY`,
acelera y frena (cúbica), se desenfoca a toda velocidad (`veloz`) y enseña
tres filas con la de en medio nítida. La altura de la fila se mide después de
`.show`: antes, con la escena oculta, medía cero.

### 0.7.153.1 · 1 oct 2026

**El «antes y ahora» de las novedades ya no corta los nombres.** En una sola
fila, con diez puntitos, «Ambientes de la casa» se quedaba en «Ambi…»: ahora
el nombre va en su renglón y los puntitos con los números debajo, con una
raya entre filas. Y dos cosas de los borradores: el icono `paleta` de la app es
una paleta de hielo, no de pintor (las paletas de color van con `brush`), y
«5º» se leía como grados (ahora «5.º»).

### 0.7.153 · 1 oct 2026

**Los gráficos de las novedades, rehechos, y el anuncio de la beta y la 1.0,
rehecho con lo que pidió Eduardo al verlo.** Nada de esto lo ve hoy nadie más
que él en el modo revisión; por eso no lleva novedad propia.

**Los gráficos.** Eduardo: las barras eran largas, todas del mismo verde, sin
iconos, y el «antes y ahora» eran cuatro barras sueltas. Ahora hay cuatro
formas y `grafico` puede ser una lista: `cifras` (con icono y su tono),
`comparar` (puntitos apagados y encendidos, «1 → 5» y la diferencia en una
pastilla), `barras` (cortas, 220 px como mucho, cada una en su tono) y
`colores` (las paletas con sus muestras de verdad y su nombre, que es lo que
pidió: «cuando presentemos colores, mencionar con color qué colores son»).
Cada dato en uno de los ocho tonos de la app, escrito con la mezcla de
`tinta()`. La 0.7.147 y la 0.7.148 los estrenan. El exportador de Framer
dibuja las cuatro formas.

**El anuncio del hito**, punto por punto de lo que pidió:
- **«Beta» no se leía y no usar esa fuente**: el número, el título y el texto
  van en `--sans`; los mundos cambian `--tipo-cifra` y en Arcade y Averno la
  «a» y la «e» se perdían. Y sus reglas cuelgan de `#hito`, porque en Averno
  un `h2` suelto tiene las suyas y el título salía chico.
- **El estilo de cada mundo**: el acento entra por `--mint-macizo` (la cara
  viva en los dos modos) y los botones son los del mundo; el cielo sigue de
  noche, teñido del acento.
- **Una insignia distinta por hito**: sello hexagonal con α (beta) y medalla
  con cinta, «1.0» y α o β según cuándo llegaste (1.0).
- **Más tiempo al número, y en la 1.0 un desfile desde la primera versión**:
  el número recorre cada 3º publicado (4,8 s en la beta, 9 s en la 1.0), lento
  al salir y al llegar; al cruzar la 0.8 la etiqueta pasa de «Alpha» a «Beta»
  con un destello, y debajo una vía con un tramo por etapa y un punto que
  avanza. La lista es `camino` en `novedades/novedades.json` —los 156 3º de
  `VERSIONES.md`, de la 0.6.1 a la 0.7.152— más las entradas. En la prueba de
  la 1.0, sin betas todavía, se inventan 25 para que se vea el cruce.
- **«Tu parte en esto», con otro título y más datos**: «Tu alpha, en números»
  o «Tu camino hasta la 1.0»; días, días con algo hecho y su porcentaje, mejor
  racha, misiones, nodos, la habilidad más alta, nivel y rango, la primera
  misión con su fecha, y un punto por día de las últimas 26 semanas. Cada
  tarjeta en su tono y con icono, y aparece al bajar con su número contando.
  **Sin láminas**: las láminas son del aniversario, y aquí el espectáculo ya lo
  dio la escena; el reporte es para leerse con calma.
- Lo de debajo del número espera a que el desfile aterrice (`.llego`), porque
  el desfile dura distinto en cada hito.

**Comprobado** en la app servida en local: beta en la casa y 1.0 en Averno a
390 px, beta en Cyberpunk a 1440 px. El número en Outfit en los tres mundos,
el título en Outfit en Averno, el aterrizaje en «Beta» y en «1.0» con
«Lanzamiento», las nueve tarjetas del reporte marcadas al bajar, sin desbordes
ni errores; con «menos movimiento» sale el final quieto con los números ya
puestos.

### 0.7.152 · 1 oct 2026

**El anuncio de los dos hitos —la beta y la 1.0— ya está construido, apagado
hasta que lleguen.** Lo pidió Eduardo: «un anuncio muy especial en diseño para
cuando subamos de alpha a beta y el lanzamiento 1.0, con animaciones, y más
cosas». No cambia nada de lo que se ve hoy; por eso no lleva novedad propia.

- **Una cuarta clase, `hito`**, con `"hito": "beta"` o `"1.0"`. En vez de la
  ventana abre una escena a pantalla completa (`abrirHito`,
  `js/10l-novedades.js`), con su capa (`--piso-hito`, 395, y su línea en
  `CAPAS_QUE_TAPAN`). La partitura, en el CSS de `#hito`: noche, luciérnagas
  que vuelan al centro, el isotipo que se dibuja con dos ondas y el sonido
  `hito` que ya existía, la versión que tenías rodando hasta «Beta» o «1.0», y
  el texto. Se queda de noche en los dos modos y usa la menta de la marca, no
  el acento del mundo.
- **«Tu parte en esto»**: días en Norata, misiones cumplidas y nivel, contando
  hacia arriba, y una insignia según cuándo llegaste (Expedición alpha o
  beta). La 1.0 lee la fecha de la entrada de la beta para decidirlo.
- **Una vez por persona** (`settings.hitosVistos`, con la cuenta), y manda
  sobre la ventana si llega junto a otras novedades.
- **Con «menos movimiento»** sale el final, quieto, sin vuelo ni conteo.
- **Los dos borradores escritos** en `novedades/novedades.json` (`0.8` y
  `1.0`, sin fecha). Se prueban con `?novedades=borrador` → Ajustes →
  Novedades → «Probar el anuncio».
- **La etiqueta de la etapa sale del número**: «Alpha» hasta la `0.7.x`,
  «Beta» desde la `0.8` y ninguna en la `1.0`.
- `herramientas/novedades-framer.py` conoce la clase «Hito» y la marca como
  destacada.

**Comprobado** en la app servida en local, a 390 y 1440 px, las dos escenas:
capa 395, el título, «Beta» y «1.0», los botones visibles al final, las tres
cifras (213 días, 9 misiones, nivel 8 con el ejemplo y un inicio de hace 212
días), la insignia que toca, sin desbordes; al cerrar desaparece y en prueba
no apunta nada; con «menos movimiento» sale el final directo. Sin errores en
la consola. Al revisar los fotogramas salieron dos cosas, arregladas antes de
subir: el aro se veía antes que el isotipo (la animación iba con `both` y
pintaba su primer fotograma durante la espera) y las luciérnagas se posaban
debajo del isotipo.

### 0.7.151 · 1 oct 2026

**Las novedades se clasifican por tamaño, las grandes traen imagen y gráfico,
y el changelog del sitio sale del mismo archivo.** Lo pidió Eduardo al ver los
borradores: «para distinguir qué novedad es más grande que otras», y pensando
ya en el changelog de la web, «con imágenes alusivas de vez en cuando, o algún
gráfico bonito». Es un 3º y no un 4º de la 0.7.149 porque el 3º vigente era la
0.7.150 (el Resumen): la regla mira el tema del 3º vigente.

- **`clase` en cada entrada: `expansion`, `mejora` o `arreglo`**, por lo que le
  cambia a quien usa la app y no por el número. La expansión abre ventana con
  imagen y gráfico; la mejora, ventana con texto; **el arreglo no abre
  ventana**, sale el aviso chico. Etiqueta de color en la ventana y en Ajustes
  (acento, celeste, apagado: tonos de categoría, no de estado). La pregunta
  para decidir y la tabla, en `novedades/LEEME.md`.
- **`imagen` y `grafico`, opcionales.** La imagen vive en `novedades/img/`,
  nombrada por versión y sin sobrescribirse nunca; no está en `ASSETS` (se
  pide al verla) y no viaja en el APK, donde se quita sola. El gráfico son
  datos (`cifras` o `barras`) y la app lo dibuja con los colores del mundo.
  Las dos primeras imágenes son capturas de la app: Cyberpunk puesto (0.7.148)
  y las paletas de Blueprint (0.7.147).
- **`herramientas/novedades-framer.py`**: convierte el JSON en
  `novedades/framer.csv` para importarlo como colección del CMS de Framer
  (columnas en español e inglés, «Destacada», el cuerpo en HTML con los
  retoques, direcciones completas de imagen y gráfico) y dibuja cada gráfico
  como SVG para la web. Sin dependencias.
- **Arreglado: el resumen salía centrado en la ventana.** No era `.nov-res`:
  `.modal-card p` centra todo párrafo de cualquier cuadro y le ganaba por
  especificidad. Ahora se apunta a los párrafos de dentro de una novedad.
- **Arreglado: la tarjeta de «Ya está lista la versión» pisaba al rótulo del
  modo ejemplo y de pruebas.** La 0.7.149 llamó a sus piezas `.av-tx`,
  `.av-ic`…, y `.av-tx` ya era de `.aviso-modo`: sus reglas sueltas cambiaban
  aquel texto. Ahora son `.avv-*` y cuelgan de `.aviso-version`.
- **Las cuatro entradas que había, clasificadas** (en borrador): 0.7.150
  arreglo, 0.7.149 mejora, 0.7.148 y 0.7.147 expansiones con su imagen y su
  gráfico. Y la de esta, como mejora.

**Comprobado** en la app servida en local, a 390 y 1440 px: con solo un
arreglo aprobado no sale ventana, sale el aviso chico y queda apuntado como
visto; con una expansión aprobada sale la ventana con su etiqueta, la imagen
(1440 px de ancho natural, cargada), las tres cifras y el texto a la
izquierda; en Ajustes salen las cuatro etiquetas, las dos imágenes y las
cuatro barras; el rótulo del modo ejemplo vuelve a su forma. Sin desbordes ni
errores en la consola.

### 0.7.150 · 1 oct 2026

**El Resumen sin huecos después de juntar Talentos y Proyectos, «Tus cifras»
sin cortar en el teléfono, y el acomodo que se rehace al cambiar de pantalla.**
Lo pidió Eduardo: revisar los acomodos porque un módulo se fue al unirse con
otro y dejó un vacío.

- **El hueco de Proyectos.** «projects» salió de `MODULOS` en la 0.7.145 pero
  sigue siendo un candado. La tarjeta cerrada de Proyectos contaba como
  visible, `cuerpoCerrado` no encontraba su ficha y salía vacía: dos filas sin
  nada donde el acomodo la había puesto, para todo el que va por debajo del
  nivel 5. Medido: 160 px arriba a la izquierda en «Lo que construyo». Ahora
  `moduloDeCandado` (js/04-misiones.js) le da ficha —Proyectos, con el dibujo
  de Ramas— y la tarjeta sale con su candado, como las otras. De paso vuelve a
  contestar `avisoModuloCerrado("projects")`, que desde la 0.7.145 no hacía
  nada: tocar «crear proyecto» con el candado puesto no sacaba ningún cuadro.
- **Y el mismo hueco con Proyectos abierto y vacío.** Sin ninguna rama de
  proyecto en curso la tarjeta no se pinta, y el acomodo le guardaba su sitio
  igual: la columna acababa 160 px antes que las otras en los tres acomodos
  del monitor. Ahora `colocarAcomodo` solo reparte lo que se pintó, y lo que
  no, va al fondo de su columna para cuando tenga algo que decir. Si una
  columna no tiene ninguna lista que estirar, las otras se emparejan con ella
  o, si no pueden bajar, ella estira su tarjeta (una cifra centra su
  contenido).
- **El acomodo de laptop pegado en el monitor.** Las tres formas de escritorio
  escriben en la misma ranura: poner «El día» con la ventana a tamaño laptop
  —o estrenarlo así— y agrandarla dejaba en tres columnas el reparto de dos:
  la tercera vacía entera y «Tus cifras», la compacta, en vez de Expedición,
  Niveles e Invertido. Ahora un acomodo puesto se rehace por su nombre cuando
  cambia la forma o cambian las tarjetas que se pintan (`quizaReacomodar`,
  con la huella `puestas`), y el `resize` lo revisa sin esperar al siguiente
  clic. Un tablero movido a mano no se toca.
- **«Tus cifras» en el teléfono.** Cada celda deja 78 px y los rótulos salían
  «niveles en…» y «de expedic…». Ahora parten en dos renglones, con las tres
  cifras alineadas arriba. Medido a 375 y a 320 px: ningún corte.

Medido en monitor (1920), laptop (1440), tableta (1024) y teléfono, en cuatro
perfiles —nivel 2 con todo cerrado, nivel 4 con Proyectos cerrado, abierto sin
proyectos y con proyectos— y los tres acomodos de cada uno: cero huecos, cero
encimados, cero columnas desiguales y sin scroll (la tableta ya tenía 5 px en
«El día» y «Constancia», por el alto fijo de la racha).
### 0.7.149 · 30 sep 2026

**Las novedades: una ventana al estrenar una versión, su historial en
Ajustes, y el aviso de «ya está lista» que se queda.** Lo pidió Eduardo: el
aviso de actualización tenía que ser más llamativo y enseñar qué trae, y hacía
falta empezar a escribir un changelog que algún día sirva también para la
página del sitio. Es la primera versión con la regla nueva del 4º (arriba, «El
4º es del tema de su 3º»): no es de Cyberpunk, así que no es la 0.7.148.10.

- **`novedades/novedades.json`**: lo que cambió, contado para quien usa la app.
  Una entrada por cada 3º, con sus 4º dentro como `retoques`, y en inglés si
  se escribe. Es JSON para que lo pueda leer la web tal cual, y está en
  `ASSETS` (y en el paquete del APK) porque la ventana sale al abrir, a menudo
  sin red. Cómo se escribe y cómo se aprueba: `novedades/LEEME.md`.
- **Nada sale sin que Eduardo lo apruebe** (decisión suya): las entradas nacen
  en `"borrador"` y la app solo enseña las `"publicado"`. Se revisan en la app
  con `?novedades=borrador`, que en Ajustes → Novedades enseña los borradores
  marcados y un botón para ver la ventana tal como saldrá. Hoy hay tres
  borradores: 0.7.147, 0.7.148 (con sus nueve retoques) y esta.
- **La ventana de Novedades** sale al abrir si hay una entrada publicada que
  este dispositivo no vio: la más nueva entera, y cuántas más hay. Se apunta
  POR ENTRADA y no por versión, para que una aprobada días después salga igual.
  La primera vez que un dispositivo abre esto no enseña nada.
- **Si hubo versión nueva pero nada que contar** (un 4º, o un 3º aún en
  borrador), un aviso chico con el número y un botón a Novedades. Vale para la
  web y el APK; el del APK de la 0.7.148.9 se mudó aquí.
- **«Ya está lista la versión X» es una tarjeta arriba que se queda**
  (`avisoVersionLista`) hasta que se pulsa Actualizar o se cierra; cerrada,
  vuelve al volver a la app, no antes de cinco minutos. En la web del teléfono
  sustituye al toast de doce segundos, y en el APK al de la 0.7.148.9. En la
  computadora sigue el botón de la barra lateral.
- **Ajustes → Novedades**, al final de la lista (`js/10l-novedades.js`).
- **La regla del 4º, reescrita** en esta misma lista y en `CLAUDE.md`, y los
  cinco sitios de subir la versión (el quinto es su novedad en borrador).

**Comprobado** en la app servida en local, a 390 px: la primera apertura no
enseña nada y apunta lo visto; con una versión vista vieja sale el aviso
chico; con `?novedades=borrador` salen los tres borradores y la ventana de
prueba; con dos entradas aprobadas (simulado) sale la ventana con la 0.7.148,
«Y 8 retoques» y «una novedad más», y al cerrarla no vuelve; la tarjeta sale
arriba a 12 px y «Actualizar» hace lo suyo. Sin desbordes y sin errores en la
consola.

### 0.7.148.9 · 30 sep 2026

**El APK avisa de las versiones, y las busca más seguido.** Lo contó Eduardo:
su teléfono seguía en la 0.7.148.4 con la .8 publicada, no le decía ni cuándo
había una lista ni cuándo entraba, y de repente ya estaba en la última.

Las tres cosas que lo causaban, en `js/13-nativo.js`:

- **Preguntaba poco:** al abrir y al volver, con un suelo de diez minutos.
  Ahora es lo de la web: al abrir, al volver (suelo de un minuto), cada quince
  minutos a la vista y al recuperar la red.
- **Bajaba en silencio.** Ahora, en cuanto está lista, sale «Ya está lista la
  versión X» con un botón **Actualizar** que la estrena en el acto, detrás de
  la carga. Si se va sin pulsarlo, vuelve a salir al volver a la app (como
  mucho cada cinco minutos).
- **Entraba en silencio.** Si nadie pulsa, el complemento la pone al irse la
  app al fondo —eso era el «de repente»—. Ahora, al abrir con una versión más
  nueva que la última vista en ese teléfono, sale «Norata se actualizó a la
  versión X». La última vista se guarda en `norata-version-vista`.

Y **el tirón hacia abajo contesta en el APK**: busca en el acto (con tope de
30 s) y dice si la estrena, si ya estás al día o si no pudo preguntar. Antes
subía y bajaba sin decir nada, porque preguntaba al service worker y allí no
hay.

Nada de esto toca lo nativo: llega por la misma actualización y no hay que
reinstalar el APK.

**Comprobado** en el navegador con un puente de Android simulado: al abrir
sale el aviso de la versión lista y el del estreno, «Actualizar» estrena la
bajada, y el tirón contesta «lista». Sin errores en la consola. En el teléfono
de verdad no se pudo probar desde aquí.

### 0.7.148.8 · 30 sep 2026

**El cuerpo del aviso de reinicio del APK, en palabras de Eduardo:** «Para
terminar de mudarnos al nuevo mundo que elegiste, la aplicación necesita
reiniciarse un instante y aplicar todos los ajustes correctamente.» (con su
inglés). Sustituye al de la 0.7.148.7; lo demás del aviso no cambia.

### 0.7.148.7 · 30 sep 2026

**El aviso de antes de reiniciar el APK dice lo que pasa, con el isotipo liso
y un aro que baja suave.** Lo pidió Eduardo al verlo en Averno.

- **El isotipo, sin material.** Enseñaba la pieza del icono (el píxel de
  Averno, el vidrio de Catedral…); ahora es el isotipo de siempre en el color
  del mundo, igual que el del menú desde la 0.7.148.4. Con eso nadie leía ya
  `--marca-pieza` ni `--marca-vector` y `generar.py` dejó de generarlas:
  `css/mundos.css` baja de 496 a 447 KB y `css/arcade.css` de 25 a 15.
- **Los textos, directos.** Título «Norata necesita reiniciarse», el cuerpo
  «Para terminar de realizar los ajustes con el nuevo mundo, la app necesita
  reiniciarse un instante para aplicar todos los ajustes correctamente.» y el
  botón «Reiniciar ahora». Salen las adivinanzas de la 0.7.146.2.
- **El título, blanco en todos los mundos** (`--titulo-renace`), por encima
  del acento que tiñe los otros títulos. De día es la tinta: blanco sobre la
  tarjeta clara no se lee.
- **El aro, por fotogramas.** Se repintaba cada décima de segundo y a diez
  saltos por segundo bajaba a trompicones; ahora va con
  `requestAnimationFrame`, sin transición y con `geometricPrecision` para que
  el `crispEdges` de Catedral y Averno no lo escalone. Un reloj aparte cierra
  la cuenta aunque los fotogramas se paren con la app fuera de la vista.

### 0.7.148.6 · 30 sep 2026

**En Mi apariencia, lo de arriba se queda quieto y cada mundo se abre en su
renglón.** Lo pidió Eduardo: tocar un mundo al final de la lista cambiaba la
vista de arriba del todo, y para comparar había que subir a verla y bajar a
tocar el siguiente, una y otra vez.

- **Arriba, lo que llevas puesto**, con una etiqueta que lo dice («Mundo
  actual», o «Ambiente actual» si es un recolor). Sigue sirviendo para
  asomarse a los recolores —los ambientes, o las paletas del mundo puesto—, y
  entonces la etiqueta pasa a «Vista previa».
- **Un mundo se abre como plegable** debajo de su renglón, con la misma vista,
  su ficha, sus paletas en una fila de cinco y el botón de aplicar. Solo uno a
  la vez: abrir otro cierra el anterior, y tocar el abierto lo cierra. El
  renglón lleva una flecha que gira al abrirse. El mundo puesto no se abre:
  tocarlo lleva a la vista de arriba.
- La Noche de expedición abierta enseña los ambientes, para asomarse a ellos
  sin tener que quitarse el mundo primero.

Las funciones del escaparate (`pintarEscena`, `pintarFicha`, `pintarBoton`…)
reciben ahora el HUECO que pintan (`HUECO_ARRIBA` o `HUECO_PLIEGUE`,
`js/10i-apariencia.js`). La regla de los botones de Averno y Catedral pasó de
`#ap-escena` a los dos huecos, con la misma especificidad de `id`.

**Y un fallo que salió al probarlo:** el observador del botón medía y cambiaba
el alto dentro de su propio aviso, que lo volvía a disparar; el navegador lo
cortaba con un «ResizeObserver loop» y la red de seguridad lo enseñaba como
«Algo falló». Ahora solo atiende al ancho y mide en el fotograma siguiente.

**Comprobado** en la app servida en local, con Averno puesto: arriba se queda
Averno con su etiqueta mientras se abren Catedral, Blueprint y la Noche de
expedición; nunca hay más de un plegable; elegir una paleta de Catedral dentro
de su plegable la cambia en su vista; el modo claro llega al plegable; sin
desbordes a 390 px y sin errores en la consola.

### 0.7.148.5 · 30 sep 2026

**Cambiar la paleta del mundo puesto también pasa por la cortinilla, y el
plazo de emergencia de la carga ya no la corta.** Lo vio Eduardo en la PC:
«solo la primera vez que cargas el tema carga y cambia; cuando vuelves a
cambiar no se repite la secuencia».

- **La causa principal: las paletas.** Elegir un mundo o un ambiente pasa por
  `cambiarTapado` (cortina, cambio detrás, recarga y la carga con zoom). Pero
  elegir OTRA PALETA del mundo que ya llevas puesto se aplicaba en caliente:
  sin cortina, sin recarga. Así que el primer cambio se veía con su
  secuencia y los siguientes no. Y en caliente el árbol y las escenas, que se
  dibujan una sola vez, se quedaban con los colores de la paleta anterior.
- **El arreglo:** `cambiarTapado` recibe ahora QUÉ aplicar como una función
  (`() => ponerApariencia(id)` o, desde `elegirPaleta`, guardar la paleta y
  aplicarla), y la paleta del mundo puesto va por ahí. La de un mundo que solo
  se mira sigue guardándose sin recarga: no toca la app. Dentro del ejemplo,
  todo sigue en caliente, porque una recarga lo borraría.
- **Y un segundo fallo, cazado al medirlo:** el plazo de emergencia de 15 s
  del marcado (`destaparApp` en index.html, `destapar` en la puerta) no se
  cancelaba nunca. Si a los 15 s exactos de abrir la página había una carga
  puesta —la cortina de cambiar de tema, «Guardando lo último…»—, la escondía
  de golpe y enseñaba lo que tapaba. Ahora tiene nombre
  (`window.__plazoCarga`) y `cargaCerrar`/`cargaEntrar` lo sueltan en cuanto
  la app cierra la carga por su cuenta, que es la prueba de que arrancó. Si el
  arranque se cuelga de verdad, el plazo sigue rescatando como antes.
- **Medido a 1280 × 800:** con Averno puesto y la página abierta 15,6 s, la
  paleta cambia a los 242 ms con la cortina opaca todo el tiempo, se recarga y
  el arranque hace su zoom; el plazo queda en 0 tras arrancar. Mundo y
  ambiente siguen igual (casa y Tinta, con clic real en «Aplicar»). Sin
  errores.

### 0.7.148.4 · 30 sep 2026

**El logo del menú vuelve a ser el de siempre, en el color del mundo.** La
0.7.145 le ponía la pieza con el material del mundo —píxel en Averno y
Catedral, contorno en Blueprint, oro en Reliquia— y a Eduardo no le convenció
en el menú: «te doy permiso de recolorearlo, pero no de cambiarle el diseño».
Ahora el isotipo vectorial de siempre, abierto y plegado, se pinta con
`--marca-menu`, que cada mundo pone en su acento (`var(--mint)`, así que
sigue también a su paleta y a su cara de día). Sin mundo y en Arcade, la
menta de la marca.

**El icono del APK no cambia**: sigue con el material de cada mundo, y el
aviso de antes de reiniciar lo sigue enseñando (`--marca-pieza`, que ya solo
lee ese aviso).

**Comprobado** en la app servida en local, con el ejemplo sembrado: la casa en
menta; Averno y Catedral en rojo, Blueprint en celeste (azul hondo de día) y
Reliquia en lila, todos con el dibujo de siempre, de noche y de día; Arcade en
menta. Sin errores en la consola.

### 0.7.148.3 · 30 sep 2026

**Cambiar de mundo ya no parpadea, el menú responde al cursor en cualquier
mundo, y cuatro cosas llevan su color pase el mundo que pase.** Todo lo pidió
Eduardo mirando el menú en la PC con Averno puesto.

- **El parpadeo al cambiar de mundo.** La hoja de los mundos se engancha
  desde el script de arriba de `index.html`, y una hoja insertada así NO
  bloquea el primer pintado aunque esté en la cabeza: medido con
  `renderBlockingStatus`, salía «non-blocking». Tras la recarga la primera
  imagen salía sin el mundo y se corregía un instante después. Ahora lleva
  `blocking="render"` (y la de Arcade igual), y mide «blocking».
- **El cursor encima, en los menús de los mundos.** En Averno el icono de Mi
  perfil se volvía negro y los demás no reaccionaban: el ratón le ponía la
  tinta oscura del relleno, pero el rombo (con `!important`) no dejaba poner
  el relleno. Ahora el tono de cada fila va en cuatro variables (`--ic-tono`,
  `--ic-velo`, `--ic-lleno`, `--ic-sobre`) que la casilla lee, y Averno y
  Blueprint rellenan su propia figura: el rombo se llena del tono de la fila.
- **Los colores de la casa (`--casa-*`), que ningún mundo toca**, igual que
  `--estado-*`: el icono de Mi perfil lleva siempre el color del plan que
  pagas (clases `t-plan-*`: menta, lila de Fundador, oro si se acaba, coral si
  no se pudo cobrar), la chapa del plan en el menú de la cuenta también, y
  «Norata por dentro» va siempre en amarillo. Esto da la vuelta a lo de la
  0.7.147.10, que los pasaba al acento del mundo. `mundos/app.py` y
  `apariencias/css.py` se niegan a generar algo que redefina `--casa-*`.
- **El punto de la sincronía es un semáforo** y sale de `--estado-*`: verde
  sincronizado, amarillo sincronizando, rojo falló. En Averno «Sincronizado»
  salía con el punto rojo.
- **«Sesión actual» se mudó** de la ficha de «Tu cuenta» (donde ya se sabe) a
  la lista de cuentas del índice de Ajustes, en verde de la casa. La chapa de
  «Caducada» se queda en la ficha.

### 0.7.148.2 · 30 sep 2026

**Mi apariencia, revisada en todos los mundos.** Lo pidió Eduardo. Con cada
mundo puesto (Casa, Blueprint, Reliquia, Averno, Catedral, Cyberpunk y Arcade),
de noche y de día, en PC y teléfono, se miraron los mundos y ambientes uno por
uno y se comparó la tarjeta contra ese mismo mundo puesto de verdad, elemento
por elemento.

- **Arreglado: el texto de la tarjeta llevaba la tinta del mundo PUESTO.** La
  ventana copia las variables del mundo mirado, pero `color` llega heredado y
  ya resuelto desde la página. Ahora `.ap-escena.ventana` lo declara. Tras el
  arreglo, la tarjeta sale idéntica al mundo puesto en los seis, noche y día.
- **La etiqueta «Predeterminado» ya no pisa el icono de la Casa** (8 px de
  aire).
- Lo demás, sin fallos: nada se desborda, la vista de arriba no se corta, el
  botón cabe en su marco y ningún nombre de tarjeta sale recortado.

### 0.7.148.1 · 30 sep 2026

**La barra de abajo baja, y lleva un velo debajo.** Lo pidió Eduardo: los
botones del menú y el ＋ «siguen quedando muy arriba», sobre todo en el APK.

- **Más cerca del borde:** `.thumb-cluster` pasa de `18px + margen seguro` a
  `max(10px, 4px + margen seguro)`. Baja entre 8 y 14 px según el teléfono, y
  el ＋ con ella porque vive dentro. Medido a 375 × 812: la barra a 10 px del
  borde (antes 18).
- **El velo:** `.thumb-cluster::before`, una franja de 104 px (más el margen
  seguro) pegada abajo que va del transparente al fondo del mundo puesto
  (`--bg`: 62 % a media altura, 93 % abajo). Separa los botones de lo que
  pasa por detrás al desplazarse. Al salir de `--bg` vale en todos los mundos,
  paletas y en el modo claro sin reglas propias — comprobado en la casa de
  noche, de día y en Averno. De día aclara, que es lo correcto sobre papel.
- **Solo con la barra abajo.** En el teléfono tumbado (el carril) y en
  escritorio (la barra lateral) el velo se apaga: no tiene nada que separar.
  Comprobado a 844 × 390 y a 1280 × 800.

### 0.7.148 · 30 sep 2026

**Cyberpunk, el quinto mundo.** Salió del laboratorio de mundos
(https://claude.ai/artifact/CwegthWZ2BwqVNc354zHWk), donde Eduardo lo eligió
antes que Talavera y lo aprobó con sus paletas y su cara de día.

- **«Visor, no marco».** Los paneles grandes (`.panel`, `.sum-card`) no llevan
  marco: cuatro escuadras, una regla de marcas arriba y la esquina de abajo a
  la derecha cortada en chaflán, con su filo dibujado. Las filas de las listas
  no lo llevan, por lo mismo que el latón de Reliquia. Letra Chakra Petch
  (600 y 700, latino, incrustada) y los títulos desdoblados.
- **El acento es cian, no el amarillo ácido de la lámina**: el amarillo en
  Norata es «en curso» y aviso. El magenta queda de segundo tono.
- **Cinco paletas y dos caras**: Visor (de partida), Ácido, Cobalto,
  Ultravioleta (de «darkworld9», la que trajo Eduardo) y Voltaje, la quinta,
  que se gana con el tercer rango y lleva el amarillo del icono porque él lo
  pidió así. Sintético se descartó. Cada paleta es otro juego de tokens del
  MISMO bloque genérico (`mundos/cyber/cyber.py`), no un recolor por anclas.
  De día: papel frío teñido del acento, el acento partido en vivo (rellenar)
  y hondo (escribir, 4,5 sobre la tarjeta), y el visor dibujado con los tonos
  hondos, que con el cian vivo sobre papel no llegaba a 3.
- **La racha es una placa** (`heroCircuito`, `js/05d-racha-mundos.js`): un
  chip y siete pistas, una por día, que no se cruzan. Lo que contó enciende
  su pista y por ella corre un paquete de datos; el núcleo se enciende y sale
  «EN LÍNEA» cuando la última pista ACABÓ de trazarse (la regla del sello de
  Blueprint, 0.7.147.3). Las semanas de antes son chips pequeños.
- **Rangos**: Señal, Enlace, Protocolo, Núcleo y Leyenda. Cosas y no oficios,
  como en Reliquia, para que ninguno marque género.
- **Dónde se dio de alta**: `FUENTES` y `LISTOS` de `mundos/app.py`, la
  entrada en `MUNDOS` y `PALETA_DE_RANGO` de `js/10i-apariencia.js`,
  `temaRacha` en `js/05c-racha.js`, y la lista del script de arriba de
  `index.html` —sin ella, quien lo tenga puesto vería la casa un instante al
  abrir—. El icono del menú y del APK ya existían en amarillo y se quedan
  así: es el de Voltaje.

Probado en el laboratorio y en la app servida: cinco paletas por dos caras
por siete pantallas en teléfono y PC, sin desbordes ni errores.
### 0.7.147.11 · 30 sep 2026

**En Mi apariencia, el botón lleva la cara del mundo que miras.** Lo pidió
Eduardo: con Averno puesto y mirando la Casa, «Aplicar» salía con el escalonado
de Averno. La tarjeta ya copiaba los colores del mundo mirado, pero la forma de
un botón no es un color: son reglas atadas a `html[data-apariencia]`, que en la
página son las del mundo PUESTO. Imitarlas a mano por mundo
(`#ap-escena[data-mundo]`) se quedaba en «parecido».

- **El botón va en su propio marco** (`#ap-boton`, `pintarBoton` en
  `js/10i-apariencia.js`), como la vista de arriba: su `<html>` lleva el mundo,
  la paleta y el modo que se miran. Sale idéntico por construcción, en todos los
  mundos y ambientes, y en los que vengan. Vale para «Aplicar» y para «Ver
  Norata Pro/Fundador».
- El marco es uno y se reutiliza, para que no parpadee a cada vistazo; se mide
  solo cuando cobra ancho (con Ajustes cerrado mide cero), y sigue al modo día.
- Comprobado contra un documento con ese mundo puesto de verdad: forma, radio,
  relleno y letra, iguales en Casa, Blueprint, Reliquia, Averno, Catedral y
  Tinta. Fondo transparente, sin desborde en teléfono, y el clic llega a
  `elegirApariencia`.

### 0.7.147.10 · 30 sep 2026

**El Pomodoro llega por nivel, los iconos del menú se visten con el mundo, y
Ajustes adelgaza.** Todo lo pidió Eduardo mirando Ajustes con Averno puesto;
lo vio antes en una página con capturas de los cinco mundos.

- **«Mi plan» deja de ser fila y vive dentro de Mi perfil**, debajo de «Tus
  datos». La fila de Mi perfil dice ahora lo que decía la suya (Fundador ·
  Vigente, su piedra y su tono), solo con cuenta. `abrirAjustes('plan')` y
  `mostrarAjuste('plan')` siguen valiendo —hay botones por toda la app— y abren
  Mi perfil a la altura del plan (`seccionDeAjuste`). Sin cuenta el marco del
  plan se esconde: su «Crear mi cuenta» abría la misma pantalla.
- **Orden nuevo**: Mi perfil, Mi apariencia, Mis módulos, Mi almacenamiento.
- **«Más preferencias», plegado** (`details.aj-mas`): cómo te hablo, moneda,
  tiempo al día, dónde se te cae y exigencia. El idioma se queda fuera. Mi
  perfil pasa de 2815 px a 617 plegado, medido a 420 de ancho.
- **«Cómo te hablo» no marcaba la opción elegida.** `renderGenero` preguntaba
  `preguntaGenero()` para saber si la app está en español, y desde la 0.7.121
  esa función también dice «no» cuando YA hay género guardado (es para que la
  bienvenida no pregunte dos veces). Así que en cuanto alguien elegía, el panel
  dejaba de repintarse: se guardaba «f» y ninguna salía marcada. Ahora pregunta
  por el idioma.
- **Blueprint con casilla propia**: sin relleno, línea fina y marcas de corte
  en las esquinas, todo en `currentColor`. Eduardo vio que ahí «no cambió
  nada»: Averno y Catedral ya tenían casilla y el menú solo la heredó.

- **Pomodoro en el nivel 4** (`MODULO_NIVEL`), entre Ramas (3) y las ramas de
  proyecto (5): lleva candado en el menú, el aviso al tocarlo, su peldaño en la
  escalera, su fila cerrada en Mis módulos y en el informe, y su tarjeta de
  presentación al entrar la primera vez (`TUTO_PASOS`). El 4 es elección mía;
  se cambia en esa tabla y nada más.
- **El nivel solo abre**: `moduloConCosas("jornada")` NO mira `state.jornada`,
  que `jPaso` sembraba cada cuarto de segundo para todo el que tuviera el
  módulo encendido. Mira un tramo apuntado, uno corriendo o el modo dormir.
  `jornadaEncendida()` pasa a `moduloUsable`: con candado no corre el reloj ni
  sale la píldora.
- **Los iconos del menú en un mundo.** El lila de Fundador y el amarillo de
  «Norata por dentro» eran de la casa y dentro de un mundo se leían como de
  otra app. Ahora Fundador toma el acento del mundo y la trastienda su tinta
  secundaria (clase nueva `t-trastienda`, que en la casa se ve igual que
  `t-oro`). El oro del plan que se acaba y el coral del impago se quedan: son
  avisos. Lo genera un bloque común de `mundos/app.py` para todos los mundos.
- **La forma, del material**: rombo en Averno y esquina cortada en Catedral,
  para `.aj-ic` y `.mm-ic`. En Averno el rombo no se llena al pasar el ratón,
  así que el dibujo conserva su tono.
- Medido: la casa sale idéntica; en Averno, Catedral, Blueprint y Reliquia las
  tres filas (normal, Fundador, trastienda) salen con los tonos del mundo.

### 0.7.147.9 · 30 sep 2026

**La carga con zoom, para todos.** Eduardo la aprobó tal cual («déjala así»):
se quita el interruptor de prueba y desde ahora la ve todo el mundo al abrir
la app y al entrar a una cuenta.

- **Quitado, por nombre:** `cargaZoomPuesto()` y su pregunta en `cargaEntrar`
  (`js/10c-portada.js`); el bloque «PRUEBA de la carga con zoom» del script de
  arriba de `index.html` y el `<div id="rotulo-carga">`; las tres reglas
  `html.carga-zoom #rotulo-carga` de `css/estilos.css`. `?carga=zoom` y
  `?carga=no` ya no hacen nada; la llave `norata-carga-prueba` que quedara en
  alguna pestaña no la lee nadie y muere al cerrarla.
- **`cargaVisible()` cuenta la salida como carga puesta.** Hasta aquí la
  contaba como quitada, y lo que preguntara en ese segundo y medio —el aviso de
  sesión caducada al terminar una sincronía, deslizar para actualizar— podía
  salir a media animación, cruzado con la marca. Lo que se abre al entrar ya
  espera al final (`cargaEntrar`), así que no se pierde nada.
- **La puerta no cambia.** Allí el formulario releva a la carga en seco al
  pintarse y nunca pasa por el zoom. Medido: sin sesión, la app manda a la
  puerta y la carga de la puerta se quita a los 53 ms, como antes.
- **Medido en los caminos de entrada:** abrir la app ya dentro (la salida
  empieza a los 3,04 s y la carga se quita a los 4,58 s); entrar a una cuenta
  (`adoptarSesion`): la página ya lleva los 3 s, así que el zoom arranca al
  momento, dura 1,5 s y después sale el saludo. Sin errores en ninguno.
- **Lo que queda de la prueba y NO se quita:** el `:not(.sale)` de
  `CAPAS_QUE_TAPAN` y todo el telón. Son la animación, no el interruptor.

### 0.7.147.8 · 30 sep 2026

**La carga con zoom se vuelve un portal, y la ventana de vuelta llega un
segundo después.** Las dos cosas las pidió Eduardo mirando la simulación.

- **El telón.** El fondo de la carga ya no se desvanece parejo: se queda el
  tono plano y la app se ve SOLO por el hueco del isotipo, como por una
  ventana. De 250 a 750 ms la ventana se abre desde el centro del hueco, y
  luego crece con el zoom hasta tapar la pantalla. Es `.carga-telon`, una capa
  del color del fondo con un rectángulo recortado (`clip-path: path(evenodd,
  …)`) que se repinta en cada cuadro leyendo la escala de la marca. No es un
  hijo de la marca a propósito: ahí se escalaría con ella y el navegador
  tendría que dibujar una capa gigante.
- **La escala final ya no es 40 fijo:** es la que haga falta para que el hueco
  tape la pantalla con holgura (nunca menos de 40). En un monitor de 1920 un
  40 dejaba el hueco en 1060 px y se habría visto el borde del telón.
- **Medido en teléfono (375 × 812), congelando:** a 600 ms la ventana empieza a
  abrirse dentro del logo; a 1250 ms la app se ve solo por el hueco, con el
  oscuro alrededor; a 1400 ms la ventana ocupa casi toda la pantalla. Al
  terminar, el telón se retira con la carga.
- **La ventana de vuelta, con un segundo de espera** (`setTimeout(…, 1000)` en
  `js/11-arranque.js`): primero se ve el tablero y después llega la ventana.
  Medido: la carga se oculta a los 4,575 s y la ventana sale a los 5,594 s.
  Vale también sin el zoom. Y como el tutorial sale a los 500 ms, la ventana
  ahora llega después de él y se calla si el tutorial está abierto.
- Si la prueba del zoom se quita, del telón hay que borrar además
  `cargaTelonPintar`, `HUECO_MEDIO`, `HUECO_RADIO`, `cargaRectRedondo` y las
  reglas `.carga-telon` y `.carga.sale .carga-msg`.

### 0.7.147.7 · 30 sep 2026

**La vista previa de una rama ya no corta el primer nodo.** Con dos ramas por
fila la tarjeta mide la mitad, y centrar en lo que sigue dejaba el principio
cortado en el borde (en Salud se leía «…correr una vez»). Lo pidió Eduardo:

- **Con dos por fila, arranca por el principio** a lo ancho; a lo alto sigue
  mirando lo que sigue. Una rama larga se desliza para ver el resto.
- **En cualquier tarjeta, si lo que sigue ya se ve arrancando por el
  principio, se arranca por el principio.** Con una por fila también se
  cortaban 11 px del primer nodo sin enseñar nada nuevo.
- Nada cambia de pie ni a pantalla completa, y un encuadre que ya moviste se
  respeta.

### 0.7.147.6 · 30 sep 2026

**Con la carga con zoom, lo que se abre al entrar espera a que termine la
salida.** Lo vio Eduardo en la simulación: la ventana de vuelta salía al
EMPEZAR el zoom, debajo de la marca, y sus letras blancas asomaban por el hueco
mientras el botón menta se fundía con el logo. Congelado parecía un fallo de
dibujo; en movimiento, un cruce raro.

- `cargaEntrar()` se cumple ahora al TERMINAR la salida, no al empezarla, y
  `cargaZoom` devuelve cuánto tarda para que la espera sea exacta. Medido: la
  carga se oculta a los 4,555 s y la ventana sale a los 4,558 s.
- Vale para todo lo que va detrás en el arranque: la ventana de vuelta, el
  tutorial y la elección de idioma.
- Con la carga de siempre (`?carga=no`) no cambia nada: la promesa se cumple
  al momento, como antes.

### 0.7.147.5 · 30 sep 2026

**La ventana de vuelta tras una ausencia sale por fin.** Lo que se apuntó de
paso en la 0.7.147.1: `quizaVentanaDeVuelta` se llama al abrir la app justo
después de cerrar la carga, y en ese instante `#carga` ya se estaba yendo
(`.fuera`) pero aún no tenía `.oculta`. `CAPAS_QUE_TAPAN` la contaba como capa
encima y la ventana se callaba antes de apuntarse como vista, así que **no
salía nunca**, en ninguna apertura.

- Reproducido antes de tocar nada: un perfil con su última actividad hace 10
  días, `vueltaDatos()` con datos, y la ventana sin salir.
- El arreglo es el selector: `#carga:not(.oculta):not(.fuera):not(.sale)`. Una
  carga que se va ya no tapa: lo de debajo es lo que se ve. Como efecto, la
  página deja de estar quieta durante el desvanecido, que es lo correcto.
- Comprobado con la carga de siempre, con la del zoom (sale a los 3,05 s,
  justo al empezar la salida, y se descubre a través de la marca) y en una
  segunda apertura, donde ya no se repite.
- Si la prueba del zoom se quita, el `:not(.sale)` puede quedarse: sin esa
  clase no hace nada.

### 0.7.147.4 · 30 sep 2026

**La leyenda de las formas cabe en un renglón con dos ramas por fila.** En el
acomodo Grande la tarjeta mide la mitad y la leyenda entera se partía en tres
renglones. Ahí se queda con las cuatro figuras y su tecla, que es lo único que
no se dice en otro sitio; en Amplio y a pantalla completa sigue entera.

### 0.7.147.3 · 30 sep 2026

**El sello de Blueprint cae al final del dibujo.** Eduardo: «debe salir solo
al final de todo el dibujo, cuando lo hayas concluido por completo». Salía
estampado desde el primer instante, mientras la torre se seguía trazando
debajo. Ahora `heroTorre` calcula cuándo termina el último trazo vivo (su
retraso más los 1,1 s de `trazaDesdeCero`) y el sello cae 0,15 s después, con
un golpe corto (`selloCae`). La animación va en un grupo de dentro
(`.pl-sello-cae`) porque una transformación CSS en el de fuera pisaría su
`transform` de SVG, que es la posición y el giro. Con menos movimiento sale
quieto desde el principio. Medido: 2,6 s en la tarjeta y 3 s en «Tu racha».

### 0.7.147.2 · 30 sep 2026

**Lo que quedaba abierto de la auditoría de Ramas**, y un fallo que salió al
probarlo. Lo pidió Eduardo al ver la auditoría con sus palomitas.

- **Urgente: Ramas en Blueprint estaba rota desde la 0.7.146.3.** La pleca
  vivía en el `::after` de la tarjeta, y Blueprint escribe ahí su cota («4 de
  10»). Todo lo que la pleca ponía y la cota no —`bottom`, `right`, `width`, el
  borde— se le pegaba a la cota: salía un rectángulo negro con rayas que
  cruzaban media pantalla. **La pleca es ahora su propio elemento
  (`.rama-pleca`)**, y un pseudo-elemento vuelve a tener un solo dueño.
  Medido en los cinco mundos: solo Blueprint lleva cota, y la pleca va de
  arriba abajo en todos.
- **En Blueprint la etiqueta Talento/Proyecto va al centro, encima de su
  cota** (Eduardo). Montada a la izquierda cortaba la flecha de la medida. Sale
  del generador (`mundos/app.py`): la cota de una tarjeta con etiqueta baja
  14 px para dejarle sitio.

- **Buscar en todas las ramas.** Un campo arriba de «Tus ramas» busca en los
  nombres y en las etapas, sin distinguir acentos. Mientras se busca, los
  resultados son la pantalla y las tarjetas se apartan. La búsqueda vive en
  memoria, no en el estado.
- **El cabo de otra rama se toca y lleva allá** (al primer requisito sin
  terminar). La zona del dedo cae dentro del rótulo, así que el dibujo no
  cambia de tamaño.
- **Los requisitos del formulario, por rama** y con la del nodo primero, cada
  grupo con su rótulo. Antes era una lista plana de todos los nodos.
- **Crear desde el mapa pide la cifra:** una compra, su importe (no acepta
  cero), y Acumular, hasta dónde. Nacían con 0 y con un 1000 que nadie eligió.
  Cancelar no crea nada.
- **Subir y bajar una rama** desde su ···. El orden es el de
  `ui.ramasTalentos`, que ya se sincroniza.
- **Arreglado: la vista de lista rompía la rejilla.** Cada fila era un
  `<button>` con los botones de sus etapas dentro, y un botón dentro de otro no
  existe: el navegador cerraba la fila en la primera etapa, el pie se salía de
  la tarjeta y la tarjeta de la rejilla. En PC a dos columnas se descuadraba.
  La fila es ahora un `div` con `role="button"` que se abre también con Enter.
  Se buscó el mismo fallo en Resumen, Misiones, Habilidades, Ajustes, las
  fichas y el formulario, contando botones escritos contra botones en el DOM:
  ninguno más.
- De paso: el buscador dice «Ya es tuyo» o «Terminado» según la clase de la
  rama, no «Permanente»; a pantalla completa la leyenda ofrece «M salir de
  pantalla completa»; y el campo de búsqueda no lleva el marco que los mundos
  ponen a todos los campos.

### 0.7.147.1 · 30 sep 2026

**La carga del inicio se va con un zoom que atraviesa la marca. EN PRUEBA,
apagada para todos.** Lo pidió Eduardo: que la carga dure un poco más (3 s
mínimo) y al terminar haga un zoom hacia el frente y se desvanezca, con
velocidad variable, «como en motion graphics».

- **Encender:** `mi.norata.app/?carga=zoom`. **Apagar:** `?carga=no`. Vive en
  `sessionStorage`: en esa pestaña se queda puesta al recargar, que es como se
  vuelve a ver; con la pestaña cerrada desaparece. Un rótulo menta abajo a la
  izquierda recuerda que está puesta, con «otra vez» y «quitar».
- **Solo al ENTRAR:** abrir la app (`js/11-arranque.js`) y entrar a una cuenta
  (`adoptarSesion`). Las esperas cortas se van con el desvanecido de siempre.
  La puerta no la lleva: allí el formulario releva a la carga en seco al
  pintarse, así que no hay nada que atravesar.
- **El mínimo cuenta desde que se abrió la página**, no desde que la app está
  lista: a quien ya tardó 3 s por la red no se le suman 3 más.
- **La coreografía (1,5 s), en `cargaZoom`:** el texto se hunde; la marca toma
  aire (baja a 0,86) mientras el anillo se abre como una onda; luego un zoom
  exponencial hasta 40 veces, desde el centro del hueco del isotipo —a esa
  escala el hueco es más grande que la pantalla y la app aparece a través de
  él—; se desvanece en los últimos 300 ms y el fondo se abre a la vez.
- **Medido, no mirado:** el panel del navegador no avanza las animaciones, así
  que se congelaron y se llevaron a mano a cada instante. Eso cazó dos cosas
  de la primera versión: el zoom grande pasaba ya invisible (se desvanecía a
  media salida) y **en los últimos milisegundos la marca y el fondo volvían a
  aparecer**, porque a una animación sin fotograma del 100 % el navegador le
  inventa uno con el valor de partida. Ahora todas lo llevan.
- `cargaEntrar()` devuelve una promesa y **hay que esperarla**: el tutorial, la
  elección de idioma y el aviso de la sesión preguntan si la carga sigue puesta
  y se callan si sí. Llamados durante el mínimo se habrían perdido.
- Con «menos movimiento» pedido, se va con el desvanecido de siempre (el
  mínimo sí se respeta).

**Visto de paso y sin tocar:** `quizaVentanaDeVuelta` (la ventana tras una
ausencia) se llama justo después de cerrar la carga, cuando `#carga` todavía
no tiene `.oculta`, y `CAPAS_QUE_TAPAN` la cuenta como capa encima: la ventana
se calla. Pasaba igual antes de esto; se deja apuntado.

**Al decidir, qué tocar:**

- *Si se queda:* en `js/10c-portada.js`, `cargaEntrar` deja de preguntar
  `cargaZoomPuesto()` (y esa función se borra); en `index.html`, el bloque
  «PRUEBA de la carga con zoom» del script de arriba y el `<div
  id="rotulo-carga">`; en `css/estilos.css`, las reglas `html.carga-zoom
  #rotulo-carga` (tres). Borrar por nombre, no por rango.
- *Si no se queda:* lo mismo, más `cargaEntrar` vuelve a ser `cargaCerrar` en
  sus dos llamadas, y se borran `cargaZoom`, `cargaSoltarZoom`, sus dos
  llamadas en `cargaMostrar` y `cargaCerrar`, la condición `sale` de
  `cargaVisible` y la regla `.carga.sale`.

### 0.7.147 · 30 sep 2026

**Cinco paletas por mundo, diez ambientes, y los mundos se ven desde Mi
apariencia.** Salió entero del laboratorio de mundos, donde Eduardo lo fue
eligiendo pieza por pieza.

- **Cinco paletas por mundo** (regla de Eduardo). Cuatro llegan con el mundo
  y **la quinta se gana con el tercer rango de su camino** (nivel 18): un
  mundo se paga, y cerrar tres de cinco habría sido entregar la compra
  incompleta. `PALETA_DE_RANGO` en `js/10i-apariencia.js`.
  - **Blueprint:** Cian (la de siempre), Archivo, Prisma, Acero y Láser.
  - **Reliquia:** Terciopelo (la de siempre), Granate, Lapislázuli, Esmeralda
    y Obsidiana. Cada una cambia el forro, el acento y **el metal** (oro, oro
    rosa, plata), y el astrolabio de la racha lo sigue.
  - **Catedral:** + Rosetón.
  - **Averno:** Tormento (era Sangre; el id sigue siendo `sangre`), Lamento,
    Plaga, Ruina y Estigia (id `cienaga`). El Tormento de antes se apagó:
    quien lo tenía vuelve a la de partida (script de arriba de `index.html`).
  - Blueprint y Reliquia no las escribe nadie a mano: las recolorea
    `mundos/recolores/` desde su bloque, dentro de `mundos/app.py`. **Primera
    vuelta descartada:** girar el matiz salía monocromo («no se salen de una
    misma línea de color»). Ahora cada paleta declara sus papeles con colores
    complementarios de paletas de Lospec y se interpola en OKLab. El aviso y
    el peligro no se tocan, y el generador se niega a escribir si una tinta
    no llega a 4,5. Cada paleta lleva solo lo que cambia: sin eso
    `mundos.css` crecía un 40 %.
- **El mapa de talentos de Blueprint, hondo** en todas sus paletas: el azul
  medio de antes se veía «plastoso».
- **Norata clásico llega a diez ambientes:** Cobre (nivel 10), Zafiro (16,
  Pro, el único acento libre que quedaba: azul aciano) y Oliva (30). **Duna,
  rehecha** como desierto de verdad (arena, con el índigo del atardecer).
- **Mi apariencia, homologada:** 5 por fila en la PC y 2 en el teléfono, y
  los ambientes con la muestra de las paletas (dos bolitas, sin el icono;
  `--mu-segundo`, elegido a mano en `apariencias/datos.py`). **La tarjeta es
  una ventana al mundo que miras** (`vestirVentana`): toma sus variables
  aunque lleves puesto otro.
- **Averno y Catedral sin rojo duro:** el botón principal, el interruptor
  encendido, «Nuevo», el filtro elegido y el volumen pasan a sangre honda
  (el rojo mezclado con la tarjeta y un filo rojo de un píxel).
- **Las Habilidades conservan su forma en todos los mundos:** la tarjeta con
  sus esquinas en diagonal y el icono en su gota. Catedral y Averno las
  aplanaban.
- **Averno:** en el teléfono el saludo del Resumen ya no baja los botones; y
  con Plaga la racha entera va en verde.
- **Reliquia:** sin la malla de capitoné detrás de la racha.

### 0.7.146.3 · 30 sep 2026

**Retoques de la pantalla de Ramas.** Los pidió Eduardo mirándola en Averno.

- **La pleca de la izquierda llega de arriba abajo.** Se apartaba 14 px de cada
  punta para no salirse de las esquinas redondas; ahora es el borde izquierdo de
  una caja con la curva de la tarjeta, así que en la casa se afina al doblar la
  esquina y en un mundo de esquinas rectas llega entera.
- **Sin la raya de avance bajo el título.** La pastilla «4 de 10» ya dice lo
  mismo, y vacía era una raya morada que partía la tarjeta.
- **El selector Amplio | Grande ya no sale recortado.** Vivía dentro de
  `.sec-acciones` y heredaba el borde, el relleno y el radio de pastilla de
  «Plegar todas». La regla va ahora solo a los hijos directos, las pastillas
  usan `--r-pastilla` (rectas en los mundos de píxel) y el elegido tiene la
  misma cara que el Mapa | Lista de cada tarjeta.
- **La cuenta «4 de 10» va en neutro.** Salía en el acento del mundo, y en
  Averno el rojo se leía como fallado; es una cuenta, no un estado.
- **La pista de arriba se despega del panel** (14 px) y va en el celeste de
  aviso con su «i», para que se lea como una nota que se cierra y no como una
  fila más del panel.
- **Vuelve la leyenda de las formas y los atajos**, que se fue en la 0.7.146:
  en la tarjeta, abajo a la derecha; a pantalla completa en PC, flotando
  centrada abajo sin franja propia. En el teléfono enseña las cuatro figuras y
  «sostén para elegir varios». Se esconde mientras se eligen varios, que es
  cuando manda la barra de lo elegido.

### 0.7.146.2 · 30 sep 2026

**El aviso antes de reiniciar el APK, rehecho, y la entrada sin el icono de
Android.** Lo pidió Eduardo al ver la 0.7.146.1 en su teléfono.

- **El aviso ya no explica.** «Para que el icono cambie, la app se reinicia»
  sonaba a «¿en serio reinicias por eso?». Ahora insinúa: *Esto no se queda
  aquí adentro — Una parte de lo que elegiste vive fuera de la app. Norata se
  cierra un instante para llevarla a su lugar. Cuando salgas, búscala.* Botón:
  «Llévala ya».
- **No se puede saltar**: sin cancelar, sin clic fuera, y con una cuenta de 10
  segundos que reinicia sola. Si la app se cierra antes, el aviso vuelve al
  abrir.
- **Va con el diseño**: tono menta (en un mundo, su acento) y no el coral de
  alarma que salía con `avisar`; en vez de un icono de catálogo, la pieza del
  propio mundo —la del menú— dentro de un aro que se vacía con la cuenta.
  `avisarRenacer` en `js/10i-apariencia.js`, estilos `.renace-*`.
- **La pantalla de arranque de Android, sin icono.** Al abrir, el sistema
  ponía el icono de siempre en medio antes de que la app pintara nada. Es
  nativo: lo quita el instalador de `mundos/iconos/android/` (paso nuevo, en
  `styles.xml`) y hace falta volver a armar el APK una vez.

**Comprobado en Chromium** con el complemento simulado, a 390 px: el aviso en
la casa y en Blueprint, el clic fuera no lo cierra, a los 10,0 s se cierra
solo, y el flujo entero pide el reinicio solo al final. El instalador, sobre
un proyecto de prueba con el tema de Capacitor: añade las dos líneas y la
segunda vez no toca nada. Falta verlo en el teléfono.

### 0.7.146.1 · 30 sep 2026

**El icono del APK ya no deja el mundo a medias.** Eduardo lo probó en su
teléfono con la 0.7.145: al elegir un mundo se veía el cambio un instante, la
app se cerraba, el icono sí cambiaba, y al volver el tema no estaba. El
reinicio llegaba a los 0,3 s de guardar, y el WebView escribe `localStorage`
al disco unos segundos después: matar el proceso tan pronto se llevaba el
mundo recién elegido.

El orden nuevo es el que pidió él:

1. La pantalla de carga, nunca menos de 2,5 s (`CAMBIO_MINIMO`), para que el
   mundo baje su hoja de estilos y quede guardado.
2. La app recarga y sale entera con el mundo nuevo.
3. Un aviso, «Falta el icono», con un solo botón: **Aceptar**.
4. Al aceptar, se reinicia y vuelve con el icono nuevo.

`recargarApp` ya no reinicia: apunta el icono pedido (`norata-icono-pedido`)
y recarga cuando pasa el mínimo. `revisarIconoPedido` (`js/13-nativo.js`)
espera a que la app termine de arrancar, y si el icono puesto ya es el que
toca, olvida el pedido sin preguntar. Y se quitó el cambio de icono al irse
la app al fondo: también se disparaba en la recarga misma del cambio de
mundo. En la web no cambia nada.

**Comprobado en Chromium con el complemento simulado:** la recarga llega a
los 2,6 s, sale el aviso con «Aceptar», solo entonces se pide el reinicio, y
al volver a abrir ya no pregunta. Falta verlo en el teléfono.

### 0.7.146 · 30 sep 2026

**Talentos y Proyectos son ya un solo módulo: Ramas.** Lo pidió Eduardo tras
la auditoría del 29 de septiembre: la misma estructura para las dos cosas, con
la fuerza del árbol de Talentos y sin perder la lista de Proyectos. Lo que hay
dentro de una rama se llama **nodo**, y una rama es de una de dos clases:
**talento** (lo logrado es tuyo para siempre) o **proyecto** (se vigila su
ritmo y avisa si se estanca). Cada rama se ve como **mapa** o como **lista**.

**Los datos: formato 3.** Todos los nodos viven en `state.perks`; la clase de
la rama va en `ui.ramaClase` y su vista en `ui.ramaVista`. `mudarProyectos()`
(`js/01-base.js`) muda lo de antes al abrir, y es determinista e idempotente:

| Encargo | Nodo |
| --- | --- |
| tarea | meta |
| entrega, decisión | hito |
| gasto | compra |
| terminado / etapas hechas / en pausa / soltado | lo mismo, con su historial |

Un proyecto con el nombre de una rama que ya existe se muda como «X
(proyecto)». El XP y los puntos de expedición no se mueven: medidos antes y
después sobre datos de v2 hechos a mano, con choque de nombres y todos los
estados. **La fusión con un dispositivo viejo muda los DOS lados antes de
juntar** (`js/10-fusion.js`): sin eso, lo que bajaba de un teléfono en v2
entraba sin mudar.

**Lo que cambió al usarlo:**

- **La pantalla de Ramas** (`renderTree`, `js/06-detalle.js`): un panel arriba
  para las dos clases, la etiqueta Talento/Proyecto montada en el borde de la
  tarjeta, el título que baja de línea en vez de cortarse, la pleca izquierda en
  el color de la rama (tenue, y entera en la que estás) y la tira plegada con
  más información. En PC se elige **Amplio** (una por fila) o **Grande** (dos);
  en el teléfono siempre Amplio.
- **La ficha de un nodo, rehecha** (`renderPerkDetail`, `js/08-formularios.js`):
  qué es → **una sola acción** según su estado → etapas → conexión → lista →
  de qué depende y qué abre → datos → historial plegado. Lo delicado (pausar,
  soltar, cambiar de tipo, rendirse, deshacer, borrar) vive en el ··· de arriba.
  Volver regresa a donde estabas, no siempre al árbol.
- **Un tipo nuevo, Acumular (triángulo):** una cifra que crece hasta un
  objetivo, en dinero, km, libros, horas o veces.
- **El puente con otros módulos, opcional en todo tipo menos la compra:** una
  meta avanza sola con una misión (hasta N veces), un hito se logra solo al
  llegar una habilidad a un nivel, y Acumular suma con cada misión cumplida. Se
  cuenta DERIVADO de las marcas de la misión desde el día en que se conectó, no
  se guarda un contador (`revisarPuentes`, llamado desde
  `revisarNivelExpedicion`).
- **Una lista voluntaria en cualquier nodo**, que no cuenta para el avance.
- **Cambiar de tipo**, con la lista de qué se conserva (✓) y qué se pierde (!)
  antes de confirmar. Las etapas no se tiran: pasan a la lista.
- **El plazo es opcional:** Sin plazo · 1 mes · 3 · 6 · 1 año · Otro. Una rama
  de proyecto nace sin plazo; una de talento, con el año de siempre. Una meta
  sin plazo no vence nunca.
- **Pausar y soltar** (venían de Proyectos) valen para todo nodo. En pausa el
  plazo se congela y al retomar se corre la fecha.
- **El «+» grande abre una hoja con lo más común primero**: en Misiones, una
  misión en cada columna que ya existe; en Ramas, un nodo en la rama que ves,
  luego en las otras, y al final una rama nueva (eligiendo su clase; la de
  proyecto sigue pidiendo el nivel 5).
- **Misiones en PC**: hasta cuatro columnas llenan el ancho; con cinco o más
  mantienen su anchura y se desliza de lado, sin apretarlas.
- **A pantalla completa en PC el mapa no tiene bordes**, y si lo tuyo queda
  fuera de la vista sale «Tus nodos quedaron fuera de vista · Mostrar». En el
  teléfono no: ahí el dedo tiene que poder bajar la página.
- **En el teléfono, sostener un nodo solo lo ELIGE** (y desde ahí se borran o
  se agrupan varios). Ya no sale el menú de clic derecho ni se levanta el nodo
  para arrastrarlo: parecía que el mapa se descomponía con el dedo.
- **Borrar varios nodos de golpe**, con deshacer; deshacer un acomodo ya no se
  lleva el avance por delante.
- **El icono grande de la ficha dibuja la figura de su tipo** (rombo, hexágono,
  círculo, triángulo) en los cuatro mundos.
- **Límites del plan Gratuito: 4 ramas y 15 nodos por rama.** La bienvenida
  siembra 3 áreas para dejar hueco a una rama propia.

**Los colores de estado** (verde hecho, amarillo en curso, coral fallo) salieron
antes, en la 0.7.143.4; aquí se usan en todo lo nuevo.

**Lo que queda del módulo viejo:** `renderProjects`, `openProjectForm` y el
modo `"proyectos"` del lienzo siguen en el código pero ya no se llega a ellos
(`showView` manda `projects`, `project` y `project-form` a Ramas). Se quitan en
una tanda aparte: son cientos de líneas y ahora mismo no estorban.

**Comprobado en la app** (local, Chromium, 375 px y PC): la ficha en los seis
estados del ejemplo (hecho, en curso, en pausa, soltado, cerrado y abierto) sin errores; cambiar de meta a Acumular conserva las etapas en la
lista; una meta conectada a una misión pasa a en curso a la segunda marca y se
logra sola a la tercera; el plazo «Otro» no se confunde con los fijos; sostener
un nodo con un toque simulado lo elige sin abrir menú; sin desborde lateral y
con la pleca de color a la vista. En inglés, 291 frases nuevas y ninguna que
falte en las pantallas recorridas con `?i18n=audita`.

### 0.7.145 · 30 sep 2026

**Cada mundo viste la marca del menú.** El isotipo de la barra lateral, abierta
y plegada, toma el material del mundo puesto: píxel con canto de hueso en
Averno, píxel con su sombra en Catedral, contorno blanco en Blueprint, lila con
canto de oro en Reliquia, y píxel menta en Arcade. La silueta es la de siempre
en todos, y la palabra «Norata» no cambia.

Reescribe una regla: hasta ahora «un tema puede cambiarlo todo menos quién
eres», y ningún mundo tocaba `--marca-iso`. Ahora la silueta no la cambia nadie
y el material solo un mundo, y solo en el menú: la puerta, la portada, el
favicon, el icono de la app y los correos siguen en menta, y un ambiente no la
toca nunca. El reparto, en «La marca, dentro de un mundo» de
`apariencias/LEEME.md`.

**Cómo:** dos variables que pone el mundo (`--marca-pieza`, `--marca-vector`) y
dos reglas junto a `.side-brand`. Los dibujos los genera
`mundos/iconos/generar.py`, el mismo que hace los iconos de la app de cada mundo
(también en esa carpeta, sin usar todavía), y los estampan `mundos/app.py` en
`css/mundos.css` y `mundos/arcade.py` en `css/arcade.css`. Cada uno lleva cara
de día donde el tono de noche se perdía sobre papel.

**Comprobado en la app** (servida en local, con el ejemplo sembrado): con la
casa se ve el isotipo vectorial y ninguna imagen; con cada uno de los cuatro
mundos y con Arcade, el vectorial queda en `visibility: hidden` y la pieza
dibujada ocupa su sitio, de noche y de día. Sin errores en la consola.

**Y en el APK, el icono de la pantalla de inicio también es del mundo.**
Elegir un mundo o Arcade ya recargaba la app detrás de la pantalla de carga;
en el APK esa recarga pasa a ser un REINICIO cuando el icono tiene que
cambiar: Android enciende la entrada del mundo, apaga las demás, y la app se
cierra y se vuelve a abrir ya con él. Lo pidió Eduardo así, y solo para el
APK: en la web el icono lo fija el `manifest` y no se toca.

- `recargarApp()` (`js/01-base.js`) sustituye a `location.reload()` en los
  dos sitios que cambian de apariencia (`cambiarTapado` y `arcadeAlternar`).
  En la web recarga igual que antes.
- `norataIcono` (`js/13-nativo.js`) decide qué icono toca —el mundo, Arcade
  o la casa; un ambiente no tiene icono— y se lo pide al complemento
  `IconoNorata`. También al irse la app al fondo y sin reiniciar, para lo que
  cambia sin que nadie lo elija (un plan que vence y devuelve la casa).
- **Lo nativo no llega con la actualización**: el complemento, los dieciocho
  iconos adaptativos y el trozo de manifiesto están en
  `mundos/iconos/android/`, con los pasos para copiarlos a la carpeta de
  Android y reinstalar el APK una vez. Un APK sin eso no tiene el complemento,
  `norataIcono` no se define y la app cambia de mundo como siempre.

**Comprobado en la web** (Chromium, en local): `recargarApp` sin complemento
recarga al momento. Con un complemento de mentira inyectado, elegir Blueprint
le pide `{icono: "plano", reiniciar: true}` y no recarga (espera el reinicio);
volver a la casa pide `casa` y, como no hay nada que cambiar, recarga. El
reinicio de verdad en un teléfono **no está probado**: pide el APK nuevo.

### 0.7.144 · 29 sep 2026

**Catedral y Averno suenan cada uno a lo suyo, y ningún logro suena a
derrota.** Desde la 0.7.141 eran dos mundos con el mismo sonido: Catedral
apuntaba al material del gótico de antes y el Averno nuevo lo tomaba
prestado. Se eligió en el boceto «El sonido de Norata», con los catorce
momentos de la casa, Catedral y Averno lado a lado
(https://claude.ai/artifact/FFN8qAzr28YroBbgfboPFd).

- **Catedral**: órgano, clavecín (sube la escalera de las misiones), campana
  y coro, en menor armónica. Sin tambores de guerra, trombones ni retumbo, como
  estaba escrito en `apariencias/LEEME.md`. **Su recap del aniversario es el
  que ya sonaba**: el del gótico de antes, con su tambor.
- **Averno**: frigia (la segunda menor pegada a la tónica), tambores de guerra
  en galope, trombones, retumbo, un gong, una marimba de HUESO y el LATIDO.
  **Recap propio** (Eduardo: «no representa Averno y es demasiado parecido a
  Catedral»): abre con el latido, galopa, va en quintas por la frigia con el
  hueso en el arpegio y cierra en mayor.
- **El golpe del candado es de tono fijo en los dos**, para aguantar los
  ochenta toques seguidos de la 0.7.142.1.

**Lo que sonaba a derrota, y ya no:**

1. **La subida de una habilidad en la casa** tocaba mi-la-do-mi: un la menor
   (los grados salían de la pentatónica). Ahora do-mi-sol-do en todos.
2. **El nivel de expedición en la casa** acababa en la y la subida quedaba en
   el aire. Remata en do mayor, arriba; el módulo que se abre, igual.
3. **Las campanas de iglesia llevan una tercera menor dentro** (parcial
   1,183) y volvían menor cualquier final. La de Catedral y el gong de Averno
   van con tercera mayor (1,25).
4. **Un logro no puede bajar.** El hito de Catedral iba del napolitano a do y
   todas las voces caían medio tono: «como derrota». Ahora sol → do con cada
   voz subiendo o quieta; el de Averno, si bemol → do.
5. **En Averno, las quintas al aire del final también se oyeron como
   derrota**, y el gong caía una octava por debajo de todo. Lo oscuro queda en
   el camino (escala, tambores, hueso, latido) y todo logro cierra en do
   mayor, con el gong en el do de en medio. En Arcade, el nivel ya no se queda
   en el quinto grado.

Comprobado en node con el motor tal cual se publica: los catorce momentos en
los seis sonidos y los seis recaps sin un error, cada subida acaba en mayor,
el golpe del candado pasa como toque, y nada pasa de 1,1 kHz. No se pudo abrir
en el navegador: el cupo de servidores lo tenían otras conversaciones.

### 0.7.143.7 · 29 sep 2026

**Averno: Cocito y Ponzoña pasan a llamarse Lamento y Plaga.** Eduardo: «no le
pega nada ese nombre». Con Sangre y Tormento queda una serie de estados del
infierno. Cambia solo el nombre que se ve: los id (`cocito`, `ponzona`) se
quedan, porque es lo que cada dispositivo guardó, y quien ya tenía una de las
dos la sigue teniendo.

Y las paletas de Averno y dos de Catedral (Alabastro y Bronce) no tenían su
nombre en inglés: salían en español con la app en inglés. Ya lo tienen.

### 0.7.143.6 · 29 sep 2026

**Catedral: la racha se lee, y en el menú ya no es un clon de Averno.** Lo pidió
Eduardo mirándolo en vivo.

- **Las letras del candelabro** («no se leen a duras penas, sobre todo la que
  choca con el soporte»): iban a 11 px en la letra de las cifras, y la vela de
  en medio cae justo encima del fuste. Ahora van en CelestiByte a 14 px con un
  contorno del color del fondo, como las del sello de Averno, y se leen encima
  del hierro.
- **El brazo del candelabro** medía un píxel menos por la derecha y el rombo de
  ese lado se quedaba flotando. Ahora es simétrico.
- **Las velas de «Semanas de antes»** («demasiado compactadas»): la vela es
  más ancha, y su número y sus fechas pasan a CelestiByte.
- **Los títulos de Catedral en la letra de Eduardo.** En la 0.7.141 él eligió
  «píxel claro, sin gótico», y yo puse Pixelify Sans, que era la opción de la
  prueba; él quería su **CelestiByte**, la de Arcade. Ya no se incrusta ninguna
  letra de títulos en `css/mundos.css` (baja de 293 a 282 KB): CelestiByte la
  declara `css/estilos.css` y se baja al usarla.
- **Averno y Catedral en Mi apariencia**, que salían iguales (el mismo rojo, la
  misma casilla): Catedral se enseña en el índigo de su vitral, con un token
  nuevo, `--m-muestra`, en `mundos/datos.py`, y cada uno lleva su figura: el
  rombo de Averno y la losa de Catedral.

**Y en Averno, las esquinas incompletas.** El recorte a 45° quita píxeles, no
los dibuja: en una pieza con borde propio se comía el borde en las cuatro puntas
(Eduardo lo vio en «Actualizar», el botón de la barra de la PC). Se buscaron
todas midiendo —piezas con `clip-path` y borde visible sin `border-image`, en
siete pantallas, noche y día, teléfono y PC— y eran tres: los botones de icono,
los «+» de añadir y ese botón. Ahora llevan el marco de esquina cortada, que sí
trae el corte dibujado; el de actualizar, en oro (`--av-marco-bisel-oro`, nuevo
en `mundos/averno/averno.py`). La misma medida, repetida, da cero.

**Y el candado va encima del título, en todos los temas.** En el cuadro de un
módulo cerrado el título salía arriba y el aro con el candado debajo; Eduardo
lo quiso al revés: primero lo cerrado, luego cuánto falta. Como el título es la
cabecera del cuadro y el aro va dentro del texto —y ese cuadro lo comparten
todos los avisos—, se ordena solo con CSS y solo cuando el cuadro lleva el aro
(`.modal-card:has(> #modal-msg .cerr-aro)`, en `css/estilos.css`). Medido en la
casa, Tinta, Averno, Catedral, Blueprint y Reliquia: aro, título, texto y
botón, en ese orden.

### 0.7.143.5 · 29 sep 2026

**La frase de la puerta se lee en dos renglones, y el banco se limpió.** Lo
pidió Eduardo viendo «Nada de lo que construiste se fue a ningún lado. Te
estaba esperando.» en una sola línea de 850 px en PC: se leía como titular.

- **La caja.** `.puerta-cita` lleva `max-width: 24ch` y `text-wrap: balance`.
  Medido a 1440: esa frase pasa de 1 renglón a 2, las cortas siguen en 1 y
  las largas quedan en 3.
- **Esa frase tenía además un fallo:** el sujeto de «te estaba esperando» se
  leía como «nada» — «nada te estaba esperando». Y decía lo mismo que otras
  dos. Se quitó.
- **Fuera, por las reglas del banco** (`PUERTA_FRASES`, `js/12-login.js`):
  «Los días que no abriste la app…» (taller de superación), «Nadie lleva un
  año seguido…» (proverbio), «Lo de hoy se marca de un toque…» y «Rachas,
  niveles y XP…» (descripción de producto), «Ganas XP por lavar los platos…»
  (enredada) y «Tu constancia, por fin…» (sin vuelta).
- **Entran dos:** «Tus cosas no se enteraron de que te fuiste.» (quien
  vuelve) y «La racha cuenta semanas, no días. Un mal martes no te la
  tumba.» (quien llega; es verdad desde 0.7.135). Las dos con su inglés en
  `js/00b-textos-en.js`, y las seis quitadas, fuera del diccionario.

### 0.7.143.4 · 29 sep 2026

**Un check es verde en todos los mundos.** Lo pidió Eduardo viendo la palomita
de un talento logrado salir ROJA en Catedral: el rojo se lee como incompleto o
fallado, justo lo contrario de lo que decía.

- **La causa.** La chapa de «hecho» del mapa se pintaba con `--mint-macizo`,
  que es el ACENTO, y el acento es lo que cada mundo cambia: rojo en Catedral
  y Averno, morado en Reliquia, azul en Plano, blanco o negro en Tinta.
- **El arreglo.** Nacen los tonos de estado en `css/estilos.css`:
  `--estado-hecho` (verde Norata), `--estado-curso` (amarillo) y
  `--estado-fallo` (coral), cada uno con su `-tinta` y su `-soft`, más
  `--sobre-estado` para la tinta de encima. Los usan la chapa del mapa, las
  casillas de las etapas de talentos y encargos, los requisitos cumplidos, la
  etiqueta de estado de la ficha, el panel de «Permanente», la ventana de una
  caja y los avisos de vencido y estancado.
- **Para que no vuelva.** `mundos/app.py` y `apariencias/css.py` se niegan a
  generar un mundo o ambiente que redefina `--estado-*`. La regla está en
  `CLAUDE.md` (La paleta) y en `apariencias/LEEME.md`.
- **Medido:** la chapa sale verde en los once mundos y ambientes, las seis
  paletas propias y los dos modos. Los archivos generados salen idénticos.

### 0.7.143.3 · 29 sep 2026

**El astrolabio de Reliquia, centrado y con los días que ya cuentan
encendidos.** Lo pidió Eduardo viéndolo en vivo:

- **Centrado.** El dibujo se hace al ancho que mide el hueco, y si el hueco
  cambiaba de ancho sin que cambiara la ventana —la barra lateral, la letra de
  un mundo que llega tarde, el tablero que se acomoda— se quedaba pintado al
  ancho viejo y corrido a un lado. Ahora un `ResizeObserver` sobre el hueco
  (`vigilarArteRacha`) lo vuelve a pintar. Y a lo alto va centrado en su
  espacio, con 26 px de aire sobre la «D»: antes tocaba el mensaje de arriba.
- **Los tres estados se distinguen.** «Ya pasó sin nada» y «todavía no llega»
  eran dos grises casi iguales. Ahora el día pasado es un gajo sólido y
  apagado, el que no ha llegado es casi el fondo del disco, y hoy —si todavía
  no cuenta— lleva un borde de oro que late.
- **Un día que ya cuenta brilla.** Además del gajo en oro, lleva debajo un
  resplandor dorado que respira (`rq2-aura`). La escena se queda de noche en
  los dos modos, así que la regla de «de día no hay resplandor» no aplica.
- **Los gajos, casi juntos**: el hueco entre ellos baja a menos de la mitad, y
  el anillo se lee como anillo y no como siete piezas.
- **Los orbes de las semanas de antes son de oro siempre.** El nivel ya dice
  cuántos días tuvo la semana; la que contó lo lleva pleno y la que no, más
  apagado. En lila no se leía como un orbe que se llena.

**Comprobado** a 390 y 1280 px: el disco a 0 px del centro del hueco, también
después de encogerlo 60 px sin tocar la ventana; 26 px de aire arriba y 24-26
abajo; cuatro días encendidos con su resplandor, y sin errores.

### 0.7.143.2 · 29 sep 2026

**Tu mundo ya no se cae a la casa al abrir, y la racha lo sigue.** Eduardo:
«muchas veces me sale la versión de base» y «aparece el diseño de la fogata
más a menudo de lo que debería». Eran dos fallos que se veían juntos:

- **La apariencia se revisaba antes de que llegara el plan.** Al terminar la
  sincronía, `refrescarApariencia` preguntaba si el mundo seguía siendo tuyo;
  si el plan todavía no había contestado, `PLAN` era el «libre» de partida, un
  mundo de Pro no pasaba y la app lo bajaba a la casa. Cuando el plan llegaba,
  nadie volvía a preguntar (`planCargar` solo repintaba), así que te quedabas
  en la casa toda la sesión. Ahora `planCargar` vuelve a revisar al contestar
  el servidor, y **ante la duda se queda lo que elegiste**: mientras el plan no
  haya contestado (`PLAN_CONFIRMADO`), un «no puedes» no quita nada. Congelar,
  nunca quitar, también aquí.
- **La tarjeta de la racha no se enteraba del cambio.** El objeto se decide al
  pintarla, y si la apariencia llegaba después se quedaba la fogata hasta
  volver a entrar al Resumen. Ahora un observador sobre `data-apariencia` y
  `data-material` la rehace sola (`rehacerRachaSiCambio`). Medido: pintada en
  la casa, cambiar a Reliquia la rehace con el astrolabio al instante.

**El sello de Averno vuelve al marco de la 0.7.143**, que es el que gustaba:
el mismo tamaño, un aro fino y otro más fino por dentro, y rombos chicos. La
0.7.143.1 lo había engordado y agrandado, y perdió el encanto. Lo que se queda
es la NITIDEZ, que era lo que se pedía: se mide con aquella rejilla y se dibuja
en una el doble de fina, así que los bordes bajan en escalones pequeños. Va un
poco más abajo (24 px de aire sobre la «D») y encoge lo justo si no cabe:
medido, 12 px sobre la franja en el teléfono y 16 en la PC, y en «Tu racha»
todo dentro de la escena.

**Las fechas de «Semanas de antes», a 12,5 px** (antes 11), sin pisarse a 390.

### 0.7.143.1 · 29 sep 2026

**El sello de Averno, más fino y más legible.** Eduardo, viéndolo en vivo:

- **El aro, a doble resolución.** El sello va en una rejilla el doble de fina
  que el candelabro, así que sus bordes ya no se leen a escalones gruesos; el
  aro tiene dos celdas de grueso para no perder presencia.
- **La estrella, más gruesa**: 2 px apagada y 3,2 encendida (antes 1 y 2).
- **Las letras de los días, con presencia y con aire.** Van a 14 px, en tinta
  clara con un filo oscuro y la de hoy en sangre, y por FUERA de los rombos.
  El sello se mide para dejar 22 px arriba, así que la «D» ya no toca el
  mensaje de la tarjeta. Medido: 28 px de aire en el teléfono y 31 en la PC,
  y en «Tu racha» todas las letras caben dentro de la escena.

### 0.7.143 · 29 sep 2026

**Cada mundo tiene su racha.** Hasta ahora Catedral y Averno usaban la fogata
de la casa, y Blueprint y Reliquia llevaban el plano y la vitrina de la
0.7.135. Eduardo eligió los cuatro objetos en ocho vueltas de boceto con la
app dentro (https://claude.ai/artifact/CwegthWZ2BwqVNc354zHWk), y las fichas
en otro (https://claude.ai/artifact/UAmxkGbBue3wLvyzfdwCyj):

| Mundo | Objeto | Semanas de antes | Se dice |
| --- | --- | --- | --- |
| Catedral | el candelabro de pie: una vela por día | la vela, encendida si contó | semana encendida |
| Averno | el sello: siete rombos y la estrella de siete puntas | el rombo de doble filete | semana sellada |
| Blueprint | la torre: cada día traza una parte | la de siempre | semana trazada |
| Reliquia | el astrolabio: cada día dora un tramo | el orbe que se llena con los días | semana dorada |

- **Cada mundo trae el suelo de su escena**: sillares en Catedral, brasas y
  marco de hueso en Averno, papel cuadriculado en Blueprint y terciopelo
  apagado en Reliquia. El paisaje queda solo para la casa.
- **«Semanas de antes» va sobre una franja opaca**, con letra de 11 a 13 px:
  encima del muro de Averno o del papel de Blueprint los rótulos de 10 px no
  se leían.
- **Lo que se anima se ve completo sin la animación.** Los tramos del
  astrolabio, las puntas del sello y las líneas del plano nacían invisibles y
  solo aparecían si su animación llegaba al final; si el navegador la frenaba
  o la reiniciaba al redibujar, se quedaban a medias. Ahora están dibujados de
  base y la animación solo los traza encima. Arregla también el plano de
  Blueprint de antes.
- **La araña del astrolabio gira siempre.** Solo giraba con la semana
  encendida, y como la semana empieza en domingo, de domingo a martes estaba
  quieta para todos. Con la semana encendida va al doble y su estrella se
  prende; el tramo de hoy late.
- **Archivo nuevo:** `js/05d-racha-mundos.js`, registrado en `index.html` y en
  `ASSETS`. Solo añade a las tablas de `js/05c-racha.js`; la casa, sus
  ambientes y Arcade no cambian.

**Comprobado:** los cuatro mundos y la casa, en la tarjeta y en «Tu racha», a
390 y a 1280 px, sin errores y sin nada que se salga de lado.

### 0.7.142.1 · 29 sep 2026

**Romper el candado suena en cada golpe, y siempre igual.** Sonaba lejano y a
saltos: solo sonaba cuando se abría una grieta nueva, como mucho una vez por
segundo, y encima la regla de la ráfaga (tres sonidos en segundo y medio) se
comía casi todos. Con ochenta toques seguidos eso no daba ninguna respuesta.
Eduardo lo pidió al revés: el mismo golpe a cada toque.

- **`puedeSonar(ctx, alToque)`** (`js/01-base.js`): lo que responde a un toque
  se salta la regla de la ráfaga y no cuenta para ella, así que la rotura del
  final sigue sonando. Lo demás de la regla no cambia: con la app fuera de la
  vista no suena nada. Es la única excepción, y va marcada con `toque` en el
  momento `grieta` de `js/01c-sonido.js`.
- **El mismo tono en cada golpe**: la madera de la grieta ya no cambia de tono
  al azar (en la casa y en Averno/Catedral).
- **Comprobado**: doce golpes a 90 ms suenan los doce, la rotura suena justo
  después, y cinco fiestas seguidas siguen cortándose en la tercera.

### 0.7.142 · 29 sep 2026

**Catedral tiene sus propios rangos.** En la 0.7.141 llevaba prestados los de
Averno —Ceniza, Sello, Leviatán, Legión, Abadón—, que son demonología y en una
iglesia no tenían sentido. Ahora son las partes de la obra, de abajo arriba:
**Piedra, Columna, Campana, Vitral y Rosetón**, cada uno con su versículo en la
fiesta de rango y su dibujo en píxel. La tabla y el porqué, en la sección de
Catedral de `apariencias/LEEME.md`.

Quien ya iba por un rango no pierde nada: el rango sale del nivel, que no se
toca, y lo que cambia es el nombre y el dibujo con que se enseña.

**Comprobado:** Mi expedición en el teléfono (el aro, las constelaciones y la
lista de los cinco, sin salirse de lado) y la fiesta de rango con su versículo.

**Y seis arreglos de Averno que pidió Eduardo mirándolo en vivo:**

- **Botones con el marco cortado.** La inclinación a 45° les comía el borde
  en las dos puntas («Entrar con otra cuenta», «Ver el informe»). Ahora solo
  se inclinan los macizos; los que tienen borde llevan el marco de esquina
  cortada de las tarjetas.
- **Menos decorado debajo.** El bisel de los botones rojos pasa de 3 px de luz
  y 3 de sombra a 1 y 2.
- **Aspecto y Sonido ya no se cortan.** El interruptor elegido llevaba un marco
  de sangre de 6 px que lo engordaba 12; ahora el marco lo pone la caja, y el
  relleno es menor.
- **La barra del volumen tiene diseño, en toda la app.** Solo llevaba
  `accent-color` y cada navegador ponía la suya (en Chrome, dos carriles grises
  con un hueco). Ahora se dibuja entera, con lo lleno en el color de la app; en
  Averno es una barra de vida con tirador en rombo.
- **El calor de abajo, pegado al borde y animado.** Iba en el fondo de la
  página con dos escalones duros (18 y 72 px) y se leía como una franja
  flotando más arriba. Pasa a su propia capa fija, con un degradado suave, y
  las chispas suben como en el boceto. Se quedan quietas si el sistema pide
  menos movimiento.
- **En la PC el sello del fondo es casi el doble** (1040 px, centrado), porque
  a 560 se perdía entre las columnas.

### 0.7.141 · 26 sep 2026

**Dos temas donde había uno: Averno es ahora hueso y sangre, y el gótico se
llama Catedral.** Eduardo pidió el Averno de la 0.7.136 «más oscuro, más
demoníaco», lo rehicimos en siete vueltas de boceto con la app dentro
(https://claude.ai/artifact/57vwBvcMiCizqoBZXSqjeA), y al verlo quiso quedarse
con los dos. El gótico de vitrales se quedó como **Catedral**, que es lo que
siempre fue, y el nombre de **Averno** pasó al nuevo, que por fin es un
infierno. Lo decidido está en `apariencias/LEEME.md`, en una sección cada uno.

- **Averno nuevo** (`mundos/averno/`): tres figuras y ninguna más —círculo,
  rombo y corte a 45°—, todo con bisel, en hueso y sangre sobre negro. Cuatro
  paletas PROPIAS (Sangre, Cocito, Ponzoña, Tormento), a 20 o más de distancia
  de las de Catedral, y letra propia: Silkscreen y Tiny5, incrustadas.
- **Catedral** (`mundos/catedral/`, antes `mundos/averno/`): se le quitó lo
  que era de castillo, y Eduardo eligió entre opciones en la prueba lo que va
  en su lugar: **losas** en el menú (los escudos, y después unos cuadrifolios
  que «eran un desastre»), **herrajes** en las esquinas de los paneles (un arco
  apuntado que «parecía una casa») y **Pixelify** en los títulos (la gótica
  Jacquard 24 no pasó la prueba de verla puesta). El «+» deja el rosetón y es
  una **losa roja**, la del menú en macizo. Trifolios en los nodos, y
  Hueso y Hierro pasan a llamarse **Alabastro** y **Bronce**.
- **Los nodos del mapa llevan el adorno de su mundo** (`adornoNodo`,
  js/07-lienzo.js): rombos de hueso en Averno, plomo y trifolios en Catedral.
  La silueta no se toca.
- **El Pomodoro de los dos, en píxel fino.** «Aún no se mira el reloj»: el
  filtro de bloques de 4 se comía el aro de puntos de la esfera y media
  manecilla, porque muestrea un píxel de cada bloque. Ahora los bloques son de
  2 y lo delgado no se filtra. En Averno, además, el sello del fondo se retira
  de esa pantalla.

**Quien llevaba el gótico no nota nada.** El script de arriba de `index.html`
mueve lo guardado de `averno` a `catedral` una sola vez por dispositivo, con la
paleta traducida (Hueso → Alabastro, Hierro → Bronce) y la marca
`norata-mudanza-catedral`. Medido: un dispositivo con `averno` + `hueso` abre en
`catedral` + `alabastro`, y en la segunda apertura ya no toca nada.

**Comprobado:** los dos mundos, sus ocho paletas, de noche y de día, en las
siete pantallas (Resumen, Misiones, Habilidades, Talentos, Proyectos, Pomodoro
y Ajustes), a 390 y a 1280 px: nada se sale de lado y ningún error. Salió uno
por el camino y se arregló: en Silkscreen «Árbol de talentos» es tan ancho que
empujaba «Ver el informe» 36 px fuera del teléfono; ahora el botón baja de
línea.

**Peso:** `css/mundos.css` pasa de 224 a 289 KB, y comprimido se queda igual
(de 135 a 136 KB): Averno suma lo suyo y Catedral deja la gótica, que pesaba
35. La primera versión llegaba a 435: las piezas de píxel iban cuadrito por
cuadrito, repetidas en cada paleta, cada cara y la escena.

**Lo que queda abierto:** los rangos de Catedral (hoy lleva prestados los de
Averno, que son los que tenía; una catedral pide los suyos, y es de Eduardo),
y separar el sonido de los dos (hoy suenan igual; es de la conversación del
sonido). Grabado sigue en lámina, con la caja «pliego» ya elegida.

### 0.7.140.4 · 26 sep 2026

**Entrar con Google desde la app de Android, y las versiones que ya no se
quedan esperando.** Tres arreglos, los tres probados en el teléfono simulado:

- **Google.** En la app, la vuelta de Google era esta misma página
  (`https://localhost`), que para Google no existe: acababa en la web. Ahora
  `sbEntrarConGoogle` pide volver a `app.norata://login`, el APK nuevo
  (`versionCode 3`, complemento `@capacitor/app`) se registra como dueño de esa
  dirección, y `js/13-nativo.js` se la pasa a la puerta, que ya sabía leerla.
  Dos trampas que salieron en el simulador: estando ya en la puerta, cambiar
  solo la `#` no recarga la página (de ahí `?vuelta=`), y la vuelta llega DOS
  veces y `getLaunchUrl` repite la del arranque en cada carga (de ahí la lista
  de las ya atendidas, que se apunta ANTES de viajar). Con eso: una recarga
  por vuelta, en frío y en caliente. **Hace falta que `app.norata://login`
  esté en la lista de direcciones de vuelta de Supabase**; si no, Supabase
  manda a la web.
- **Las versiones.** El complemento solo cambia de versión cuando la app se va
  al fondo; cerrarla de golpe desde recientes no cuenta. A Eduardo no le llegó
  la 0.7.140.3 por eso, con ella ya bajada. Ahora, al arrancar, si hay una más
  nueva bajada se pone en ese momento; y se pregunta a los 1,5 s, no a los 4.
- **La puerta tras un enlace con error** (Google cancelado, un correo
  caducado) se quedaba sin logotipo y sin los botones de idioma: se pintaban
  dentro de un `if` que ese camino se saltaba. Pasaba también en la web.

### 0.7.140.3 · 26 sep 2026

**El título ya no queda debajo de la hora.** En el teléfono de Eduardo la app de
Android se dibujaba debajo de la barra de estado: con un WebView 140 o más
nuevo, Capacitor 8 no aparta la página, le pasa el hueco en
`env(safe-area-inset-top)`, y `.app` no lo usaba (la puerta sí). Ahora
`html.nativa .app` suma ese hueco más 10 px de respiro, que pidió él. En el
simulador no se veía porque su WebView es el 133, y ahí Capacitor aparta la
página por su cuenta; en la web el hueco vale 0.

Es también **la primera versión que tiene que llegar sola** a la app de
Android, sin reinstalar el APK.

### 0.7.140.2 · 26 sep 2026

**La app de Android abría sin estilos ni código.** Eduardo instaló el primer
APK y le salió la app «rota»: todo en lista, el logo enorme en negro. Se
reprodujo en un teléfono simulado y la causa estaba en la dirección: la app
rebotaba a `login/`, y el servidor interno de Capacitor **no sabe que una
carpeta sirve su `index.html`** — cuando no encuentra algo devuelve la portada
de la app. Así que la puerta recibía la página equivocada, y además cada
`css/…` y `js/…` que pedía (relativos a `/login/`) volvía también como HTML.

Ahora toda navegación a una carpeta lleva el `index.html` escrito: los tres
`location` que mandan a la puerta, los enlaces a privacidad y términos (en la
app, en la puerta y cruzados entre ellos) y el desvío de `crear-cuenta/`. En la
web hace exactamente lo mismo que antes. **La regla que queda: nunca enlazar
a una carpeta a secas.** Probado en el simulador: la puerta sale entera.

### 0.7.140.1 · 26 sep 2026

**La app de Android se actualiza sola, sin reinstalar el APK.** Eduardo pidió
una app nativa de verdad —no el envoltorio de PWABuilder, que abre Chrome por
dentro— y que las versiones le llegaran solas. La app está en la carpeta
hermana `Norata App Android` (Capacitor 8), lleva los archivos dentro, y esta
versión es la mitad de la web:

- `js/13-nativo.js`, nuevo, en `index.html`, en `login/index.html` y en
  `ASSETS`. Solo hace algo dentro de la app: avisa «arranqué bien» al
  complemento de actualización, mira `ultima.json` en los releases, y si hay
  algo más nuevo lo baja con su huella y lo deja para la próxima apertura.
- `11-arranque.js` no registra el service worker dentro de la app
  (`enAppNativa`): allí también es https (`https://localhost`) y el worker se
  habría quedado sirviendo su copia encima del paquete nuevo.
- El paquete lo fabrica `.github/workflows/paquete-app.yml` (subido en el
  commit anterior, sin versión porque no toca `ASSETS`).

Probado en el navegador con un puente nativo de mentira: en la web no hace
nada y no deja errores; dentro, llama a lo que debe y en ese orden
(listo → mirar → bajar con huella → dejar para la próxima), y con la misma
versión no baja nada. **Falta probarlo en un teléfono.** El complemento es
`@capgo/capacitor-updater` en modo manual y con toda su estadística apagada:
por defecto le manda datos de uso a su fabricante.

### 0.7.140 · 26 sep 2026

**Norata suena, en toda la app.** Hasta aquí sonaban el Pomodoro y Arcade,
cada uno por su cuenta. Se diseñó con Eduardo en un boceto de doce vueltas
(https://claude.ai/artifact/FFN8qAzr28YroBbgfboPFd) y vive entero en un
archivo nuevo, `js/01c-sonido.js`, con las reglas escritas arriba de todo.

**Qué suena.** Lo que lograste, no lo que tocaste, y cuanto más raro el
momento, más largo el sonido: cumplir una misión (cada una del día un peldaño
más arriba), el Pomodoro, subir una habilidad, un hito, la racha, la
luciérnaga, el nivel de expedición, un módulo que se estrena, el candado (cada
grieta y la rotura), la bienvenida y el recap del aniversario, que es una
pieza con ritmo mientras duran las láminas. **Calla** todo lo demás: botones,
crear, borrar, desmarcar, pagar, la racha rota y la habilidad que baja. Nada
suena a «fallaste».

**Cada mundo lo toca con su material.** La casa en cristal; Averno en órgano,
coro grave y campana (menor armónica: la escala «In» japonesa que tenía el
boceto al principio nunca iba a sonar a infierno); Blueprint en marimba;
Reliquia en coro y celesta; Arcade con sus 8 bits de siempre, ahora una octava
abajo. Lo decide la apariencia puesta, y hay UN solo interruptor.

**El control.** Encendido de entrada y a volumen moderado. Debajo de
«Aspecto» —en Ajustes del teléfono y en el menú del engrane de la PC— van
«Silencio | Con sonido» (Silencio en coral) y una barra de volumen de 0 a 100.
El interruptor va en la cuenta (`settings.sonido`); el volumen en cada
dispositivo (localStorage `norata-volumen`). Al terminar la bienvenida suena
algo y sale la tarjeta «Esto que oíste es Norata», con el interruptor, la barra
y «Escuchar otra vez»; quien ya usaba la app recibe un aviso con «Silenciar» en
su primer sonido.

**Lo que costó y no se deshace:**

- **El techo de los agudos.** Una luciérnaga de 8 kHz le dio dolor de cabeza
  a Eduardo con auriculares. Ninguna nota pasa de 1,1 kHz, y un armónico por
  encima de 2,5 kHz solo entra si es bajito y corto: la versión que cortaba
  también eso «perdió nitidez».
- **Sin ruido.** El chisporroteo de la racha sonaba «como un bug». La única
  fuente con ruido es la cuerda pulsada, suavizada tres veces.
- **Sin saturar.** Lo «pixeloso» fuera de Arcade era recorte: muchas notas
  sumadas pasaban de 1. Hay margen por nota y un tope al final que suelta
  despacio (con 80 ms deformaba el bombo del recap).
- **Pausar el recap para cada nota**, no baja un volumen: el eco va por otro
  camino y seguía sonando bajito.
- **El recap tiene voces propias** (`RECAP_VOCES`): cambiar los instrumentos
  de un mundo lo arruinó una vez de rebote.

**Quien había apagado los «Sonidos de 8 bits» de Arcade** sigue en silencio
hasta que toque el interruptor nuevo. El botón de Arcade en Mi apariencia se
fue; los sonidos de Arcade se mudaron al motor, y `10k-arcade.js` solo le pide
que suene. El Pomodoro conserva su propio interruptor para la campana.

### 0.7.139 · 25 sep 2026

**Las dos puertas que estaban abiertas: un respaldo trucado y un marco
ajeno.** Salieron de intentar reventar la app a propósito, no de leerla. Las
dos van juntas porque las dos son lo mismo: sitios por donde algo de FUERA
entra sin que nadie le pregunte nada.

**1. Un respaldo importado ya no puede ejecutar código.** `importData`
comprobaba dos cosas —que `skills` fuera un array y que la versión no viniera
del futuro— y el resto entraba tal cual. Medido de punta a punta: un respaldo
con `missions[0].color = '#fff" onmouseover="…"'` entra, al abrir Misiones ese
atributo se sale de su comilla, el código corre, y desde ahí lee
`mainquest-sync-v1` con el `access_token` y el `refresh_token` dentro. La CSP
corta la salida por `fetch`, por `img` y por `sendBeacon` —comprobado,
«Refused to connect»— pero **no mira la navegación**, así que un
`location.href` a otro dominio se lleva lo robado.

Lo que NO fallaba, y conviene que quede escrito: **los campos que escribe una
persona.** 16 campos por 3 cargas en 8 pantallas dieron cero. `escapeHtml`,
`escapeAttr` y `enJS` están bien puestos donde hay texto de alguien. Fallaban
los seis que el código da por «de máquina» y por eso no escapa —`missions[].id`,
`missions[].color`, `perks[].id`, `perks[].color`, `cajas[].id`,
`jornada.rutinas[][].id`—, y un respaldo los trae igual que los otros.

Lo cierra `sanearEstado()` (`js/01-base.js`) desde `load()`, que es la ÚNICA
puerta por la que los datos llegan a memoria: el disco al abrir, el respaldo
importado y lo que baja de la sincronía pasan los tres por ahí. Un sitio en
vez de los doscientos donde se pinta.

**Valida por CARÁCTER y no por forma, y esa es la decisión de diseño.** Pedir
que un id case `/^[a-z0-9]{6,24}$/` es una apuesta sobre datos que no he visto
—hay módulos que se llaman `tree`, tableros de fábrica, refs con dos puntos
dentro, y un `#fff` es tan válido como un `#ffffff`—, y **una validación
estricta de más corrompe datos reales, que es peor que el agujero**. Un
carácter no es una apuesta: ningún valor de máquina legítimo lleva
`< > " '` ni una barra invertida. Quitarlos de un valor bueno es siempre una
operación vacía.

El texto libre no se toca: una misión puede llamarse `Rock'n'roll` o
`Leer "Dune"`. `CAMPOS_LIBRES` son los nombres de campo, y `MAPAS_LIBRES` los
dos sitios donde el texto libre vive como VALOR de una clave de máquina
—`ui.nombresTablero` y `jornada.cfg.hfNombres`— que por nombre de campo no se
reconocen. Lo de fuera es la excepción a propósito: olvidarse deja unas
comillas caídas, que se ven; con la lista invertida, lo que se olvida queda
abierto y no se ve nunca.

**Y un fallo mío que cazó la prueba y no la vista:** el bloque estaba debajo de
`let state = load()`, y un `const` no se iza. Esa primera llamada lo encontraba
en zona muerta, reventaba, y `state` se quedaba sin declarar: la app no
arrancaba y la consola hablaba de `state`, no de esto. Ahora vive arriba, con
el motivo escrito al lado.

Comprobado en tres pruebas: los seis campos que ejecutaban ya **no ejecutan
nada**; la cadena entera —importar, abrir, robar— se queda en el primer paso; y
un estado realista con `'`, `"`, `<`, `>` y `\` metidos en TODOS los campos
libres y en los dos mapas **entra y sale idéntico byte por byte** (27 567
caracteres, ni una diferencia). Más el barrido de siempre: 1 455 nodos de texto
en la puerta y siete pantallas, sin más cambios que la versión y el reloj.

**2. La app ya no se deja meter en un marco ajeno.** Medido antes: entraba en
un `<iframe>` de otro sitio sin una queja. Eso es clickjacking — otro la pone
invisible debajo de su página y te hace pulsar lo que él quiera.

Dos cosas que hay que saber antes de escribir la línea evidente:

- **`frame-ancestors` no sirve aquí.** Es la directiva que existe justo para
  esto y es de las que **el navegador IGNORA dentro de un `<meta>`**: solo vale
  como cabecera HTTP, y GitHub Pages no deja poner cabeceras. Escrita en la CSP
  quedaría puesta y sin efecto, que es peor que no tenerla.
- **Saltar fuera del marco tampoco basta.** `top.location = self.location` lo
  bloquean los navegadores desde un marco de otro origen si no ha habido un
  gesto de la persona — o sea, justo en el caso que importa. Se intenta igual
  porque cuando funciona es la mejor salida.

Lo que protege es lo otro: **la página nace escondida (`html { display: none }`)
y un script de dos líneas la enseña solo si no está dentro de un marco.** Eso no
hay manera de bloquearlo. Va en las dos páginas, arriba del todo, antes de las
hojas de estilo, para que no se llegue a ver un fotograma.

El modo de fallo se miró antes de meterlo: si ese script no corriera, la página
quedaría en blanco. No añade riesgo nuevo —sin JavaScript esta app no pinta nada
de todos modos, ni la puerta dibuja el formulario— y el `<noscript>` de al lado
devuelve el comportamiento de siempre a quien lo tenga apagado. El script no
puede reventar: `self`, `top` y `documentElement` existen siempre.

Medido: dentro de un marco ajeno, `display: none` y **0 px de alto**; suelta, la
app da `display: block`, 800 px de body y 1 175 caracteres de texto, y la puerta
`block` con 466. Sin errores de consola en ninguna.

**Lo que sigue abierto y no se toca aquí:** no hay captcha en crear cuenta,
entrar ni recuperar —Supabase lo trae, pide elegir proveedor— y `unsafe-inline`
en `script-src` seguirá mientras la app llame a todo con `onclick=`, que es un
rediseño y no un parche.

### 0.7.138 · 25 sep 2026

**La puerta ya no se rompe en silencio, la pantalla encendida es solo de
dedos, y se cerró la traducción al inglés.** Tres cosas y una sola versión
porque las tres son de la misma clase: agujeros que ya estaban abiertos y que
nadie veía.

**1. La red de seguridad de la puerta.** `index.html` la tenía desde siempre
—`window.onerror`, `unhandledrejection`, la cola `__tropiezos` y el plazo de
15 s que destapa la pantalla de carga—. `login/index.html` no tenía **ninguna
de las cuatro**, y es al revés de lo que parece: el botón del bicho vive
DENTRO de la app, así que quien se queda fuera por un error de esa pantalla es
justo quien no tiene forma de avisar. Un fallo en la puerta era invisible para
todos. Corre antes de los ocho archivos y sin depender de ninguno, por lo
mismo que en la app: una red que dependiera de lo que falló, fallaría con
ello.

Tres diferencias con la de la app, y ninguna es de estilo: **no ofrece guardar
un respaldo** —aquí no hay nada guardado de esta sesión, y un botón que
descargue un archivo vacío es peor que no tenerlo—; el aviso dice qué hacer
para **entrar**, y nombra el enlace del correo como salida; y la cola la vacía
`12-login.js` al final de su arranque, porque aquí no corre `11-arranque.js`.
`sbTropiezo` no necesita sesión a propósito, que es exactamente este caso.

Medido en seis casos: abre limpia sin autoavisarse (cola 0, sin caja); un
`TypeError` se apunta como `puerta` y saca la caja; una promesa rota se apunta
como `puerta-promesa`; con **cuarenta errores seguidos la cola se queda en
diez y la caja sale una sola vez**; un mensaje de error que trae
`<img src=x onerror=…>` dentro **no ejecuta nada ni inyecta ningún nodo** —el
detalle va por `textContent`—; y la pantalla de carga se destapa igual.

**2. La pantalla encendida, solo en pantallas táctiles.** Lo acotó Eduardo: en
laptop y PC no aplica. La condición es
`(pointer: coarse) and (hover: none)` y no un ancho, porque un ancho deja
fuera a la tableta apaisada —que sí lo necesita— y mete dentro al portátil con
pantalla táctil, que no. Las dos mitades hacen falta: la gruesa sola incluiría
ese portátil, porque ahí el dedo es un puntero más. La consulta se guarda y se
lee `.matches` en cada paso, no el resultado: enchufar un ratón a una tableta
cambia la respuesta sin recargar.

**3. La traducción al inglés, cerrada — y dos fallos de la propia medición.**
Salió de cruzar cada `tx()` y cada `` T` `` del código contra
`js/00b-textos-en.js`, no de recorrer la app a mano. Las que faltaban de
verdad eran once, y dos de ellas se ven en pantallas que importan: la tarjeta
de **Fundador** («Todo lo de Pro, sin fecha y sin renovaciones» y «Tu
distintivo: el anillo lila y tu propia insignia»), o sea la pantalla de pagar,
y la **«o»** que separa el botón de Google del formulario de la puerta.

Dos cosas que la medición enseñó y que no se buscaban:

- **Seis frases que parecían sin traducir están bien así**: las de la pregunta
  de género viven detrás de `preguntaGenero()`, que devuelve `false` en
  inglés. No se pueden ver nunca, y traducirlas sería escribir para nadie.
  Queda dicho junto a las claves nuevas para que la próxima tanda no las
  «arregle».
- **Siete claves estaban DUPLICADAS** —`Terminado`, `Estancado`,
  `Enfriándose`, `Casi listo`, `al mes`, `Misiones cumplidas`, `días
  seguidos`—. Las siete con el mismo valor, así que hoy no se notaba nada; es
  exactamente la mina que la cabecera del propio archivo describe («la segunda
  escritura se lleva por delante a la primera, sin un aviso»), esperando a que
  alguien corrija una de las dos. Se quedó una de cada. La comprobación va con
  las claves DESESCAPADAS: comparar el literal del código contra el texto del
  diccionario da falsos «falta esta» en cuanto la frase lleva comillas dentro
  —así se colaron dos claves repetidas en el primer intento de esta misma
  entrada—.

Comprobado con una foto de TODOS los nodos de texto de la puerta y de siete
pantallas en inglés, antes y después: **1 455 nodos y el único cambio es la
frase que la puerta sortea en cada apertura**. Y la «o» a mano en los dos
idiomas: `"o"` en español, `"or"` en inglés.

Y de paso, dos números de `CLAUDE.md` que llevaban versiones mal: la puerta
carga ocho archivos y no seis, y la app treinta y no diecisiete. El número se
cuenta con `grep -c 'script defer'`, no se recuerda.

### 0.7.137 · 25 sep 2026

**La pantalla no se apaga mientras corre el Pomodoro.** Lo pidió Eduardo
nombrando el Hiperfoco: un tramo de veinticinco minutos con la pantalla
apagándose sola cada treinta segundos obliga a tocar el teléfono para ver
cuánto falta, que es justo lo contrario de enfocarse. Lo sostiene
`navigator.wakeLock` desde `jPantallaDespierta()` (`js/09d-jornada.js`), y vale
para los dos relojes —el de la rueda y el de Hiperfoco—, no solo para el que
él nombró: es el mismo `state.jornada.run` y el mismo problema.

Tres cosas que no son opcionales, y están escritas junto al código:

- **Solo mientras el reloj CORRE** (`run.seg`, en fase `foco` o `descanso`).
  En pausa, dormido, en el cierre o con el tramo esperando, la pantalla se
  apaga como siempre: sostenerla ahí es gastarle la batería a quien no está
  mirando nada.
- **El navegador SUELTA el permiso en cuanto la pestaña deja de verse, y no lo
  devuelve al volver.** Así que no basta con pedirlo al empezar: se vuelve a
  pedir desde `jPaso`, que ya corre cada cuarto de segundo y también al cambiar
  de visibilidad. Se toma además en el mismo gesto de Iniciar, para no esperar
  al paso siguiente.
- **Falla en silencio.** Pedirlo es asíncrono y puede negarse —sin permiso, con
  la batería muy baja, o en un navegador que no trae la API—. Esto es una
  comodidad, no una función, y un aviso por algo que nadie pidió es ruido.
  `jPidiendo` evita pedirlo cuatro veces por segundo mientras la primera
  petición sigue en el aire.

Medido con un espía sobre `navigator.wakeLock` (y comprobado también contra la
API de verdad): al arrancar sin reloj, 0 peticiones; al iniciar Hiperfoco, 1 y
el centinela vivo; en pausa, suelto; al seguir, otra petición; **dos segundos
corriendo, cero peticiones de más** pese a los ocho `jPaso` de por medio; si el
navegador lo suelta, `jPaso` lo recupera; al parar, al abandonar y con la app
dormida, suelto. Sin errores de consola.

### 0.7.136.1 · 25 sep 2026

**La barra lateral de la PC ya lleva el color del mundo.** Con Reliquia o
Blueprint puestos salía con el azul de la casa, porque lee `--flotante-lateral`
y ningún mundo del bloque genérico la declaraba (ni `--flotante-macizo`, que
pinta el menú flotante). Ahora `variables()` en `mundos/app.py` las deriva
igual que Averno en la 0.7.136: el macizo de la tarjeta al 97% y la lateral del
panel (`--bg2`) al 72% de noche y al 84% de día. Medido a 1200 px sobre
`.thumb-cluster`: Reliquia `rgba(22,17,36,.72)` / `rgba(228,223,239,.84)`,
Blueprint `rgba(12,28,48,.72)` / `rgba(238,242,247,.84)`; la casa sin cambios.

### 0.7.136 · 25 sep 2026

**Averno, rehecho en pixel art gótico, con cuatro paletas.** El Averno de la
0.7.59 era «piedra quemada con la brasa debajo» y en la práctica casi todo
naranja. Eduardo pidió llevarlo a píxel de horror gótico, con el porte de
Arcade y sin pisarlo. Se diseñó en un boceto con la app de verdad dentro
(https://claude.ai/artifact/VCyfNRKmmDutsFmW5T1giN) y tres vueltas de ajustes.
El Averno anterior se retira: quien lo llevaba ve el nuevo, en Vitral.

- **La regla: «labrado en piedra, la luz por el vitral».** Cada pieza es un
  sillar con marco de hierro, filete de luz, sombra en tramado y cuatro
  remaches; barras emplomadas; puntos del mapa al tresbolillo; movimiento en 4
  pasos. En el teléfono los botones del menú son escudos de punta redonda y el
  «+» es un rosetón (la firma del mundo). Los círculos de Dante se fueron: la
  banda donde vivían ya no existía y llevaban tiempo sin salir.
- **Cuatro paletas** —Vitral (índigo, de partida), Hueso, Hierro (verdín) y
  Espectro (cian)—, todas con el rojo de protagonista y un segundo tono que no
  es rojo. **Con Averno elegido sustituyen a los ambientes en Mi apariencia**;
  se guardan en el dispositivo (`norata-paletas`) y cambian sin recargar.
  Peligro en brasa naranja (el coral se confundía con el rojo); el segundo
  tono va en los botones de consultar: el rojo es actuar, el segundo es mirar.
- **Letras incrustadas:** Jacquard 24 (gótica de píxel) en títulos y Jersey 10
  en cifras. Una gótica nunca va en mayúsculas ni a 12 px: los rótulos chicos
  se quedan en la letra de la casa. Trampa: la app solo admite letras
  incrustadas, y pedida a Google Fonts una letra no carga y sale la de respaldo.
- **Los cinco rangos**, los mismos, redibujados en píxel sobre rejilla de 16
  (`svgDeTrazo` lee la rejilla de `data-px`); la constelación sale del dibujo
  de línea de siempre (`trazoCielo`), así que no cambió.
- Medido: 4,5 y 3 en las dos caras de las cuatro, y 7 pantallas × 2 modos ×
  4 paletas contra la casa sin un solo fallo que la casa no tenga ya.
- Por dentro: Averno ya no sale de `mundos/datos.py` sino de `mundos/averno/`
  (paletas, material, generador y medidas), que `mundos/app.py` mete en
  `css/mundos.css`. De paso, Averno declara los vidrios flotantes
  (`--flotante-lateral`, `--flotante-macizo`): ningún mundo lo hacía y la barra
  de la PC salía en el azul de la casa.

### 0.7.135.2 · 25 sep 2026

**«Hoy ya sumó al plano», no «a el plano».** El mensaje de la racha armaba
«a» + el objeto del mundo, y en Blueprint salía «a el plano». Cada mundo lleva
ahora su forma con la preposición ya contraída (`aObj` en `VOZ_RACHA`,
`js/05c-racha.js`). Salió al armar el borrador de la racha de Averno.

### 0.7.135.1 · 25 sep 2026

**«Tu racha» en el teléfono: un toque no es un deslizamiento.** La tarjeta
ocupa media pantalla y es justo donde cae el dedo al deslizar el Resumen; un
deslizamiento corto la abría sin querer. Ahora solo cuenta como toque si el
dedo se movió menos de 10 px y se levantó en menos de 700 ms (`toqueLimpio`,
`js/05c-racha.js`), y vale también para la tira de meses y el velo que cierra
la hoja. Además, la X lleva el marco de las flechas del mes y en el teléfono
las esquinas de arriba de la hoja y de su escena son más discretas. Lo pidió
Eduardo.

### 0.7.135 · 25 sep 2026

**La racha cuenta semanas encendidas, y al tocarla se abre «Tu racha».**
La tarjeta era un mes en casillas: se vaciaba cada día 1, cambiaba de alto con
el mes y en los de seis semanas se cortaba 5 px. Se probaron once versiones con
Eduardo en un borrador con la app dentro:
https://claude.ai/artifact/TLxT4kqJXbbrZUUjesAfBU

- **La regla:** una semana se enciende con 3 días con algo, y la tarjeta cuenta
  semanas encendidas seguidas. **La racha de DÍAS sigue por debajo**: los hitos
  y su celebración no cambian. Pasarlos a semanas está pendiente de Eduardo.
- **Un objeto por mundo**, dibujado al tamaño real de la tarjeta: fogata con un
  leño por día (la casa y sus ambientes), plano que se traza (Blueprint),
  vitrina que se llena (Reliquia) y fogata de 8 bits (Arcade). **Averno usa la
  fogata a propósito**: el mundo se está rediseñando (gótico, píxel, vitral) y
  su versión se hace con ese diseño.
- **El mensaje**, arriba a la derecha en dos renglones y con color: menta si
  la semana ya cuenta, texto si hay días de sobra, luciérnaga si vas justo y
  coral si esta semana ya no llega (sin regañar: dice qué pasa y da la salida).
- **«Tu racha»** al tocar la tarjeta: la escena con tu número, la nota del día,
  tres cifras y el mes. La semana encendida es un hilo que une sus días, con la
  marca del mundo al final de la fila; los meses se recorren con una tira de
  seis y con flechas hasta un año atrás. En el teléfono sube desde abajo, la X
  va en su barra y el fondo se queda quieto (`#racha-hoja` en CAPAS_QUE_TAPAN).
- **Archivo nuevo:** `js/05c-racha.js`, registrado en `index.html` y en
  `ASSETS`. Salen de `js/05-resumen.js` el calendario de la tarjeta, su hito y
  `proximoHito`, que solo usaba ella.
- **Corrección de la 0.7.134.1:** el mes de seis semanas que se cortaba no era
  noviembre sino enero de 2027. Ya no aplica: la tarjeta no lleva calendario.

### 0.7.134.2 · 25 sep 2026

**Las constelaciones derivadas ya no llevan rayas que el dibujo no tiene.**
Revisadas en un borrador las veinte de los cuatro mundos, dos salían sucias:
Guía (Blueprint) con diagonales cruzando la barra y Leviatán (Averno) con los
travesaños de la cruz unidos en zigzag. La causa: un `<path>` con varios
trazos sueltos («M6 3.8v6.4M18 3.8v6.4») se medía como una sola pieza y el
final de un trazo se unía con el principio del siguiente. `expFiguraDeTrazo`
parte ahora cada path por sus `M` mayúsculas antes de sembrar las estrellas.
De paso quedó limpio Proyectista, cuyas patas del compás se unían entre sí.
### 0.7.134.1 · 25 sep 2026

**Quien nunca eligió acomodo recibe «El día», y el Modo Editor habla inglés.**
- **El acomodo de estreno** (`quizaAcomodoDeEstreno`, `js/05-resumen.js`): sin
  ningún tablero guardado, el Resumen se pone «El día» de su pantalla, guardado
  y con su botón encendido. Un tablero movido a mano no se pisa. El ejemplo
  también abre así: `verElEjemplo` suelta el tablero de quien lo mira, y al
  salir vuelve entero. Lo pidió Eduardo.
- **La bandeja del Modo Editor y los avisos de deshacer, traducidos** («Editor
  mode», «Undone: move Streak»…). El rótulo de cada paso se traduce al
  apuntarlo, porque es lo que enseña el aviso después.
- **Revisado y sin arreglar todavía:** en una columna de ~500 px (laptop y
  monitor), un mes de SEIS semanas no cabe en las 6 filas de la racha —el
  calendario crece 46 px y se cortan 5 px arriba y abajo—. Septiembre tiene
  cinco; el próximo de seis es noviembre de 2026. En la tableta cabe.

### 0.7.134 · 25 sep 2026

**Los acomodos del Resumen, rehechos, y tres casillas para guardar los tuyos.**
Los doce acomodos de la 0.7.56 se escribieron cuando la racha podía ir a lo
ancho; desde la 0.7.100 va en una columna y nadie los rehízo. Medido antes de
tocarlos: "Panorama" y "Mirador" salían casi iguales, se estiraban tarjetas de
cifra para tapar huecos (Niveles con 6 filas para 3 de contenido) y en dos
columnas el tablero se pasaba 430-640 px de la pantalla. Se diseñó con Eduardo
en un borrador con la app de verdad dentro:
https://claude.ai/artifact/SCNyRq6NhQmudAF813UjYt

- **Tres acomodos por pantalla, con los mismos nombres en todas:** «El día»,
  «Constancia» y «Lo que construyo». Se escriben por columnas y las alturas se
  MIDEN (`colocarAcomodo`, `js/05-resumen.js`); lo que sobra de pantalla va a
  las listas y nunca a una tarjeta de cifra.
- **Ninguno genera scroll** en monitor 1920×1080, laptop 1440×900 y 1366×768,
  ni en tableta 1024×768. Para eso, en dos columnas **el acomodo también elige
  qué tarjetas salen** —las ocho piden 30 filas y caben 8—, y las demás esperan
  en el ＋ del Modo Editor. Lo aprobó Eduardo.
- **«Tus cifras»**, tarjeta nueva (`cifras`): Expedición, Niveles y Talentos en
  una tira. La usan todos los acomodos menos los del monitor. Llega ESCONDIDA a
  los tableros ya acomodados (`DASH_LLEGAN_OCULTAS`): sin eso aparecía al fondo
  de todos, repitiendo tres tarjetas.
- **Mis acomodos:** tres casillas en el Modo Editor, gratis. Cada una guarda una
  foto por forma de pantalla; en una donde no se guardó se acomoda sola con el
  mismo orden. Viven en `state.ui.misAcomodos` y viajan con la cuenta.
- **La cabecera del Resumen, 8 px más arriba** en la computadora: era justo lo
  que faltaba para 8 filas en una laptop de 768.
- **Fuera `encajarEnPantalla`, `emparejarColumnas` y `compactarEnSuColumna`**:
  eran el arreglo a posteriori de los acomodos viejos y nadie más las llamaba.

### 0.7.133.4 · 25 sep 2026

**La fiesta de nivel dibuja la constelación del mundo que llevas puesto.** Mi
expedición ya derivaba el cielo del dibujo de cada rango, pero la fiesta seguía
leyendo `NCEL_FIGURAS` —las cinco de la casa—, así que con un mundo puesto la
insignia era la suya y las estrellas dibujaban la bota, la huella o el farol.
Lo vio Eduardo con Arcade (la cruceta en la insignia y el farol en el cielo) y
pidió corregirlo en todos los mundos.

- `ncelFiguraRango` (js/02-progreso.js) usa la MISMA figura que Mi
  expedición: la derivada del trazo para Reliquia, Blueprint y Averno, y la de
  la casa cuando un mundo no trae dibujo. Así no pueden volver a separarse.
- **Un rango puede traer su cielo dibujado a mano** (`cielo: { p, l }`).
  Arcade lo necesita: sus insignias son de píxel y derivarlas sembraba una
  estrella por fila. Sus cinco constelaciones —ficha, corazón, cruceta,
  estrella y corona— caen sobre la rejilla de 12 de sus insignias.
- Comprobado en los cuatro mundos: la figura de la fiesta es la de Mi
  expedición y distinta de la de la casa; con la casa puesta no cambió nada.

### 0.7.133.3 · 25 sep 2026

**La desbandada: al atrapar una, TODAS salen volando fuera de la pantalla**, la
atrapada y la rara incluidas (Eduardo). Cada una se aleja del punto donde
tocaste, arrancando despacio y acelerando; la atrapada se enciende un instante
y sale hacia arriba. La rara, a saltos y en ocho direcciones, como un sprite.
Va con animaciones del navegador y no con el reloj de pasos, así que no sale a
cámara lenta en un teléfono que ahorra batería (`desbandadaLuciernagas`,
js/05-resumen.js). La frase sale 650 ms después: su velo tapaba la desbandada.
Con «menos movimiento», se desvanecen donde están.

### 0.7.133.2 · 25 sep 2026

**Las luciérnagas: menos tiempo, una sola por noche y un aviso que dice lo que
pasó.** Lo pidió Eduardo al verlas en vivo.

- **Se iban tarde, y era un fallo de reloj.** La edad de cada una se contaba en
  pasos de la animación con un tope por paso, así que en un teléfono que ahorra
  batería —menos cuadros por segundo— sus segundos se estiraban al doble o al
  triple, y el tope de 30 s con ellos. Ahora la edad va con el reloj de verdad
  y el vuelo de salida tiene plazo: tres segundos, dos si se asustaron. Además
  pasan menos tiempo: de 5 a 7 s en vez de 7 a 10.
- **Se atrapa una por noche.** Atrapada una, las demás salen volando deprisa y
  dejan de atender el dedo; antes se podía coger otra mientras se iban.
- **El aviso dice «¡Atrapaste una luciérnaga!»** y ya no lleva la cuenta; la
  cuenta sigue en Mi expedición, bajo la barra del nivel. La rara conserva su
  «Luciérnaga nº ???».
- **Un icono de luciérnaga** (`LUCI_ICONO`): alas y cuerpo en la tinta de la
  tarjeta y el abdomen encendido, con halo de noche y sin él de día. Acompaña
  al aviso y a la cuenta de Mi expedición.

### 0.7.133.1 · 25 sep 2026

**Ningún sonido sin que estés mirando.** Eduardo oía la app sonar varias veces
seguidas sin saber por qué: no la estaba viendo. El navegador congela el audio
de una pestaña de fondo y lo programado mientras tanto suena todo junto al
volver. Ahora todo sonido —la campana y la cuenta del Pomodoro, los de Arcade y
los que vengan— pasa por `puedeSonar(ctx)` (`js/01-base.js`): con la app fuera
de la vista no suena, con el audio dormido tampoco, y nunca más de tres en
segundo y medio. De fondo avisa el aviso del sistema, con su propio sonido. La
regla quedó escrita en CLAUDE.md, «El sonido».

### 0.7.133 · 25 sep 2026

**El aniversario de expedición.** El día que se cumple un año desde que
empezaste, la app te recibe con tu año contado como el resumen anual de las
apps de música: hasta diez láminas que avanzan solas cada 7 s y también
tocando, cada una con su cielo, su icono y su gráfica animada. A los seis
meses, solo un guiño arriba. Todo en `js/05b-aniversario.js`, archivo nuevo
(registrado en `index.html` y en `ASSETS`). Se diseñó con Eduardo en un
borrador lámina por lámina: https://claude.ai/artifact/KdNxzCeeDYug1uBPnyM97Q

Las diez láminas: el comienzo (los días desde que empezaste), la primera misión
—del segundo año en adelante, la que ABRIÓ ese año—, misiones cumplidas por mes
de enero a diciembre, tu hora fuerte en doce franjas de dos horas, la mejor
racha, la habilidad que más creció con su icono, los días encendidos como
estrellas —que dibujan el logotipo con su hueco a partir del 40% de los días—,
lo que construiste, quién eras y quién eres con las cinco constelaciones de
rango, y el cierre: «Un año juntos. Vamos por más.» con un agradecimiento.

- **Nada duele.** Ni días perdidos, ni rachas rotas, ni números chiquitos: cada
  lámina tiene su mínimo y por debajo no sale. Con poco uso, el cierre cambia.
- **Una vez por aniversario**, con una semana de gracia. Después, desde Mi
  expedición («Tu primer año · Ver»).
- **Dos datos que la app no guardaba:** `settings.inicio` (el día en que
  empezaste; se siembra en `load()` con lo más viejo de la cuenta y se une al
  sincronizar quedándose con el más viejo) y `settings.nivelesAniv` (el nivel
  de expedición en cada aniversario, porque el nivel solo se sabe «ahora»; el
  primer año parte del 1). `aniversarios` y `guinoSeisMeses` también se unen.
- **Para mirarlo sin esperar un año:** `?aniversario=1` (o `=2`, `=6m`) lo abre
  con tus datos de verdad y no apunta nada.

### 0.7.132.1 · 25 sep 2026

**La chapa de la sesión, solo en Mi perfil y montada en el borde.** Eduardo,
con la captura del menú delante: la chapa al lado del nombre le robaba el ancho
y lo cortaba en «Edua…». Ahora va sobre el borde de arriba de la ficha de Mi
perfil, a la derecha (`.perfil-ficha > .cuenta-actual`), con fondo opaco para
tapar la raya del borde. Se quitó del menú del engrane y de la fila de la
cuenta del índice de Ajustes: ahí no hay otras cuentas con qué confundirla, y
en la computadora el índice está al lado del bloque «Tu cuenta», que ya lo dice.
La línea coral de «Esta sesión caducó · toca para volver a entrar» se queda en
los menús. De paso el nombre de la ficha dejó de salir en gris: iba envuelto en
un `span` que heredaba el estilo del correo.

**«Al día con tu cuenta» → «Sincronizado con nuestros servidores».** Justo
debajo de la ficha de TU CUENTA no decía con qué se estaba al día.

Medido en el DOM a 1280 y a 375 px: el centro de la chapa cae a 1 px del borde,
queda dentro de la ficha, el nombre ya no se recorta y no hay desborde lateral.

### 0.7.132 · 25 sep 2026

**El Pomodoro avisa al empezar y al acabar el descanso.** Dos piezas que
salieron de las ideas de Arcade y que Eduardo aprobó para la APP entera, no
para un mundo: hasta la 1.0, un mundo viste pero no actúa. Existen en todas
las apariencias y Arcade las viste solo (letra de píxel, latido a saltos y
pitidos de 8 bits), porque van en `--tipo-cifra` y `--curva-rebote`.

- **La salida, «3, 2, 1»** (`jSalida`, js/09d-jornada.js). Al tocar Iniciar
  —un tramo del día o el Hiperfoco—, un número grande por segundo con su
  pitido, y el tramo arranca. Lleva «Cancelar». Un Respiro no la lleva: es
  descanso.
- **La cuenta del final del descanso** (`jCuentaDescanso`). Los últimos diez
  segundos, una tarjeta que no tapa nada: «Tu descanso termina en 9». Si el
  tramo siguiente empieza solo (encadenar tramos, o una Travesía) dice «Tu
  siguiente tramo empieza en», y esa cuenta ya hace de salida: no se encima
  una segunda. Solo en la pantalla del Pomodoro, con la app a la vista y en el
  dispositivo que lleva el reloj. Pitidos en los tres últimos.
- Los dos respetan el interruptor de sonido del Pomodoro. Pisos nuevos:
  `--piso-cuenta` y `--piso-salida`; la salida está en `CAPAS_QUE_TAPAN`.

### 0.7.131.1 · 24 sep 2026

Tres ajustes de Eduardo a Arcade y a las luciérnagas:

- **El píxel que deja la rara ya no se queda toda la noche por gusto.** Sin
  tocarlo, sigue en la esquina hasta las 4:00. Al TOCARLO por primera vez
  empiezan a correr 20 minutos, y al cumplirse se va, aunque ya hayan dado las
  4:00 (`state.ui.arcPixelToque`). Una rara nueva trae un píxel sin reloj.
- **Una luciérnaga está a lo mucho 30 segundos en pantalla** (`LUCI_TOPE`,
  js/05-resumen.js). Ya se iban a los 7-10 s; el tope está para que la regla
  no dependa de esos números. Siguen saliendo una sola vez por noche.
- **Los iconos de la lista del Pomodoro, con un redondeo ligero** en Arcade
  (`--px-suave`, 4 px): con la esquina viva se veían filosos.

### 0.7.131 · 24 sep 2026

**Arcade, el mundo que no sale en ningún menú.** Letra de píxel, cajas de
sprite, barras por celdas, tramado en vez de degradado y sonidos de 8 bits. Se
abre con el código Konami (↑ ↑ ↓ ↓ ← → ← → B A) y es **gratis para siempre**
para quien lo teclee: la única excepción al cobro. Lo diseñó Eduardo sobre un
boceto que llevaba la app de verdad dentro, y lo decidido está en
`apariencias/LEEME.md`, sección «Arcade».

- **No es un mundo de `mundos/`: es una capa de material** que va encima del
  ambiente (`data-material="arcade"`, aparte de `data-apariencia`). Los colores
  son los del ambiente que tengas; Arcade cambia la letra (CelestiByte, de
  Eduardo), las esquinas, el bisel, las barras, el suelo, el movimiento y los
  sonidos. Con un mundo puesto no va: encenderlo te devuelve a tu ambiente, y
  elegir un mundo lo apaga.
- **Cómo se encuentra.** En la PC, el teclado vale en cualquier momento (nunca
  dentro de un campo). En el teléfono, una **luciérnaga rara** —blanca
  azulada, cuadrada, parpadea a saltos y vuela en ocho direcciones— sale una
  noche de cada quince y solo a quien ya atrapó tres. No suma a la cuenta, da
  la pista y deja un píxel en la esquina del Resumen el resto de la noche; el
  píxel abre un mando para teclear el código.
- **Al acertar, en este orden y nunca a la vez** (lo pidió Eduardo): el
  mensaje «Mundo Arcade · Ya es tuyo»; al cerrarlo, la pantalla de carga; y la
  app recarga con Arcade puesto, como al cambiar de apariencia.
- **Lo encontrado no se vuelve a cerrar**: `settings.secretos`, que
  `fusionarEstados` une como los candados rotos. Llevarlo puesto es del
  dispositivo (`norata-material` en localStorage) y se quita al arrancar si la
  cuenta que entra no lo encontró.
- **Mi apariencia** tiene una sección «Secreto» que solo existe para quien lo
  encontró: ponerlo, quitarlo y el interruptor de los sonidos.
- **Los cinco rangos**: Aspirante, Constante, Estratega, Imparable y Leyenda,
  con dibujos de píxel de relleno (`svgDeTrazo` ya sabe pintarlos). Los
  niveles son los de la casa.
- **Los sonidos**, sintetizados y sin archivos: la moneda al cumplir una misión
  (y una moneda que salta en pantalla), la nota que cae al desmarcar, las
  fiestas, la racha y el final de un tramo del Pomodoro en vez de la campana.
  Solo con Arcade puesto; el interruptor del Pomodoro manda igual.
- **El Pomodoro, de píxel**: un filtro SVG redibuja en bloques la rueda y los
  tres relojes de arena mientras se mueven, el chorro cae en granos y la hora
  lleva los dos puntos parpadeando.
- **En el teléfono**, los botones del menú son círculos de píxel y el «+» una
  ficha maciza con bisel; Eduardo pidió que no fueran tan cuadrados.

Archivos nuevos: `js/10k-arcade.js` (en `index.html` y en ASSETS),
`css/arcade.css` y `css/celestibyte.woff2`, que **no** van en ASSETS: los baja
solo quien lo lleva puesto, con su huella en la dirección. Se editan en
`mundos/arcade/arcade.css` y los genera `python mundos/arcade.py`, que estampa
las dos huellas.

Tres trampas que ya costaron un rato:
- **Dentro de un SVG, la rejilla del filtro de píxel va en `userSpaceOnUse`.**
  Medida en la caja de cada arco, la muestra caía fuera del dibujo y los
  arcos de la rueda desaparecían enteros.
- **El contorno de un círculo de píxel no puede ser un borde**: el recorte en
  escalón se lo come en las esquinas. Son dos capas (`::before` y `::after`)
  con la misma silueta.
- **La huella del CSS se calcula sobre el texto con saltos LF**, que es como lo
  sirve GitHub; el árbol de trabajo está en CRLF y daría otra.

### 0.7.130 · 24 sep 2026

**Una sesión caducada ya no se esconde: sale una ventana al abrir la app y
obliga a volver a entrar.** Eduardo lo vivió en el teléfono: hizo una misión, la
app la apuntó y no subió nunca; tampoco bajó el módulo que había abierto a
golpes en la computadora. Lo único que lo decía era el renglón de la sincronía
en Ajustes → Mi perfil, y la salida era bajar hasta «Cerrar sesión». Su regla:
quien usa cuenta espera que funcione, no está probando la app.

- `sbToken` (`js/10b-supabase.js`) distingue «no vale» (un 4xx del servidor)
  de «no pude preguntar» (sin red, 5xx, 429). Solo lo primero apunta
  `sync.caducada`, y a partir de ahí no vuelve a pedir: un 4xx no cambia de
  opinión. Un 401/403 en una petición de datos da el token por vencido para
  que la siguiente lo compruebe, en vez de esperar la hora entera.
- **Una sola renovación a la vez.** Al abrir tras más de una hora pedían token
  cinco cosas a la vez con el MISMO permiso de refresco. Si una llegaba tarde
  —el teléfono suspende la pestaña a media petición—, Supabase lo lee como un
  permiso robado que se reutiliza y tumba la sesión entera. Es la causa más
  probable de lo que le pasó, aunque no está comprobada.
- `avisarSesionCaducada` (`js/10-sincronia.js`): ventana fija, un botón,
  «Iniciar sesión». Sale al arrancar —antes del tutorial y de la vuelta, y
  también sin red, porque el aviso viene apuntado— y al volver a la pestaña.
- `volverAEntrar` NO es cerrar sesión: quita solo el permiso muerto y su atajo
  de la lista, pero deja `sync.dueño` y los datos. Al entrar con la misma
  cuenta, `adoptarSesion` junta lo del dispositivo con lo del servidor (así
  llega también el candado roto de la computadora); con otra cuenta, lo aparta
  a una copia. La puerta abre en «Hola de nuevo» con el correo ya puesto.

**La cuenta de ahora, en la lista de cuentas.** En el índice de Ajustes del
teléfono salían las OTRAS cuentas y «Entrar con otra cuenta», sin decir en cuál
se estaba. Ahora va arriba con su chapa: «Sesión actual» en menta, o «Caducada»
en coral con «Esta sesión caducó · toca para volver a entrar». La misma chapa
en la ficha del menú del engrane (computadora) y en la de Mi perfil, donde
además «Sincronizar ahora» se cambia por «Volver a entrar».

Medido en el DOM con una sesión falsa: la ventana sale al arrancar, lleva a
`/login/` sin rebotar, la puerta ya no ofrece la cuenta muerta, y al abrir
se piden 1 renovación (antes, una por pieza) y 0 si ya se sabía caducada.

### 0.7.129.2 · 24 sep 2026

**Una versión nueva ya no se cae por un bache de red: la instalación reintenta
lo que no llegó.** Lo trajo Eduardo con la frase exacta —*«no va si tienes
datos, solo pasa con wifi»*— y resultó ser un fallo de mecanismo, distinto del
que cerró la 0.7.128.2.

**Lo que pasaba.** La instalación era un `addAll` de los cuarenta y ocho
archivos, y `addAll` es TODO-O-NADA: si una sola petición se cae, se cae la
instalación entera y la versión nueva no entra. Con wifi las cuarenta y ocho
llegan y no falla nunca. Con datos —un cambio de celda, un segundo sin señal—
basta con que se caiga una; y como cada intento va con `cache: "reload"`,
vuelve a bajar los 460 KB enteros, así que la ventana para que algo falle es
grande. Y de eso la app no avisaba: simplemente se quedaba en la versión vieja.

**La distinción que lo arregla, que es toda la idea:**

| Qué pasó | Qué se hace | Por qué |
| --- | --- | --- |
| Una RESPUESTA mala (404, 5xx) | falla la instalación, a la primera | es la publicación a medias de GitHub Pages, y ahí fallar es lo correcto: impide guardar una página de error como si fuera un archivo |
| Un fallo de RED (no llegó) | se reintenta, cinco veces | es una red floja, y fallar ahí deja el dispositivo clavado en la versión vieja sin decir nada |

Las dos se veían igual desde dentro —«no pude bajar ese archivo»— y se trataban
igual. Son cosas distintas.

**Medido en un laboratorio con HTTPS** —sin `https:` el service worker no se
registra, así que en HTTP esto no se puede probar—, cortando la red de UN
archivo de los cuarenta y ocho durante una ventana de tiempo, y solo a la
petición del worker (la página pide esa misma hoja de estilo al cargar, y si la
avería se la come ella el worker instala tan tranquilo y no se prueba nada):

| | Antes | Ahora |
| --- | --- | --- |
| Sin averías | instala, 48 archivos | instala, 48 archivos |
| **3 s sin red** | **no instala, 0 archivos** | **instala, 48** |
| 10 s sin red | no instala | instala, 48 |
| 20 s sin red | no instala | no instala — se rinde, y está bien |
| Un 404 | no instala | **no instala** (la protección, intacta) |

Los cinco intentos y los 11,5 segundos salen de ahí: con tres segundos ya se
caía, así que cubrir uno o dos no arreglaba nada. Esperar no le cuesta a nadie
porque esto corre por detrás, con la app ya sirviendo de su copia.

**Y una cosa que hubo que conservar a mano: la instalación sigue siendo
todo-o-nada.** Se piden los cuarenta y ocho ANTES de guardar ninguno, porque
media caché guardada es peor que ninguna: el worker podría activarse con
archivos que faltan y la app arrancaría rota. De regalo, cuando falla ya no
queda ni el almacén vacío que dejaba el `addAll`.

Comprobado además que lo de siempre sigue igual: la app abre **sin servidor**
desde su copia con su JavaScript y sus 43 iconos, y la subida de versión a
versión hace lo de siempre —primera apertura con el aviso, la siguiente ya en
la nueva, y el almacén viejo borrado—.

**Lo que esto NO arregla**, y conviene tenerlo claro: si la red no alcanza el
origen en absoluto, no hay reintento que valga. Eso es lo de la 0.7.128.2, y lo
que se hace ahí es avisar.
### 0.7.129.1 · 24 sep 2026

**Fuera la frase de la pareja.** La segunda frase de las luciérnagas —«Nosotras
encendemos la luz para encontrar pareja. Tú, para revisar el celular.»— la paró
Eduardo: puede hacer sentir mal a alguien, y eso no debe pasar nunca. Quien la
lee sigue en pie a las tres de la mañana, y a veces sin compañía. Ahora dice
«Brillamos unas pocas semanas al año, y esta noche nos tocó brillar contigo.»
La regla quedó escrita en CLAUDE.md, en «El tono».

### 0.7.129 · 24 sep 2026

**Las luciérnagas de medianoche.** Un secreto de Eduardo, aprobado en un
boceto: si abres Norata entre las 00:00 y las 3:59, de tres a cinco
luciérnagas cruzan el Resumen. Atrapar una deja una frase, en una ventana con
el velo de las demás, una X y una barra con el tiempo que queda (6 s más 70 ms
por letra); las otras se asustan y se van. Si nadie las toca, se van solas en
unos diez segundos. Todo en `js/05-resumen.js`, desde `quizaLuciernagas`.

- **Una vez por noche, y solo en el Resumen.** Se apunta en `state.ui.luciNoche`
  al SOLTARLAS: si había una ventana encima —el selector de idioma de la
  primera vez, por ejemplo—, no salieron y todavía les toca. Fuera del
  Resumen se van deprisa.
- **Las atrapadas se cuentan como curiosidad**, en dorado, bajo la barra de Mi
  expedición, y solo desde la primera: un «0» contaría el secreto.
  `settings.luciernagas` se une al sincronizar quedándose con el mayor.
- **De día no brillan** (`--luci-halo: none`): se ven como bicho, con alitas y
  el abdomen amarillo. Con «menos movimiento» no vuelan.
- **Seis frases** con la vara de la puerta, en voz de las luciérnagas. Dos
  llevan la hora de verdad, con su artículo: «la 1:05», «las 2:47». La 2 y la 3
  son la tercera versión: las dos anteriores no le convencieron a Eduardo, y
  estas salieron sin que las viera — si alguna no pasa, se cambia sola.

Pendiente, a propósito: **la luciérnaga rara**, de luz blanca azulada, que da
media pista del código Konami y deja un píxel que abre un mando. Llega cuando
exista el mundo Arcade, no antes.

### 0.7.128.2 · 23 sep 2026

**El tirón hacia abajo deja de callarse cuando no alcanza a Norata.** Hacía la
pregunta por detrás con `swRegistro.update().catch(() => {})` y quitaba la
cápsula: el fallo se tragaba entero, así que **«no pude preguntar» y «ya estás
al día» se veían exactamente igual**. La cápsula subía, bajaba, y nada más.

**Lo que costó averiguarlo.** La app de Eduardo llevaba días clavada en una
versión vieja sin forma de saber por qué. Desde la 0.7.38 la app se sirve de su
propia copia y no le pide nada a la red, así que sin conexión con su origen abre
igual de rápido y se ve perfecta — el único aviso posible era este, y estaba
mudo. Peor todavía: otro navegador del mismo teléfono abría **al instante** con
una versión aún más vieja, y eso parecía decir que el sitio estaba bien, cuando
lo único que decía es que ese navegador también tenía su copia guardada. Una
app que se sirve de su copia **no puede callarse cuando no alcanza a su
origen**, porque entonces «funciona» y «está incomunicada» se ven idénticas.

Ahora un tirón se contesta siempre, con una de tres:

| Qué pasó | Qué dice |
| --- | --- |
| Hay algo nuevo | nada: recarga y entra sola, como antes |
| No hay nada nuevo | «Ya tienes la última versión» |
| No se pudo preguntar | «No pude comprobar si hay versión nueva: Norata no contestó» |

Dos cosas que hubo que resolver para que no mintiera:

- **El plazo.** `update()` rechaza cuando la red falla, pero una red que ni
  contesta ni falla dejaría esto esperando para siempre y la cápsula colgada. Es
  el mismo tope que ya lleva `norataActualizar`.
- **Quién avisa de que entró una versión nueva.** La primera versión de esto
  preguntaba por el mensaje que manda el worker, y ese llega por su cuenta un
  instante DESPUÉS de activarse: contestaba «ya tienes la última versión» justo
  antes de que el propio worker anunciara la nueva. Dos avisos seguidos diciendo
  lo contrario. Se arregla comparando **qué worker mandaba antes y cuál manda
  después**, que es la señal de verdad.

**Medido de punta a punta**, con un servidor HTTPS local para que el service
worker se registre de verdad —sin `https:` no se registra, así que en HTTP esto
no se puede probar— y el tirón despachado como toques por CDP. Los tres casos:
con red y sin novedad dice «Ya tienes la última versión»; con el servidor
apagado a mitad de la prueba —su caso exacto— dice que no contestó; y publicando
una versión falsa en caliente, recarga sola y no dice nada contradictorio. En
los tres, la cápsula se quita. Cero errores de consola, cero traducciones que
falten y las cuatro combinaciones de humo limpias.

### 0.7.128.1 · 23 sep 2026

**La tableta también es una pantalla táctil.** Lo de sostener-para-mover salió
metido en `@media (max-width: 899px)`, y eso deja fuera a una tableta en
horizontal: 1.024 px de ancho, un dedo, y la rueda sin poder desplazarse —
exactamente el fallo que la 0.7.128 vino a cerrar, pero un palmo más grande. Lo
cazó Eduardo con una frase: «y tabletas también, ya que son pantallas táctiles».

**El arreglo es quitar la condición, no ensancharla.** Preguntar por el ancho
era la pregunta equivocada, y `any-pointer: coarse` sería la correcta pero
tampoco hace falta ninguna: **`touch-action` solo se lo mira el dedo y el
lápiz** — un ratón lo ignora—, y quien decide si se arrastra al instante o hay
que sostener es el `pointerType` del propio gesto, que es lo que ya hacía el
JavaScript desde el principio. Sin condición no hay dispositivo que se quede
fuera: teléfono, tableta, portátil con pantalla táctil y lápiz, todos igual.

Esa mitad, la del JavaScript, ya estaba bien: por eso el fallo era solo de CSS y
el arreglo son dos líneas sin envolver.

**Medido en cuatro pantallas**, con los toques despachados por CDP: tableta
horizontal (1366×1024), tableta vertical (1024×1366), teléfono (390×844) y
escritorio sin táctil (1280×900). En las tres táctiles, `touch-action: pan-y` y
el mismo par de resultados: deslizar sobre un bloque desplaza la página —en la
tableta, de 681 a 552— y no mueve ni una hora; sostener y mover cambia el bloque
y deja el desplazamiento clavado. Con ratón, idéntico a antes: arma al instante
y arrastra. Cero errores de consola y las cuatro combinaciones de humo limpias.

### 0.7.128 · 23 sep 2026

**En el teléfono, el dedo vuelve a ser de la página: sostener para mover.** Y de
paso, los números de las horas dejan de estar al doble de su tamaño — que
resultó ser un fallo y no una cuestión de gusto.

**El desplazamiento.** `#jor-svg` nace con `touch-action: none` porque es una
superficie de arrastre, y eso en el teléfono costaba caro: con el dedo apoyado
en cualquier punto de la rueda —también sobre el hueco vacío, y también con la
rueda quieta, donde no hay nada que mover— la pantalla dejaba de desplazarse. Y
al revés: bastaba rozar un bloque al empezar a deslizar para cambiarlo de hora
sin querer. Las dos mitades del mismo fallo, y las dos las cazó Eduardo.

Se resuelve preguntando qué quiere el dedo ANTES de quitarle el desplazamiento,
que es lo que pidió: **apoyas y no pasa nada; si te mueves, era un
desplazamiento y la página se va contigo; si lo sostienes 420 ms sin moverte, el
bloque pasa a tu mano**, con un toque del motor de vibración que lo dice sin
mirar. Un toque corto sigue eligiendo el bloque, y abriéndolo si ya estaba
elegido.

Tres reglas y ninguna es un detalle:

1. **Solo con el dedo.** Con ratón no hay nada que decidir —el cursor no
   desplaza la página—, así que ahí se arrastra al instante como siempre. Por
   eso se mira `pointerType` y no el ancho de la pantalla.
2. **El movimiento CANCELA la espera**, no la retrasa: quien ya empezó a
   deslizar no quería mover nada.
3. **`touch-action` se cierra al armar y no antes**, y como el dedo lleva quieto
   todo ese rato el navegador aún no ha decidido desplazar nada, así que lo
   respeta. El `touchmove` que lo acompaña es el cinturón.

Lo mismo en la previa de la hoja, que tenía el mismo `touch-action` y el mismo
problema, y el mismo guardián (`jGuardia`, js/09d-jornada.js). Soltar la
elección tocando fuera también pasó a ser cosa del toque: quitarla al apoyar
hacía desaparecer las asas de lo que estabas editando solo por bajar a mirar la
lista.

**Los números.** Estaban a 16 px y en negrita TODOS, cuando su diseño son 10 px
y con negrita solo los de las seis en punto. No era el diseño: la 0.7.119 añadió
una casilla para escribir los minutos a mano y la llamó `.jor-num` también. Esa
regla vive más abajo en el mismo archivo, tiene la misma especificidad y lleva
`font: inherit` — así que ganaba, y se llevaba por delante el tamaño y el peso
de las horas del aro. Llevaba ocho versiones así. Ahora cada una va atada a su
elemento (`text.jor-num` e `input.jor-num`) y no se pueden volver a pisar.

**Medido** con dedos de verdad, despachando los toques por CDP: deslizar sobre
un bloque desplaza 519 px y no mueve ni una hora; sostener y mover cambia el
bloque de 1380 a 1410 y no desplaza nada; el toque corto elige y no mueve;
deslizar sobre el hueco vacío desplaza y ya no borra la elección. Con ratón,
idéntico a antes: arma al instante y arrastra. Las horas, a 10 px en los dos
tamaños de pantalla, y la casilla de escribir sin tocar. Cero errores de
consola y las cuatro combinaciones de humo limpias.

### 0.7.127.2 · 23 sep 2026

**Cambiar de tema o de mundo ya no se ve: la carga sale ANTES.** Eduardo: «la
pantalla de carga sale demasiado tarde». Era el orden: `elegirApariencia`
aplicaba la apariencia en caliente, sacaba un aviso y recargaba a los 420 ms,
así que lo que se veía era la app cambiando de piel a medias —justo lo que la
recarga existe para esconder— y la carga llegaba cuando ya no tapaba nada.

Ahora `cambiarTapado` (`js/10i-apariencia.js`) lo hace al revés: la cortina
(`#carga`) entra en 160 ms con los colores de antes y el mensaje «Cambiando
tema…»; con ella YA opaca —el fundido se cierra a la fuerza, por si un
teléfono con tirones lo tiene a medias— se pone la apariencia debajo; la
cortina funde de su fondo viejo al nuevo, y se recarga a los ~600 ms. La carga
del arranque sale ya con la apariencia nueva, así que el relevo no se nota.
El fondo del fundido va con el color LEÍDO y no con `var(--bg)`, por la trampa
de las transiciones sobre variables. El aviso de abajo se quitó: el mensaje va
en la cortina. Dentro del ejemplo se sigue aplicando en caliente, sin recargar.

Medido en el DOM: el atributo `data-apariencia` cambia solo con la cortina a
opacidad 1, y lo guardado es lo nuevo en el momento de recargar.

**El prorrateo a Fundador explica cuando sale chico por un cupón:** `pagar`
devuelve además lo que se cobró (`pagado`) y si la factura trajo descuento
(`cupon`), y el panel lo dice —«Tu Pro anual entró con un cupón: se cobraron
$11.80 MXN y no el precio de lista…»—. Lo preguntó Eduardo al ver −$10 en su
propia cuenta, que pagó $11.80 con un cupón de prueba: la cuenta estaba bien y
solo parecía un fallo. Pide desplegar `pagar`; sin eso la nota no sale.

### 0.7.127.1 · 23 sep 2026

**Fuera el relevo del icono de la 0.7.125.2.** Eduardo lo vio en el teléfono:
«pasan mil cosas a la vez y ya después se abre la app». No suavizaba la
cadena, le añadía un eslabón. La lección, para no volver a intentarlo: el
arranque de la app de PWABuilder YA son tres pasos que no controlamos (la
pantalla de Android, el paso a Chrome con la ventana que crece y la pantalla
de Chrome con el icono), y cualquier cosa que la web ponga encima es un cuarto.
Lo instalado desde Chrome («Instalar app», un WebAPK) no lo hace porque es
Chrome mismo quien abre: un solo paso. Se revirtió `ccaa752` entero (el
script de `index.html`, `.carga-sello` y las `--sello-*`, y la espera en
`cargaCerrar`).

### 0.7.127 · 23 sep 2026

**Romper el candado, para todos.** Eduardo lo probó con `?romper=1` en su
teléfono y pidió encenderlo. Se quitó la prueba por nombre, no por rango: el
bloque `romper` del script de arriba de `index.html`, el `#rotulo-romper` y sus
cuatro selectores en `css/estilos.css`, `pruebaRomper()` y su clave en
inglés. El cuadro de un módulo cerrado lleva `.rompible` y arma los golpes
siempre. Lo roto durante la prueba se queda roto: vive en `settings.rotos`.

### 0.7.126 · 23 sep 2026

**Romper el candado a golpes (EN PRUEBA, `?romper=1`).** Un secreto que pidió
Eduardo: en el cuadro de un módulo cerrado por nivel —solo Talentos y
Proyectos—, golpear el candado del aro entre 80 y 100 veces seguidas (la meta se
sortea cada vez) abre el módulo antes de tiempo. Cada golpe hace temblar el
cuadro entre 1 y 2,5 px y le abre grietas al azar desde el aro; al llegar a la
meta la tarjeta se parte en once trozos con físicas —gravedad, giro en tres
ejes, rebote contra el borde de abajo— más dieciocho esquirlas, se desvanecen,
y sale «¡Módulo «Proyectos» desbloqueado!». Lo aprobó en un boceto antes de
tocar la app.

Lo que no se negocia, y por qué:

- **Ningún candado de pago se entera.** Los golpes se enganchan solo en
  `avisoModuloCerrado`. Romper uno de plan sería regalar lo que se cobra.
- **Si dejas de tocar 1,5 s, las grietas se cierran**, y cerradas del todo se
  olvidan: el siguiente intento traza otras. Sin eso se rompería sin querer, a
  plazos, a lo largo de varios días.
- **Romperlo es para siempre.** Va en `settings.rotos` y `moduloAbierto` lo mira
  con la prueba puesta o sin ella. `settings` viaja entero desde el dispositivo
  más nuevo, así que `fusionarEstados` ahora UNE las dos listas: sin eso, un
  teléfono que guardaba después le devolvía el candado a quien ya lo rompió.
- **Al romperse pasa lo mismo que al llegar al nivel**: se siembra lo que la
  bienvenida dejó apuntado, se quita el candado del menú y del tablero. Y al
  llegar de verdad a ese nivel, la fiesta ya no lo anuncia como premio.
- **Sin zoom en el teléfono**: `touch-action: manipulation` en la tarjeta.

Dos trampas que salieron en el boceto: una raya de largo cero con la punta
redonda se pinta como un PUNTO —se veía por dónde iban a pasar las grietas
antes de nacer, lo cazó Eduardo—; y las grietas cuelgan de la tarjeta y no del
cuerpo, así que `askBase` las quita al abrir la siguiente pregunta.

**Para quitar la prueba** (pero NO lo roto, que se queda en las cuentas): el
bloque `romper` del script de arriba de `index.html` y el `#rotulo-romper`; en
`css/estilos.css`, los selectores `html.romper-prueba #rotulo-romper`; en
`avisoModuloCerrado`, el `clase: pruebaRomper()…` y la llamada a
`armarGolpes`. Para hacerlo de todos, basta con que `pruebaRomper()` devuelva
`true`.

### 0.7.125.2 · 23 sep 2026

**El icono de Android se encoge hasta la carga.** Eduardo notó que la app
instalada abría «poco orgánica». Son tres pantallas seguidas: la de Android
(el icono entero, el cuadro menta de 300 dp sobre carbón), la ventana de Chrome
que crece —esa es de Android y desde la web no se toca— y la carga, con un
logo de 42 px y otro color. El salto de la primera a la tercera sí era nuestro.

Ahora, cuando la app se abre desde Android (se sabe por el `referrer`
`android-app://app.norata`), la carga empieza siendo ese mismo icono en el
mismo sitio y lo encoge hasta el logo del aro, y la carga no se va hasta que
termina (`cargaCerrar`, con tope de 1,6 s). Medido en el DOM y congelando la
animación: al empezar, cuadro de 300 px centrado con el logo a 183 px (el 61%
del icono, como en `icon-512.png`); al terminar, el centro del logo cae en el
del aro, a 1024 y a 375 de ancho. `?sello=1` lo enseña en el navegador, una
vez por pestaña. Los tres tonos del icono son variables nuevas (`--sello-*`)
sin pareja clara, a propósito: copian una pantalla que no cambia de modo.

**Lo que NO se probó: en el teléfono.** Si el cuadro de Android no mide 300 dp
en algún dispositivo, el relevo se verá con un pequeño salto de tamaño. Se
arregla cambiando los 300 px y el 210 del svg.

### 0.7.125.1 · 23 sep 2026

**Un solo «desliza para actualizar», el de la app.** Con la app de Android
instalada (el APK de PWABuilder, paquete `app.norata`), Eduardo vio que al tirar
hacia abajo salía la ruedita de Chrome encima de nuestra pastilla, y la ruedita
ganaba: recargaba la página entera. Se apaga con `overscroll-behavior-y: none`
en `html` —en `body` Chrome no la lee—.

La ruedita hacía una cosa que la pastilla no: recargar, que es como entraba una
versión que ya estaba esperando. En el teléfono no hay barra lateral con el
botón de actualizar, así que sin cubrir eso, tirar habría dejado de traer la
app nueva. Ahora la pastilla, después de sincronizar, pregunta
`norataHayVersion()` y, si hay una esperando, llama a `norataActualizar()`; si
no, pide `update()` por detrás para que la próxima vez ya esté.

### 0.7.125 · 22 sep 2026

**La app dejó de recibirte con la factura.** Eduardo dijo que le había perdido
el interés a Norata y que no la usaba, y en vez de opinar se midió: se levantó
la app en local, se sembró con `verElEjemplo()` y se **adelantó el reloj del
navegador** 10, 30 y 90 días para abrirla exactamente como la abre quien vuelve.

**Lo que salió, que es el motivo de toda la tanda:**

| Al abrir | Al corriente | 10 días fuera | 30 días | 90 días |
| --- | --- | --- | --- | --- |
| Racha | 5 | 0 | 0 | 0 |
| Avisos en «Atención hoy» | **1** | **7** | 7 | 7 |
| …de ellos, pérdidas | 0 | **6** | 6 | 6 |

Tres cosas que no se veían sin medirlas:

1. **El muro no crece con la ausencia: aparece de golpe y se queda.** A los 10
   días son seis avisos y a los 90 son los mismos seis, porque cada habilidad
   pasada su gracia se gana un renglón y ahí se queda. No medía nada — era un
   estado en el que caías.
2. **Los números son amables y la pantalla no.** El desgaste está topado al 25%
   de lo acumulado y a lo ganado en cinco días: a los 90 días sigues teniendo
   tus niveles y tus talentos. Pero la primera pantalla no lo decía ni una vez;
   decía seis veces «estás perdiendo».
3. **Incluso en tu mejor día te regaña.** Al corriente, con racha de 5 y 1 310
   XP esa semana, «Atención hoy» abría con *«Estancado 58 días — retómalo o
   suéltalo»*. Nunca había un día en que la app dijera que vas bien y ya.

Júntalo con que **nada te trae de vuelta** —`sw.js` no tiene una línea de push
y los seis correos son todos de trámite— y queda el resumen entero: nadie te
llama, y el día que vuelves por tu cuenta, te pasan la factura.

**Nada de esto toca el desgaste**, que es lo que la app ES. Lo que cambia es
quién cuenta la historia.

#### 1 · «Atención hoy» se topa en tres

`ATENCION_TOPE` en `js/05-resumen.js`. Quien vuelve puede hacer UNA cosa, no
siete, y una lista que no se puede atender no se atiende: se cierra la app.

Con el tope, el ORDEN deja de ser un detalle, así que lo que decae se ordena por
**lo que falta para bajar de nivel** y no por cuándo se creó la habilidad — sin
eso el tope enseñaba las tres primeras que hubiera y escondía justo la que baja
mañana. Comprobado: a los 10 días ahora encabeza «Reparaciones, a 10 días», que
antes salía la sexta.

Lo que sobra se dice en un renglón y no se pierde: cada habilidad lo cuenta en
su ficha, y el contador honesto sigue en la tarjeta de niveles («DECAYENDO»),
que usa la lista entera a propósito.

#### 2 · La ventana de vuelta

Lo pidió Eduardo: que al volver haya un momento, antes del tablero, para ver qué
pasó mientras no estabas. Sale sola pasados **siete días** sin registrar nada
—la gracia por defecto, que es justo cuando aparece el muro— y dentro va
**primero lo que sigue siendo tuyo y después lo que se movió**. Ese orden es la
mitad del asunto: al revés es la misma factura con otro marco.

Cinco decisiones que no se ven y que hay que saber antes de tocarla:

- **Vive en `js/09-inicio.js` y no en un archivo nuevo.** Un archivo más son dos
  altas más (`index.html` y `ASSETS`), y ese es el tercer sitio que se olvida.
  `09-inicio.js` ya es dueño de la bienvenida y del tutorial.
- **Lee el desgaste del registro, no lo recalcula.** `applyDecay` escribe la
  ausencia entera en UNA anotación por habilidad, fechada el día en que abres,
  así que la ventana corre después de él y suma lo que hay. Un segundo cálculo
  del mismo número es un número que algún día dirá otra cosa.
- **Distingue el desgaste por la FORMA, no por el texto.** Las anotaciones de
  desgaste no traen campo `at` y las bajadas escritas a mano sí (`js/06-detalle.js`).
  Mirar la nota habría funcionado en español y fallado en inglés.
- **Una ausencia se cuenta una vez, y lo guardado es el día en que EMPEZÓ.**
  Guardando la fecha de hoy, quien vuelve, no registra nada y abre mañana tendría
  31 días de ausencia, otra marca y otra ventana: la bienvenida todos los días.
- **El cero de «ninguna bajó de nivel» sí se escribe**, aunque los ceros del otro
  bloque se callen. Es la frase más tranquilizadora de la ventana, y callarla
  dejaba al desgaste contando la historia solo.

Y los números en luciérnaga, **no en coral**: el coral es para lo que destruye o
no tiene vuelta, y aquí nada de eso pasó.

#### 3 · La racha en cero dice a cuánto llegaste

`streakInfo()` ya calculaba `best` y nadie lo enseñaba. Con la racha rota, el
número grande decía 0 y esa era toda la verdad de la tarjeta. Ahora la frase
—que es la única pieza que habla— lo dice antes de pedir nada: «Llegaste a 12
días seguidos. Cualquier registro de hoy la echa a andar.»

**No es una cuarta pieza** y eso importa, porque la regla de la 0.7.100 es que
esta tarjeta dice tres cosas y ni una más: es la MISMA frase diciendo algo cierto
en vez de nada. Pide `best > 1`, porque «tu mejor racha fue 1 día» no consuela.

#### Lo que cazó la medición y no la vista

Dos fallos de los que no se ven mirando, los dos en la ventana nueva:

- **A 390×480 el botón de cerrar quedaba FUERA de la pantalla** —la tarjeta medía
  561 px contra 480—, o sea una ventana que tapa la app y de la que no se puede
  salir. Se topa con `max-height: 100dvh` y se desplaza; medido después: caja de
  479, contenido de 608, botón alcanzable. `dvh` y no `vh` porque en el móvil la
  barra del navegador entra y sale y `vh` mide sin ella, que eran justo los
  píxeles que faltaban.
- **En modo claro el contraste no llegaba:** las filas iban en `--sup-hondo`, que
  es el suelo de lo GRANDE y de día es más oscuro que la tarjeta, así que cada
  fila se leía como un hueco excavado. Y no llegaba de verdad: 4,24 la menta y
  4,39 la luciérnaga, las dos por debajo de 4,5. En `--sup-tarjeta2` —la
  superficie levantada— dan 5,80 y 6,01.

#### Lo que NO se hizo, y es a propósito

**Ni notificaciones ni correo de vuelta, todavía.** Un aviso que te lleva a esa
pantalla no te recupera: te enseña la factura antes y quema el canal. Primero se
arregla a dónde llega la gente. Queda apuntado para después de ver cómo se siente
esto.

### 0.7.124 · 21 sep 2026

**El banco de frases de la puerta: de 10 a 24, con una decisión de qué se dice
ahí y una pasada de tono encima.** Eduardo pidió más frases para no repetirse, y
al mirarlas de cerca el problema no era la cantidad.

**Lo que salió al contarlas por IDEA y no por número:**

| Camino | Frases | Ideas distintas |
| --- | --- | --- |
| Entrar | 5 | 2 — cuatro decían «no perdiste nada / volver está bien» |
| Crear | 5 | 2 — cuatro decían «lo grande se hace de días pequeños» |

O sea que con cinco ya se sentía repetitivo, y subir a quince más de lo mismo
no lo habría arreglado: lo que se repetía era el mensaje, no la redacción.

**Y la pregunta que importaba más: en «crear cuenta», ¿vale la pena lo que se
comunica?** Ese panel es **el único sitio de toda la app donde se le habla a
alguien que no la conoce**, y lo estaba gastando en un aforismo que podía
firmar cualquier app de hábitos. Las viñetas de abajo hacían el trabajo de
decir qué es Norata; la frase grande, que es lo primero que se lee, no decía
nada que no dijera la competencia.

**Lo decidió Eduardo: ahí se dice lo que Norata hace y nadie más.** Las doce
nuevas hablan de las habilidades que BAJAN si las dejas, del árbol donde vive lo
que no cabe en una lista, de que subes de nivel por hacerlo y no por planearlo.
La regla queda escrita al lado del banco: **si la frase la podría firmar una app
de hábitos cualquiera, no es de este banco.**

**La segunda vuelta, que es la que dejó el banco como está.** La primera versión
pasaba ese filtro y aun así Eduardo la paró: *«les falta impacto y dirección»*.
Tenía razón y el diagnóstico se ve en tres sitios concretos:

- «…pero aquí se ve» era una coletilla explicativa pegada al final. Lo que
  hacía era rematar la frase EXPLICÁNDOLA, que es lo contrario de rematarla.
- «Lo que se mide se ve, y lo que se ve se sostiene» es un proverbio. Suena a
  sabiduría de nadie, y por eso no era de aquí.
- «Empiezas de Andante. A Navegante se llega caminando» se cayó entera: era
  correcta contra `EXP_RANGOS` y no le decía nada a quien acaba de llegar y no
  sabe qué es un Andante.

**La vara nueva es suya y es más exigente que «que suene bien»: si alguien la
lee de imprevisto, tiene que darle ganas de sonreír un instante.** De ahí salen
las cuatro cosas que ahora se le piden a una frase, escritas al lado del banco
(`PUERTA_FRASES`, `js/12-login.js`): una **vuelta** al final —la segunda mitad
tuerce a la primera—, algo **concreto** y a ser posible incómodamente
reconocible, **complicidad y no consejo**, y el filtro de genérico de arriba. Lo
que queda descartado por escrito: el proverbio, la coletilla explicativa y
cualquier cosa que suene a taller de superación.

**Y una quinta, que salió leyendo ya la tanda buena: la coletilla que REPITE.**
«Del otro lado está todo lo tuyo, tal como lo dejaste. Nadie lo tocó» pasaba
los cuatro filtros y aun así le sobraba la mitad: «tal como lo dejaste» ya dice
que nadie lo tocó. Una vuelta remata; una coletilla subraya, y las dos se
escriben igual de fácil. Se quedó en «Del otro lado está todo lo tuyo, tal como
lo dejaste.»

**Eso destapó algo que no se ve mirando una frase sola**, que es como se
escriben: al cortarle el remate, esa frase terminaba en «tal como lo dejaste» y
la de al lado en «justo donde la dejaste». Dos de doce con la misma cadencia.
La segunda pasó a «Tu expedición sigue abierta. Nunca tuvo prisa.» Al tocar una
frase hay que releer el banco entero.

**Y una broma puede no cruzar sin salir de México.** «Las palomitas no se
acumulan. Los niveles sí» hablaba de las marcas de verificación; Eduardo leyó
botanas. La frase se cayó entera y en su sitio entró una que abre una familia
que al banco le faltaba —lo que Norata NO hace—: «Aquí nadie te regaña por
fallar. Solo ves el número, que es peor.»

Las dos mitades las usan distinto, y es a propósito. En «crear» la vuelta es
humor —«Subes de nivel por hacerlo, no por planearlo. Una lástima, ya sé»—
porque ahí hay que ganarse a alguien que no conoce la app. En «entrar» es
complicidad, que es lo que pide quien vuelve después de semanas y tiene miedo
de haber perdido algo: «Volviste, que es más de lo que hiciste con las otras
apps que bajaste.»

**Lo que NO se prometió, que es donde una frase de marketing se vuelve mentira:**
talentos y proyectos no están el primer día —los abre el nivel de expedición—
así que la frase que los nombra dice que *se abren*: «No todo está abierto el
primer día. Como en cualquier juego que valga la pena.»

**Las 24 traducidas**, y al traducirlas lo que hay que salvar es la vuelta y no
las palabras: una traducción literal que pierde el giro deja una frase correcta
y muerta, que es justo lo que este banco se rehizo para no tener. Se fueron las
17 entradas del diccionario que quedaron huérfanas. Una se quedó fuera de la
puerta a propósito: «Tienes por delante un camino largo, y se recorre en días
pequeños» vive en `js/10h-lecturas.js` y en el correo de bienvenida, así que
tenerla TAMBIÉN aquí era decir lo mismo en dos sitios.

**Comprobado abriendo la puerta veinte veces**, catorce en español y seis en
inglés: rotan de verdad (entre 8 y 11 frases distintas de las 12 por camino,
según la tanda — se sortean, así que el número cambia y lo que importa es que
no se repita siempre la misma), ninguna se sale del panel y la más alta mide
116 px. Y las 24 se
traducen, comprobado pidiéndole a la puerta en inglés el `tx()` de las 24 en
vez de fiarlo a lo que salga al azar: 0 sin traducir. Cero errores en consola.


### 0.7.123.1 · 18 sep 2026

Tres retoques de Eduardo mirando la puerta ya publicada.

**El galón de los enlaces apunta SIEMPRE a la derecha**, lo diga el enlace lo
que diga — también «Atrás ›». Había dos que apuntaban a la izquierda porque
volvían, y visto de golpe parecían otro control. Tiene razón en lo que importa:
aquí el galón no es una brújula, es la marca de «esto lleva a algún sitio», y a
dónde lleva lo dice la palabra, que es lo que se lee. Los cuatro salen ahora de
la misma función (`portadaCruceHTML`), así que no hay dos formas de escribirlo.

**La frase del panel se separa del marco.** Por la izquierda toca la línea que
la separa del formulario, y pegada a ella parecía la segunda columna de una
tabla en vez de una página aparte. El relleno deja de ser simétrico: más por
ese lado que por el de fuera. Medido a 1440: 80 px antes, 127 ahora.

**Y en el teléfono la tarjeta baja cuando hay sitio.** Apoyada arriba del todo
desperdiciaba 190 px de hueco abajo en un teléfono de 844 y 295 en uno de 932 —
lo vio Eduardo—. El margen de arriba sale ahora de lo que mide la VENTANA y no
de la tarjeta, que es lo que deja las dos cosas a la vez: medio píxel por cada
uno que la ventana pase de 700, hasta 140.

| Ventana | Margen | Arriba | Abajo |
| --- | --- | --- | --- |
| 640 | 0 | 82 | se desplaza, igual que antes |
| 740 | 20 | 102 | 66 |
| 844 | 72 | 154 | 118 |
| 932 | 116 | 198 | 179 |

Y sigue sin poderse centrar, por lo mismo de antes: las dos tarjetas miden
distinto —572 y 553— y el centrado las colgaría de alturas distintas. Un margen
que solo depende de la ventana mantiene el título en el mismo píxel en las dos,
y en las pantallas bajas vale cero, así que no hay nada que recortar por arriba.

**La fila de la esquina baja y se mete un poco**, las dos mitades a la vez: la
marca a 30 de arriba y 34 de la izquierda, y los controles a 30 y 34 de la
derecha. **El mismo número en los dos lados y no uno parecido** — eran 22
contra 24 y se notaba.

Y una trampa de medición nueva, que costó una vuelta: **el borde derecho de la
página no es `documentElement.clientWidth`**. Los últimos píxeles del vistazo
son el hueco de la barra de desplazamiento, así que midiendo contra él las dos
sangrías salían 34 y 44 —una asimetría que no existía— y contra
`document.body.clientWidth` salen 34 y 34. Se confirmó con un tercer punto de
apoyo: el borde del panel de la frase, que llega hasta el borde de verdad.

**La marca de la esquina lleva a la web pública**, como en cualquier sitio. En
la misma pestaña y no en otra: es lo que hace el logotipo de cualquier página,
y quien esté a medio formulario lo pierde — es el precio conocido de la
convención, porque un enlace que se abre donde no se espera desorienta más que
volver atrás.

Y la dirección vive en UN solo sitio (`WEB_NORATA`, en `js/01-base.js`), no
escrita en los dos que la enlazan, **porque la de verdad todavía no está en
alta**: `www.norata.app` no responde, así que hoy apunta a la de Framer.

Eso destapó un enlace roto que llevaba ahí desde antes: el botón «Ir a
norata.app» de la pantalla de despedida tenía `https://www.norata.app` escrito
a mano, o sea que llevaba a una dirección que no contesta. Ahora sale de la
misma constante —y dice «Ir a la web de Norata», que no promete un dominio
concreto—, así que el día que el dominio exista se cambia una línea y los dos
se enteran.

**Y «míralas con el ojito» se fue.** Era el aviso de que las dos contraseñas no
coinciden, y el diminutivo que en voz alta suena simpático, escrito suena raro
— lo dijo Eduardo riéndose, que es la peor forma de que algo se quede. Ahora
dice «Muéstralas para compararlas», sin nombrar el control: el ojo está en el
campo, a dos centímetros de la frase. Eran tres frases —dos en la puerta y una
en la pantalla de contraseña nueva— y en inglés decía «use the little eye»,
que arrastraba lo mismo.


### 0.7.123 · 17 sep 2026

**La puerta, acomodada como la de Supabase.** Eduardo la puso al lado de la
nuestra y señaló cinco cosas. Las cinco, y un fallo que salió midiendo.

**La marca sale de la tarjeta y se queda quieta en la esquina.** Dentro crecía
y se encogía con la pantalla, y sobre todo empujaba el título a una altura
distinta en cada una de las dos pantallas — que es lo que él pidió arreglar.
Ahora vive en el marcado de `login/index.html` (`.puerta-marca`), fija arriba a
la izquierda, y nada de lo de abajo depende de su alto.

Nace **sin `src`**: lo pone `pintarTema()`, que ya recorría todos los
`.portada-logo` y es quien sabe cuál de los dos archivos toca —el claro va
sobre fondo oscuro—. Con uno escrito en el marcado, en modo claro se habría
visto el logotipo equivocado durante un fotograma. Su hueco está reservado, así
que la esquina no salta cuando llega.

**El título cae en el MISMO píxel en las dos pantallas.** Medido a cinco
tamaños: 1440, 1100, 390, 360 y una de 480 de alto. Y no se consigue
centrando: las dos tarjetas miden distinto —una tiene dos campos y la otra uno
más los tres puntos— así que el centrado las cuelga de alturas distintas (248
contra 296 en un teléfono de 844). Se consigue **apoyando la tarjeta arriba**,
con el hueco que sobra abajo. Eso además hace lo que hacía el `auto` de antes:
con el margen de arriba en cero no hay nada que recortar por arriba, y el
desplazamiento no llega a negativos.

**La flecha cuadrada se fue, y las dos pantallas se cruzan con el mismo
enlace.** Lo pidió así: «Iniciar sesión — Crear cuenta ›» en las dos. Ahora la
cabecera la escribe una sola función (`portadaCabHTML`), que es lo que
garantiza que no se desincronicen: con dos maquetaciones, la primera vez que
una cambie la otra se queda atrás.

El paso ATRÁS del alta no se perdió con la flecha: se mudó a la fila de los
tres puntos, a su izquierda y con el mismo galón que los demás enlaces. Su
hueco se reserva en el primer paso (`visibility`) o los puntos se
descentrarían al pasar al segundo. Y `aria-label` deja de hacer falta: el
enlace dice «Atrás» y se lee tal cual, que es mejor que una flecha con etiqueta
—la vieja prometía «volver a iniciar sesión» también en el paso 3, donde iba
al 2—.

**El contador de tres barras baja DEBAJO del botón de Google, y dentro de cada
paso.** Lo vio Eduardo y el argumento es del tipo que no se discute: estaba
encima de Google, o sea que lo primero que leía quien iba a entrar con Google
era el anuncio de tres pantallas que no va a ver ninguna. Ahora cuelga del
camino a pie, debajo de la rayita del «o», que es el único que las tiene.

Por eso se escribe una vez por paso en vez de una sola encima de los tres: la
alternativa era dejarlo arriba y esconderlo en el primer paso, y entonces al
pasar al segundo APARECÍA y empujaba todo — el salto que esta misma versión
acaba de quitar. Solo hay un `.paso` visible a la vez, así que solo se ve uno.

**Y un poco más de aire encima**, que también lo pidió: se veía apretado. El
respiro va en el relleno del PASO y no en el margen de la fila, porque el
margen de un primer hijo se colapsa fuera de su padre y no separa nada —
medido, el contador quedaba a 18 px del título en vez de a 32.

**Tres fallos que salieron al mover eso, y los tres los cazó la medición:**

| Qué se rompió | Por qué |
| --- | --- |
| Los puntos dejaron de encenderse en los pasos 2 y 3 | `portadaPasoPintar` recorría `.paso-puntos i` de toda la página, y con tres filas eso son nueve puntos: el índice se salía de cuenta a partir del cuarto. Ahora va fila por fila |
| El botón saltaba 34 px al pasar del primero al segundo | El `min-height` de un paso estaba medido sin el contador dentro. 289 el primero y 329 los otros dos, así que el mínimo es 329 |
| «Atrás» y los puntos no estaban a la misma altura | `.paso-puntos` conservaba un `margin-bottom: 22px` de cuando era una fila suelta: su hueco en la rejilla medía 4+22 y el centrado dejaba los puntos 11 px por encima del enlace |

El del `min-height` se repetirá, así que está escrito al lado del número: **se
vuelve a medir cada vez que cambia lo que hay dentro de un paso.** Ya se quedó
corto dos veces.

**El idioma y el sol/luna se van arriba a la derecha**, a la altura de la marca
y en la misma línea: donde Supabase pone «Documentation». Los dos bloques se
apoyan en una caja de 30 px de alto, así que quedan alineados sin depender de
cuánto mida cada uno por dentro. También en el teléfono, que es donde antes
estaban centrados abajo: la marca se mudó a esa esquina y los controles son su
pareja.

**El botón de Google ya no da el salto.** Llega de una petición al servidor de
cuentas, y hasta hoy al llegar empujaba todo lo de abajo 88 px de golpe.
Tres piezas:

| | |
| --- | --- |
| El hueco se reserva desde el primer fotograma | 88 px: el botón (46) y la rayita del «o» con sus márgenes (42) |
| Cuánto reservar lo decide la respuesta de la ÚLTIMA vez | `localStorage["norata-google"]`, y solo se apunta lo que el servidor CONTESTÓ — un fallo de red no es un «no hay Google» |
| Y entra desvaneciéndose hacia arriba | Una ANIMACIÓN y no una transición: el contenido acaba de nacer, y desde algo que no existía una transición no arranca |

Medido con la respuesta del servidor retenida a mano, mirando dónde cae el
campo del correo antes y después:

```
primera visita, Google sí     0 px
ya visitada,    Google sí     0 px
primera visita, Google no    88 px  (el hueco se cierra, animado)
ya visitada,    Google no     0 px  (ya no reserva)
```

El único caso que se mueve es el tercero, y **en Norata no pasa**: Google está
encendido. Reservar de más es el lado bueno por el que equivocarse, porque
cerrarse se puede animar —el alto es un número literal— y estirarse no.

**La columna del formulario se estrecha del 54% al 40%**, que es lo que le
había quitado a las frases. Supabase da a la suya un 39%.

---

**Y el fallo que salió midiendo, que no tiene que ver con lo anterior: el
bloque de la puerta de dos columnas se estaba aplicando también DENTRO de la
app.** Su comentario decía que no —«el panel de al lado solo existe en la
puerta»— pero los selectores eran `.portada` a secas, y `right: 46%` no
necesita el panel para aplicarse. Medido a 1440 px con la portada abierta desde
Ajustes: `right: 658px` y 772 px de ancho, o sea que el login que tapa la
pantalla entera tapaba solo la mitad izquierda y dejaba la app a la vista —y
pulsable— por la derecha. Ahora las cuatro reglas van detrás de `html.puerta`,
una clase estática de `login/index.html`, y eso deja de ser una promesa en un
comentario. Comprobado después: `right: 0px`, 1430 de ancho.

**Una lección de medición, que costó dos vueltas.** El primer número del salto
de Google salió en 7-8 px y no en cero, y no había ningún salto: la medición
pillaba la animación de entrada del paso a medio vuelo, así que lo que se leía
era el `translateY` de la animación y no la maqueta. Es la hermana de la trampa
que ya está escrita —las transiciones que no avanzan sin componer fotogramas—:
**hay que saltar las animaciones al final ANTES de cada medición, no solo antes
de la última.**


### 0.7.122 · 17 sep 2026

**La puerta dice qué es, y el 404 ya no es de GitHub.** Tres de los cuatro
pendientes que Eduardo apuntó el 16 de septiembre, más una decisión suya sobre
el registro. El cuarto —`/crear-cuenta/` como pantalla propia— sigue apuntado,
porque pide dar de alta otra dirección de vuelta en Supabase y eso es
configuración fuera de este repositorio.

**Una pantalla de error propia (`404.html`).** GitHub Pages la sirve para
cualquier dirección que no exista, con solo dejarla en la raíz. Cierra las dos
cosas de golpe:

- **`mi.norata.app/Crear-cuenta/` daba 404 por la C mayúscula.** Pages distingue
  el caso. Ahora, si la misma ruta en minúsculas es una de las cinco que
  existen, se va allí sola —y con la barra final puesta, que casi nunca se
  escribe a mano: `/Login` acaba en `/login/`—. Se comprueba contra una LISTA de
  rutas y no bajando la dirección a minúsculas a ciegas: eso mandaría
  `/loquesea/` a `/loquesea/`, que tampoco existe, y el navegador se quedaría
  dando vueltas entre esta página y ella misma.
- **Y la página gris de GitHub, con su logotipo y su enlace a la documentación,
  ya no se ve.** Aquí hay que ser exacto para no vender lo que no es: **eso tapa
  lo que se VE, no el hosting.** Los encabezados siguen diciendo
  `server: GitHub.com` y el DNS sigue apuntando a Pages. Esconderlo de verdad es
  poner un CDN delante (hay una rama `cloudflare` aparcada).

Tres cosas de cómo está hecha: **no va en `ASSETS`** —la sirve el servidor, no
el service worker, que además descarta cualquier respuesta que no traiga un 200,
así que pedir algo que no existe siempre llega hasta la red—; **todas sus rutas
son absolutas**, porque la misma página se sirve desde cualquier profundidad
(`/a/b/c/`) y una ruta relativa apuntaría a otro sitio en cada error; y **no
depende de la hoja de estilos**, porque es la pantalla que se ve cuando algo ya
falló y hacerla depender de otro archivo que también podría faltar es una pared
sin salida. Lee las dos llaves de siempre (`norata-tema`, `norata-idioma`), así
que sale en el modo y el idioma que la persona eligió.

**Y una guarda nueva en `herramientas/comprobar-publicado.py`**, que es donde
tenía que ir: comprueba que una dirección inventada siga dando 404 **y** que el
cuerpo sea el nuestro. Las dos mitades hacen falta, porque el fallo que vigila
—que `404.html` acabe en el `exclude` de `_config.yml`— no cambia el número:
seguiría siendo un 404, con la página de GitHub dentro.

**La puerta: título, logotipo y una flecha en cada sentido.** Lo pidió Eduardo
comparándola con la de Supabase, y lo que faltaba era casi todo:

| | Antes | Ahora |
| --- | --- | --- |
| Iniciar sesión | El logotipo hacía de título: «iniciar sesión» había que deducirlo de los dos campos | Logotipo, «Iniciar sesión» y la línea de siempre debajo |
| Crear cuenta | Sin logotipo. Quien llega por «Empieza gratis» de la landing aterriza DIRECTO aquí, así que la única pantalla donde se escribe una contraseña no decía de quién era | Con logotipo |
| Cruzarse | La flecha iba en un solo sentido | «Crear cuenta ›» en la cabecera de entrar, y la ← de crear cuenta, que ya volvía |

El logotipo de las dos es el `chico` (124 px): con los 172 de siempre más el
título, los tres puntos y el formulario, la tarjeta de crear cuenta no cabía en
una pantalla de 480 px de alto. Y la flecha lleva la palabra al lado a
propósito: una flecha sola no dice a dónde lleva.

**Los otros tres casos de esa pantalla no se tocaron**, y es a conciencia: quien
vuelve ve «Hola de nuevo, Eduardo» con su avatar, y quien añade otra cuenta ve
«Entrar con otra cuenta». Los dos ya tenían título, y un saludo con tu nombre
dice más que un rótulo.

**Un fallo que salió al mirarlo: la flecha mentía en los pasos 2 y 3.** Su
etiqueta para lectores de pantalla decía «Volver a iniciar sesión» siempre, y en
el paso 3 lo que hace es ir al 2. Ahora lo dice según el paso, y se actualiza en
`portadaPasoPintar` —la cabecera se pinta una sola vez, así que sin eso se
quedaba con la etiqueta del paso en que se abrió—.

**La frase legal cambia de ALCANCE, no de sitio.** Es la cuarta vez que se
mueve, y esta es la que la deja quieta: **una sola frase, al pie de la tarjeta,
en las DOS pantallas** — y por eso dice «al continuar» y no «al crear tu
cuenta». Con ella puesta se fueron las de los botones de la 0.7.121: no eran una
repetición mientras vivían en pasos distintos, pero al lado de una frase de
página sí lo es, y decir lo mismo dos veces en la misma pantalla es la forma más
rápida de que no se lea ninguna.

**Lo que NO se copió de Supabase**, aunque la maqueta venía de ahí: su frase
incluye «and to receive periodic emails with updates». Eso no es estilo, es un
consentimiento para mandar correo. Se decide aparte y con cuidado, no de rebote
al copiar una pantalla.

Va en el flujo de la tarjeta y no fija al borde de la ventana: abajo a la
izquierda viven el idioma y el sol/luna de la puerta, y en el teléfono esos
están centrados al fondo. Una frase fija ahí se les monta encima.

**«Probar sin cuenta» deja de ofrecerse a quien llega nuevo** (`PUERTA_SIN_CUENTA`
en `js/10c-portada.js`). Lo decidió Eduardo: quien se registra está más cerca de
la app y más cerca de pagar, y una app común pide cuenta. El motivo por el que
existía sigue siendo verdad —quien venía a curiosear se va si lo primero que ve
es un registro— pero la fricción que lo justificaba era una columna de cinco
casillas, y desde la 0.7.121 el alta se pregunta de una en una con Google arriba
en las dos pantallas.

**Se apaga para quien LLEGA NUEVO, no para quien ya lo eligió**, y esto no es un
detalle: hay perfiles con `entrada: "local"` cuyo progreso vive SOLO en su
dispositivo y no está en ningún servidor. Quitarles el botón no sería dejar de
ofrecerlo, sería pedirle una cuenta a quien ya tiene una vida dentro y dejarlo
fuera de ella. Es la misma regla del cobro: **congelar, nunca quitar.** Medido:
con `entrada: "local"` sigue saliendo «Volver sin iniciar sesión»; sin nada
guardado, no sale nada.

Se apaga con una constante y no borrando el código, porque la decisión es de
negocio y se revisa con lo que se vea pasar. Volver a abrirla es poner `true`.

**Y lo que hay que saber para juzgarlo: la confirmación del correo está
ENCENDIDA.** Está escrito en `sbRegistrar` (`js/10b-supabase.js`) y no es una
suposición: el fallo de la 0.7.x por el que Supabase contestaba «todo bien» ante
un correo ya registrado —con un usuario inventado y sin sesión— solo pasa con la
confirmación activada, y se vio de verdad. O sea que **desde hoy, quien llega
nuevo no entra en la primera sentada**: crea la cuenta, se va al buzón y vuelve.
Cerrar la salida sin cuenta y pedir confirmación son dos peajes, y ahora están
los dos seguidos. Apagar «Confirm email» en Supabase es lo que dejaría entrar en
el momento; es una decisión de Eduardo y del panel, no de este repositorio.


### Sin número · 16 sep 2026 · dejan de publicarse los documentos

**Esta entrada no lleva número a propósito, y la razón es la regla de arriba:
lo que esta lista cuenta es lo que llegó a un dispositivo.** Aquí no cambió un
solo archivo de `ASSETS` —lo que se descarga es byte por byte lo mismo—; lo que
cambió es lo que el SERVIDOR deja mirar a quien ande hurgando. Subir el número
habría hecho que todo el mundo se volviera a bajar 460 KB para nada.

**El repositorio es público y hasta hoy la web además servía todo lo de
dentro.** Medido contra el sitio en vivo, desde el navegador y sin ninguna
cuenta de GitHub:

| Dirección | Peso | Qué es |
| --- | --- | --- |
| `mi.norata.app/VERSIONES.md` | 670 KB | Esta lista: cada decisión y su porqué |
| `mi.norata.app/CLAUDE.md` | 39 KB | El sistema de diseño entero |
| `mi.norata.app/supabase/planes.sql` | 8 KB | El esquema y sus permisos |
| `.../supabase/functions/cobro/index.ts` | 25 KB | El cobro |
| `mi.norata.app/mundos/app.py` | 51 KB | El generador de mundos |

Los trece que se comprobaron contestaban 200. Eso es el libro de recetas, y
vale más que el código: el JavaScript dice QUÉ hace la app y esto dice POR QUÉ.

**Lo cierra `_config.yml`**, y funciona sin mudar nada porque GitHub Pages ya
pasaba el sitio por Jekyll —se vio en un segundo: `mi.norata.app/CLAUDE.html`
existía, y ese archivo no está en el repositorio—. Lo que esté en su lista
`exclude` no llega al sitio construido.

**El JavaScript se queda público y eso no tiene arreglo.** Lo lee el navegador.
Lo que la privacidad compra es la parte cara de averiguar, no la parte visible.

**Es una lista de EXCLUSIÓN y no se invierte:** se nombra lo que no sale, para
que un archivo nuevo se publique solo. Y hay cinco cosas que nunca pueden
entrar en ella —`CNAME`, las imágenes de `marca/`, `correos/04-bienvenida.html`,
`caminos/caminos.json` y los css generados—; la tabla con el porqué de cada una
está en `CLAUDE.md`.

**Se comprueba después de publicar, no antes**, porque aquí no hay compilación
propia donde meter el guardarraíl: `python herramientas/comprobar-publicado.py`
pide al sitio en vivo las 58 direcciones que la app necesita —la lista sale de
`ASSETS`, no se copia— y las 13 que no debe servir. Lleva un control: si
`index.html` falla, lo roto es la prueba y no el sitio.

#### Lo que se decidió NO hacer

Se llegó a hacer entera la mudanza a **Cloudflare Pages** con el repositorio en
privado, y está probada en la rama `cloudflare`. Eduardo la aparcó: no le
agrega nada a la app a corto plazo, y lo que de verdad le preocupaba se cierra
sin mudarse. Queda ahí para cuando toque. Lo que la mudanza daba de más y esto
no: el repositorio privado —o sea, la historia de los 521 commits— y las
cabeceras de seguridad, que GitHub Pages no deja poner.

### 0.7.121 · 15 sep 2026

**El alta se pregunta de una en una.** Eduardo trajo una app —Cosmos— que parte
el registro en pantallas de una pregunta cada una, en vez de dejar una columna
de casillas que rellenar. El argumento es correcto: una lista larga de campos se
lee como un trámite antes de haber visto nada, y quien todavía no sabe si la app
le sirve la abandona ahí.

Se trabajó detrás de `?pasos=`, que es la receta de la casa para lo que se ve, y
Eduardo la encendió para todos antes de publicar — así que nunca llegó a un
dispositivo apagada y esto es una sola entrada, no dos. **Al encenderla se borró
la rama de los cinco campos seguidos**, que era la que dejaba de usarse:
quedarse las dos es mantener dos altas y arreglar una sola. Y se borró por
NOMBRE y no por rango, que es lo que la primera vez se llevó por delante cuatro
bloques que estaban en medio.

**Vale también dentro de la app.** La pantalla de crear cuenta no es solo la de
la puerta: se abre igual desde Ajustes, al añadir otra cuenta. El CSS no está
scopeado a `login/`, así que las dos son la misma — que es justo lo que evita
que una se quede sin arreglar.

**Lo primero que salió al mirarlo, y es lo que cambia la propuesta: las cápsulas
ya existen.** La bienvenida de la app son SEIS pantallas de una pregunta cada
una, y la segunda es exactamente eso — «¿Qué partes de tu vida quieres
mejorar?», de una a tres, con icono y color (`ONBOARD_AREAS`, `js/09-inicio.js`).
O sea que Norata ya hace lo que hace Cosmos; lo único que estaba sin partir era
el ALTA. Esta prueba no añade ninguna pregunta: reparte las cinco que ya había.

**Tres pantallas, y el orden cambió a propósito:**

| | Qué pregunta |
| --- | --- |
| 1 | El correo |
| 2 | La contraseña (con su «repítela» debajo, en la misma) |
| 3 | El nombre, y el apodo opcional |

El correo va PRIMERO y el nombre al final, al revés que en el formulario largo.
Con cinco campos de golpe el orden daba igual; de uno en uno, lo primero que se
pregunta decide si alguien sigue — y el correo es el trámite que ya esperaba,
mientras que «¿cómo te llamas?» de entrada suena a formulario de otra cosa. Y si
la cuenta ya existía, se descubre en el primer paso y no después de contestar
tres.

**Cómo está hecho, que es de donde salen tres cosas gratis.** Los cinco campos
se pintan SIEMPRE, con sus mismos ids, y lo único que cambia es cuál se enseña.
Con eso: la contraseña no viaja por ninguna variable entre pasos —sigue viviendo
dentro de su `<input>`—, volver atrás no pierde lo escrito porque nada se
repinta, y `portadaRegistrar()` no se entera: valida los cinco campos igual que
siempre, así que el alta sigue siendo el mismo camino ya probado.

**Y las comprobaciones se escriben una sola vez** (`portadaPasoFalla`), no una
por paso: con dos copias, el día que cambie el mínimo de la contraseña una de
las dos se queda corta y deja pasar a alguien hasta el final para rebotarlo al
pulsar.

**El fallo que cazó la medición:** los tres puntos de arriba se quedaban en el
primero mientras el formulario ya iba por el tercero. `portadaPasoIr` cambiaba el
campo visible y el botón, y nadie tocaba los puntos. Ahora las tres cosas que
cambian al cambiar de paso viven en una sola función (`portadaPasoPintar`), para
que quien añada una cuarta la vea.

**Google se queda en la PRIMERA pantalla y no en las tres.** Lo pidió Eduardo y
la razón se explica sola: quien pasa del primer paso ya decidió no entrar por
ahí, y un atajo que se sigue ofreciendo después de rechazarlo deja de ser un
atajo y pasa a ser ruido. Su rayita del «o» se va con él.

**Cada paso entra desvaneciéndose, y el botón no se mueve.** Dos detalles que
son la diferencia entre tres pantallas y un camino:

- Es una **animación** y no una transición, y la diferencia importa: el paso
  viene de `display: none`, y desde ahí una transición no arranca —el navegador
  no interpola algo que no existía—. Una animación se dispara sola en cuanto el
  selector empieza a aplicar, así que cada cambio de paso la relanza sin una
  línea de JavaScript. Se anima `opacity` y `transform`, que son valores
  literales; si saliera de una variable se quedaría congelada en el inicial.
- **Los tres pasos miden lo mismo** (`min-height: 271px`, medido uno por uno:
  262 el primero con Google y su frase legal dentro, 271 los otros dos). Sin eso
  el botón saltaba al cambiar de pantalla, y que el sitio donde hay que volver
  a pulsar se mueva bajo el dedo es justo lo que hace que un camino corto se
  sienta largo.
- Con `prefers-reduced-motion` se queda el desvanecido a secas: lo que marea es
  el desplazamiento, no el cambio de opacidad.

**Lo que NO se tocó, y a conciencia:**

- **La confirmación de la contraseña se queda**, y esto ya lo confirmó Eduardo.
  Está ahí por un fallo real y escrito: una errata al teclearla se convertía en
  una cuenta a la que ya no se podía entrar.
- **No se pide la edad.** Cosmos la usa para su feed; Norata no la usa para
  nada, y una pregunta que no alimenta ninguna pantalla es una casilla más
  entre alguien y la app.
- **El género no se pregunta AQUÍ.** Preguntarlo en el alta sería preguntarlo
  dos veces. Se movió, pero a otro sitio — ver abajo.
- **Las cápsulas se quedan donde están.** Antes de crear la cuenta, cada
  pregunta de más es una oportunidad de abandonar; después, el coste es cero y
  además sirven para armar el tablero. Si Eduardo las quiere adelantar, se
  adelantan — pero eso es mover una pregunta, no añadirla.

**Y ya no es reversible con un parámetro:** `?pasos=` se fue con el formulario
largo. Si algún día hay que volver atrás, se reconstruye — esta entrada cuenta
cómo era.

---

**El género se mudó a la pantalla de idioma y moneda, y esto arregla un agujero
que ya existía.** Eduardo preguntó si entrar con Google nos cuesta información,
porque quien entra por ahí se salta el formulario entero. Al mirarlo salió que
el agujero era más grande que Google: el género **solo** se preguntaba en el
asistente de bienvenida, que es OPCIONAL —la pantalla vacía ofrece otros dos
caminos, «ver un ejemplo» y «empezar de cero», que no pasan por ahí—. O sea que
la única pregunta que decide cómo te habla la app entera se la llevaba quien
quisiera contestarla, con Google o sin él.

La solución es la misma para los dos agujeros, y por eso se eligió esa pantalla
y no otra: **es la única que ve todo el mundo sí o sí** —con Google, con
formulario y sin cuenta—, no se puede cerrar sin contestar, y sale una vez en la
vida del perfil. Va después del idioma a propósito: en inglés no se pregunta
(`preguntaGenero`), así que elegir «English» arriba hace desaparecer el bloque,
que es lo que pasa porque cambiar de idioma repinta la pantalla entera.

Y no se pregunta dos veces: `preguntaGenero()` mira el DATO guardado, no una
marca aparte. Quien ya contestó llega al asistente con una pantalla menos —de
seis a cinco—, empezando por las cápsulas. El neutro no deja dato, así que quien
no contestó sigue viendo la pregunta; sigue habiendo **dos** opciones y no tres,
porque el neutro es el suelo y no una casilla que se elige.

El detalle que se vio al medir: la frase de arriba decía «dos cosas» encima de
tres bloques. Ahora el número se cuenta y no se escribe.

**Lo de Google, entonces:** no cuesta información. Devuelve `full_name`, que es
lo mismo que pedía el formulario. Lo que faltaba faltaba igual por los dos
caminos.

---

**La línea legal cuelga ahora del BOTÓN que da de alta.** Estuvo un rato arriba
del todo, entre el título y los tres puntos, y Eduardo lo paró en la primera
mirada: ahí no es de nadie. Hay dos botones que dan de alta y viven en pantallas
distintas, así que la frase va con cada uno — debajo del de Google (dentro de su
mismo hueco, antes de la rayita del «o», porque escrita fuera caía DETRÁS de la
rayita y se leía como si fuera del título del paso) y debajo del de «Crear
cuenta», en el último. Sale de `portadaLegalHTML` y no escrita tres veces: tres
copias de la misma frase son dos que se quedan sin arreglar el día que cambie.

Sin Google no hay frase en el primer paso, y está bien: el camino a pie la
encuentra en el último, pegada al botón que de verdad crea la cuenta.

**Y el hueco de esa frase se reserva en los tres pasos** (`visibility` y no
`display`). Apagándola del todo, la tarjeta medía dos líneas menos en los dos
primeros y, como está centrada a lo alto, el botón subía 14 px justo al llegar
al último — el mismo fallo que el `min-height` ya evitaba por dentro. Medido
paso a paso: 568, 568, 568.

**El rótulo del tercer paso dejó de repetir la pregunta.** Decía «¿Cómo te
llamas?» y el campo de debajo decía «¿Cómo te llamas?». Ahora dice «Una última
cosa», que además es lo que más ayuda justo antes del botón que da de alta.

---

**La pantalla de después de crear la cuenta, reescrita.** La nota de «te mandaré
un correo para confirmar» estaba en el formulario, ANTES de pulsar. Se movió
entera a la pantalla de después (modo `enviado`), por dos razones: ahí la cuenta
todavía no existe —el correo puede estar mal escrito, o ya tener cuenta—, y este
es el único momento en que de verdad hay algo que ir a abrir.

Y dice qué hacer con él, que era la pregunta de Eduardo: **abrir el correo no
activa nada; lo que activa la cuenta es pulsar el botón de dentro.** Antes
ponía «ábrelo, pulsa el enlace»; ahora nombra el botón —«Confirmar mi correo»,
que es como se llama en `correos/01-confirmar-cuenta.html`— y dice qué pasa al
pulsarlo. En inglés no se entrecomilla ningún rótulo: los seis correos están
escritos en español y se pegan a mano en Supabase, así que prometer ahí un botón
en inglés sería mandar a buscar algo que no está.

**Lo del periodo de validez, sin inventarse el número.** El enlace caduca, y la
pantalla lo dice —«no dura para siempre, así que mejor ahora que mañana»— con la
salida al lado, que es lo que un aviso tiene que traer: «si se te pasa, desde
aquí te mando otro», y el botón se llama «Mandarme otro». La cifra exacta vive en
el panel de Supabase (Authentication → Email), y **desde aquí no se puede
mirar**: la red de esta sesión no llega. Si Eduardo la confirma, se escribe;
hasta entonces no se pone un número que igual no es.

### 0.7.120.1 · 15 sep 2026

**El abono de Fundador salía del precio de catálogo y no de lo que se cobró.**
Lo destapó la propia cuenta de Eduardo al abrir el portal de Stripe: su Pro
Anual figura a $590, pero la factura pagada dice **$11.80** —entró con un cupón
de prueba—. Con el precio de la etiqueta se le habrían abonado $559 por unos $11
cobrados: **$547 regalados, y con cara de que todo iba bien.** Con una cuenta da
igual; con una promoción de lanzamiento, no.

Ahora el abono sale de **la factura pagada del periodo** (`amount_paid`), que es
la única fuente honesta: trae ya aplicados los descuentos, los impuestos y lo que
de verdad entró. Y si no se puede leer, **no se abona nada** — un abono que falta
se arregla con un reembolso; uno que sobra ya se fue.

**Y la app deja de adivinar la cifra: la pregunta.** Hacía su propia cuenta en el
navegador —deduciendo el principio del periodo y multiplicando por el precio de
catálogo— y eso, con el arreglo de arriba, habría prometido $559 donde el
servidor descuenta $11. Prometer de más es la única versión de esto que no se
puede permitir. `pagar` gana una rama (`que: "abono"`) que calcula sin abrir
ninguna caja ni crear ningún cupón, y la pantalla del plan la pide al pintarse y
se repinta cuando llega.

Sin red, el abono queda en cero y el bloque enseña el precio entero sin ningún
renglón de descuento: quedarse corto es el lado bueno de equivocarse, y al
comprar se vuelve a calcular de todas formas.

**Y el botón «Editar suscripción» ya dice por qué falla.** La llamada al portal de
Stripe estaba sin capturar, así que un error suyo reventaba la función entera,
Supabase devolvía un 500 genérico y la app se quedaba con su frase de respaldo:
el motivo real nunca salía del servidor. Ahora llega dentro del aviso y queda en
el log. (El botón en sí funcionaba: comprobado que lo desplegado era byte a byte
lo del repo y que la rama del portal nunca se tocó.)

### 0.7.120 · 15 sep 2026

**El bloque de ascenso a Fundador se viste de Fundador, y los números dicen lo
que son.** Ocho notas de Eduardo mirándolo en su cuenta, y todas venían del
mismo sitio: el bloque prometía un plan lila con la ropa del plan menta.

- **El lila entero, y desde los selectores que ya existían.** Marco, botón y
  palomitas salen ahora de las mismas reglas que visten la tarjeta de precio de
  Fundador (`.plan-card.limitada`), con `.plan-subir` añadido al lado. Son la
  misma promesa en dos pantallas: separadas, un día discrepan en un tono.
- **El botón lleva su piedra**, la misma que sale en la cabecera del plan y en
  el mini menú. Dentro del botón y no junto al título, porque lo que se
  reconoce de un vistazo es adónde lleva el botón.
- **El copy decía tres veces lo mismo** —«se paga una vez», «ya no se renueva
  nunca», «no se te vuelve a cobrar»— y contaba en negativo lo único que aquí
  es una buena noticia. Ahora es una frase con la promesa en negrita: **un pago
  y Norata es tuya para siempre**, y lo de librarse de la suscripción dicho como
  lo que es —se acaban las renovaciones y las fechas—. Con eso sobra la
  cápsula que iba a llevar.

**Y los tres renglones de la cuenta, que era lo que más confundía:**

| Antes | Ahora | Por qué |
| --- | --- | --- |
| Precio | **Norata Fundador** | Dice qué producto es, no solo cuánto cuesta |
| Lo que ya pagaste | **Prorrateo de tu Pro anual** | Él pagó $590 y el renglón decía −$559: sin la palabra exacta, la resta no cuadra |
| Pagarías más o menos | **Total estimado del ascenso** | Formal, y dice por qué se paga eso |

Debajo, una línea que cierra la duda de la que salía todo: **el prorrateo son
los días que todavía no has usado, no el recibo completo** — la parte ya
disfrutada se queda gastada. Y el cupón de Stripe cambia de nombre por lo mismo:
de «Lo que ya pagaste de tu plan» a **«Prorrateo de tu plan Norata Pro»**, que es
lo que se lee en la caja y en el recibo.

**Dos fallos del inglés que sacó la medición**, y el segundo vale para cualquier
texto nuevo: `T` traduce el PATRÓN —las partes fijas— y mete los valores
interpolados tal cual, así que un nombre metido sin `tx()` se queda en español
dentro de la app en inglés. El renglón decía «Prorated credit from your Pro
anual». Y una plantilla partida por un ternario deja una clave que no se puede
traducir: cada caso lleva su frase entera.

### 0.7.119 · 15 sep 2026

**El ritmo cuadra con la actividad, y los números se pueden escribir.** Cuatro
cosas que vio Eduardo usándolo:

- **Una actividad dura lo que dice su nombre.** «Moverme 20 minutos» entraba a
  la rueda como un bloque de una hora, y el informe contaba después esa hora
  como planeada. No hay campo de duración en una misión y no se inventa uno:
  se lee del nombre (`jMinutosDeNombre`), que es donde la persona ya lo
  escribió — en español y en inglés, con «media hora» y «1.5 h» incluidos. Si
  el nombre no dice nada, se queda la hora de siempre.
- **Elegir un bloque en la rueda ES decir en qué te vas a enfocar.** Antes solo
  contaba el bloque de la hora actual, así que tocar el de las cinco y darle a
  Iniciar arrancaba «Sin vincular».
- **El ritmo se mide contra lo que FALTA, no contra el total.** La hoja dice
  cuánto le queda al bloque, avisa cuando el ritmo no cabe y ofrece cuadrarlo de
  un toque —`jCuadrar` reparte lo que queda en tramos enteros con sus descansos,
  prefiriendo tramos de 25—. El tope del foco pasa a ser ese resto.
- **Los números se escriben a mano.** Un lápiz por fila abre el campo: de uno en
  uno, recortado a su rango, para los impares y lo que no es múltiplo de cinco.
  Los botones − y + siguen yendo de cinco en cinco, que es el gesto rápido.

### 0.7.118 · 15 sep 2026

**Los banners se vuelven una tira plegable.** Eduardo lo paró por tercera vez, y
esta con el diagnóstico exacto: «aportan poco para lo mucho que roban». Tenía
razón y la medida lo confirma — el banner costaba **208 px** del sitio más caro
de cada módulo, y en Misiones eso empujaba dos misiones por debajo del doblez.

Decidido con un boceto de tres alternativas
(https://claude.ai/artifact/8eC2MrwVxNsSeCUr6yzrVd); eligió la tira.

- **Una fila de 62 px** con lo único que cambia lo que haces en el siguiente
  minuto: la cifra del módulo y lo que pide atención. **146 px menos por
  módulo.**
- **Las cuatro cifras y el informe siguen ahí**, detrás de un chevron. No se
  pierde nada: lo que estaba a la vista pasa a estar a un toque. Abierta o
  cerrada se recuerda mientras dure la sesión y se estampa al dibujar — sin eso,
  cumplir una misión la cerraría en las narices de quien acaba de abrirla.
- **El pliegue se dibuja siempre y se esconde con CSS**, así abrirlo no repinta
  el módulo entero.
- **Fuera la ilustración de fondo**: era lo que más pesaba y lo que menos decía,
  y el color del módulo ya lo identifica. Los cinco sitios dejaron de calcular
  su escena, y con ella se va el velo que se adelgazó en 0.7.49.
- En el teléfono no cambia nada: ahí el banner ya no salía desde 0.7.112 y la
  puerta al informe sigue en la cabecera.

**Y un arreglo del Pomodoro:** al aplicar un vínculo, el interruptor se quedaba
en gris y los días sin recolorear hasta cambiar de pantalla. El selector no se
repintaba con el resto (): el dato cambiaba y la interfaz se
quedaba con la foto vieja.

### 0.7.117 · 15 sep 2026

**La puerta nueva, ya encendida para todo el mundo.** Eduardo trajo la pantalla
de entrar de Supabase: el formulario a la izquierda y, a la derecha, sitio para
una frase. Y con ella una pregunta más grande —que la landing tenga DOS entradas
distintas, una para quien ya tiene cuenta y otra para quien llega por primera
vez, cada una con su camino—.

Se construyó entera **apagada detrás de `?puerta=`**, que es la receta de la
casa desde los tonos del modo claro (0.7.3.1), y se encendió al aprobarla. Esta
entrada cuenta las dos cosas: lo que quedó, y lo que se descubrió por el camino
con el interruptor puesto. Lo que se quitó al encender está al final del bloque
`.puerta-lado` de `css/estilos.css`.

**Dos direcciones y dos caminos:**

| Dirección | Qué enseña |
| --- | --- |
| `mi.norata.app/login/` | Quien YA tiene cuenta: el formulario de entrar, y al lado la frase de bienvenida |
| `mi.norata.app/crear-cuenta/` | Quien llega de «Empieza gratis»: desvía a `/login/?nuevo` y abre en **crear cuenta**, con lo que Norata hace al lado |

- **El formulario no cambia ni una línea.** Los botones, el orden de los campos,
  Google, «probar sin cuenta» y el pie legal son exactamente los de siempre; lo
  único que se añade es la columna de al lado.
- **La frase la manda el FORMULARIO, no la dirección.** Las dos empiezan juntas
  —quien entra por «soy nuevo» abre en crear cuenta y ve la frase de crear
  cuenta—, pero desde dentro se salta de un formulario al otro con «Créala aquí»
  y «Entra aquí», y una frase clavada a la puerta de entrada acabaría hablándole
  a otra persona.
- **En el teléfono el panel no desaparece: baja.** Se pone debajo del formulario
  y se desplaza con él. Por eso el panel es HIJO de `#portada` y no un elemento
  suelto —suelto se quedaría por debajo de una capa fija, sin poder
  alcanzarse— y por eso se vuelve a pegar solo con un observador: `portadaPintar`
  repinta con `innerHTML` y se lleva por delante cualquier hijo de fuera.
  Enganchar uno a uno los seis caminos que repintan es la lista a la que siempre
  le falta el séptimo.
- **Nada de esto toca `js/10c-portada.js`**, que lo comparte la app: la misma
  portada se abre desde Ajustes para crear la cuenta y ahí una segunda columna
  no pinta nada. Todo vive en la puerta —`login/index.html` y `js/12-login.js`—
  más un bloque de CSS con nombre propio.

**Lo que cazó la medición, y que a ojo no se habría visto.** En columna, el
`justify-content: center` que ya traía `.portada` centra en VERTICAL, y con el
formulario de crear cuenta en un teléfono (683 px de alto en 844) los márgenes
automáticos valen cero —así manda flexbox con el hueco en negativo— y entonces
manda el centrado: **el principio del formulario quedaba 80 px por encima del
borde de arriba, y a 480 px de alto, 262 px**. Ahí no llega el desplazamiento,
que no va a números negativos: el «¿Cómo te llamas?» era inalcanzable. Es
exactamente la trampa que ya está escrita en el bloque de `.portada`, y aun así
volvió a morder por la puerta de al lado. Se cierra con `justify-content:
flex-start` y repartiendo el hueco con `margin: auto`.

**Y una que vale para cualquier cosa que se ponga encima de la puerta:** el
rótulo de la prueba se dibujaba DEBAJO de la portada. Llevaba
`--piso-rotulo-prueba` (7700), que es el del rótulo de los informes — y aquel
vive dentro de la app, donde nada lo tapa; la portada cubre la pantalla entera
desde 8000. Se dibujaba en su sitio y `elementFromPoint` devolvía la portada:
invisible y sin poder pulsarlo. El rótulo se fue al encender la puerta, pero la
lección se queda: **encima de la portada hay que pasar de 8000**, y por debajo
de los avisos (8500) y del cuadro de confirmar (8600).

**Y la prueba de que apagada no cambiaba nada:** foto de los estilos calculados
de la puerta entera —dos anchos, los dos modos, 112 elementos— contra la misma
puerta sin tocar, en cada tanda. Diferencias: ninguna, hasta el día de
encenderla.

**Y el idioma se pregunta en la puerta, que es donde ya hacía falta.** Lo trajo
Eduardo aprovechando el formato nuevo: si la puerta sabe en qué idioma hablas,
la app ya no tiene que preguntarlo. Resultó que la mitad difícil ya estaba
hecha — el idioma vive en DOS sitios desde siempre: el dato
(`state.settings.idioma`, que viaja con la cuenta) y el espejo de
`localStorage`, que existe justo para saberlo antes de que haya datos de nadie.
La puerta escribe el espejo y **el perfil que se crea después nace con ese
idioma puesto**, sin una línea más de fontanería: lo hace la normalización de
`js/01-base.js`, que ya decía «sin ajuste guardado, el del espejo».

- **Dos aros arriba a la derecha**, los mismos de Ajustes (`discoIdioma`), y no
  un desplegable: son dos idiomas, y un menú esconde detrás de un toque lo único
  que podría necesitar quien no entiende la pantalla. En el teléfono se quedan
  solo las dos letras.
- **Hasta hoy la puerta hablaba SIEMPRE español** a quien nunca había entrado, y
  estaba escrito así a conciencia — «todavía no ha elegido, y la pantalla donde
  se elige está al otro lado». El problema es que al otro lado hay que crear una
  cuenta: quien no entiende la puerta no la cruza.
- **La pantalla de idioma y moneda se queda con UNA pregunta** cuando ya se
  eligió en la puerta (`idiomaVinoDeLaPuerta`). La moneda no se esconde y no es
  un olvido: es la otra pregunta, no se ha contestado en ningún sitio, y es la
  que no se puede adivinar —el idioma se deduce de cómo lee alguien; la moneda,
  de nada—.
- **Pulsar es elegir, aunque no cambie nada.** La puerta abre en español, así
  que quien habla español pulsa «Español» y la pantalla no se mueve; si eso no
  contara, el ahorro sería para casi nadie. Lo que no cuenta es no tocar nada:
  ahí no ha contestado nadie y la app vuelve a preguntar, que es la regla del
  género — el silencio no es una respuesta.

**Tres cosas que salieron por el camino, y las tres ya estaban rotas:**

- **La puerta no escribía NADA en el dispositivo** —medido: cero llaves en
  `localStorage` al abrirla— y `ponerIdioma` lo habría estropeado: `state`
  existe también en la puerta (un perfil vacío de nadie) y con él un `save()`
  que dejaría un `mainquest-v1` entero escrito a quien solo pasó por la pantalla
  de entrar. Ahora `ponerIdioma` no toca el dato cuando `enLaPuerta()`; el
  espejo basta, que es para lo que existe.
- **El `lang` del documento se quedaba en `es` con la app en inglés.**
  `index.html` nace con `lang="es"` escrito a mano y `sincronizarIdioma()` solo
  lo escribía en la rama donde el dato y el espejo discrepaban — o sea, nunca
  después de la primera vez. Basta recargar para verlo. Es lo que hace que un
  lector de pantalla lea «day» como «dai». Ahora se escribe siempre.
- **Dos frases de la puerta nunca pasaron por el traductor**: el mínimo de la
  contraseña (que lleva un número dentro y estaba escrito como plantilla sin
  etiquetar) y la línea legal de crear cuenta, que en inglés salía «Al crear tu
  cuenta aceptas los terms y el privacy notice» — los enlaces traducidos y la
  frase en español, porque el barrido veía tres trozos sueltos y «y el» no se
  puede meter en el diccionario por su cuenta: aparece en media app. Los dos
  enlaces se arman fuera de la plantilla y la frase entera cabe en una clave.

**Y la puerta abre en el idioma del teléfono, la primerísima vez.** Preguntó
Eduardo si se podía automatizar. Se puede, y **no por la ubicación**: por
`navigator.languages`, que no dice de dónde es alguien sino **qué idioma eligió
para su teléfono**. Es leer una respuesta que ya dio, solo que a otro. La
ubicación sería adivinar, y adivina mal en los casos que más importan — un
mexicano en Texas, un gringo en la CDMX, cualquiera con una VPN—; además una
consulta a un servicio de IP no cabe en el `connect-src` de la muralla y
tardaría lo que tarda la red justo antes de pintar.

Y NO contradice la regla de `js/01-base.js` —«el idioma no se adivina por el
navegador»— aunque lo parezca. Esa regla protege dos casos y los dos son de
alguien que YA eligió: quien tiene el teléfono en inglés y la app en español
porque así la quiere, y un respaldo que se abre en otro dispositivo. Esto solo
corre cuando en el dispositivo **no hay ninguna elección guardada**. Medido:
con el navegador en inglés y `norata-idioma` ya puesto en español, la puerta
abre en español.

**Adivinar no es elegir**, y por eso no se deja la marca: la app SÍ pregunta el
idioma en la bienvenida, ya con éste puesto. Se le puso a Eduardo la otra opción
—que una suposición no contradicha contara como respuesta y la bienvenida se
quedara solo con la moneda— y eligió que pregunte una vez. La marca la deja solo quien pulsa.
Es la misma regla del género — el silencio no es una respuesta, y una suposición
tampoco. Equivocarse cuesta un toque, porque los dos idiomas están a la vista en
la esquina.

Un idioma que no conocemos —un teléfono en francés— cae en español, que es el
idioma de la casa.

**Crear cuenta con Google, en la pantalla donde se crea la cuenta.** Lo vio
Eduardo mirando la captura, y el fallo era más raro de lo que parecía: **no es
que no se pudiera**. Quien pulsaba «Continuar con Google» sin tener cuenta la
creaba igual, porque el proveedor da de alta la primera vez que entras. Lo que
pasaba es que ese botón solo existía en la pantalla de ENTRAR, así que en la
pantalla de crear cuenta la vía rápida estaba escondida detrás del enlace de
«¿Ya tienes una?». Una función entera invisible justo donde hacía falta.

- **Con el verbo de su pantalla**: «Continuar con Google» donde se entra,
  **«Crear cuenta con Google»** donde se crea. Es lo que hace entender que ese
  botón también da de alta; con «continuar» se lee como algo para quien ya está.
- **Arriba del todo, y esto es de Eduardo**: un toque contra cinco campos.
  «Nadie gana nada porque alguien rellene un cuestionario largo», y menos quien
  todavía no sabe si la app le va a servir. Lo había puesto DEBAJO del
  formulario por el consentimiento, y esa razón se resuelve moviendo el
  consentimiento, no escondiendo el botón.
- **Así que la línea legal sube con él**, y se invierte una decisión que estaba
  escrita: iba debajo del botón porque «una frase legal por delante empuja el
  botón hacia abajo sin que nadie la haya pedido». Eso valía cuando abajo
  estaba el único botón que daba de alta; ahora el primero es el de Google y
  «después» pasaría a significar «después de que ya pasó», que es justo lo que
  ese aviso existe para no hacer. Medido en un teléfono de 390×844: el botón y
  la línea caben los dos en la pantalla sin desplazar.
- **Colgando del título y no pegada al botón.** Pegada debajo se lee como la
  letra chica de ESE botón; colgando del encabezado, y diciendo «al crear tu
  cuenta» en vez de «al continuar con Google», se lee como lo que es: la
  condición de crear una cuenta, por el camino que sea. Empuja 18 px.
- **Y arriba en las DOS pantallas, no solo en crear.** En entrar estaba debajo
  del botón, donde se veía sin desplazar porque el formulario son dos campos —
  pero tenerlo en un sitio distinto en cada pantalla obliga a buscarlo dos
  veces, y quien entra con Google entra con Google siempre: es el mismo gesto.
  Un solo lugar, el de arriba. Lo pidió Eduardo.
- **La rayita del «o» va siempre detrás del botón**, porque lo que tiene que
  separar está debajo. Y sale del mismo sitio que el botón: sin eso, un día que
  el proveedor no conteste quedaría una rayita suelta sin nada que separar.
  Medido con el proveedor apagado: cero rayitas.

**El teléfono, con tres cambios de Eduardo.** Los controles de idioma y aspecto
van **centrados y abajo** —arriba a la izquierda quedaban encima del encabezado
del formulario, y centrados abajo se leen como una barra de pie en vez de como
un botón más de la pantalla—; el rótulo de la prueba se queda arriba, que es lo
que sobra; y **el panel de la frase no se enseña**. Esto último invierte lo que
se había hecho en esta misma versión —bajarlo debajo del formulario para no
esconder contenido en el teléfono— y la razón es que ahí no lo lee nadie: al pie
de un formulario largo se llega cuando ya decidiste. En pantalla ancha vive al
lado, que es cuando de verdad acompaña.

**Y un susto que cazó la medición, no la vista.** Al mover un bloque de CSS lo
corté «de aquí hasta el siguiente `@media (max-width: 480px)`» — y ese marcador
aparece DOS veces en la hoja. Se fueron **632 líneas** por delante: entre ellas
la regla de la pantalla de carga, que pasó de `fixed` y oculta a `static` y
visible. La foto de estilos lo enseñó en la segunda línea del diff; a ojo no se
habría visto hasta abrir la app sin conexión. Es exactamente la trampa que ya
estaba escrita en `CLAUDE.md` —«borrar por NOMBRE y no por rango»— y vale igual
para mover que para borrar: se restauró el archivo y se rehízo escribiendo el
bloque entero, viejo y nuevo, sin índices.

**El sol y la luna, que faltaban.** La puerta LEÍA el modo claro desde la
primera versión —el script de arriba de `login/index.html`— pero no dejaba
cambiarlo: quien la abriera de día se comía la pantalla de noche hasta estar
dentro de la app. Lo vio Eduardo y tiene arreglo barato, porque el control ya
existe: se pega `temaSwitchHTML()` en un `.tema-hueco` y `pintarTema()` lo
rellena, lo marca y —esto es lo que no se ve— **cambia el archivo del
logotipo**, que es una imagen y tiene dos versiones. No es una copia del
control de Ajustes: es el mismo, con el rótulo y las palabras ocultos por CSS.

- **Los dos grupos bajan juntos a la esquina inferior izquierda.** Idioma y
  aspecto son la misma clase de cosa —cómo te habla la app, decidido antes de
  entrar— y en esquinas distintas se leen como dos controles sin relación.
- **El rótulo de la prueba sube a la derecha**, que es la esquina que dejaron
  libre. Abajo tapaba los botones, y un rótulo de pruebas que se come un botón
  de verdad convierte la prueba en el problema.
- **Pequeños, y en el teléfono cambian de esquina.** Con el ratón se apunta,
  así que en pantalla ancha caben en 24 px de alto; en el teléfono se toca y
  vuelven a 32, que es el mínimo que ya se maneja con el pulgar en la app. Y
  ahí suben ARRIBA a la izquierda: abajo caían donde acaba el formulario, donde
  vive el pulgar que desplaza y donde tapa el teclado al abrirse. Arriba están
  antes de que hagan falta — quien no entiende la pantalla lo primero que busca
  es cómo cambiarla. El rótulo de la prueba hace el viaje contrario, porque los
  dos no caben arriba en 390 px.
- **El elegido NO se marca en menta maciza**, que es como se marca este mismo
  control dentro de Ajustes. En esta pantalla la menta es «Entrar», y hay una
  sola cosa que lo merece; dos chispas verdes en la esquina le quitan al botón
  el único acento que importa.
- **Y un fallo que ya estaba:** la ceja del navegador se ponía en `#f2f4f8` —el
  fondo de los CORREOS— y el de la app clara es `#dcdef0`, así que de día la
  franja de arriba salía más clara que la página. Estaba en dos sitios: el
  script de la puerta y el respaldo de `ponerTema`, que es justo el que corre
  donde no existe `pintarColorDeBarra` — o sea, en la puerta.

**Y un segundo tropiezo, del mismo tipo:** el bloque que cambia las esquinas en
el teléfono se escribió ANTES de las reglas del rótulo, y con la misma
especificidad manda el último. Resultado: al rótulo se le aplicaban los cuatro
lados a la vez —`top` y `bottom`, `left` y `right`— y se estiraba de arriba
abajo tapando la pantalla entera. Medido: 820 px de alto. Se arregla moviendo el
bloque detrás, no subiéndole la especificidad.

**Un tropiezo que solo se ve mirando:** ocultar las palabras del interruptor con
`.ts-op span { display: none }` dejó los dos botones VACÍOS. `icon()` envuelve
cada dibujo en un `<span class="ic">`, así que la regla corta se llevó por
delante el sol y la luna. Es `span:not(.ic)`. No dio ningún error, ni en
consola ni en la medición del DOM: los botones estaban, se podían pulsar y
funcionaban. Solo faltaba el dibujo.

**Y ya son dos direcciones: `/crear-cuenta/` y `/login/`.** Es la respuesta a la
pregunta de más abajo, y sale por la puerta de en medio: `/crear-cuenta/` existe
de verdad —es la que va en el botón de «Empieza gratis» de la landing— y lo
único que hace es **desviar a `/login/`** abriendo en el formulario de crear
cuenta. Así la landing tiene sus dos entradas y la puerta sigue siendo una sola
página que mantener. El desvío usa `replace`, así que no se queda en el
historial y «atrás» desde la puerta lleva a la landing y no a un bucle.

**`/login/` no se toca, y esa es la parte importante.** Ahí apuntan el rebote de
la app, la lista `ASSETS`, los enlaces de los correos y las direcciones de vuelta
dadas de alta en Supabase; renombrarla cuesta todo eso y no gana nada, porque
«login» lo entiende cualquiera. Si algún día se quiere el par completo en
español, el cambio es `/entrar/` **con desvío desde `/login/`**, nunca al revés.
De los nombres para la otra, `/crear-cuenta/` dice exactamente lo que pasa al
entrar; `/empezar/` suena mejor en la landing pero promete algo más blando que
un formulario.

**El panel tiene repertorio: cinco frases por camino y una al azar en cada
apertura** (`PUERTA_FRASES`). Una frase clavada se gasta —quien abre la puerta
tres veces por semana ya no la lee—, así que rotan; y no repiten dos veces
seguidas en la misma pestaña, que con cinco frases pasaría una de cada cinco
recargas. Se sortean UNA vez por apertura y no en cada repintado: el panel se
vuelve a pegar cada vez que la portada cambia de formulario, y sortear ahí haría
que la frase bailara al ir y venir entre «entrar» y «crear». Las viñetas de «soy
nuevo» no rotan, porque eso no es una frase: es lo que hace la app.

**Los tres símbolos de moneda pasan a ser dibujos, y dos cambian de color.**

- **El dólar se veía mal y con razón.** Ninguna tipografía trae el $ de dos
  palos, así que se armaba con la letra S y dos rectángulos encima: los palos
  salían más altos y más finos que la S, y la S de la letra es más ancha que la
  del signo. En vez de un dólar se leía una cruz. Ahora los tres van **a trazo**
  —que además es la iconografía de la casa—, en una caja de 24 y con el mismo
  grosor, que era el otro fallo: mezclar un glifo con un dibujo es exactamente
  lo que se notaba.
- **Verde para el dólar**, que es de donde viene el verde del dinero. Lo tenía
  el peso, con esta nota al lado: «el otro $, y por eso no puede ser verde». El
  motivo era distinguirlos, y ahora se distinguen por los palos —uno el peso,
  dos el dólar—, así que el color puede decir de dónde es cada moneda.
- **Rosa mexicano para el peso** (`#f03e7e` de día): lo más de aquí que hay
  entre los ocho sin recurrir a una bandera — el verde ya está ocupado y el rojo
  es el coral, que en esta app significa «esto destruye».
- **El inglés se mueve al amarillo**, que dejó libre el dólar. En la primera
  pantalla se ven los cinco discos a la vez, así que dos del mismo tono se leen
  como un error.
- Medido en los dos modos: el símbolo sobre su disco da entre 4,97 y 10,16 sobre
  1, y los dos aros de idioma 4,21 y 8,37 — por encima del 3 que pide un dibujo.

**Cómo se resolvió lo de las dos direcciones.** Había tres formas, y la que no
recomendé es la que parece más limpia:

1. **`/login/?nuevo`**. No
   cuesta nada: ni archivo nuevo, ni entrada en `ASSETS`, ni configuración en
   Supabase. Y no la rompe ningún correo, porque `sbVuelta()` manda a volver sin
   la consulta: el enlace del correo aterriza en `/login/` limpio.
2. **`/crear/` como página propia.** Es lo que se pediría de primeras y tiene
   cuatro costes que no se ven: dos entradas más en `ASSETS`, un segundo HTML
   casi idéntico al de la puerta —que es como se desincronizan las cosas—, y
   sobre todo **una dirección de vuelta más que dar de alta en Supabase**
   (`redirect_to` sale de `location.pathname`, así que quien entre con Google
   desde `/crear/` vuelve a `/crear/`, y lo que no esté en la lista de
   permitidas rebota). Con eso encima, `/crear/` no puede ser un archivo suelto:
   o comparte el de `/login/` o se convierte en dos puertas que mantener.
3. **`/crear/` como desvío de una línea** a `/login/?nuevo`. La dirección bonita
   para la landing y una sola puerta de verdad; se paga un parpadeo y una
   entrada en `ASSETS`.

**Se tomó la 3**, y por eso `/crear-cuenta/` es un desvío y no una página. La
1 sigue viva por dentro —es a donde desvía— así que cambiar de idea después
cuesta una línea.

**Qué se quitó al encenderla**, por nombre y nunca por rango: el interruptor
`?puerta=` del script de `login/index.html`, el rótulo naranja con sus tres
enlaces, el piso `--piso-rotulo-puerta` que solo él usaba, y el `html.puerta-dos`
que llevaba cada selector del bloque. Todo lo demás se quedó como estaba el día
que se aprobó. La lista vive también en `css/estilos.css`, al final de ese
bloque.

**Y el número.** Esto se trabajó como 0.7.115 durante varios días, y mientras
tanto `main` publicó ocho versiones y se llevó ese número — el choque exacto que
avisa la sección de arriba: «el número se coge al PUBLICAR, no al empezar a
trabajar». Al subirlo se miró `main` (iba por 0.7.116.1) y se renumeró a 0.7.117.
Si alguna captura o algún comentario del código dice 0.7.115, es de esos días.

### 0.7.116.1 · 15 sep 2026

**El selector de días, con título.** Siete letras sueltas no dicen qué son: el
bloque lleva ahora su rótulo —«Rutina por día»— y el chevron que abre lo de
vincular se va a la derecha del rótulo, que al final de la fila parecía un
octavo día. Lo vio Eduardo en la pantalla.

### 0.7.116 · 15 sep 2026

**El Pomodoro ya se lee como los otros cuatro módulos, y el selector de días se
pliega.** Dos cosas que vio Eduardo entrando a la pantalla:

- **Banner propio** (`jHeroHTML` + `statsPanelPomodoro`): el anillo con los
  bloques de foco hechos de los planeados, las horas de foco de hoy, los cuatro
  indicadores comparables de siempre —foco de 7 días, tramos, del plan, sueño
  por noche— y lo que pide atención ahora. Era el ÚNICO módulo sin banner.
- **La puerta al informe vuelve a su sitio.** Estaba de botón suelto al final de
  la lista, que es donde nadie la busca; ahora está dentro del banner en PC y en
  la cabecera del módulo en el teléfono (`ph-informe`), exactamente como en los
  otros cuatro.
- **La primera vez no hay banner con ceros**, hay presentación: qué es el
  Pomodoro y dos salidas —empezar un tramo o acomodar el día—. Desaparece sola
  en cuanto hay un tramo apuntado.
- **El selector de días se pliega.** La fila de días se queda —es navegación, se
  toca a diario— y lo de vincular se guarda tras un chevron: se configura una
  vez y estorba el resto del tiempo. De 160 px de alto a 53. Plegado solo
  aparece la nota cuando estás mirando OTRO día, que es la única que no se
  deduce del propio selector.

### 0.7.115.1 · 15 sep 2026

**En PC, el reloj vuelve a la izquierda.** Al meter el selector de días arriba,
la reja de dos columnas lo puso de primero y empujó el reloj a la derecha. Las
columnas ahora van por áreas con nombre (`"reloj dias" / "reloj lista"`), así
que el orden del HTML deja de mandar en el reparto: el reloj ocupa la columna
izquierda entera y a su lado se apilan el selector y la lista. En el teléfono no
cambia nada — ahí siguen uno debajo de otro, con el selector arriba.

### 0.7.115 · 15 sep 2026

**Una rutina por día, y un interruptor para llevar solo dos.** Hasta aquí la
rueda era UNA plantilla para los siete días, y eso obliga a mentir: el gimnasio
de martes y jueves o el sábado sin traslados no caben. Probado primero en el
boceto (https://claude.ai/artifact/QTD5JeByRmHZcBiij7nMuZ) y traído tal cual.

- **Siete rutinas**, `rutinas[0]` domingo y `rutinas[6]` sábado —como
  `Date.getDay()`, para que ningún sitio tenga que traducir el índice—. La que
  había se copia a los siete, que es lo que la persona tenía en la cabeza: «mi
  día», todos los días. **Los ids se rehacen en cada copia**: con el mismo id
  siete veces, el registro de un tramo no sabría de qué día habla.
- **El selector**: siete botones con HOY marcado por un punto. El día que se
  mira vive en este dispositivo y en este rato —como el modo—, y vuelve a hoy
  al entrar.
- **Vincular entre semana y fin de semana.** Vinculado, tocar un martes es
  tocar los cinco días: se marca el grupo entero ANTES de editar nada. Como
  vincular iguala el grupo, si los venías llevando uno a uno **se pregunta con
  cuál rutina te quedas**, enseñando lo que tiene cada día, y solo por el grupo
  que esté desigual. **Desvincular no cambia nada**: cada día se queda como
  está y solo deja de copiarse, y por eso no pregunta.
- **Hoy manda en lo que PASA; el día visto, en lo que se EDITA.** Separados a
  propósito (`jBloquesHoy` contra `jBloques`): lo que corre, lo que se avisa y
  lo que se apunta miran hoy; la rueda, la lista y la hoja miran el día que
  tienes delante. Viendo otro día se esconde la aguja, ningún gajo brilla como
  «en curso», el centro dice el foco planeado de ESE día y los controles se
  cambian por «Estás acomodando tu jueves» — un botón que no puede hacer lo que
  dice es peor que no estar.
- **`bloques` se queda como ESPEJO del día de hoy.** Una versión anterior en
  otro dispositivo lo sigue leyendo y ve su día de siempre en vez de una rueda
  vacía.

### 0.7.114.2 · 14 sep 2026

**La prohibición se lee sobre cualquier color, y el Hiperfoco arranca volteando
el reloj.**

- **La malla trae su propio fondo.** Sobre un gajo coral, unas rayas coral no se
  veían —lo cazó Eduardo de noche—. Ahora el patrón lleva un fondo que hunde el
  gajo hacia el suelo de la app (oscurece de noche, aclara de día, al 66%) y
  encima van las rayas a plena fuerza. Se lee igual encima de los ocho colores.
- **En el Hiperfoco, la arena empieza ABAJO.** Un reloj de arena en reposo tiene
  el grano en el bulbo de abajo y se voltea para empezar a contar; ahora al
  tocar «Enfocar» el reloj **da la vuelta** y arranca la cuenta. No hizo falta
  código nuevo para el giro: `jPintarCentro` ya voltea cuando la arena sube de
  golpe, así que basta con que el estado parado sea `arriba: 0`.

### 0.7.114.1 · 14 sep 2026

**El asa ya no aparece en la esquina, y lo ocupado se tapa con una malla.**

- **El fallo del asa, y la regla que deja.** Nacían un instante arriba a la
  izquierda. El grupo llevaba el `transform` del SVG —dónde va— y a la vez la
  animación de aparecer, y **el `transform` del CSS PISA al del atributo**: al
  animarlo, el asa se iba al origen del lienzo. Ahora son dos grupos: el de
  fuera coloca, el de dentro anima. **Al animar cualquier cosa de un SVG que ya
  lleve `transform` de atributo, hay que anidar.** Repasada toda la app con las
  vistas abiertas —los 28 elementos con `transform` de las siete pantallas y la
  hoja del bloque—: no había ningún otro pisado.
- **Lo ocupado se TAPA.** El bloque que estás pisando pasa de borde cortado a
  **línea coral continua + malla diagonal encima**, y en lugar de su icono sale
  el **símbolo de prohibido**. Con el borde cortado se veía que pasaba algo;
  con la malla se ve qué pasa. El resto del día se apaga mientras tanto, para
  que se lean los dos que importan. Vale igual en la rueda grande y en la de la
  ventana de editar.

### 0.7.114 · 14 sep 2026

**Dos tandas distintas comparten este número.** No es un despiste de la lista: se
publicaron las dos bajo él la misma noche, desde dos sesiones que trabajaban a la
vez en la misma carpeta. Cuando la segunda subió el número, la primera ya estaba
en vivo, y la `.1` y la `.2` cuelgan de la segunda.

No se renumera ninguna, y el motivo es el de siempre: **la lista cuenta lo que se
sirvió, no lo que habría quedado mejor.** Las dos se sirvieron como `0.7.114`.
Quedan juntas, en el orden en que salieron.

La lección, que es la que vale para mañana: **antes de coger un número hay que
mirar el de la rama, no el del archivo que tienes abierto.** `git fetch` y leer
`VERSION` cuesta un comando, y aquí no lo hizo la segunda sesión.

#### Primero: de Pro a Fundador, con lo que ya pagaste descontado

**De Pro a Fundador ya se puede, y lo que llevas pagado se te descuenta.**

> **Ojo al desplegar: primero las funciones, después la app.** Las dos mitades
> de esto viven en Supabase (`pagar` y `cobro`) y no se publican con GitHub
> Pages. Si la tarjeta sale en la app antes de que estén desplegadas, quien la
> use paga los $890 enteros **y su suscripción sigue cobrándole**, que es
> exactamente el fallo que esta versión viene a cerrar. Los comandos, en
> `supabase/LEEME.md`.

Faltaba entero y no por olvido: la pantalla del plan contestaba «qué tengo» y
nunca «y si quiero más». Quien pagaba Pro no tenía **ningún** camino a Fundador
dentro de la app, y el de la landing tampoco servía porque allí se entra sin
sesión. La condición de Eduardo manda sobre todo lo demás: *no se le pone
condición a nadie* — si alguien quiere pasarse, se pasa.

**Y lo que ya pagó se le descuenta**, con sus palabras: *«si me brindan su
confianza para gastar cerca de 40 USD porque quieren más de la app debe ser
respetable también»*.

**Las tres piezas, y las tres hacen falta:**

1. **`pagar` calcula el abono y lo mete en la caja como un cupón.** Se descuenta
   ahí y no como saldo a favor en Stripe, y la diferencia no es de estilo: un
   saldo a favor se consume en la SIGUIENTE factura, y Fundador es un pago único
   que no tiene siguiente. El abono habría quedado en la cuenta sin poder
   gastarse nunca.
2. **`cobro` corta la suscripción en cuanto entra el pago.** Al instante y no a
   fin de mes, y las dos mitades van juntas o el trato deja de ser justo: ya se
   le devolvió ese tiempo en dinero, así que dejarla correr además sería pagarle
   lo mismo dos veces.
3. **La tarjeta en Ajustes**, entre «qué tienes abierto» y la tabla comparativa.
   Delante sería un anuncio; al final, detrás del botón de cancelar, no la vería
   nadie.

**El fallo escondido que se cerró de paso, y era el peor de los tres.** La tabla
tiene UNA fila por persona. Quien se pasa deja su suscripción cancelándose, y esa
cancelación manda su propio aviso — que llega DESPUÉS del pago. Sin guarda, ese
aviso entraba en `aplicarSuscripcion`, escribía `plan: "mensual"` con su
`vence_el`, y **el fundador de hace treinta segundos volvía a ser un Pro con
fecha de caducidad**. Pagado una vez y para siempre, caducado al minuto. No era
hipotético: es el orden normal de los avisos de Stripe, que llegan desordenados a
propósito. Lo único que cambiaba era quién ganaba la carrera. Ahora Fundador no
se pisa nunca.

**Por qué la app enseña una cifra aproximada.** El descuento de verdad lo calcula
el servidor contra el reloj de Stripe, que es el único que sabe cuándo empezó el
periodo; la app solo sabe cuándo termina, así que deduce el principio restando un
mes o un año. Sale igual salvo por horas. Se redondea **hacia abajo a propósito**:
encontrarse en la caja un descuento algo mayor del prometido es una sorpresa
buena, al revés es una mentira. Y no enseñar cifra sería peor que las dos — «te
descontamos lo que llevas pagado» sin un número no tranquiliza a nadie, que es lo
único que ese bloque vino a hacer.

**Las guardas del servidor**, que son donde se decide de verdad:

- Solo cuenta una suscripción viva (`active` o `trialing`).
- El crédito se topa por debajo del precio: un descuento igual o mayor dejaría el
  cobro en cero, y Stripe no abre una caja que no cobra nada.
- Por debajo de un peso no se hace cupón. Doce centavos no son un gesto, son
  ruido en el recibo.
- El cupón caduca en una hora y se usa una vez: quien abandone el pago no deja un
  cupón suelto con su nombre.
- Si el cálculo del abono falla, **se cobra entero y se apunta en el registro**.
  Devolverle un error a quien venía a pagar sería lo peor de las dos opciones.
- `allow_promotion_codes` se apaga cuando hay abono: Stripe no deja las dos cosas
  a la vez, y entre el dinero de la persona y un código de promoción gana el
  dinero de la persona.
- Cortar la suscripción va DESPUÉS de guardar el plan, y falla en silencio: si
  Stripe no contesta, la persona ya es fundador. Al revés se habría quedado
  pagando y sin plan. Una suscripción de más se cancela a mano en un minuto.

Comprobados los diez casos, no solo el feliz: mensual con 15 días (−$33), con 1
día (−$2), anual con 300 días (−$484), cancelado pero todavía vivo (se le abona
igual: lo pagó), impago, sin fecha, ya vencido, quien ya es fundador, la cuenta
de casa y el plan Gratuito. En los tres últimos la tarjeta **no sale**, y la
función se calla sola sin que quien la llama tenga que preguntar.

#### Después: la rueda del boceto llega a la app, y el despertar se abre como un amanecer

**La rueda del boceto, ya en la app — y el despertar se abre como un amanecer.**
Lo probado durante días en el boceto funcional pasa al live tal cual, con una
regla por delante: entra lo que aporta, y el aro sigue siendo el de siempre.

- **Las esquinas de cada gajo, redondeadas** (radio 7). Mismo ancho, mismos
  radios, solo sin el pico. Con radio 0 sale exactamente el de antes.
- **El fondo del aro ya no se pinta.** Era una rosquilla gris llena aunque el
  día estuviera vacío; lo que se tiene que ver es TU día. En su lugar, dos hilos
  de guía que enmarcan el aro, los puntos de las medias horas y un arco tenue
  con lo que va del día.
- **El borde de un gajo es SU color muy atenuado**, no el fondo. Con el fondo por
  borde, lo que está pasando ahora parecía recortado con tijeras; sigue
  separando a dos vecinos porque cada uno trae el suyo.
- **Las asas son barritas delgadas** (7 px) con la zona de toque cinco veces más
  ancha: se ven finas y se agarran fácil.
- **Arrastrar por encima de otro se ve antes de soltar**: el gajo SALE del aro a
  la órbita de fuera, con sombra, y el hueco al que va a caer se dibuja entero y
  punteado. Al soltar, el aviso dice con qué chocaste y dónde quedó tu bloque, o
  que volvió a su hora porque no había hueco.
- **La ventana de editar es un tablero**: dentro se arrastra el bloque, se
  estiran sus puntas y **tocando otro te pasas a editarlo sin salir**. Al
  cambiarte se guarda antes lo que llevas —tocar otro gajo no puede costarte lo
  que acabas de escribir— y si no se puede guardar todavía, se dice y no se
  cambia.

**Y el amanecer.** Al tocar «ya desperté», un círculo se abre DESDE EL BOTÓN y
se lleva la penumbra por delante, en vez de que el velo desaparezca de golpe. Es
una máscara y no un desvanecido, porque un desvanecido no sale de ningún sitio y
esto sale de donde pusiste el dedo. Lo permite `@property`, que es lo que deja
animar una medida dentro de un gradiente; donde no exista, queda el desvanecido
del final. Con «menos movimiento» puesto no hay máscara.

### 0.7.113.2 · 14 sep 2026

**El botón de despertar sale de la penumbra, y de día se acaba el marrón.**

- **«Buenos días, ya desperté»** — el saludo y lo que haces, en el mismo
  renglón.
- **Ahora sí escapa del velo.** Tenía su piso puesto desde la 0.7.113.1 y
  seguía atenuado: `.app` lleva `z-index: 1`, o sea que es su propio contexto de
  apilamiento, y cualquier piso de dentro se compara solo contra sus hermanos,
  nunca contra un velo que cuelga de `body`. Mientras se duerme, `.app` deja de
  crear contexto y entonces 106 sí le gana a 105. **Vale para cualquier cosa
  que algún día tenga que salir por encima del velo.**
- **Late por dentro y brilla al pasar el cursor**: una luz que respira dentro
  del botón —no solo el halo de fuera— y un destello que lo barre de izquierda a
  derecha, una pasada y no en bucle, el mismo gesto que la carta de subir de
  nivel.
- **De día, el descanso deja la luciérnaga y pasa al celeste.** Escrito, el
  amarillo se vuelve `#755c05`, un marrón que Eduardo paró en cuanto lo vio, y
  la arena del reloj salía mostaza. Tres variables nuevas —`--jor-brasa`,
  `--jor-brasa-grano` y `--jor-brasa-velo`— separan lo que escribe, lo que
  rellena y el velo tenue, así que de noche todo sigue exactamente igual.
- **Los gajos de descanso destacan de día**: la mezcla de noche los dejaba
  perdidos contra la tarjeta clara, y suben a 56%, 70% y 78% de tinta.

### 0.7.113.1 · 14 sep 2026

**Despertar se ve, y la cuenta dice lo que falta.** Cuatro retoques del modo
dormir, todos de Eduardo mirándolo en uso:

- **El botón es la única salida encendida.** «Ya desperté» —en primera persona,
  porque es lo que haces; el saludo se queda en el aviso de después—, con un
  **sol** que hace pareja con la luna de irse a dormir, y un halo que respira
  para que el ojo lo encuentre al abrir la app medio dormido. De día no hay
  resplandor (regla de la casa): ahí late un aro en vez de un halo.
- **El botón y su renglón suben por encima del velo** (`--piso-despertar: 106`),
  y el renglón se lee en tinta normal y un punto más grande. Atenuada la app,
  lo que te saca de ahí no puede estar atenuado también.
- **La cuenta del centro dice cuánto FALTA, no cuánto llevas.** Un número que
  sube mientras duermes no se sabe contra qué se compara —«es confuso»—, y
  dormido lo único que importa es cuánto queda para levantarse. Debajo, la hora:
  «Te levantas a las 7:00 AM». Sin bloque de dormir no hay contra qué medir, y
  ahí sí se enseña lo que llevas, que es el dato que existe.

### 0.7.113 · 14 sep 2026

**Modo dormir: la app entera se atenúa, y la rueda no se toca.** Lo pidió
Eduardo viendo el Pomodoro en «Durmiendo»: mientras duermes, la app no es para
usarse, y eso tiene que verse en toda la interfaz.

- **El velo.** Con `state.jornada.dormido` puesto, `<html>` lleva la clase
  `durmiendo` y un velo cubre la app entera. Va por debajo de la píldora del
  reloj, de las ventanas y de los avisos, y **no atrapa el puntero**: atenuar no
  es desactivar. De noche hunde la app hacia su propio fondo (66%); de día el
  velo es OSCURO (la tinta al 34%), porque uno claro sobre papel no atenúa,
  lava. Capa nueva `--piso-dormir: 105`.
- **La píldora sale también durmiendo**, y no es adorno: con todo atenuado es lo
  único encendido, dice desde qué hora duermes y es el camino a «Buenos días».
  Sin ella, la pantalla se quedaba sin una sola salida a la vista.
- **La rueda se queda quieta**, y son dos casos distintos (`jQuieta`):
  durmiendo no se arrastra NI se abre un bloque —primero te levantas—; con un
  tramo del día en curso solo se prohíbe arrastrar, porque mover el bloque que
  estás enfocando cambiaría a media cuenta lo que se está midiendo. Elegir y
  mirar siguen valiendo. El Hiperfoco no entra: su tramo no cuelga de la rueda.
- Mientras está quieta **no se dibujan las asas** y el cursor deja de ser una
  mano, así que se sabe antes de intentarlo; al intentarlo, un aviso dice por
  qué y qué hacer.

### 0.7.112 · 14 sep 2026

**El banner de cada módulo no sale en el teléfono, y el informe se alcanza desde
la cabecera.** Lo pidió Eduardo: *«en móvil los banners de cada módulo siento que
no deberían abrumar así, deben de estar ocultos y ver esa info en el informe»*.

Es la segunda vez que los para. En la 0.7.49 ya había dicho que **«los banners se
comen la presencia de los módulos»** y entonces se adelgazó el velo. No bastó,
porque el problema nunca fue el tono: **era el sitio que ocupan.**

El número que lo cierra, medido en los cuatro módulos con el ejemplo cargado y la
pantalla a 390 × 780:

| Módulo | La primera cosa que se puede tocar estaba en | Ahora está en | Se gana |
| --- | --- | --- | --- |
| Misiones | y = 612 | y = 256 | 356 px |
| Habilidades | y = 479 | y = 125 | 354 px |
| Talentos | y = 504 | y = 147 | 357 px |
| Proyectos | y = 479 | y = 125 | 354 px |

En una pantalla de 780 px de alto, **la primera misión del día estaba en el 612**:
casi fuera. Abrías Misiones y antes de poder marcar nada te leías un dibujo,
cuatro cifras y una línea de foco. Ahora entra en el primer tercio.

**No se pierde ni un dato, y por eso esto cabe en una regla de CSS y no en una
discusión:** las cuatro cifras de cada banner viven también en su informe. Lo que
hacía falta era una puerta, porque el botón de «Ver el informe» estaba DENTRO del
banner y se iba con él.

**Esa puerta va en la cabecera del módulo y no debajo**, y ahí está la diferencia
entre ganar sitio y cambiar una caja grande por un botón: `.page-head` ya es un
flex con el título a la izquierda y el hueco libre a la derecha, así que el botón
no cuesta ni un píxel de alto. Los cuatro miden lo mismo (87 px de cabecera).
Arriba de 900 px no existe: allí el banner está y lleva el suyo dentro, y dos
botones al mismo sitio a tres centímetros uno de otro es peor que ninguno.

Tres decisiones de cómo está hecho:

- **Se apaga desde el CSS, no dejando de dibujarlo en JavaScript.** Es la regla
  de siempre en este proyecto: lo que se decide una vez en JS se queda con la
  cara del momento en que se dibujó, así que al girar el teléfono el banner no
  volvería. Aquí el corte lo lleva el navegador y acierta siempre.
- **El corte son 900 px porque es el mismo de `isDesktop()`** (js/07-lienzo.js):
  un solo número decide qué es un teléfono en toda la app.
- **El botón va en `index.html` y no en `sectionHero`**, aunque los cuatro pasen
  por ahí: `sectionHero` pinta dentro del contenido, y este tiene que vivir en la
  cabecera, que es estática. Su texto lo traduce `traducirDOM()` sola, con la
  clave que ya existía.

Comprobado: a 390 px los cuatro banners dan `display: none` y los cuatro botones
salen; a 1280 px es justo al revés y el banner conserva el suyo dentro. El botón
abre el informe de su módulo y deja el camino de vuelta puesto. Sin desbordes en
ninguno de los dos anchos, y el botón contrasta en los dos modos — `#007046` de
día sobre la tarjeta, `#5fe0b0` de noche.

### 0.7.111.1 · 14 sep 2026

**«Guía» quedó como llave duplicada en el diccionario del inglés, y se quita.**
Salió al comprobar la tanda de antes: Blueprint ya tenía un rango llamado Guía,
así que al renombrar el tercero de la casa el mismo objeto pasó a tener la
llave dos veces. Las dos traducían igual —«Guide»—, así que no se veía nada mal
en pantalla; el problema era el de mañana, porque **de dos llaves iguales gana
la última** y quien cambiara la primera se habría quedado mirando por qué no
pasa nada. Se declara una sola vez, con los cinco rangos de la casa.

Buscadas las demás de paso: el diccionario tiene **2 508 llaves y cinco más
repetidas** —«al mes», «Terminado», «Estancado», «Enfriándose» y «Casi listo»—,
pero en las cinco los dos lados dicen exactamente lo mismo, así que no hay nada
roto y se quedan como están.

### 0.7.111 · 14 sep 2026

**Ningún rango marca género, y la forma en «-e» se retira de la app.** Lo pidió
Eduardo con un criterio que vale para todo lo que se escriba a partir de ahora:
*el neutro no se inventa con una letra, se consigue eligiendo palabras que ya no
marcan.* No es una opinión nueva dentro de Norata — es lo que la app ya hacía sin
decirlo, y lo que hacían solos dos de los cinco rangos.

**Los cinco oficios**, y los tres de en medio son los que cambian:

| Antes | Ahora | En inglés |
| --- | --- | --- |
| Andante | **Andante** | Wayfarer |
| Rastreador · Rastreadora · Rastreadore | **Vigía** | Scout |
| Explorador · Exploradora · Exploradore | **Guía** | Guide |
| Cartógrafo · Cartógrafa · Cartógrafe | **Líder** | Leader |
| Navegante | **Navegante** | Navigator |

Con eso `nombreF` y `nombreX` desaparecen de la tabla: ya no hay tres copias de
un oficio esperando a desincronizarse.

**El inglés SIGUE a los nombres nuevos** en vez de quedarse con Tracker, Explorer
y Cartographer. En inglés no hay problema de género, así que podrían no haberse
tocado; se tocan porque si no, **quien cambia de idioma cambia de oficio**. Y
«Lookout», que era la traducción literal de Vigía, se descartó por una razón que
no es la obvia: no es que se confunda con el aviso «look out!» —eso es la
interjección, dos palabras—, sino que en inglés *lookout* es casi más un LUGAR
que una persona, un mirador. Al lado de Guide y Navigator se leería como el sitio
desde donde miras. **Scout** es persona, se mueve, y deja la escalera contando
algo: andas, te adelantas, llevas a otros, decides, cruzas.

**La frase de Líder se reescribió, y con eso su dibujo dejó de sobrar.** Ese
rango lleva un mapa, que con Cartógrafo era la idea entera. La escribió Eduardo:

> Ya no sigues un camino: escribes el tuyo.

Un cartógrafo copia el terreno; un líder decide por dónde. El mapa sigue ahí
porque ahora lo dibujas tú.

**La pregunta de la bienvenida pierde una opción y GANA un ejemplo nuevo**, que
es la parte que casi se escapa: ilustraba el género con un rango —«Te diría:
Explorador / Exploradora»— y los rangos ya no marcan, así que las dos opciones
habrían enseñado la misma palabra debajo. Ahora el ejemplo es el saludo de la
portada, que es una de las frases que de verdad cambian: «Bienvenida de vuelta»
contra «Bienvenido de vuelta».

**Y elegir deja de ser de ida y sin vuelta.** El neutro ya no es una casilla que
se marca, es el suelo — `GENERO_POR_DEFECTO` sigue siendo `"x"`, que ahora
significa «esquiva el género con la frase». Pero sin una salida, quien tocara «En
femenino» por curiosidad se quedaba dentro para siempre, y eso convierte una
preferencia en una trampa: Ajustes lleva ahora un **«Prefiero no decirlo»** que
solo sale cuando hay algo que deshacer, y una línea que dice en cada estado qué
está pasando.

Lo que se tocó, y lo que NO:

- **No se tocaron los `id`** (`rastreador`, `explorador`, `cartografo`). No se
  ven en ninguna pantalla y son el nombre de sus variables de color en
  `css/estilos.css`; renombrarlos sería tocar tres bloques de CSS para que nadie
  note nada.
- **Se quedó el borrado de variantes de `rangosVigentes()`** aunque la casa ya no
  tenga ninguna. No es código muerto: `Object.assign` pisa `nombre` pero no
  `nombreF`, así que el día que un rango vuelva a traer variantes, sin esa línea
  se le quedarían pegadas encima del nombre del mundo. Ya pasó una vez.
- **La escalera tenía dos peldaños sin traducir**, y se vio al tocarlos: solo
  existía la clave de «Rango Cartógrafo», así que en inglés la escalera enseñaba
  «Rango Andante» y «Rango Navegante» en español. Están los cinco.
- **El respaldo de `escenaRango()` decía «Explorador»**, un oficio que ya no
  existe. Dice lo mismo que `casa[2]`, que es de donde sale.
- El texto del panel de Ajustes prometía que esto cambiaba «los rangos de tu
  expedición». Ya no: lo dice, y dice que los cinco valen igual para todo el
  mundo.

**Quien ya tuviera un rango con género lo verá cambiar** — una Rastreadora pasa a
ser Vigía. Es un cambio visible en una insignia ganada y no hay migración que
valga: el rango se calcula del nivel, no se guarda.

### 0.7.110 · 13 sep 2026

**La rejilla de iconos llega plegada, ordenada por familias, y el catálogo pasa
de 34 a 43 dibujos.** Es la misma rejilla en habilidad, talento, misión y
proyecto.

**Plegada a dos filas.** Con treinta y nueve iconos abiertos de golpe medía
344 px y empujaba el color, el decaimiento y el botón de guardar fuera de la
pantalla: el formulario se leía como un catálogo de dibujos con un campo de
nombre encima. Ahora mide 94 px y debajo va un botón que la abre.

El plegado es un ALTO y no un número de botones: las columnas son seis en el
teléfono y diez en escritorio, así que «dos filas» son doce iconos o veinte
según dónde se mire, y un número escrito a mano acierta en una pantalla y falla
en la otra. Las filas miden lo que dice `--fila-iconos` (`grid-auto-rows`), así
que el corte cae siempre entre dos filas y no a media fila.

Tres casos que había que cerrar y están medidos:

| | Qué pasa |
| --- | --- |
| Editar algo con un icono del final | la rejilla llega ABIERTA: enseñar una rejilla donde su propia elección no se ve es enseñar una donde nada está marcado |
| Cambiar el color con la rejilla abierta | se queda abierta. Lo abierto se recuerda por rejilla (`REJILLAS`), no en una variable suelta: las cuatro viven a la vez en el HTML |
| Estrenar una ficha nueva | su icono sale de esas dos primeras filas (`iconoDeEstreno`), o la rejilla se abriría sola para enseñárselo y no habría plegado nunca |

**El orden va por familias, en secuencia y sin cajas** —crear, estudiar,
cocinar, cuerpo, calle, meta, chispa—. Con cuarenta y tres sueltos, encontrar el
de cocina era repasarlos uno a uno. Se probó a dividirlos en grupos con título y
era peor: cinco cajas ocupan media pantalla y obligan a LEER para elegir un
dibujo. Al añadir uno se mete junto a los suyos.

**Nueve dibujos nuevos**, todos pedidos por Eduardo: gorro de chef, cubiertos,
muslo de pollo, trozo de carne, paleta, cama, y una nube con zetas para dormir.
La luna y el sol no se dibujaron: son los del interruptor de aspecto de Ajustes,
y ahora están también en el catálogo. Los cubiertos tampoco: son los del bloque
de comer del Pomodoro, que ahora los lee del catálogo (`ICONS.cubiertos`) en vez
de tener su propia copia.

De paso, dos dibujos viejos: **el corazón** cerraba en dos puntas —dos curvas
que acababan en el mismo sitio por caminos distintos, y abajo se le abría una
horquilla— y ahora los dos lados son la misma curva espejada; **la gráfica**
tenía las barras en 4, 10 y 16 con la base de 2 a 22, dos de margen a un lado y
seis al otro, y ahora la base va de 3 a 21 con las barras a 7,5, 12 y 16,5.

### Lo que costó, y por qué queda escrito

- **Un lóbulo cerrado con una raya pegada al lado no es comida: es una lupa.** El
  muslo y el trozo salieron así tres veces, y en esta misma rejilla está `key`,
  que se le parecía tanto que había que mirar dos veces. Lo que los salva es el
  CORTE: son tres piezas —carne cerrada por una recta, hueso saliendo de ella y
  nudillo—, no una silueta continua. El reparto es el de una lámina que trajo
  Eduardo; venía con relleno, y como `.ic svg` impone `fill: none`, lo que se
  copia de un dibujo así es su reparto, nunca el archivo.
- **El nudillo se dibuja de un trazo y con cintura.** Hubo una versión con dos
  círculos sueltos en la punta, por miedo a que la cintura se empastara a 20 px,
  y no parecía un hueso. Entra si los lóbulos NO se solapan y el hueso es más
  fino que ellos.
- **Un caramelo de envoltorio y un trozo de carne con hueso son la misma
  silueta**, un bulto en medio y dos cosas a los lados. Primero la carne parecía
  caramelo; arreglada la carne, el caramelo parecía carne. Se salió cambiando de
  objeto: el caramelo es ahora una paleta, que no se parece a nada más de la
  rejilla. Quien tuviera puesto el icono viejo lo ve convertido en paleta
  (`migrar`), porque un icono que desaparece no falla a gritos: cae en la
  estrella y nadie sabe por qué.
- **La media sirve para encontrar al que desentona, no para decidir cuánto debe
  medir.** La luna se agrandó porque su caja quedaba por debajo de la media de
  los cuarenta y tres (24,6 de diagonal) y hubo que devolverla: una medialuna es
  hueca y pesa más de lo que mide su caja.
- **Al reutilizar un dibujo de un sitio en otro hay que volver a medirlo.** El
  sol venía de un interruptor de 15 px, donde un dibujo compacto es exactamente
  lo que se quiere; dentro de la rejilla un icono no se mide contra su hueco,
  sino contra los cuarenta y dos de al lado.

**Y la numeración: esta tanda se trabajó como 0.7.109 → 0.7.110.4 y se consolidó
en un solo número al traer `main`.** Mientras tanto, `main` había usado 0.7.109 y
0.7.109.1 para el Pomodoro, así que había dos versiones distintas con el mismo
número y ninguna de las intermedias de aquí llegó nunca a un dispositivo. Ver la
nota de arriba, en «Al subir la versión».

### 0.7.109.1 · 13 sep 2026

**La palomita, la de siempre.** Eduardo la vio en la hoja del Pomodoro, justo al
lado de la lista de misiones: ahí era el carácter «✓» y no el dibujo de la casa.
Ahora sale de `PALOMITA` (`js/04-misiones.js`), con el trazo de 3.2 que ya
llevan las casillas de estado, porque a este tamaño el de por defecto se
deshace. De paso se cambió el otro que quedaba suelto, el del menú de ramas del
lienzo.

La regla, que es lo que importa de esta versión: **la palomita se toma siempre
de `PALOMITA` y nunca se escribe el carácter**. Cada sistema lo dibuja a su
manera —más fino, más alto, desalineado— y no casa con ningún otro icono.

### 0.7.109 · 13 sep 2026

**Los bloques ya no son muros, y cada uno puede llamarse como quieras.** Tres
cosas que pidió Eduardo probando la rueda:

- **Un bloque pasa por encima de otro.** Antes se quedaba pegado a su vecino
  —«parecen muros y no permiten reorganizar el orden de las cosas»—, así que
  para llevar algo al otro lado del día había que mover primero todo lo que
  hubiera en medio. Ahora vuela libre y la cuenta se hace al SOLTARLO: si el
  sitio está libre se queda ahí; si está ocupado se va al hueco libre más
  cercano; y si no hay ninguno que le quepa, vuelve a donde estaba y se dice por
  qué. Mientras cruza por encima de otro se pone en coral con el trazo cortado,
  para que se lea que ahí no se queda.
- **Nombre propio.** Un campo en la hoja del bloque: si lo dejas vacío sigue
  saliendo el nombre de siempre —Dormir, Comer, la misión que enfoca— y si
  escribes algo, manda lo tuyo. Con un nombre basta para guardar un bloque, sin
  vincularlo a nada.
- **La rueda, dentro de la hoja.** Creando un bloque desde el botón, la hoja
  tapaba la rueda entera y no había forma de ver dónde iba a caer lo nuevo. Va
  la misma rueda en pequeño, solo para mirar, con lo que ya hay apagado y lo
  nuevo en primer plano; se mueve sola al cambiar las horas.

Estirar una punta sigue respetando al vecino: alargar un bloque hasta comérselo
no tiene un resultado que valga, y lo que se pedía era reordenar.

### 0.7.108.2 · 13 sep 2026

**El reloj pequeño crece, el grande se despeja y los tres se centran en su
caja.** Tres notas de Eduardo mirando los relojes en la app:

- **El pequeño ya no queda tan atrás del mediano**: pasa de 112 a 132 px en el
  teléfono y de 130 a 154 en PC (el mediano mide 150 y 176), y en el centro de
  la rueda de 48 a 55 y de 58 a 66.
- **El grande pierde el exceso de adorno**: fuera los dos postes finos, los seis
  torneados y la escala de rayas del costado. Se queda con el arco y su remate
  —«se diferencia demasiado de los otros 2»—. Con la escala se fue el último
  uso de `.jor-marca`, así que la regla también.
- **La caja del reloj CENTRA en vez de apoyar abajo**: apoyado, todo el sobrante
  se juntaba arriba y cantaba la diferencia de alto; centrado se reparte en dos
  mitades (31 px arriba y 31 abajo en el pequeño, 20 y 20 en el mediano).

La tarjeta sigue midiendo lo mismo en las nueve combinaciones de manera y
tiempo, que es lo que arregló la 0.7.107.1.

### 0.7.108.1 · 11 sep 2026

**Los tres relojes de arena, simétricos, y ahora gira el reloj ENTERO.** Es la
otra mitad de la 0.7.108: allí el volteo volvió a ser una vuelta, pero giraba
solo el vidrio dentro de su pie, porque media vuelta a un marco con arco arriba
y pedestal abajo lo deja apoyado del revés. Eduardo lo miró y lo pidió completo:
*«redibuja los tres relojes simétricos, no me había percatado de ese detalle»*.

**La simetría no se escribe a mano.** Cada reloj declara la mitad de ARRIBA y
una función la copia abajo espejada sobre el cuello (`esp()`, en `J_RELOJES`).
Así no hay ninguna resta que pueda salir mal, y mover una tapa mueve las dos.
Lo que ya era simétrico por su cuenta —los postes, las panzas de las columnas,
las ocho marcas de la escala— se queda sin copiar.

Qué cambió de los dibujos, que es lo único que se ve:

| | Antes | Ahora |
| --- | --- | --- |
| **chico** | tapa arriba, base más chica abajo | la misma tapa en los dos extremos |
| **mediano** | tapa arriba, pedestal de dos escalones abajo | el pedestal de dos escalones en los dos |
| **grande** | arco con remate arriba, pedestal y peana ancha abajo | el arco con su remate arriba y abajo; se va la peana ancha, que era la única pieza sin pareja |

Lo que distingue a los tres entre sí no se toca, que era la condición de la
0.7.106: tapa lisa, pedestal escalonado y el Monumental con sus cuatro columnas
torneadas y su escala.

**Y con eso el marco entra en el grupo que gira.** El enderezado del final ya no
se nota en ninguna pieza: a media vuelta el pie se ve igual que derecho.

Medido pieza por pieza, en pantalla y no en las coordenadas del dibujo —ojo con
esto: `getBBox()` devuelve la caja SIN el transform del padre, que es justo
donde vive el espejo, así que mide la mitad de arriba dos veces y dice que no
hay simetría cuando sí la hay. Con `getBoundingClientRect`, los tres cuadran:

| | Piezas | Sin pareja | Arriba del cuello | Abajo |
| --- | --- | --- | --- | --- |
| chico | 4 | 0 | 70 | 70 |
| mediano | 6 | 0 | 112 | 112 |
| grande | 24 | 0 | 148 | 148 |

A media vuelta el más grande ocupa 183 px de ancho en escritorio y 158 en el
teléfono, y **nadie lo recorta**: ni la caja del reloj, ni el centro de la rueda,
ni la tarjeta. El volteo termina con la clase fuera, `transform: none` y la arena
arriba (85,9 de 86). Y el recorrido entero del Hiperfoco —iniciar, pausar,
reiniciar, saltar, descanso, ronda 2— sigue sin soltar un error.

### 0.7.108 · 11 sep 2026

**El reloj vuelve a voltearse girando, y el Hiperfoco gana dos salidas y una
hora.** Las tres las pidió Eduardo usándolo.

**1 · El volteo es otra vez una vuelta, no un estirón.** En la 0.7.106 el
`rotate(180deg)` de siempre se cambió por un `scaleY(-1)` para que el vidrio no
se saliera por los lados a media vuelta, y el remedio fue peor que la
enfermedad: un estiramiento no se lee como voltear un reloj, se lee como arena
subiendo y bajando. *«Debe ser rotatorio en circular, como cuando se pone de
cabeza el reloj»*.

Lo de salirse por los lados se arregla donde estaba el problema: **a mitad de
la vuelta el vidrio se encoge un 14%**, como cuando lo levantas para darle la
vuelta, y así pasa entre los postes sin desbordar. Medido: a 90 grados ocupa 46
px de ancho contra los 52 de su caja — tres píxeles de sobra por lado.

Y es una **animación** y no una transición, que no es un detalle: al acabar
vuelve sola a `rotate(0)` —el estado en el que hay que redibujar la arena— y
avisa con `animationend` en vez de con un cronómetro que puede desfasarse.
Queda un plazo de seguridad por si el reloj cambia de dibujo a media vuelta: ahí
el `animationend` no llega nunca y sin él la arena se quedaría congelada.

**Gira el vidrio y no el conjunto**, y eso sí es a propósito: el marco es el pie
—arco arriba, pedestal abajo— y darle media vuelta lo deja apoyado del revés. El
vidrio es simétrico respecto al cuello, y por eso al terminar «abajo lleno,
girado» y «arriba lleno, derecho» son el mismo dibujo.

**2 · Al pausar en Hiperfoco salen dos salidas de la fase**: «Reiniciar fase» y
«Saltar lo que queda». Solo en pausa —corriendo son ruido, lo que hay que hacer
es enfocar— y se esconden solas al seguir.

  - **Reiniciar** pone la fase a cero y la deja CORRIENDO: quien reinicia quiere
    volver a empezar ahora, no volver a tocar Seguir. Cambia el `fid`, que es la
    marca de «esta fase es otra»: sin eso la campana del final creería que ya
    sonó.
  - **Saltar no regala tiempo.** Termina la fase aquí poniéndole a `dur` lo que
    de verdad llevabas, así que el registro apunta los minutos REALES. Medido:
    saltar a los 7 minutos de una ronda de 25 apunta 7, no 25. Un botón que
    apuntara la fase entera por saltarla sería una manera de mentirle al
    informe.

**3 · A qué hora acabas.** Debajo del reloj, un renglón con la hora estimada de
final: **hora de ahora + lo que le queda a la fase**. Se calcula desde el reloj
y no desde la hora a la que empezaste, y esa es toda la gracia — una pausa de
diez minutos corre la hora diez minutos, que es lo que de verdad va a pasar. En
pausa el rótulo lo dice: «Si sigues, acabas a las…», porque ahí no es una
promesa sino lo que pasaría si le dieras a Seguir ahora.

Sale en las dos pestañas, y solo cuando hay algo corriendo con final conocido.
Los segundos se cortan hacia abajo y no se redondean: si la fase acaba a las
10:46:44 todavía son las 10:46, y redondear escribiría una hora a la que ya
habría terminado.

Medido en escritorio y teléfono: el renglón cabe dentro del centro de la rueda
—173 px de contenido en 208 de hueco, y 149 en 177 en el teléfono—, el aire
antes de los controles sigue siendo el mismo 18, y la hora escrita cuadra con la
cuenta a mano.

### 0.7.107.2 · 11 sep 2026

**La barra lateral vuelve a su tamaño, y se quedan los tres arreglos.** Lo
decidió Eduardo viéndola en la pantalla de verdad: apretada se veía apretada,
no elegante. Así que las medidas de la 0.7.106.1 se van enteras y vuelven las
de siempre — 246 px de ancho, filas de 52, icono 20, rótulo 14/650, radio de
13, y el relleno, el logotipo, el botón de plegar y la fila de la versión como
estaban.

Queda escrito en el CSS, al lado de la altura de la fila, que **esto ya fue y
volvió**: si algún día se quiere apretar otra vez, que sea con un motivo nuevo
y no con estos números, que ya se vieron.

**Lo que NO vuelve son los tres arreglos que salieron de mirarla de cerca**, y
por eso la tanda no fue en balde:

1. **La tipografía de los rótulos** (`font-family: inherit` en `.c-nav`). Un
   `<button>` no hereda la de la página, y llevaban saliendo en la del sistema
   desde que el menú tiene rótulos.
2. **El candado de la barra plegada**: lo cerrado se apaga y el candado aparece
   al pasar el ratón, en su esquina, en vez de pelearse con el icono.
3. **El hundido del clic**: 2% con 110 ms en escritorio en vez del 10% seco.
   Con la fila otra vez en 246 x 52 el argumento pesa más, no menos: ese 10%
   son veinticinco píxeles de ancho moviéndose de golpe.

**Un número que se mueve solo con el ancho y hay que rehacer a mano:** el
`right` de la bolita de reportar un fallo, que se alinea con el botón de plegar
restando un borde del otro. Con 208 eran 2 px y con 246 vuelven a ser 4. Está
escrito en su comentario para la próxima.

Comprobado contra la 0.7.106 —la última antes de apretarla— midiendo la barra
entera, 191 piezas, en las dos posturas: el ancho vuelve a 246 y la fila a 52,
y las únicas diferencias son las de los tres arreglos, más el ancho del texto
de los rótulos (que cambia porque ahora sí están en Outfit) y el largo del
número de versión. En el teléfono, nada.

### 0.7.107.1 · 11 sep 2026

**El Pomodoro ya no baila al cambiar de reloj, y el pequeño se distingue del
mediano.** Lo pidió Eduardo con tres capturas del Hiperfoco a 50, 45 y 15
minutos: la tarjeta entera cambiaba de alto con cada reloj (186, 150 y 112 px en
el teléfono) y con cada modo (los ajustes de una Travesía son tres filas; los de
Inmersión y Respiro, una).

- **El reloj vive en una caja del alto del más grande** (`.jor-reloj-caja`), y se
  apoya abajo, como sobre una repisa. Vale en el Hiperfoco y en el centro de la
  rueda, en teléfono y en PC.
- **Los ajustes y los controles tienen alto mínimo fijo**: el de las tres filas
  de la Travesía y el de la pantalla parada, así que cambiar de modo o empezar
  no mueve nada.
- **El reloj pequeño pierde el escalón de abajo**: se queda con una sola base, y
  el pedestal de dos escalones es del mediano.

Medido: la tarjeta mide 776 px en el teléfono y 756 en PC en las nueve
combinaciones (tres modos por 15, 25 y 50 minutos) y también con el tramo
corriendo; los números no se mueven ni un píxel.

Iba a ser la 0.7.106.3, pero la otra sesión publicó la 0.7.107 en medio (la
tipografía del menú y el candado plegado). Ninguna de las dos toca los
archivos de la otra.

### 0.7.107 · 11 sep 2026

**Tres cosas de la barra lateral que Eduardo cazó al usarla**, las tres suyas y
las tres de escritorio.

**1 · El menú estaba escrito en otra tipografía, y llevaba así desde siempre.**
Un `<button>` **no hereda** la tipografía de la página: el navegador le pone la
suya del sistema y hay que pedírsela. Así que los seis rótulos de la barra
salían en Segoe UI —Arial en otros— en mitad de una app escrita entera en
Outfit. No se veía porque en el teléfono esos botones no llevan texto y en la
computadora el rótulo era grande y con mucho trazo; al apretar la barra en la
0.7.106.1 saltó a la vista. El botón de crear ya pedía `font-family: inherit`
—está tres reglas más abajo— y éste no. Medido: `.nav-label` daba `Arial` y
ahora da `Outfit`.

**2 · Plegada, lo cerrado se apaga y el candado espera al ratón.** En 84 px el
candado no tiene renglón del que colgarse, así que se ponía al lado del icono:
dos dibujos de línea peleando por el sitio dentro de un botón de 48. Ahora la
fila cerrada baja a `opacity: 0.45` —bastante más que el 0,72 de siempre, para
que se lea como cerrada y no como tenue— y el candado aparece al pasar el
ratón, en su esquina.

Esto **no deroga la regla de la casa** —lo cerrado tiene que VERSE cerrado, y
gris no lo dice—: la barra DESPLEGADA la sigue cumpliendo entera, con el
candado escrito al final del renglón y sin esconderse nunca. Cambia solo el
sitio donde no cabe. Y quien no ve la pantalla no pierde nada: lo cerrado va en
el `aria-label`, no en el dibujo.

**3 · El clic ya no pega un salto.** `.c-nav:active` encogía un 10% y sin
desvanecido. Ese número está pensado para un círculo de 44 px en un teléfono,
donde el dedo tapa el botón; en una fila de 208 x 40 son veinte píxeles de
ancho moviéndose de golpe, y no se lee como un botón que se hunde sino como uno
que salta. En escritorio pasa a **2% con 110 ms**. La transición nombra SOLO
`transform` a propósito: la regla de al lado lleva `transition: none` porque el
color sale de una variable y Chrome lo deja congelado, y un `transform` no sale
de ninguna variable. En el teléfono todo sigue igual.

**Y un fallo propio que conviene dejar escrito**: al mover ese bloque de sitio
quedó un párrafo FUERA del comentario, y un comentario mal cerrado en CSS no
avisa: se come en silencio la regla siguiente. La que se comió era
`.thumb-cluster .c-nav.active`, así que en el teléfono el botón de la sección
abierta perdía la menta. Lo cazó la foto de estilos calculados —5 elementos
distintos donde no debía haber ninguno—, no la vista. Comprobarlo cuesta una
línea, y ahora está en el cajón de herramientas: contar `/*` y `*/` tras borrar
los comentarios bien formados; si sobra alguno, hay uno abierto.

Medido a 1280 px en los dos modos: la fila cerrada da 0,45 en reposo y 1 con el
ratón encima, con el candado pasando de 0 a 1; al pulsar, `scale(0.98)`; la
tipografía es Outfit en las cuatro combinaciones. En teléfono y tableta,
**0 de 691 elementos distintos** contra la 0.7.106.2 — lo único que cambia allí
es la tipografía de unos botones que no llevan texto.

### 0.7.106.2 · 11 sep 2026

**El reloj de arena ya no parpadea al darse la vuelta.** Lo reportó Eduardo:
por un instante la arena se veía mal ubicada. Al terminar la vuelta, el vidrio
se enderezaba en ese momento pero la arena se redibujaba en el siguiente paso
del reloj —hasta 250 ms después—, y en ese hueco se veía el vidrio derecho con
la arena todavía dibujada como si siguiera girado: abajo en vez de arriba.
Ahora `jVoltear` endereza y redibuja en el mismo turno, así que el navegador
pinta las dos cosas juntas.

Iba a ser la 0.7.106.1, pero la otra sesión publicó ese número en medio (la
barra lateral más pequeña). Ninguna de las dos toca los archivos de la otra.

### 0.7.106.1 · 11 sep 2026

**La barra lateral, más pequeña.** Lo pidió Eduardo poniéndola al lado de la de
otra app: la nuestra medía **246 px de ancho y sus filas 52**, y la quería *«un
poco más pequeña, elegante y sutil, sin cambiar el diseño de iconos»*. Ningún
icono se ha tocado; lo único que cambia son las medidas.

| | Antes | Ahora |
| --- | --- | --- |
| Ancho | 246 | **208** |
| Alto de fila | 52 | **40** |
| Separación entre filas | 5 | 3 |
| Icono | 20 | 18 |
| Rótulo | 14 / 650 | 13 / 600 |
| Relleno de la barra | 26 / 18 | 18 / 12 |
| Logotipo | 30 | 26 |
| Botón de plegar | 32 | 28 |

Las filas nacieron altas con el argumento de que en la computadora el blanco de
una barra lateral no cuesta nada. La mitad de eso no era verdad: lo cobra la
barra entera, y eran 246 px de ancho para una columna de seis nombres cortos.
**Apuntar no se resiente**, que era el otro argumento: el objetivo cómodo del
ratón son 40 px, y aquí la fila mide 184 de ancho, así que el blanco sigue
siendo enorme justo en la dirección que cuesta acertar. Lo que se fue es aire,
no superficie tocable.

El rótulo pierde medio punto de trazo porque seis rótulos en seminegrita
compiten entre ellos, y en un menú solo tiene que llamar el encendido. La
pastilla menta del encendido se queda igual, y las esquinas siguen siendo
pastillas —se probaron casi rectas y no era aquí—, solo que ahora el radio sale
de `--r-chico` en vez de los `13px` que llevaba escritos a mano: era uno de los
63 radios que el factor de una apariencia no alcanzaba.

**Dos números que se movieron con ella y no se ven hasta que fallan:** la
bolita de reportar un fallo se alinea con el botón de plegar restando un borde
del otro, y con la barra en 208 eso son 2 px y no los 4 de antes; y la nota de
por qué la tableta en vertical se queda con el diseño del teléfono llevaba la
cuenta hecha con 246.

Se probó también quitarle la caja al encendido —marcarlo con una guía de 2 px,
el icono en menta y más trazo en el rótulo— y una tercera forma, un riel de 72
px que se despliega al pasar el ratón. La segunda la paró Eduardo: **eso ya
existe** con el botón de plegar, y además como decisión suya y no automática.

Medido a 1280 px y en los dos modos: ancho 246 → 208, fila 52 → 40, sin
desbordes laterales y con el teléfono intacto.

### 0.7.106 · 11 sep 2026

**El reloj de arena depende del tiempo que elijas.** Lo pidió Eduardo: un
reloj distinto y alusivo a tener más tiempo cuando se elige mucho, y uno
pequeño cuando se elige poco — el mismo en el foco y en el descanso, y con
dibujo propio, no el mismo reloj encogido. Eligió de dos tandas de bocetos
(la primera traía una «Ampolleta» de barco que se leía mal como reloj de
arena; el Clásico de antes queda retirado):

  - **15 min o menos**: tapa lisa y pedestal escalonado.
  - **De 20 a 45**: dos columnas y el pedestal escalonado. Los torneados
    redondos de las columnas los quitó él.
  - **50 o más, o Libre**: el Monumental — arco con remate, cuatro columnas
    torneadas, pedestal y una escala al costado.

Manda el tiempo elegido ANTES de iniciar (el foco; en el Respiro, su
descanso), y se apunta en el tramo al empezar (`run.reloj`) para que no
cambie en el descanso. Si cambias el ritmo, cambia el reloj en el momento
(`jAsegurarReloj`). Lo dibuja `J_RELOJES` en `js/09d-jornada.js`; el alto de
cada uno, en `css/jornada.css`.

**De paso, una trampa que salió al probarlo:** `jDatos()` reemplazaba el
objeto de ajustes por una copia en cada llamada —cuatro veces por segundo—, y
`jHfCfg()` hacía lo mismo con los del Hiperfoco. Quien guardaba el objeto de
antes escribía en una copia huérfana, y el reloj se quedaba en el primero que
había salido. Ahora rellenan lo que falta sin cambiar el objeto.

**Y al voltear gira solo el vidrio**, dándose la vuelta sobre sí mismo
(`scaleY(-1)`), con el marco quieto. Girar el conjunto en el plano enseñaba el
pedestal arriba un instante al enderezarse —con el Clásico no se notaba porque
su marco era simétrico— y a medio giro el vidrio se salía por los lados.

### 0.7.105.1 · 11 sep 2026

**El Pomodoro ya no suena sin decir por qué.** Lo reportó Eduardo: *«siento
que suena algo pero nunca me acabo enterando el motivo»*, cada 25 minutos y
también con la app cerrada o en segundo plano. Lo único que suena en toda la
app es la campana del Pomodoro (`jAvisar`), y había tres fallos juntos:

  1. **La campana sonaba siempre, y el porqué no se veía.** Con la app de
     fondo y los avisos del sistema apagados —que es como venían—, el motivo
     iba a un aviso dentro de la app, de 2,6 segundos, en una pestaña que
     nadie estaba mirando.
  2. **Seguía sonando cada 25 minutos**: una Travesía o «Seguir solo» siguen
     tramo tras tramo aunque no estés.
  3. **Sonaba en cada dispositivo abierto.** El reloj viaja con la sincronía,
     así que el teléfono y la computadora cerraban el mismo tramo y los dos
     sonaban; con una copia vieja de por medio, podía volver a sonar.

Ahora **cada sonido llega con su motivo**: con la app a la vista, un aviso
«Pomodoro · …» de diez segundos y con un botón para ir; fuera de ella, el aviso
del sistema; y sin permiso para ese aviso, **no suena**: se guarda y al volver
sale «Mientras no estabas · …». El permiso se pide al tocar Iniciar, y el
interruptor pasa a llamarse «Avisarme fuera de la app» (`cfg.notificar`, que
sustituye al `avisos` que se guardó apagado en todos los perfiles).

**Suena solo el dispositivo donde empezó el tramo** (`run.origen`, un id de
este dispositivo en localStorage). Otro lo cierra en silencio si pasa minuto y
medio y el primero no lo hizo. Y **cada final de fase suena una vez**
(`run.fid` + `jSonados`), aunque la sincronía traiga otra vez el mismo tramo.

### 0.7.105 · 11 sep 2026

**Hiperfoco con tres maneras, el gajo en curso brilla y la hora a dos
dígitos.** Todo lo pidió Eduardo probando la 0.7.104.

**Las pestañas se llaman «Rutina diaria» e «Hiperfoco»** (eran «Mi día» y
«Solo enfocar»).

**El Hiperfoco tiene tres maneras**, cada una con su nombre de la casa y un
lápiz para cambiárselo (`cfg.hfNombres`; vacío vuelve al de siempre):

  - **Travesía**: foco y descanso alternados, por rondas, y sigue sola hasta
    terminarlas. Se ajustan el foco, el descanso y las rondas.
  - **Inmersión**: solo foco, de corrido y sin pausas.
  - **Respiro**: solo descanso. Se apunta aparte (`tipo: "respiro"`) y el
    informe no lo cuenta como foco (`respiros`, `respiroMin` en
    `metricasPomodoro`).

Sustituyen las tres duraciones sueltas de la 0.7.104 (25, 50 y libre). Los
minutos de foco van de cinco en cinco; los de descanso, de uno en uno hasta
diez y luego de cinco.

**El gajo en curso brilla con su color**, con el mismo halo que `.barra-viva`
en lo lleno. Solo la luz: el dibujo no cambia. Sin animación —el color sale de
una variable y animado se congela en Chrome— y **de día se apaga**, como todos
los halos de la casa.

**La hora del reloj va con dos dígitos** (03:17 y no 3:17), también en las
barras de las noches del informe: al pasar de una cifra a dos el reloj
cambiaba de ancho.

**Y el vidrio del reloj de arena es más cuadrado**, con la silueta de un icono
que enseñó Eduardo: paredes rectas arriba y abajo, diagonales y un cuello
corto. Tapas, postes y arena quedan igual. Sigue siendo simétrico respecto a su
cuello, que es lo que hace invisible el volteo.

### 0.7.104 · 11 sep 2026

**El Pomodoro llega a los informes, se lleva su mérito, cruza lo planeado con
lo hecho y tiene un modo de un solo toque.** Las cuatro las pidió Eduardo
después de preguntar si los minutos «se ven reflejados en los informes». La
respuesta era que solo a medias: lo que llegaba a una misión o a una habilidad
sí, y todo lo demás —el foco sin vincular, lo abandonado, cómo te fue, las
horas dormidas— se quedaba en el registro del Pomodoro sin que nadie lo leyera.

**Una rama nueva en Informes: Pomodoro.** Seis bloques, que es el tope de la
casa: el foco del periodo con su flecha, en qué días (barras en la semana,
mapa en el mes y el año), cuánto de lo planeado tuvo foco, **cuánto dormiste**
—el promedio y una barra por noche, en coral las de menos de seis horas—, cómo
te fue y en qué se fue el foco. Lo calcula `metricasPomodoro`
(js/10f-informes.js) leyendo `state.jornada`, y tiene sus tres lecturas. Solo
sale si el módulo está encendido (`informeRamaVisible`). Y el registro guarda
ahora 2.000 entradas en vez de 300, que a ocho tramos al día eran cinco
semanas: el informe del año se quedaba sin historia.

**El mérito es del Pomodoro.** Lo que da va con `fuente: "Pomodoro · …"` y
`familiaDeFuente` lo cuenta aparte, con su color en el reparto de «¿De dónde
sale tu XP?» —antes caía en «práctica suelta»—. Una misión cumplida al acabar
un tramo se sigue marcando en Misiones (racha, constancia, su informe), pero
su XP va a nombre del Pomodoro, y solo si contestas que la terminaste: que se
acabe el tiempo no quiere decir que se acabara la actividad. Para eso
`logMission` acepta `opciones.fuente`, y al DESMARCAR descuenta del mismo
origen que la dio — si no, desmarcarla desde la lista dejaba XP del Pomodoro
que ya no existía y un negativo en Misiones que nunca se ganó.

**Lo planeado contra lo hecho.** La rueda es una plantilla que se repite, así
que cuántos bloques había el martes no se puede reconstruir después: se
APUNTA, un número por día (`state.jornada.planes`), y se cruza con los bloques
que tuvieron un tramo. En la pantalla, junto a «Hoy»: «2 de 4 con foco».

**«Solo enfocar».** Una segunda pestaña con el reloj grande y nada más: 25, 50
o libre, y un botón. Sin vincular, sin preguntas al final, y «Parar» guarda lo
hecho. En palabras de Eduardo, «algo mucho más lite donde no andes buscando
configuraciones complejas». Comparte el reloj (`run.lite`), así que la píldora
y el informe lo cuentan igual; no da XP porque no está atado a nada que la
reciba. La pestaña elegida es de este dispositivo (localStorage).

**«Sin atar» pasa a «Sin vincular».**

Para la lista de borrado, además de lo de la 0.7.101: en `js/10f-informes.js`
la familia `pomodoro` y `metricasPomodoro`; en `js/10g-informe.js` la rama
`pomodoro`, `informeRamaVisible`, `infPomodoro`, `jHorasTxt`, `jHm2` y las dos
porciones «Pomodoro» de las barras apiladas; en `js/10h-lecturas.js`
`LECTURAS_POMODORO`, su entrada en `LECTURAS`, `po` del contexto y el
«el Pomodoro» de la primera lectura de Habilidades; en `js/04-misiones.js` el
`op.fuente` de `logMission` y la búsqueda de `dio` al desmarcar.

### 0.7.103.1 · 11 sep 2026

**Pomodoro: cada bloque puede llevar su color.** Lo pidió Eduardo al ver la
rueda con Dormir, Comer y Traslado, los tres del mismo gris: no se distinguían.
La hoja de un bloque tiene ahora una fila «Color» con «Automático» y los ocho
colores de la app (`COLORS`). El color propio (`b.color`) manda; en
Automático sigue siendo el de lo que enfoca, o el gris del descanso. Con color
propio, el icono de un descanso pasa a tinta oscura, como sobre cualquier otro
color vivo.

### 0.7.103 · 11 sep 2026

**El Pomodoro sale para todos.** Hasta aquí nacía apagado y se encendía con
`?jornada=1`. Eduardo pidió que estuviera en el live general porque «no siempre
sale», y la causa era de fondo, no el enlace: el interruptor vivía en
`state.ui.jornada`, y **`state.ui` viaja entero desde el dispositivo que guardó
más reciente** (`fusionarEstados` solo fusiona pieza a pieza las colecciones).
Un dispositivo que no había abierto el enlace guardaba sin la marca y lo apagaba
en los demás, sin avisar.

Ahora es un módulo como los otros cuatro: encendido de partida, con su
interruptor en Ajustes, y lo único que se guarda es el APAGADO, en
`modulosOff`. La marca vieja se convierte una vez al arrancar
(`jMigrarInterruptor`): quien lo había apagado a propósito lo sigue teniendo
apagado. `?jornada=1|0` y `?pomodoro=1|0` siguen valiendo.

La etiqueta junto al título se queda, y dice **Pre alpha** en vez de «Prueba»
(lo pidió Eduardo): ahora lo ve todo el mundo, y tiene que decir en qué punto
está.

Lo que cambia de la lista de borrado de la 0.7.101: en `js/04-misiones.js` ya
no hay línea en `moduloOn` ni rama `jornada` en `setModulo` ni filtro en
`renderModulos`; queda solo su fila de `MODULOS`.

### 0.7.102 · 11 sep 2026

**La Jornada se llama Pomodoro, sabe cuándo toca descansar y apunta cuánto
duermes.** Todo lo pidió Eduardo al probarla la misma noche.

**Dos clases de bloque.** Dormir con tramos de 25 minutos «no tiene mucho
sentido», y comer o ir en camino tampoco. Un bloque de descanso
(`b.descanso`: `dormir`, `comida`, `traslado`) no ofrece Iniciar: el centro
enseña cuánto le queda, con la arena en luciérnaga vaciándose a lo largo del
bloque, y queda un enlace de «Enfocar de todos modos» que vale solo para ese
bloque. Comer (2 a 3 PM) y Traslado (8 a 8:30 AM) llegan **sugeridos una vez**
—y solo donde caben— y se borran como cualquier otro. El `sueno: true` de la
0.7.101 se convierte solo en `descanso: "dormir"`.

**Dormir se apunta.** «Buenas noches, a dormir» guarda la hora
(`state.jornada.dormido`) y a partir de ahí el centro cuenta lo que llevas
durmiendo; «Buenos días» cierra la cuenta, la guarda en el registro
(`tipo: "sueno"`) y la fila de Dormir dice cuánto dormiste. Media hora antes
del bloque de dormir, un aviso — una vez por noche.

**Abandonar es un toque.** Pedía dos, y el rótulo «Otra vez para abandonar» ni
cabía: se partía en dos líneas. Ahora abandona a la primera y el aviso trae
**Deshacer**, que devuelve el tramo tal cual y en pausa.

**La píldora reacciona.** En pausa seguía menta, como si corriera: ahora va
coral en pausa, luciérnaga en descanso y menta en foco, con el estado en
negritas y de ese color. La arena del centro también se pone coral en pausa.

**Pomodoro, con un tomate.** Solo cambia lo que se VE. Por dentro sigue siendo
`jornada` —`state.jornada`, `state.ui.jornada`, `#view-jornada`, los
archivos— para no dejar huérfanos los datos de quien ya lo probaba;
`?pomodoro=1` vale igual que `?jornada=1`.

**Y en la computadora va centrado**, con el título alineado a la tarjeta: pegado
a la izquierda dejaba media ventana vacía.

La lista de borrado de la 0.7.101 sigue valiendo entera: todo lo nuevo vive en
los mismos archivos y bajo los mismos nombres.

### 0.7.101.1 · 11 sep 2026

**Jornada: la lista ya no se estira y el reloj de arena tiene tapas.** Las dos
las cazó Eduardo en la primera prueba. En la computadora cada bloque de «Hoy»
ocupaba todo el ancho que sobraba —una tira de 1.000 px con el nombre en una
punta y la duración en la otra—; ahora la columna llega a 560 px. Y las tapas y
los postes del reloj iban en `--card` y `--line`, casi el tono de la tarjeta:
a 56 px de alto el reloj parecía un vaso. Van en `--faint` con contorno
`--muted`, más gruesas. Todo en `css/jornada.css` y en el dibujo de
`js/09d-jornada.js`; la lista de borrado de la 0.7.101 no cambia.

### 0.7.101 · 11 sep 2026

**Jornada, en prueba: el día en una rueda de 24 horas con un reloj de arena en
el centro.** Lo pidió Eduardo el 10 de septiembre: un reloj de arena para la
técnica pomodoro que avisara del descanso y registrara lo hecho. El primer
boceto ponía un botón de «Enfocar» en cada misión y cada habilidad, y lo paró:
*«vas a saturar de botones la interfaz y va a ser contraproducente»*. Lo que se
imaginaba era un lugar para planear el día en un diagrama circular, con los
controles de otra app que había visto: una sola cosa grande y casi nada de
texto. Decidió tres cosas: un **módulo aparte** para probar la herramienta, la
**arena** en el centro y la rueda de **24 horas en formato de 12** (AM/PM).

**Apagada para todos.** Se enciende con `?jornada=1` y se apaga con
`?jornada=0` o desde Ajustes, cuya fila solo aparece a quien la encendió alguna
vez. Va en `state.ui.jornada` y no en `sessionStorage` porque se juzga USÁNDOLA
varios días, y así llega también a sus otros dispositivos.

**Qué toca de lo demás, y solo por las puertas que ya existían:**

  - una **misión** se cumple con `logMission` y únicamente si al acabar el
    tramo contestas que la terminaste;
  - una **habilidad** recibe XP con `addXp`, a la tarifa del registro manual
    (40 XP la hora, 17 por un tramo de 25) y con los mismos dos topes de medio
    día;
  - un **talento** o un **encargo** no guarda tiempo en ningún campo, así que
    si entrena una habilidad la practica esa, y si no, queda solo en el
    registro de la Jornada.

**El reloj mide con marcas de tiempo** (`state.jornada.run`), así que sobrevive
a cerrar la app y a recargar. Lo mueve un `setInterval` y no
`requestAnimationFrame`: en una pestaña de fondo no hay fotogramas y sin eso el
tramo no acababa ni sonaba. Con la pestaña de fondo avisa con el sistema si se
dio permiso (interruptor en el Ritmo); con la app **cerrada** no avisa nada,
porque eso pide avisos desde el servidor y queda para otra versión.

**La barra del teléfono pasa a seis círculos** y a 375 px no cabían: se
encogen a 40 px solo mientras la Jornada está encendida (`html.con-jornada`).

---- Qué borrar si la prueba no se queda (por NOMBRE, no por rango) ----

  - `js/09d-jornada.js` y `css/jornada.css`, enteros.
  - `index.html`: el `<link>` de `css/jornada.css`, la vista `#view-jornada`,
    el botón `#nav-jornada`, la ventana `#jornada-modal`, la píldora
    `#jornada-pildora` y el `<script>` de `09d-jornada.js`.
  - `sw.js`: las dos entradas de `ASSETS` y el `notificationclick`.
  - `js/04-misiones.js`: la fila `jornada` de `MODULOS`, su línea en
    `moduloOn`, la clase `con-jornada` de `aplicarModulos`, la rama `jornada`
    de `setModulo` y su filtro `prueba`, el filtro de `renderModulos`, y las
    entradas `jornada` de `VISTA_MODULO`, `NAV_VIEWS`, `ROTULO_PESTANA` y
    `VISTAS_ANCHAS`; en `showView`, `cerrarHojaJornada(true)` y
    `renderJornada()`; en `atrasApp`, la línea de `jornadaHojaAbierta`.
  - `js/01-base.js`: `#jornada-modal.show` de `CAPAS_QUE_TAPAN`.
  - `js/11-arranque.js`: las dos llamadas de la Jornada.
  - `css/estilos.css`: `--piso-reloj`.
  - `js/00b-textos-en.js`: el bloque «La Jornada (en prueba, 0.7.101)».
  - Los datos `state.jornada` y `state.ui.jornada` se quedan inertes: nadie
    los lee si no está el archivo.

### 0.7.100 · 9 sep 2026

**La racha, rehecha: una columna siempre y tres piezas.** Lo pidió Eduardo
después de dos roturas seguidas en esta misma tarjeta: *«¿valdrá la pena mejor
matar Racha a como la conocemos? Confinarla a usar una columna siempre y no
varias. Siento que decir tanta info no ayuda y solo provoca que la gente no
quiera leer los textos, entonces se vuelve inútil si nadie quiere prestar
atención a Resumen.»*

**Lo que se murió es la tarjeta, no la racha.** El número de días es la columna
vertebral de la app: es lo único que dice «llevas algo vivo». Lo que sobraba
era todo lo demás.

---- Siete cosas peleando por el mismo turno ----

Llegó a decir siete: el número, la fracción de la semana, la del mes, la frase
de hoy, la comparación con la semana pasada, el próximo hito y qué misiones la
sostenían. Ninguna estaba de más por sí sola; el problema es que las siete
pedían la misma atención y ninguna ganaba.

Y hay un dato que hace de esto algo más grande que una tarjeta: **la racha es
el 25 % del Resumen y es la primera**. Medido en el ejemplo a 375×812, los 509
px de la racha sobre 2 058 px de tarjetas. Si lo primero que ves es denso,
aprendes que esta pantalla se hojea, y a partir de ahí las otras siete tarjetas
no se leen por buenas que sean. **La racha no solo se lee a sí misma: decide si
el Resumen se lee.**

Quedan tres piezas, en este orden y por este motivo:

  1. la **cabecera** dice dónde estás —cuántos días llevas— y si hoy hace falta
     algo. Es lo único accionable;
  2. el **mes** es el dibujo, y es lo que hace volver a mirar. Dice por sí solo
     lo que decían las dos fracciones, sin que haya que leer un número;
  3. el **hito**, en un renglón, porque es lo único que empuja a volver HOY y no
     lo dice ninguna otra pieza de la app.

**Lo que se fue, y hay que decirlo:** la comparación con la semana pasada, que
duró de la 0.7.99 a la 0.7.100. La eligió el propio Eduardo dos días antes y no
estaba mal — pero con el mes de protagonista pasaba a ser la tercera forma de
decir lo mismo, y el mes lo dice mejor. Con «una columna y menos información»,
algo tiene que salir, y esa era la pieza que menos se pierde.

---- Una columna no es solo estética ----

Era **la única tarjeta del tablero cuyo alto no sale de su contenido** —salía de
una tabla de filas de cuadrícula, porque el dibujo del cielo es una ilustración
de alto fijo— y **la única con más de un reparto**: tres, elegidos por dos
umbrales en píxeles y tres consultas de contenedor. Las dos roturas de estos
días salieron exactamente de ahí.

Con un solo reparto se van `altoDeRacha`, los tres valores de `ALTO_RACHA`,
`RACHA_MES_GRANDE`, las dos consultas de contenedor del acomodo y siete clases
(`streak-grid`, `sg-izq`, `sg-der`, `sg-extra`, `sg-tendencia`, `sg-barra` y su
marca). Queda **un** número que mantener al día en vez de tres, y una sola
consulta que ya no reparte nada: solo decide si la casilla del mes mide 33 o 42.

**Y la racha ya no se estira.** Ni a lo ancho ni a lo alto, ni arrastrando ni
por un tablero guardado de antes: `dashSize` y `setWidgetSize` la fijan en una
columna. Antes se dejaba estirar y al soltar volvía de golpe a su sitio, que no
se lee como una regla sino como algo roto.

---- Lo medido ----

| | Antes | Ahora |
| --- | --- | --- |
| Teléfono (339 px de ancho) | 509 px | **412** |
| Computadora | 376 px (2 columnas) | **456** (1 columna) |
| El Resumen entero, en el teléfono | 2 393 px | **2 296** |

En la computadora la tarjeta crece 80 px, y es el precio de la columna única:
más estrecha, el mes ocupa más alto. A cambio deja libre una columna del
tablero para otra tarjeta, así que el Resumen no se alarga.

**El mes salía dos veces** al juntar los repartos: el título decía «Racha ·
septiembre 2026» y el calendario repetía «septiembre 2026» tres renglones más
abajo. Antes no chocaban porque cada reparto escondía uno con CSS — y esa clase
de arreglo es justo la que se fue con los repartos. Ahora el título dice «Racha»
a secas y el mes lo dice el calendario, que es donde etiqueta lo que hay que
leer.

Comprobado: el caso vacío (racha en cero, la llama deja de latir), el modo
claro, los dos anchos, cero desbordes de lado y la consola limpia.

### 0.7.99.3 · 9 sep 2026

**El Resumen se rompió con la 0.7.99, y la causa es una que ya estaba escrita.**
Eduardo lo vio en cuanto abrió: el rótulo «RACHA · SEPTIEMBRE 2026» salía
cortado por arriba, fuera de la tarjeta.

**El alto de esta tarjeta NO sale del contenido: sale de una tabla** —
`ALTO_RACHA`, en filas de la cuadrícula del tablero— porque el dibujo del cielo
es una imagen de tamaño fijo. La 0.7.99 le metió la comparación con la semana
pasada, unos 44 px, y no tocó la tabla. Como `.scene-body` centra en vertical,
esos 13 px de más se repartieron arriba y abajo y el rótulo se salió por el
techo. Medido: el rótulo caía a **-5 px** del borde de la tarjeta.

Es exactamente el fallo del que avisa el comentario de `ALTO_RACHA` desde la
0.7.56, leído del revés: allí sobraban 110 px y aquí faltaban 13. **Al cambiar
lo que hay dentro de la racha hay que volver a medir esa tabla, siempre.**

**Y se va «Qué la sostiene».** Lo pidió Eduardo, y los números le dan la razón:
listaba «Caminar 20 minutos · 4», «Beber agua · 4», «Practicar idioma · 2» —
que son las MISMAS misiones que la tarjeta de justo debajo enseña enteras, con
su aro y su progreso de hoy. Dos tarjetas pegadas contando lo mismo con
distinto formato no son dos datos: son uno repetido, y el segundo le quita
sitio al que sí importa.

Con eso fuera, la tarjeta ancha pasa a pedir 269 px donde recibía 376, así que
la tabla baja de cinco filas a **cuatro**. Medido en los tres repartos:

| | Ancho | Contenido | Alto | Cielo vacío |
| --- | --- | --- | --- | --- |
| Teléfono | 339 | 471 | 509 | 38 |
| De lado | 564 | 232 | 296 | 25 |
| Ancha | 944 | 269 | 296 | 25 |

Antes, la ancha tenía 105 px de cielo vacío y el rótulo fuera de la tarjeta.

Se borran también `sostienenLaRacha`, `RACHA_VENTANA`, sus siete reglas de CSS
y sus dos claves del diccionario: nada de eso lo lee ya nadie.

### 0.7.99.2 · 9 sep 2026

**El aviso de versión nueva se viste como el cuadro de reportar un fallo.** Lo
pidió Eduardo al verlo ya liso: «usa mejor el fondo y el borde que usas en la
ventana de bugs».

O sea `--sup-tarjeta` y el acento a PLENA fuerza, en vez de un tinte del acento
y un marco al 42 %. Y no es un cambio de gusto: los dos objetos son la misma
cosa dicha en dos sitios —algo en luciérnaga que aparece encima de lo que
estabas haciendo y espera a que decidas—, así que la app tiene una sola forma de
decirlo y no dos parecidas. De paso el marco se ve de verdad: un borde al 42 %
de un tono, puesto sobre un fondo de ese mismo tono, casi no existe.

Se lleva también el `border-image`, que es lo que hará que un mundo con marco
forjado se lo lleve aquí igual que en el cuadro. En la casa vale `none` y no
cambia nada hoy.

El `:hover` deja de subirle el marco —ya está arriba— y se queda con un velo del
acento sobre ese mismo suelo. El halo, el disco del icono, la entrada con rebote
y el barrido siguen igual.

**Medido** en los dos modos: el fondo del botón sale idéntico al de la ventana
de bugs —`#1d2530` de noche y `#f2f0f9` de día, leídos los dos del mismo DOM— y
el marco es `--fire` entero, a 12,2 y 6,01 sobre 1 contra la barra (una línea
pide 3). El rótulo, a 10,91 y 5,66. Sin desbordes. Cero errores de consola, cero
traducciones que falten, las cuatro combinaciones de humo limpias.

### 0.7.99.1 · 9 sep 2026

**Fuera el degradado del aviso de versión nueva.** «Se ve anticuado», y tiene
razón: un degradado vertical tenue sobre un botón es de otra época.

El botón se trajo cinco señas de la tarjeta de un premio (0.7.72.8) y una era el
degradado del acento cayendo desde arriba. Se va esa y se quedan las otras
cuatro, que son las que de verdad dicen «esto llegó»: el marco del acento, el
halo exterior, el disco del icono y el barrido que cruza una vez. El fondo se
queda liso en `--fire-soft`, que ya tiene sus dos caras. El de `:hover` también.

**El barrido se queda.** Es un degradado, sí, pero es un destello que cruza una
vez y no una capa pegada al fondo — la diferencia es justo la que hace que uno
se lea como un gesto y el otro como un tinte de los 2010.

**Medido** en los dos modos, en la barra lateral: `background-image` en `none`,
el fondo liso —el 13 % de luciérnaga de noche, `#eeebe1` de día—, y el marco al
42 %, el halo y el disco intactos. De día el halo sigue apagado, como manda la
regla de la casa. Cero errores de consola, cero traducciones que falten, las
cuatro combinaciones de humo limpias.

### 0.7.99 · 9 sep 2026

**Salir de un formulario guarda, la racha dice si vas bien, y los tipos de
encargo se ven de verdad.** Los siete puntos que dictó Eduardo mirando la
0.7.98 en su teléfono.

---- Salir de un formulario GUARDA ----

Palabras suyas: «cuando te sales de estar editando algún elemento sin el botón
guardar cambios necesito que sí los guardes, como el botón está hasta abajo
siento que se olvida». El diagnóstico detrás es más simple que el síntoma: la
flecha de arriba dice **«volver»**, no «cancelar», y nadie lee «volver» como
«tira lo que escribiste». La app prometía una cosa y hacía otra.

Ahora, en los cuatro formularios —habilidad, talento, misión y encargo—:

  · **sin nombre** → se sale sin guardar, porque no hay nada que guardar;
  · **con nombre** → se guarda, también al CREAR (lo eligió Eduardo: nunca
    perder lo escrito pesa más que un encargo empezado por error, que se borra
    en dos toques);
  · **con nombre y no se puede guardar** —falta elegir día en una misión
    semanal, o el plan no deja crear otra— se parte en dos: editando algo que
    ya existe se queda en el formulario, porque hay cambios de verdad que
    proteger y el aviso dice qué arreglar; creando algo nuevo se sale, porque
    quedarse encerrado en un formulario que no puede guardar es peor que no
    crear nada.

**Y el gesto de atrás del teléfono también.** `atrasApp` decía en su comentario
«lo mismo que haría la flecha de esta pantalla» y en los cuatro formularios eso
era falso justo donde más caro salía: la flecha conservaba y el gesto tiraba.
Dos salidas de la misma pantalla haciendo lo contrario es peor que ninguna.

Cómo se sabe si guardó, que es el detalle que hace esto fiable: se mira si la
pantalla del formulario **sigue siendo la activa**. Las cuatro funciones de
guardar navegan al terminar bien, así que seguir ahí ES el fallo. Se hizo así y
no devolviendo `true` para no tener que tocar los `return` sueltos que ya tiene
cada una — un `return` olvidado se vería como «a veces no guarda», que es el
peor fallo posible justo aquí.

**Lo que NO cubre, y conviene saberlo:** salir por los círculos de navegación de
abajo sigue sin guardar. Esos llaman a `showView` a pelo, y para que guarden hay
que separar el guardado de la navegación dentro de las cuatro funciones. Es un
cambio mayor y va aparte.

---- La racha: de marcador a respuesta ----

Eduardo: «sigue siendo inútil, dice mucho y a la vez no dice nada». Medida en un
teléfono de 375×812 antes de tocarla: **504 px**, de los que el calendario se
llevaba 252 y la única línea que pide algo —«Hoy todavía no cuenta»— 19.

El problema no era el tamaño. Las dos fracciones («4/7 esta semana», «12/30 en
septiembre»), el calendario y el número de la llama son **cuatro formas de
contar lo mismo** —cuántos días has registrado— y ninguna contesta la única
pregunta que uno se hace mirando una racha: *¿voy bien?* Una fracción sola no
puede contestarla porque no tiene contra qué medirse: 4 de 7 es bueno o malo
según lo que hicieras antes, y eso la app lo sabe.

Así que las dos fracciones se van y entra una comparación con la semana pasada,
con su barra y una marca de por dónde ibas entonces. **Se comparan los mismos
días, no la semana entera**: un miércoles, los 3 que llevas contra los 3
PRIMEROS de la semana pasada. Medir 3 corridos contra 7 completos diría que vas
peor todos los lunes, y sería mentira.

«La semana pasada llevabas más» y no «vas peor»: el dato es el mismo y el
reproche sobra. Ni coral ni amarillo — el coral destruye y el amarillo avisa de
algo delicado; esto es un dato de ayer, y la salida ya la da la frase de al
lado.

**El caso vacío tiene su propia salida:** si no hubo NADA antes de esta semana
no se compara, porque a quien acaba de empezar «la semana pasada llevabas 0» le
diría que va bien por no haber existido. Ahí sale el dato a secas.

**Y el mes deja de ser un mural.** Estirada a lo ancho de un teléfono cada
casilla salía de 40 px: cinco filas de eso son 214 y con las iniciales el mes se
llevaba 252 de los 504 de la tarjeta. Una casilla de un mes no es un botón, no
se toca: se mira. A 33 px el número se lee igual y devuelve 54, que es justo lo
que costó meter la comparación. La tarjeta queda en **509 px** — la misma de
antes, contando algo distinto.

Comprobados los cuatro estados con datos sintéticos: mejor, igual, detrás y sin
pasado.

---- Y los cinco arreglos de los tipos de encargo ----

**La silueta no se apreciaba en la lista.** Recortaba poco (punta al 78%,
esquinas al 28%) porque los porcentajes venían del mapa, y ahí hay cuatro
figuras juntas mientras que en la lista hay UNA: sin vecina contra la que
compararla, un recorte discreto se lee como un redondeo cualquiera. Ahora la
punta va al 66% y las esquinas al 36%, y el relleno sube del 13% al 26% — el
canto de una silueta se ve por su contraste con la tarjeta de detrás.

**El título se iba arriba con una sola línea.** El recorte a dos renglones
necesita `display:-webkit-box`, que no puede a la vez centrar contra el icono de
32 px. Con una envoltura, fuera se centra y dentro se recorta: un renglón queda
a la altura del icono y dos crecen hacia abajo.

**El botón de editar estaba en la esquina.** Habilidades y Talentos editan desde
el icono grande de la ficha; el encargo era el único de los tres que no, y
llevaba un lápiz suelto arriba a la derecha. Ahora el icono edita, con su
lapicito, y el de la esquina se va.

**Y ese icono lleva la silueta de su tipo**, como la pastilla de la lista y como
la figura del mapa: el mismo tipo dibujado igual en las tres pantallas donde
aparece. El recorte va en un `::before` y no en el botón, porque `clip-path`
recorta TODOS los descendientes y se llevaba el lapicito por delante — justo el
trozo que corta la punta de una Entrega.

**Los botones del tipo llevaban paloma, bandera, brújula y moneda**: iconos del
CONCEPTO. Eduardo los paró, y es más que estética — ese botón es el único sitio
donde se aprende qué figura vas a poner en el mapa, así que dibujar otra cosa
era enseñar el vocabulario equivocado justo donde se elige. Ahora son las cuatro
siluetas.

---- El fallo que costó la tarde ----

Un `*/` de más al ampliar un comentario del CSS partió el comentario en dos, y
el navegador se comió **la regla siguiente entera** al recuperarse: la silueta de
Entrega no salía y las otras tres sí. No hay error en consola y el archivo se ve
bien leyéndolo. Lo cazó medir `clip-path` con `getComputedStyle` en las cuatro
tarjetas y encontrar un `none` donde tocaba un polígono. Al ampliar un
comentario del CSS, contar las aperturas y los cierres antes de dar nada por
bueno.

Comprobado además: Talentos sale idéntico, ninguna de las cinco pantallas
desborda de lado, el modo claro no cambia nada, y la consola está limpia.

### 0.7.98.2 · 8 sep 2026

**En «Tu color» había un tono repetido, y no era mala suerte: le pasaba a todo
el mundo.** Lo vio Eduardo en su perfil —«el rosa está dos veces»—.

La fila son nueve círculos: el de siempre, más los ocho de `AVATAR_COLORES`. Y
el de siempre lo elige `avatarColor()`, que reparte **entre esos mismos ocho** y
ninguno más, así que uno de los ocho salía SIEMPRE duplicado. Lo que cambiaba de
una persona a otra era cuál: a Eduardo le tocó el rosa.

Ahora ese tono se quita de los de abajo. Quedan ocho círculos y ocho tonos
distintos, y el primero sigue siendo «el de siempre» —que es lo que permite
volver a como estabas después de probar un color, sin tener que adivinar cuál
era—.

**El caso que se rompía al arreglarlo:** quien tenga guardado ese mismo tono
como elegido —los dos pintan lo mismo, así que pasa— se quedaba con la fila sin
ninguna marca, porque el círculo que la llevaba es justo el que quitamos. El
primero se marca también en ese caso.

**Medido** con cuatro identificadores distintos, para que el de siempre cayera
en tonos distintos de la lista, y en los tres estados de cada uno —sin elegir,
con otro elegido, y con el suyo elegido—: ocho botones, ocho colores distintos,
exactamente uno marcado y un solo `aria-current` en los doce casos. Cero errores
de consola, cero traducciones que falten, las cuatro combinaciones de humo
limpias.

### 0.7.98.1 · 8 sep 2026

**La barra con luz donde hay ancho, el aro encendido en los cuadros emergentes,
y la lista de mundos deja de llevar dos marcos.**

**Las dos formas.** El aro de «te faltan 3 niveles» duró una versión. Eduardo lo
vio y pidió otra cosa: «usa la animación de barras que ya usas para Resumen, que
es llamativa y muy bonita, para aplicarla a los niveles de esos mensajes». Al
verla montada acotó dónde: **«la barra de los cuadros emergentes debe permanecer
circular, no horizontal».** Así que hay dos formas y las decide el SITIO, no el
gusto:

- donde hay ancho —la tarjeta apagada del tablero y la ficha de un ambiente que
  abre el nivel— va la BARRA, que es `.barra-viva`, la misma del próximo hito de
  la racha, con su punta encendida y su estela. Chica y sin candado en la
  tarjeta, que ya lleva uno arriba a la derecha;
- en el cuadro de un módulo cerrado se queda el ARO, con el candado dentro.

Ninguna de las dos dibuja nada nuevo: `barraDeNivelHTML()` y `aroDeNivelHTML()`
(`js/02b-expedicion.js`) montan piezas que ya existían.

**El aro ahora se llena y se enciende.** Se llena al abrirse el cuadro en vez de
aparecer ya puesto —lo dibuja `animRing()`, que ya existía, y lo lanza `askBase`
llamando a `playRings`: fuera de un modal eso lo hace la pantalla que dibuja el
aro, y un modal no tiene pantalla— y lleva el mismo halo que `.barra-viva` en lo
lleno, que era lo que le faltaba y lo preguntó él: «¿sí se ilumina el aro a como
te lo pedí?». El halo pide `overflow: visible` en el SVG y no es un detalle: el
trazo llega justo al borde, así que sin eso se recorta contra él y no se ve nada.

**Y de día no hay resplandor, en NINGUNA de las dos.** «En blanco se ve todo
gris»: de día el tono que se usa es el oscuro del color, así que el halo era
verde oscuro sangrando alrededor del verde y lo que se leía era una mancha. Se
apaga en el aro y también en `.barra-viva`, que se lo llevaba saltando desde que
existe —lo lleno y su punta— y era la misma mancha en las tarjetas del tablero.
Apagar el halo no apaga la barra: lo lleno, la punta, el llenado y la estela
siguen ahí. La regla de la casa ya estaba escrita en `CLAUDE.md` para los nodos
del árbol y los motivos; ahora está escrita con los tres sitios y con dónde se
apaga cada uno, porque decía «los nodos» y por eso nadie la aplicó a una barra.

En medio se probó llenar ese círculo de abajo arriba, como un frasco. Eduardo lo
paró —«se ve mal tu concepto»— y queda apuntado aquí para no volver a
intentarlo: el aro se llena dando la vuelta.

De paso arregla lo que Eduardo señaló de los ambientes: **el contador de nivel
se leía como el número del ambiente**. Dentro de un aro solo cabe un número, y
ese número era el nivel en el que vas; al lado de «Adobe» y de «Nivel 7» eso se
lee como cualquier cosa menos como «vas por el 1». Esa ficha tiene ancho, así que
le toca barra: `NIVEL 1` a la izquierda y `🔒 NIVEL 7` a la derecha.

El botón del cuadro **se queda en menta** aunque el marco sea amarillo, y lo
confirmó él: el marco avisa, el botón solo cierra.

**Los dos marcos.** En la lista de mundos, el que llevas puesto tenía borde
menta con anillo de sombra y el que estás mirando tiene su contorno. Con eso se
veían dos marcos a la vez, y sobre el puesto los dos encima del mismo renglón.
«Debe de tener siempre 1 y solo el que está seleccionado con mouse, no aplicado,
porque para aplicado ya tiene una palomita a la derecha.» Fuera `.mun-m.on`: la
palomita de la derecha es la marca de lo puesto, y es la única que no se mueve
al pasear por la lista. Los ambientes ya funcionaban así.

**Medido.** Los rótulos de la barra a 5,29 sobre 1 de noche y 6,15 de día; lo
lleno contra el carril, 7,67 y 4,51 —una línea pide 3—. Los halos, leídos uno a
uno: de noche los tres puestos, de día los tres en `none` y los rellenos
intactos. El aro del cuadro con su candado centrado al píxel, el trazo en menta;
y
el aro ANIMANDO de verdad, no clavado: a los 250 ms el valor calculado iba por
23,98 camino de los 30,8 del destino, que es la comprobación que pide CLAUDE.md
para no confundir una transición congelada con un CSS que no llega. El cuadro
entero cabe a 360×480. Un marco en la lista de mundos y en el renglón correcto,
antes y después de mirar otro. Cero errores de consola, cero traducciones que
falten, las cuatro combinaciones de humo limpias.

### 0.7.98 · 8 sep 2026

**Un encargo ya no es siempre lo mismo: tiene tipo, y el tipo se ve.** Deja de
ser la prueba `?nodos=variedad` y se queda encendido para todo el mundo, que es
lo que pidió Eduardo después de verlo.

**Los cuatro tipos.** Tarea (la caja de siempre), Entrega (con la punta a la
derecha, por donde sale del proyecto), Decisión (las cuatro esquinas cortadas,
la silueta de «alto, aquí se decide») y Gasto (el círculo pequeño). Las figuras
no son las de Talentos a propósito: el rombo y el hexágono ya significan «meta»
e «hito» allí, y dos mapas hechos de las mismas piezas dejarían de saberse cuál
es cuál. Las tres primeras son la MISMA caja con la silueta recortada de otra
forma —mismo ancho, mismo alto, mismo radio—, así que el acomodo del mapa no se
mueve ni un píxel.

**`tarea` es lo que ya había**, y esa es toda la migración: quien no tenga tipo
es una tarea, y una tarea se dibuja exactamente como antes.

**La barra de avance, y dónde acabó.** Iba DENTRO de la caja, pegada al borde de
abajo. Eduardo la paró mirándola: dentro compite con el icono y con las dos
chapas, y tres píxeles de raya sobre un relleno del 12% se leen peor que sueltos
sobre el suelo del lienzo. Ahora va fuera, encima del nombre, y de 40 px pasa a
62 —el ancho de la figura, así que la subraya—.

**Se cuelga del NOMBRE y no del borde de la figura, y eso no es un capricho:**
lo obvio era colgarla del borde de abajo, y con la rama **de pie** ahí debajo es
justo donde vive el disco **Y/O**. El nombre, en cambio, ya se coloca esquivando
a los hermanos, al disco y a los cabos de otra rama (ver `sitioDelRotulo`), así
que ponerse seis píxeles encima de él hereda esa decisión entera y gratis: de
pie, cuando el nombre se va a un costado, la barra se va con él. Medido con la
rama girada y dos requisitos: barra a la derecha, disco abajo a la izquierda,
cero solape.

Y el ancho es FIJO. Si cada barra midiera lo que mide su propio nombre, dos
encargos con el mismo avance saldrían con rayas de distinto largo y no habría
nada que comparar de un vistazo, que es lo único para lo que existe.

**La chapa de salud.** «Estancado» y «Enfriándose» se calculaban desde que
Proyectos existe y solo salían en la tarjeta de la lista; el mapa es donde se
decide qué tocar hoy, así que era justo la pantalla a la que le faltaban. Solo
esos dos avisos —«Con ritmo» y «Casi listo» son la mayoría, y una chapa en todos
no distingue nada— y solo en los encargos vivos.

**Y la lista, que es la pregunta que hizo Eduardo:** si el tipo solo se ve en el
mapa, es una propiedad que existe en una de las dos pantallas, y la lista es
donde más gente vive porque al mapa se entra a propósito. Así que en la lista
**la misma silueta recorta la pastilla del icono**, con el nombre del tipo
debajo. La silueta sola no basta la primera vez —nadie nace sabiendo qué es una
esquina cortada— y el nombre solo sería una etiqueta que no enseña el mapa; con
las dos, el tipo se aprende una vez y se lee en los dos sitios. También sale en
la ficha, junto a la rama.

**Una tarea no lleva ni recorte ni nombre**, y es la misma regla que la chapa de
salud: marcar el caso mayoritario no distingue a nadie, y además dejaría la
lista distinta para quien nunca ha elegido un tipo. Comprobado: con los tipos
sin usar, la tarjeta sale carácter por carácter como antes.

**La rama entra ajustada** al abrirla a pantalla completa, y no al 100%: un
proyecto de cuatro encargos ocupaba el 14% de la pantalla y eso se ve como sitio
vacío, no como un mapa. Solo la primera vez de esa rama —después manda el zoom
que eligió el usuario— y solo si el ajuste ACERCA: encogiendo no ayuda, porque
por debajo del 65% el nivel de detalle se lleva los nombres.

**Lo que se comprobó antes de subirlo.** Que **Talentos no cambia**: el árbol
sale idéntico con y sin los tipos —mismo tamaño de dibujo, mismo `viewBox`,
carácter por carácter—. Que ninguna barra se corta contra el borde del lienzo,
de pie ni tumbado. Y las holguras de la barra: 6 px por arriba y 6 por abajo en
los tres nodos con etapas, exacto.

**Dos cosas que la prueba tapaba y salieron al quitarla.** Los cuatro tipos **no
estaban traducidos al inglés** —la sesión que los construyó se saltó el
diccionario, y como la prueba nunca se encendía nadie lo vio—; ya están, con
«Rama de Proyectos», que llevaba en español desde siempre. Y el panel del tipo
nacía con `display:none` en `index.html` porque quien lo enseñaba era
`openProjectForm` al ver la prueba encendida: al quitar esa línea había que
quitar TAMBIÉN el `display:none`, o el panel se quedaba escondido para siempre y
nadie podría elegir tipo. Es la trampa de siempre al retirar una prueba —la
condición se quita en un sitio y el estado inicial se queda en otro—.

Borrado por nombre y no por rango: el bloque `try` de `?nodos`, el div
`#rotulo-nodos` con su comentario, y `html.nodos-variedad` en las cuatro reglas
del rótulo. Las reglas del rótulo se quedan, emparejadas con `?informes=demo`,
que es la única prueba con enlace que sigue viva. Contadas las llaves de
`css/estilos.css`: 2 304 → 2 307, que son exactamente las tres siluetas nuevas
de la lista y nada más.


### 0.7.97.6 · 7 sep 2026

**El ＋ sale del carril a su esquina, y se va la prueba de la app compacta.**
Las dos las pidió Eduardo mirándolo en su teléfono.

**El ＋ estaba en el carril y era la misma pieza girada** —de pie va al final de
la fila, así que tumbado al final de la columna—. Sobre el papel es coherente;
en un teléfono de verdad no. Los cinco círculos son 252 px, y con el hueco y los
58 del ＋ la tira se iba a **322 de los 360** que tiene tumbado un teléfono
normal quitándole la muesca: la tira ocupaba la pantalla de arriba abajo y el
primer círculo se subía a tocar la barra de estado.

Ahora el ＋ va a la esquina de abajo a la derecha y el carril se queda en 252 px.
Medido a 854×384: **66 px libres arriba y abajo**, contra los 27 de antes. Y de
paso queda mejor de lo que estaba, que es lo que hace buena la corrección: con
las dos manos sujetando el teléfono, esa esquina es el pulgar que queda libre, y
navegar y crear dejan de compartir sitio.

**Y el texto de arriba.** Era el rótulo de la prueba de la app compacta, que se
le había quedado encendido: en el teléfono tumbado salía cortado —«Es…endo la
app compacta»— y encima del carril. Él lo llamó «un texto residual», que es
justo el problema: **ya no lo reconocía como una prueba suya**.

Así que la prueba se va entera. Medida en la 0.7.96, compraba un **8%** de
recorrido y el peso de verdad estaba en otra parte —la tarjeta de la racha, 504
px de los 812—; no daba para cargar con un rótulo permanente. Es el mismo error
que la 0.7.97.5: un interruptor que hay que *habitar* no cabe en
`sessionStorage`, y este llevaba días pegado en su teléfono sin que él supiera
por qué.

**Borrado por nombre, y comprobado que el corte fue limpio:** desaparecen 13
reglas, las 13 `html.compacto`, más el bloque de su rótulo; entra una,
`.thumb-cluster .c-main`. La cuenta de reglas del archivo va de 2.191 a 2.178,
que cuadra exactamente. Esa comprobación no es celo: la primera vez que se quitó
una prueba en este proyecto se cortó de «aquí» a «allá» y se llevó por delante
cuatro bloques que no tenían nada que ver.

Quedan tres pruebas con enlace vivas —`?informes`, `?nodos` y `?apariencia`— y
dos rótulos.

Comprobado: tumbado el carril respira y el ＋ está en su esquina sin encimarse;
de pie no cambia una sola medida —el cluster sigue siendo una fila abajo con el
＋ en su sitio de siempre, `position: static`— y en la computadora la barra
lateral sigue igual.

### 0.7.97.5 · 7 sep 2026

**El teléfono tumbado deja de ser una prueba: los botones van al canto y ya
está.** Fuera el `?horizontal=1`, el rótulo y la clase.

Eduardo revisó en su teléfono y los botones seguían abajo. No era un fallo del
reparto —comprobado a 844×390 y a 390×844, funciona—: **era que el interruptor
no estaba puesto.** Y ahí estaba el error de fondo, que es mío.

`sessionStorage` muere al cerrar la pestaña. Eso es exactamente lo que se quiere
de una prueba con enlace —que no se quede pegada como si fuera un ajuste— pero
convierte en imposible lo que él necesitaba: **vivir con ello unos días para
juzgarlo**. Cada pestaña nueva lo perdía, y la app instalada en la pantalla de
inicio es otro contexto, así que ahí no llegaba nunca.

**Y la prueba ya no tenía nada que probar.** El interruptor estaba para decidir
entre el reparto grande —dos columnas, las pantallas de dentro empaquetadas, el
mapa a sangre— y no hacer nada. Eso se decidió en la 0.7.94.1, y lo que quedó es
esto: el cluster del pulgar girado un cuarto de vuelta contra el canto
izquierdo, y **nada más se mueve**. Dejar la decisión de Eduardo detrás de un
interruptor frágil es fricción sin nada a cambio.

**La regla que sale de aquí, y vale para la próxima prueba con enlace:** una
prueba de las que se miran y se deciden en un rato vive bien en
`sessionStorage`; una que hay que *habitar* —algo que se juzga usando la app
varios días— no, porque el interruptor se apaga solo y lo que se concluye es que
la función no existe. Si se necesita habitarla, o se publica encendida o el
interruptor tiene que sobrevivir a cerrar la pestaña.

Comprobado sin ningún parámetro y con la sesión limpia: a 844×390 el carril sale
a la izquierda (15–59), el ＋ debajo sin encimarse, el contenido empieza en 155 y
no hay rótulo. De pie (390×844) no cambia una sola medida —el cluster sigue
siendo una fila abajo, la columna sigue topada en 560 y con relleno 26/18— y en
la computadora la consulta ni se cumple.

Lo que se quitó **por nombre y no por rango**: el bloque `html.horizontal` de
`css/estilos.css` (sus reglas se quedan, sin la clase), el bloque
`#rotulo-horizontal`, la lectura de `?horizontal` del script de arriba de
`index.html` y su `<div>`. Queda cero rastro de la palabra en `index.html`.

### 0.7.97.4 · 7 sep 2026

**El esqueleto deja de inventarse la forma y la copia de lo que va a llegar.**

Eduardo lo probó y lo cazó a la primera: «me salieron 3 rectángulos en lista muy
pequeños en Resumen y siento que no se ve bien». Tenía razón por un factor de
tres —las tarjetas del Resumen miden 504, 395, 130 y 203 px, y yo había puesto
bloques fijos de 56 a 190— pero el problema de fondo era peor que las cifras:
**inventar la forma la condena a envejecer.** El día que se añada una tarjeta o
que alguien acomode su tablero, el hueco deja de parecerse a lo que llega.

**Ahora la app se mira a sí misma.** Después de cada pintado apunta las alturas
reales de las tarjetas de esa pantalla, y el esqueleto las repite. Medido
después, el esqueleto del Resumen sale `504, 395, 130, 171, 203` contra un
contenido de `504, 395, 130, 171, 203` — el mismo hueco, tarjeta por tarjeta. Y
lo mismo en las otras cuatro. Se parece por construcción y sigue pareciéndose
cuando la pantalla cambie, sin que nadie tenga que volver aquí.

Como el esqueleto solo sale cuando esa pantalla YA se pintó lenta una vez, la
medida siempre existe cuando hace falta; la lista de alturas escrita a mano es
solo para la primera vez de todas.

Se recorta a seis bloques y a metro y medio de pantalla: dibujar tres mil
píxeles de hueco no ayuda a nadie.

**Y el fallo que explica lo que él vio.** Los bloques iban dentro de un `<div
class="esq">`, y `#summary-content` **es la rejilla del tablero** (`.dash`). Ese
envoltorio caía como UNA celda de la rejilla, así que el esqueleto entero del
Resumen era una sola tarjeta con tres rayitas apiladas dentro — literalmente
«3 rectángulos en lista muy pequeños». Ahora los bloques van como hijos directos
del contenedor, sin envoltorio, y así adoptan la disposición que ese contenedor
ya tenga: en el Resumen caen como caen las tarjetas, y en las demás se apilan.

### 0.7.97.3 · 7 sep 2026

**El cuadro de un módulo cerrado, rehecho entero: el candado se mete dentro del
aro, el título dice para qué faltan esos niveles, y «tu expedición» es el enlace
que lleva allí.** Punto por punto, de Eduardo.

Y antes que nada, el malentendido que lo motivó: **el aro y el nivel nunca iban
en el botón del menú.** Allí se queda solo el candado, como estaba. Todo esto es
del cuadro que se despliega al tocarlo.

| | Antes | Ahora |
| --- | --- | --- |
| Arriba | Un candado en su disco | Nada: el candado bajó al aro |
| El aro | El número del nivel dentro | **El candado** dentro |
| Título | «Te faltan 3 niveles» | **«Te faltan 3 niveles más para desbloquearlo»** |
| Debajo del aro | «Vas en el nivel 0» | Se va |
| La frase | «Talentos se abre en el nivel 3 de expedición.» | «El módulo de Talentos se desbloquea en el nivel 3 de **tu expedición**», y eso último lleva allí de un clic |
| Cómo sube | «…cumplir una misión, practicar una habilidad y volver mañana» | «…cumple misiones, practica habilidades y vuelve mañana para adquirir experiencia de cada una de ellas» |
| Botones | «Entendido» y «Ver Mi expedición» | Solo **«Entendido»** |
| El marco | Menta | **Luciérnaga**, como el de reportar un fallo |

Cuatro cosas que van juntas y no son gratuitas:

- **El candado dentro del aro, y no un segundo candado arriba.** El mismo dibujo
  dos veces en la misma tarjeta no dice más, dice menos. Como el aro se usa
  también en la tarjeta del tablero —donde el candado ya está a la derecha y
  dentro va el número—, `aroDeNivelHTML` acepta ahora qué poner en el centro.
- **El enlace va DENTRO de la frase y no en un botón aparte.** Un cuadro con dos
  botones grandes obliga a elegir entre dos salidas cuando solo hay una acción;
  y así el nombre de la pantalla es el propio enlace, que es como se llega a
  ella. Cierra el cuadro antes de navegar: sin eso, la ventana se quedaría
  encima de la pantalla a la que acaba de llevar.
- **El tono es luciérnaga y no menta.** Es el de «esto tiene un coste que quizá
  no ves», el mismo del cuadro de reportar un fallo; menta es lo que se gana, y
  aquí lo que hay es algo que todavía no llega. El botón se queda en menta
  maciza porque ya hay precedente exacto: el cuadro dorado de «Gracias por
  avisarme» cierra igual.
- **Y `vas` desaparece del ayudante**, no solo de la pantalla. Donde va el aro,
  el aro ya dice dónde estás; un rótulo repitiéndolo era la línea que sobraba.

Medido en cuatro combinaciones —teléfono en los dos modos, escritorio y una
pantalla de 480 px de alto—: el marco y el título en luciérnaga (`#f5d76e` de
noche, `#755c05` de día, que es la versión de escribir), sin icono arriba,
candado dentro del aro y ningún número, el enlace en menta (`#5fe0b0` y
`#007046`), un solo botón, el cuadro entero dentro de la pantalla incluso a 480
px, y al pulsar «tu expedición» el cuadro se cierra y la app queda en Mi
expedición. Cero frases sin traducir.

### 0.7.97.2 · 7 sep 2026

**Sí hay pantallas esqueleto, y aparecen solo cuando de verdad tarda.**

En la 0.7.96 quedó escrito que se descartaban porque ya no había espera que
tapar. Eduardo lo corrigió, y su encuadre era mejor que el mío:

> «En poca red o en dispositivos de gama más baja sí puede llegar a
> necesitarse, tal vez ahorita no te lo parezca, pero me da pendiente para esos
> casos. No quiero pantallas de carga forzadas, en eso sí te apoyo, pero para
> los casos más extraordinarios no vendría mal tener un feedback de esqueleto
> como apoyo a "sí, sí está cargando" y no que se interprete como "esta app no
> funciona".»

Yo había medido en una computadora y en un teléfono bueno, y de ahí concluí que
no hacía falta. Lo que no medí —ni podía— es el teléfono de gama baja con mala
red de otra persona. La respuesta correcta no era ponerlo ni quitarlo: era
**condicionarlo**.

---

**La app se cronometra a sí misma.** Cada vez que pinta una pantalla apunta lo
que le costó, y la próxima vez que se entre ahí decide con ese número: si la
última vez pasó de **180 ms**, esta vez enseña el esqueleto y aplaza el pintado
un fotograma para que se llegue a ver. No hay lista de dispositivos lentos ni
olfato; hay una medición del aparato que lo está corriendo. En un teléfono
rápido esa rama no se ejecuta nunca, y está comprobado: sin parámetro, en esta
máquina, los costes medidos son de 18 a 57 ms y el esqueleto no aparece jamás.

Y **se recalibra sola**: el coste se vuelve a apuntar en cada pintado, así que
una pantalla que dejó de ser lenta deja de enseñarlo.

180 ms porque por debajo de eso el esqueleto sería un parpadeo, y un parpadeo se
lee peor que no poner nada.

**Solo las cinco pantallas de lista** —Resumen, Misiones, Habilidades, Talentos
y Proyectos—. Son a las que se llega navegando, y las únicas donde aplazar el
pintado un fotograma no se lo pisa a nadie: cuando se aplaza, todo lo demás de
`showView` ya pasó —la vista activa, el botón encendido, el ancho, el ＋ y el
rótulo de la pestaña—, así que lo único que llega tarde es el contenido, que es
justo lo que el esqueleto está ocupando. Las fichas y los formularios quedan
fuera a propósito: a esos se llega desde código que a veces pinta antes y
muestra después (`renderDetail(); showView("detail")`).

**Cada pantalla tiene su forma** —cuatro bloques en Resumen, cinco filas en
Habilidades, dos lienzos altos en Talentos—, y eso es lo que separa un esqueleto
de una mancha gris: si el hueco no se parece a lo que va a llegar, el salto al
aparecer el contenido es peor que no haber puesto nada.

---

**El fallo que encontró la propia prueba, y que no era del entorno.** La primera
versión aplazaba el pintado con dos vueltas de `requestAnimationFrame`. El
esqueleto salía y **el contenido no llegaba nunca**. Aquí se descubrió porque el
panel donde se prueba esto no compone fotogramas —la trampa de siempre, ver
CLAUDE.md— pero el fallo es real y muerde en producción: **en una pestaña de
fondo el navegador para `requestAnimationFrame` en seco**, así que si alguien
toca un módulo y se cambia de app en el mismo gesto, la pantalla se quedaría con
el esqueleto puesto para siempre.

Ahora hay dos caminos al mismo sitio y una bandera que garantiza que se pinte
una sola vez, gane quien gane: los dos `requestAnimationFrame` y un
`setTimeout` de 120 ms de red. En condiciones normales gana el primero.

**Y otro de mi propia prueba:** `esqForzado()` releía la dirección en cada
llamada, así que con `?esqueleto=0` escrito arriba el parámetro se volvía
imborrable y tapaba la decisión automática. Ahora se resuelve una vez y se
recuerda, como el resto de las pruebas con enlace.

---

**Para verlo sin tener un teléfono lento a mano:** `?esqueleto=1` lo fuerza
siempre y `?esqueleto=0` lo apaga del todo. Sin parámetro manda la medición, que
es como funciona de verdad. Este no es una prueba con enlace de las que se
borran: el mecanismo se queda, y los dos parámetros son la única forma de
mirarlo desde un aparato que no lo dispara.

### 0.7.97.1 · 7 sep 2026

**«Nivel 2 de 3» decía otra cosa de la que parecía, y el candado del menú
llevaba un disco detrás que no hacía falta.** Las dos las vio Eduardo.

**El rótulo se parte en dos, porque eran dos frases distintas metidas en una.**
En la tarjeta del tablero, «Nivel 2 de 3» va SOLO —sin ninguna frase alrededor
que lo sitúe— y ahí se lee como «este módulo ES el nivel 2 de 3», que no
significa nada. Ahora esa tarjeta dice **«Se desbloquea en el nivel 3»**, que es
lo que hay que saber, y el rótulo de debajo del aro —que sí va acompañado de la
explicación— dice **«Vas en el nivel 2»**, que es justo lo que el aro dibuja.

Y de paso el cuadro dejó de decirlo dos veces: la frase era «Talentos se abre en
el nivel 3 de expedición **y vas en el 2**» con el «vas en el 2» ya escrito
encima, debajo del aro. Se queda en la primera mitad.

**El candado del menú va sin disco.** Llevaba fondo y borde propios, como una
chapa colgada del botón; Eduardo lo quitó y tiene razón: el candado ya se
entiende solo, y una segunda pastilla dentro de un botón que YA es una pastilla
solo añade un borde que no dice nada.

Al quitarlo hay que meterlo DENTRO del botón, y esa parte no es opcional:
colgaba del canto en `-2px` apoyado en su propio fondo, y sin fondo se habría
quedado medio encima de lo que pase por debajo de la barra —que flota sobre el
contenido de la página—, donde un trazo de 9 px no se lee. Dentro, el fondo del
propio botón hace de suelo.

Medido en las seis combinaciones —vertical, horizontal y escritorio, en los dos
modos—: **5,49 de noche y 5,71 de día** en el teléfono. El único que baja es la
barra lateral en modo claro, donde el botón es transparente y el candado se
apoya en la página: **3,02**, que pasa el 3 que pide una línea pero sin margen.
Ahí lo que se refuerza es el GROSOR y no el tono, que es lo que de verdad se lee
a ese contraste: el dibujo pasa de 9 a 12 px, que en esa fila caben de sobra.

### 0.7.97 · 7 sep 2026

**Los dos módulos que llegan por el camino dejan de ser un hueco: se ven
venir en el tablero, se presentan al entrar, y el candado enseña con un aro
cuánto falta y qué te espera dentro.**

Cinco cosas, y **las tres primeras son deudas que dejó la 0.7.93**. El bloqueo
por nivel se aplicó en el menú, en el tablero y en el tutorial, y quedaron tres
sitios hablando de módulos que ya no están el primer día.

**El tutorial prometía cuatro secciones y explicaba dos.** Es la peor de las
tres. Su primera tarjeta decía literalmente «Son cuatro secciones. Te cuento en
un minuto qué hace cada una» y, medido en una cuenta nueva, enseñaba la portada,
Misiones, Habilidades y el cierre. Y como `tutorialVisto` se marca al terminar y
no se vuelve a mirar, **quien lo veía el primer día no aprendía nunca qué es un
talento ni un encargo**: los módulos llegaban sin que nadie los presentara, que
es justo lo contrario de lo que la escalera pretendía. La tarjeta de cierre
tenía el mismo problema —hablaba de «un talento logrado o una etapa de
proyecto»— y las dos frases se arreglan igual: **se cuentan, no se escriben.**
Es la misma manía que el «Pregunta N de M» de la bienvenida y por el mismo
motivo — un número a mano en una frase es un número que un día deja de ser
verdad sin que nada avise. La portada dice además que las demás se abren solas,
que es lo que convierte una app pequeña en una app que crece.

**Y el módulo se presenta al ENTRAR en él, no al desbloquearlo.** Lo pidió
Eduardo así y es lo correcto: el momento en que se abre ya está ocupado por la
celebración —el nivel, la constelación, la tarjeta del premio— y meter ahí una
explicación de cuatro renglones es hablarle a alguien que está mirando fuegos
artificiales. Al entrar, en cambio, la pantalla ya está detrás de la tarjeta y
lo que se explica se ve. Reutiliza el tutorial entero —su marco, su tecla de
Escape— con una variable, `tutoSuelto`, en vez de una ventana propia que se le
parezca; sin puntos, sin «Atrás» y con «Entendido» en vez de «Empezar», que es
lo que se le dice a alguien que ya está dentro.

Tres guardas que hacían falta y se vieron probando: **no sale dentro del
ejemplo** —ahí los talentos son de mentira, la marca se tira al salir y volvería
a salir en la app de verdad—, **no sale encima de la celebración ni de un
cuadro**, y **no le sale a quien ya usaba la app**: la marca se siembra en
`migrar` mirando si el módulo tiene algo dentro, igual que se sembró
`bienvenida: "previa"` en su día. Comprobado con un perfil que carga del disco
con talentos y un proyecto: llega con los dos ya presentados y no se le
interrumpe nada.

**El informe ofrecía pestañas de módulos cerrados.** En el nivel 2, con los dos
con candado, pintaba las cinco: `Todo · Misiones · Habilidades · Talentos ·
Proyectos`. Y tocarlas sacaba el cuadro de Pro, **prometiendo por dinero algo
que el dinero no abre.** Ahora llevan el candado que ya usaban las de plan, y el
orden de las dos puertas se respeta también aquí: primero el nivel, que se gana.

**Las tarjetas del tablero se quedan puestas, y esto CAMBIA lo que hacía la
0.7.93.** Allí desaparecían, con el argumento de que el candado va en el menú y
repetirlo llenaría el Resumen de puertas cerradas. Eduardo lo paró con el
argumento bueno: **un tablero al que le faltan tres huecos no enseña que vienen
tres cosas, enseña un tablero pequeño.** Ahora la tarjeta se queda apagada, con
borde discontinuo —dice «aquí va a haber algo» en vez de «aquí hay algo
apagado»—, el dibujo del módulo, el aro y el nivel al que se abre. Se toca y
abre el mismo cuadro que el candado del menú.

Y una que solo se vio midiendo: **Talentos salía DOS VECES**. Del árbol cuelgan
dos tarjetas del tablero —«Invertido» y «Listos para empezar»— así que el
Resumen del primer día enseñaba «Talentos · Nivel 2 de 3» dos veces seguidas
diciendo lo mismo. Una por módulo, la primera en el orden que tenga puesto cada
quien.

**Y dos deudas más, que también eran mías.**

**`tiempo` y `flaqueza` se guardaban y no las leía ninguna pantalla.** Las dos
respuestas nuevas de la bienvenida eran ajustes sin sitio donde verlos ni
cambiarlos, cuando sus vecinas —género, idioma, moneda, exigencia— sí lo tienen:
alguien que contestó «diez minutos al día» en enero y ahora tiene una hora no
tenía por dónde decirlo. Es exactamente lo que este documento prohíbe en «Qué NO
hacer». Van a Mi perfil, reutilizando `obOpciones` y las mismas tablas de la
bienvenida, así que el día que se añada una forma aparece en los dos sitios. La
de la flaqueza lleva una fila más que allí —«Ninguna en particular»— porque en
la bienvenida se salta con el botón de Siguiente y aquí no hay ninguno que
saltar. **Cambiarlas no toca nada de lo ya creado**, y aquí eso no necesita el
botón de «aplicarlo también a lo que ya tengo» que sí lleva la exigencia:
rehacer lo que estos dos deciden sería reescribirle los talentos a alguien, no
ajustar un número.

**El candado dice ahora qué te espera dentro, y lo enseña con un aro.** Los dos
los pidió Eduardo. Si la bienvenida dejó siembra apuntada, el cuadro nombra las
ramas que hay al otro lado —«Al llegar te esperan tus ramas de Salud y Dinero»—,
que es lo que convierte una puerta cerrada en algo que se anticipa. Y el número
suelto pasa a ser un aro con el nivel dentro.

Tres detalles del aro:

- **Mide el camino ENTERO hasta el objetivo, no lo que llevas del nivel de
  ahora.** Son dos cosas distintas y aquí solo sirve la primera: a quien va por
  el 2 camino del 3, el aro del nivel en curso puede estar al 5% y parecer que
  no ha empezado, cuando del camino lleva casi la mitad.
- **Se cuenta en puntos y no en niveles enteros**, por lo mismo: con niveles
  daría saltos de un tercio y estaría parado casi siempre. La cuenta sale de
  `expCosto()`, la misma curva que decide el nivel, así que no hay dos verdades.
- **Y es `ring()`, el que ya existía** — el mismo que dibuja la insignia de la
  expedición y los aros de las habilidades. No hay uno nuevo a propósito: en
  esta app ya se cazó una vez un dibujo duplicado que acabó desincronizado.

En el escaparate de apariencias el aro sale **solo en el candado de NIVEL**. Un
plan no tiene camino que dibujar, y un aro al lado de «Con Norata Pro» sugiere
que pagando se avanza en algo.

**De paso, el diccionario del inglés tenía cinco claves repetidas** —dos de la
0.7.93 y tres de antes—. Una clave repetida en el mismo objeto se resuelve sola
en silencio (gana la última), así que el día que alguien cambie una de las dos,
la otra se queda y nadie se entera. Se quedó la primera de cada una; en la única
donde las dos decían cosas distintas, «you're at level 2» en vez de «you're on».

**Cómo se comprobó.** Midiendo el DOM en Chromium a 390×844 y en los dos modos:
el tutorial contando dos módulos y luego tres, la tarjeta suelta al entrar a
Talentos y que NO se repite al volver a entrar, un perfil cargado del disco con
talentos que no recibe ninguna, las pestañas del informe con su motivo escrito
en el `aria-label`, las tarjetas cerradas del tablero (una por módulo, con aro e
icono), los dos paneles nuevos de Ajustes guardando, cero frases sin traducir y
las cuatro combinaciones de tamaño y modo sin errores ni desbordes.

**Sobre el número.** Esto empezó siendo la 0.7.95.1 y sale como 0.7.97: mientras
se hacía, otra sesión publicó la 0.7.95 y la 0.7.96. La segunda toca de cerca —
mete una caché en `expDesglose()` para bajar el Resumen de 685 ms a 20— y se
revisó antes de dar esto por bueno: su llave cuelga de `save()` y de la
identidad de `state`, así que todo lo que aquí pregunta por el nivel lo ve al
día, y de paso abarata los aros nuevos, que piden el nivel una vez por tarjeta.

### 0.7.96 · 7 sep 2026

**Entrar al Resumen pasa de 685 ms a 20.** Y las demás pantallas con él.

Eduardo lo describió así: «he sentido más lento de lo usual pasar entre
módulos, y sobre todo entrar a Resumen suele demorar entre 1-2 seg mientras no
pasa nada». Medido en una computadora, tenía razón por partida doble.

| Pantalla | Antes | Ahora |
| --- | --- | --- |
| Resumen | 685 ms | **20** |
| Misiones | 161 | **15** |
| Talentos | 86 | **22** |
| Proyectos | 5 | 4 |
| Habilidades | 6 | 4 |

En un teléfono de gama media eso son los uno o dos segundos que sentía, porque
todo esto es JavaScript puro y ahí va tres o cuatro veces más lento.

---

**Nada de esto era una cuenta lenta. Eran cuentas REPETIDAS**, y salieron una
detrás de otra tirando del hilo con el cronómetro.

**Primera: `nivelExpedicion()`, 511 de los 685 ms.** Pide `expDesglose()`, que
recorre todo lo que hay —cada misión por cada día de su registro, y cada
habilidad ordenando su historial ENTERO para saber el nivel más alto que llegó
a tener—. Eso cuesta 120 ms, y un solo pintado del Resumen lo pedía **cuatro
veces**. Ahora el reparto se cuenta una vez y se guarda.

La llave de esa memoria lleva dos cosas y las dos hacen falta: el **sello** que
sube en cada `save()`, para los cambios hechos dentro del mismo `state`, y la
**identidad** del objeto `state`, porque hay CINCO sitios que lo reasignan
entero sin pasar por `save()` —volver del ejemplo, empezar de cero y las tres
recargas de la sincronía—. Con una caché colgada solo de `save()`, esos cinco
habrían devuelto los puntos de los datos anteriores. Lleva además los puntos
simulados de la trastienda, que cambian sin tocar los datos.

**Segunda, ya con la primera resuelta: `streakInfo()`, 124 ms**, y lo pagaban
Resumen y Misiones por separado en cada pintado. El culpable no estaba a la
vista: **`letrasDeSemanaLargas()` cuesta 6,8 ms y se llamaba 21 veces**, una por
cada día de la tira de catorce y de la semana. Son siete `toLocaleDateString`
por vuelta, que en `Intl` no son gratis.

Y dentro de esa función había un error de bulto: **`letrasDeSemana()` se volvía
a pedir DENTRO de su propio `map`**, así que la lista de siete se armaba ocho
veces —una fuera y una por cada día—. Sumando: unas 1.200 llamadas a `Intl` por
pintado para calcular veintiuna veces las mismas siete letras. Ahora se calcula
una vez por idioma, con la llave puesta en el idioma porque es lo único que
cambia el resultado. `streakInfo()` pasó de 124 ms a **0,78**.

**Las tres memorias devuelven una copia.** El reparto se enseña en la pantalla
del recorrido y las letras las pide una docena de sitios que las mapean; copiar
ocho números o siete letras no cuesta nada, y envenenar la caché de todos los
demás sí. Comprobado: mutar lo devuelto no cambia lo que recibe el siguiente.

---

**Y la otra mitad del «no pasa nada», que no era velocidad.** Los cinco
círculos de navegar eran lo único de la app que **no contestaba al pulsarse**:
`.btn` encoge un 3% y el ＋ un 8%, y estos no hacían nada. En una computadora no
se nota porque el ratón ya tiene su `:hover`; en un teléfono tocabas y la
pantalla se quedaba igual hasta que terminaba de pintarse la siguiente. Lo hace
el CSS y no el JavaScript, que es lo importante: `:active` entra en el mismo
fotograma del toque, sin esperar a nada.

---

**Sobre las pantallas esqueleto, que Eduardo pidió expresamente.** Se
consideraron y **no se pusieron**, y conviene dejar dicho por qué para no
volver a discutirlo: un esqueleto existe para tapar una espera, y después de
esto no queda espera que tapar. Medido, la PRIMERA entrada de una sesión —la
más cara, con todo frío— da 51 ms en Talentos, 21 en Habilidades, 19 en
Misiones y 4 en Proyectos. Un esqueleto ahí no se vería: para que se viera
habría que RETRASAR el pintado un fotograma a propósito, o sea hacer la app más
lenta para poder enseñar que está cargando.

Donde la espera sí es real —la primera apertura de todas, con 460 KB por
bajar— la app ya enseña su pantalla de marca desde el primer byte del HTML,
que es lo que un esqueleto haría y además dice de quién es la app.

Si algún día una pantalla vuelve a pasar de unos 200 ms, entonces sí: el sitio
es `showView`, y lo que hace falta es pintar el esqueleto y aplazar el render
un fotograma.

### 0.7.95 · 7 sep 2026

**Una rama plegada dice en qué va, y se pliegan todas de una vez.** Es trabajo
que estaba hecho desde el 28 de agosto en la sucursal `mapa` y llevaba diez días
sin publicar.

**Lo que decía una rama plegada era su TAMAÑO.** Doce puntitos de colores y «14
talentos» — o sea, justo lo único que no cambia nunca. La plegaste porque ya
sabes lo que hay dentro; lo que quieres saber de un vistazo es lo otro. Ahora
lleva la barra de cuánto llevas, y debajo **qué hay en curso, qué está por abrir
y qué sigue trabado**, y remata con **«Sigue: …»**, el próximo por el que ir. En
inglés: *2 in progress · 1 ready to start · 3 still locked · Next: …*

**Y se pliegan todas de golpe.** Dos botones en el rótulo de «Tus ramas de
talentos», y solo aparecen con **más de una rama** —con una sola, «plegarlas
todas» no es una acción, es el mismo botón que ya tiene su cabecera—. Cada uno
se apaga cuando no haría nada, que es lo que evita el «le doy y no pasa nada».

**Del mando del zoom**, dos cosas de escritorio: la rueda con Alt va por
escalones fijos en vez de por los píxeles que manda el ratón —un ratón manda
saltos de 100 y un trackpad de 3, así que el número crudo hacía que el mismo
gesto acercara muchísimo en uno y nada en el otro— y hay una guarda para que
**Alt no abra el menú del navegador**, que en los que lo esconden se comía el
gesto. Y el botón de ajustar cambia de icono: ahora es el de **encuadrar** y no
el de expandir, porque expandir ya significa «ver a pantalla completa» dos
botones más allá, en la tira de herramientas. Dos flechas distintas para dos
cosas distintas.

---

**Lo que costó traerlo, que es la parte reutilizable.** La rama es de **antes de
la 0.7.84**, cuando la app pasó a hablar inglés, así que todo su texto venía
escrito a mano. En los tres choques ganó la FUNCIÓN de `mapa` con el IDIOMA de
`main`, y salieron diez claves nuevas.

**Tres de ellas estaban mal y no se veía.** `T` arma la clave de búsqueda
poniendo `{0}` donde va el hueco —`"{0} en curso"`, no `"en curso"`—, así que
mis claves sin hueco no encontraban nada y «2 en curso» salía en español con la
app en inglés. Se caza con la auditoría que ya trae `js/00-idioma.js`: con
`sessionStorage["norata-i18n-audita"] = "1"` se apunta todo lo que pidió
traducción y no la encontró. Después de arreglarlo no reporta ninguna.

**Y una limpieza de una torpeza mía.** `LEEME-ESTA-CARPETA.md` sale del
repositorio al `.gitignore`. La nota de cada sucursal es SUYA —dice qué rama es,
qué puerto usa y de qué se ocupa— y en `main` no significa nada; viajando en git,
dos sucursales se pisan la nota la una a la otra, que es exactamente como dio un
choque `add/add` al traer `mapa`. La había publicado yo por error en la 0.7.92.

---

**Lo que NO se publicó, y conviene que quede escrito.** La sucursal `ambientes`
también llevaba diez días con trabajo sin publicar —404 líneas de CSS para ocho
ambientes, del 30 de agosto—. **Está superada:** `main` construyó después los
mismos ocho de otra manera, generados desde `apariencias/construir.py` a
`css/ambientes.css` y enganchados por `[data-apariencia]`, con su registro en
`js/10i-apariencia.js`. La rama usaba clases `html.amb-*` y un segundo lector de
`?apariencia` que habría peleado con el de verdad. Publicarla habría roto lo que
hoy funciona. Esa carpeta se puede retirar.

### 0.7.94.2 · 7 sep 2026

**Los dos módulos que abre el nivel ya se anuncian con SU dibujo, y no con una
estrella y una bandera que no son de nadie.**

Eduardo pidió ver la tarjeta que sale al desbloquear un módulo. Renderizada y
puesta al lado de sus vecinas, tenía dos cosas mal.

**El dibujo no era el del módulo.** Talentos se anunciaba con una estrella y
Proyectos con una bandera, porque el peldaño de la escalera los nombraba así
(`icon: "star"`). En la barra, Talentos es un árbol de tres nodos y Proyectos
una carpeta. O sea que el premio no se parecía a donde te manda — y eso es
exactamente lo que el comentario de la tarjeta de un ambiente, tres bloques más
abajo en el mismo archivo, se molesta en explicar desde que Eduardo lo paró la
primera vez: «la vista de la recompensa tiene que ser la que ya enseña Mi
apariencia, o el premio no se reconoce cuando llegas a buscarlo». El mismo
despiste, un nivel más abajo.

**Y se arregla leyendo el original, no dibujando otro.** `trazoDeModulo()`
(`js/04-misiones.js`) saca el SVG **del propio botón de la barra**, del DOM. Se
podría haber copiado el trazo a `MODULOS` y habría quedado igual de bien hoy;
serían dos verdades sobre el mismo dibujo, y la que se queda atrás es la que un
día enseña el árbol viejo en la celebración y el nuevo en el menú. Comprobado
midiendo: lo que se pinta es idéntico carácter por carácter a lo que hay en el
botón. Los cinco iconos comparten `viewBox="0 0 24 24"`, así que el mismo
contenido sirve a 17 px en la escalera y a 65 en la celebración.

**Y la tarjeta se veía vacía.** Un icono de 30 px en una caja de 220 × 104,
cuando la de al lado —«Destello propio», «Marea»— llena la suya entera con su
escena o su miniatura. Puestas en fila, la del módulo parecía no haber acabado
de cargar. Ahora el dibujo ocupa el 62% del hueco y el resto lleva un lavado del
mismo tono, igual que la tarjeta de un ambiente pinta su sobrante con su suelo.
El porcentaje no es capricho: la caja mide 104 con tres tarjetas en un teléfono
y 150 con una sola, y un tamaño en píxeles dejaba el icono ahogado en la primera
y perdido en la segunda.

Tres detalles que costaron una vuelta cada uno:

- **El grosor del trazo baja de 1,9 a 1,6 en la versión grande**, y no es una
  inconsistencia con la barra: allí el dibujo mide 19 px y aquí 65, así que con
  el mismo número el trazo se vería tres veces más gordo. Lo que se conserva es
  el peso a la vista. En la escalera, que también son 17 px, se queda en 1,9.
- **El selector necesita `.ncel-vista svg.ncel-mod` y no `.ncel-mod` a secas.**
  La regla genérica de esa caja estira CUALQUIER svg al 100%, y le gana a una
  clase suelta por especificidad: medido, el dibujo salía a 220 × 104 en vez de
  a los 65 que se buscaban.
- **No se usa `icon()`** para el grande: ese devuelve un `<span class="ic">` con
  el tamaño escrito en el atributo, y aquí el tamaño lo tiene que decidir el
  CSS, que es quien sabe cuánto mide la caja.

La escena se queda de noche en los dos modos —`.ncel` está en la regla que
redeclara la paleta oscura— así que el lavado y el marco valen igual con el modo
claro puesto. Medido: dentro de la escena `--mint` es `#5fe0b0` en los dos.

**Por qué el número saltó dos veces.** Esto empezó siendo la 0.7.93.1 y acabó
siendo la 0.7.94.2: mientras se hacía, otra sesión publicó la 0.7.93.1 (las
zonas horarias), la 0.7.94 (el modo horizontal) y la 0.7.94.1 (el horizontal
recortado a los botones del canto). No hubo ningún choque de verdad —ninguna de
las tres tocó los archivos de este arreglo— y los únicos conflictos fueron los
tres sitios donde se escribe el número. Queda apuntado porque es la primera vez
que pasa: con dos sesiones publicando el mismo día, **el número se elige al
subir y no al empezar**, y antes de publicar hay que volver a mirar dónde está
`main`.

### 0.7.94.1 · 7 sep 2026

**El modo horizontal se queda en una sola cosa: los botones al canto
izquierdo.** Todo lo demás se fue.

Eduardo lo probó en su teléfono y lo paró en la primera mirada: **«se mira mal,
no se debe de mover NADA, solo los botones de abajo hacia la izquierda»**.

Y tenía razón en lo que importa, que no eran los números. Las dos tandas
anteriores repartían el contenido a dos columnas, empaquetaban las pantallas de
dentro, sacaban el mapa a sangre con la cabecera flotando, ponían el índice de
Ajustes al lado y apretaban la puerta. Todo medido y todo con buenos números —
Resumen de 5,8 pantallas de recorrido a 3,9, la ficha de un proyecto de 4,8 a
3,0—. **Lo que no medía nada era el coste de reaprender la pantalla cada vez que
giras el teléfono**, y ese se paga siempre, no una vez. Tumbado sigues estando
en la misma app; si al girar se recompone entera, lo que se rompe no es la
estética, es saber dónde estás.

**Lo único que de verdad cambia al girar es dónde caen los pulgares.** De pie el
teléfono se sujeta con una mano y el pulgar llega ABAJO —por eso la barra vive
abajo y la propia app la llama cluster del pulgar—; tumbado se sujeta con las
dos manos y los pulgares caen en los CANTOS. Eso es lo que se queda, y nada más.

**Cómo se hizo, que importa para el día que se toque:** el cluster se gira como
UNA pieza —una columna centrada con su hueco— en vez de colocar cada trozo por
su cuenta. La primera versión plantaba los círculos en el 50% y el ＋ en
`calc(50% + 126px)`, donde 126 era media columna de círculos contada a mano: el
＋ **se encimaba 15 px** sobre el último, y el día que se añada o se quite uno se
encimaría otra cantidad distinta. Dejándolo en una columna centrada la cuenta la
hace el navegador. Caben de sobra: cinco círculos de 44 con 8 de hueco son 252,
más 12 y los 58 del ＋, 322 de los 375, con 27 px libres arriba y abajo.

Y el rótulo de la prueba se baja a la derecha: arriba tapaba el botón de
Ajustes, y se vio en la primera foto que mandó Eduardo.

**Cómo se comprobó que no se mueve nada más.** Una foto de la geometría —caja,
posición y tamaño— de una docena de piezas por pantalla, en las siete pantallas
más las fichas y los formularios, con la prueba encendida y apagada. **Todas
idénticas.** Y el control primero, que es lo que hace que un «no cambió nada»
signifique algo: dos fotos seguidas sin tocar nada salen iguales, así que la app
mide igual dos veces.

Ahí salió una trampa que ya conocíamos y volvió a morder: **midiendo en dos
llamadas distintas las diferencias eran falsas** —el alto de la escena de la
racha salía 295 contra 276— y midiendo encendido y apagado **en la misma vuelta**
salían idénticas. Lo que fallaba era la secuencia, no la app. Y una de verdad:
al quitar la regla que ponía `translateY(-50%)` en el ＋, la transición del
`transform` se quedó **congelada a medio camino** (`matrix(1,0,0,1,0,-29)`) con
la regla ya borrada, así que el ＋ medía mal por un motivo que no estaba en el
CSS. `getAnimations().forEach(a => a.finish())` antes de medir, siempre.

**Lo que se quitó, con sus números, está en la entrada de la 0.7.94**, por si
algún día se retoma. Lo que no se puede es volver a proponerlo como si fuera
nuevo: es una decisión tomada, no una idea pendiente.

Y la puerta vuelve a ser exactamente la de antes: se le quitó también la lectura
del parámetro, que sin nada que encender era código muerto.


### 0.7.94 · 6 sep 2026

**El modo horizontal llega al resto de la app.** Sigue apagado, detrás de
`?horizontal=1`.

La tanda anterior lo dejó puesto en las cinco listas y en el mapa a pantalla
completa. Eduardo lo probó y dijo lo que faltaba: «esto se tiene que ver
también en todo lo demás». Tenía razón, y de hecho las pantallas de DENTRO
estaban peor que ninguna lista. Medido tumbado a 812×375, antes de esto:

| Pantalla | Antes | Ahora |
| --- | --- | --- |
| La colección | 5,9 | **3,8** |
| El catálogo | 5,8 | **4,7** |
| Crear un talento | 5,8 | **4,1** |
| Editar un talento | 5,1 | **3,9** |
| La ficha de un proyecto | 4,8 | **3,0** |
| Crear una misión | 4,2 | **3,0** |
| Crear un proyecto | 4,0 | **2,9** |
| La ficha de un talento | 3,1 | **2,1** |

(En pantallas de recorrido: cuántas veces cabe la pantalla en lo que hay que
deslizar.)

---

**Lo que funcionó en las listas NO servía aquí**, y las dos razones son
contrarias a la intuición, así que quedan escritas. Se probaron las tres
disposiciones y se midieron las tres:

**1. Un panel estrechado no mide lo mismo: mide MÁS.** Los cuatro paneles del
formulario de un talento miden 751, 366, 208 y 503 px a 716 de ancho. A 349
pasan a 816, 420, 251 y **872** — el cuarto casi dobla, porque lleva dentro una
rejilla de iconos que al estrecharse pide más renglones. Sumados: 1.828 contra
2.359. Las tarjetas de las listas no tienen este problema porque a 349 están en
su ancho de siempre; un panel que venía usando los 716, sí.

**2. Una rejilla ALINEA, y alinear alturas distintas es tirar el hueco.** En la
ficha de un proyecto, el bloque ilustrado mide 546 y el panel que le tocaba al
lado 92: 454 px de nada. El total se quedó en 1.522 de los 1.544 que medía en
una sola columna. O sea, nada.

**Empaquetar arregla las dos.** `columns: 2` con `break-inside: avoid`: el
navegador reparte los bloques buscando el equilibrio, así que un bloque alto se
compensa con dos bajos y no queda hueco. La ficha de un proyecto pasa de 1.544
px a **900**.

Lo que no se parte es el CONTENIDO de un panel: sus campos siguen en una sola
columna. Es la misma regla de las listas —se emparejan las tarjetas, no se
estrecha lo que llevan dentro— y la que ya sigue la computadora, donde un
formulario conserva una sola columna legible por encima de 900 px.

El orden de lectura pasa a ser el de un periódico: se baja por la columna
izquierda y se sigue por la derecha. En un formulario eso es lo de siempre en
papel, y en una ficha deja el bloque ilustrado arriba a la izquierda, que es
donde cae la vista. La fila de volver y la de guardar cruzan las dos columnas;
la de guardar sobre todo, porque un botón de guardar escondido al pie de una de
las dos es un botón que se busca.

**El catálogo es la excepción, y por eso lleva otra regla.** Sus fichas ya se
reparten en dos por encima de 620 px de ancho, así que lo que se apila no son
las fichas sino las CATEGORÍAS. Empaquetar los grupos obliga a estrechar la
rejilla de dentro a una columna, y lo que se gana fuera se pierde dentro:
medido, 5,8 pantallas antes y **5,9** después. Cero. Lo que sí sirve es lo
contrario y es de una línea: tres fichas por renglón en vez de dos. La ficha de
una habilidad mide 52 px de alto a cualquier ancho —no envuelve—, así que
estrecharla no cuesta nada. Con cuatro bajaba a 4,1, pero a 201 px de ancho, por
debajo de lo que la computadora le da nunca, y ahí un nombre largo se corta sin
que el alto lo delate. Tres es donde se para.

**Ajustes** se lleva el índice al lado. No hubo que inventar nada: esa
disposición ya existía para pantalla ancha y es exactamente la que un teléfono
tumbado necesita. Lo único que cambia es la anchura del índice, que a 812 px no
puede pagar los 274 de la computadora.

**Y la puerta**, que es lo primero que se ve y tumbada medía 617 px en una
pantalla de 375. Ahora mide 551, con «Entrar» por encima del pliegue, que antes
no lo estaba. No se parte en dos columnas a propósito: los hijos de su caja son
una lista plana que cambia con el estado —entrar, registrarse, recuperar la
contraseña, una cuenta en borrado— y cualquier reparto los emparejaría de
formas distintas en cada pantalla, algunas absurdas. Un formulario de entrar
tiene UN orden y no se toca. Se probó igualmente: daba 504, o sea 47 px por
mucha fragilidad. Además la puerta es otra página con su propio script de
arriba y no leía el parámetro; ahora sí, leyendo la misma llave de
`sessionStorage`, que es del origen y no de la página.

---

**El fallo que costó la tanda, y no se vio: se midió.** El `display: grid` se
le puso a la VISTA, y con un id delante le gana al `display: none` que esconde
las vistas apagadas. Las cuatro pantallas de formulario se dibujaban a la vez,
siempre, debajo de la que estuvieras mirando. La ficha de un talento pasó de
3,1 pantallas de recorrido a **15,9** y la de un proyecto a 18, sin que ninguna
de las dos tenga nada que ver con un formulario. La regla va con `.active`.

**Y una trampa nueva de verificación, que cuesta apuntar y ahorra una hora.**
Sin service worker de por medio, el navegador sigue sirviendo de SU caché: al
medir después de editar el CSS, los números salían idénticos a los de antes
porque la hoja venía de la caché (`transferSize: 0`, `workerStart: 0`). Y peor
después de fusionar: el CSS estaba fresco pero el JavaScript no, así que se
estaba midiendo la 0.7.92 con las reglas de la 0.7.94. Se delata mirando
`VERSION` en la propia página. Lo que lo arregla:

```js
for (const u of urls) await fetch(u, { cache: "reload" });   // y luego recargar
```

Comprobado, ya con el JavaScript de verdad de la 0.7.93.1: de pie con la clase
puesta no cambia una sola medida (Resumen 2.422 px, `columns: auto` en todos
los contenedores, la puerta en 617 con su logotipo de 172), y `?horizontal=0`
devuelve los números de antes.

**Para quitarlo** —por nombre y nunca por rango— hay ahora un sitio más que en
la 0.7.92: el bloque `html.horizontal` de `css/estilos.css`, el de
`#rotulo-horizontal`, la lectura de `?horizontal` en el script de arriba de
`index.html`, **la misma lectura en `login/index.html`**, el
`<div id="rotulo-horizontal">`, y esta entrada.

### 0.7.93.1 · 6 sep 2026

**La zona horaria se puede elegir por su desfase, y hay husos para todo el
mundo.** Lo pidió Eduardo: «que manejen lo de GMT y que se vea en todas las
zonas horarias igual, ayuda mucho a apoyarse en elegir la correcta».

Cada opción se lee `GMT-6 · America/Mexico City`, y la lista va **ordenada por
ese desfase**. Es lo que la convierte en una escalera: si sabes que vas dos
horas por delante de México, bajas dos peldaños y ahí está. Ordenada por nombre
había que saberse el huso de memoria, que es justo lo que uno viene a buscar.

**El desfase se calcula, no está escrito**, y esa es la decisión que importa:
un desfase no es una propiedad del huso, es una propiedad del huso **en una
fecha**. Medido con las mismas zonas en dos fechas:

| | 6 sep | 15 ene |
| --- | --- | --- |
| Madrid | GMT+2 | GMT+1 |
| Londres | GMT+1 | GMT+0 |
| Nueva York | GMT-4 | GMT-5 |
| Sídney | GMT+10 | GMT+11 |
| **Ciudad de México** | **GMT-6** | **GMT-6** |

Una tabla escrita a mano habría nacido correcta y mentiría dos veces al año, en
fechas distintas para cada país. Se le pregunta al navegador, que lleva la base
de husos dentro: se pide la hora de allá y se resta la de aquí.

**Y el formato se escribe a mano en vez de usar el `timeZoneName: "shortOffset"`
de `Intl`**, porque ese cambia de forma según el idioma y el navegador —«GMT-6»,
«GMT-06:00», «UTC-6»— y lo único que hace útil esa columna es que todas las
filas se lean IGUAL. Los minutos solo aparecen cuando los hay: India es GMT+5:30
y Nepal GMT+5:45, pero poner «:00» en las otras sesenta ensucia la columna.

**De 16 husos a 62.** Los dieciséis de antes no salían de América más Madrid y
Londres; con la app en inglés desde la 0.7.84, alguien en Tokio o en Berlín no
encontraba el suyo. Ahora hay uno por cada desfase que existe, los cuatro de
México y todos los países de habla hispana. **No se quitó ninguno de los
dieciséis** — comprobado uno por uno. Sin esto, enseñar «GMT+» en una lista que
se cortaba en GMT+1 era una escalera sin peldaños.

Nadie se queda fuera aunque su huso no esté: `renderTimezone` mete siempre el
detectado del dispositivo, así que la lista es para quien quiere CAMBIARLO —
alguien que viaja, o que trabaja con el horario de otro país.

**Medido:** 62 opciones, **0 mal formadas y 0 desordenadas**, y un huso
inventado devuelve `null` y se salta en vez de reventar Ajustes entero.

**Tres cosas que salieron de paso, en esa misma pantalla:**

- **«Zona horaria actualizada» y «de este equipo» estaban sin `tx()`.** La misma
  clase de fallo que la 0.7.90. Envueltas, con sus dos entradas; en inglés la
  opción detectada dice ahora «(from this device)».
- **«de este equipo» pasa a «de este dispositivo»**, que es la palabra que ya
  usa la nota dos líneas más arriba en esa misma pantalla.
- **Un punto doble que llevaba ahí desde siempre.** La pista decía «Ahí son las
  02:27 a.m**..**»: en español de México la hora ya trae su punto y la frase le
  añadía el suyo. En inglés no pasa, porque ahí es «2:27 AM». Se quita el punto
  repetido al componer, así que vale para cualquier idioma que venga y no
  obliga a partir la frase en dos versiones.

## Y una corrección a este documento: el comando de las fechas estaba mal

La sección «Las fechas van en hora de México» recomendaba
`TZ=America/Mexico_City date` para salir de dudas. **En el Git Bash de esta
máquina eso no funciona**: no trae la base de husos, así que **ignora `TZ` en
silencio y contesta en UTC**. Pedirle México, UTC y Tokio devuelve las tres
veces la misma hora.

Entre las 18:00 y la medianoche de México eso responde el día siguiente — que
es exactamente el fallo contra el que se escribió la regla. **Esta misma entrada
lo enseña**: se escribió a las 22:22 del 6 de septiembre en México, que en UTC
ya son las 04:22 del 7. El comando viejo la habría fechado mañana.

Lo fiable aquí es `date` a secas, porque el reloj del sistema ya está en México
—Windows lo llama «Central Standard Time (Mexico)»—, y se confirma mirando que
el desfase diga `-0600`. Corregido en este documento y en `CLAUDE.md`, con la
prueba que lo caza en un comando: `TZ=Asia/Tokyo date "+%z"`; si contesta
`+0000`, `TZ` no funciona.


### 0.7.93 · 6 sep 2026

**La app ya no abre con las cuatro pantallas encima: Talentos y Proyectos
llegan por el camino, la bienvenida pasa de tres preguntas a seis y decide
también qué NO ponerte, y todo lo que está cerrado lleva por fin un candado
encima.**

Seis cosas de una tanda de Eduardo, y las dos primeras salen de la misma queja:
la app se explica mal el primer día y no se siente como un juego.

**Los dos módulos que llegan.** Norata abría con cuatro secciones delante y
ninguna pista de por dónde empezar: había que entender a la vez qué es una
misión, qué es una habilidad que baja si la dejas, qué es un talento que se
compra con dinero real y qué es un encargo dentro de un proyecto. Cuatro
vocabularios nuevos en la misma barra. Ahora **Talentos se abre en el nivel 3 y
Proyectos en el 5** (`MODULO_NIVEL`, `js/04-misiones.js`), y los números no son
redondos: medidos con `EXP_PUNTOS` y la curva de la expedición sobre un perfil
de cuatro días por semana, el 3 cae dentro de la primera semana y el 5 alrededor
de la tercera. Bastante para que Misiones y Habilidades ya signifiquen algo,
poco para que nadie espere un mes por la pantalla que más trabajo lleva. Misiones
y Habilidades no tienen nivel a propósito: son las dos que se entienden sin que
nadie las explique, y una app que abre con la barra entera cerrada no enseña,
castiga.

**Y el nivel solo puede ABRIR, nunca cerrar.** Es la misma regla del cobro
—congelar, nunca quitar—: un módulo que ya tiene algo dentro está abierto tenga
el nivel que tenga (`moduloConCosas`). Sin eso, publicar esto le habría escondido
el árbol a todo el que ya lo estaba usando, que es el fallo que nadie perdona.
Vale igual para quien importa un respaldo, para quien ve el ejemplo completo y
para una cuenta que llega de otro dispositivo.

**Lo que se abre no llega vacío.** La bienvenida crea habilidades y misiones
siempre, pero lo de Talentos y Proyectos lo deja APUNTADO (`settings.siembra`) y
se planta el día que la puerta se abre, con su celebración delante
(`sembrarLoApuntado`, `js/09-inicio.js`). Se decidió así contra la alternativa
fácil —crearlo todo el primer día detrás del candado— porque esa tenía las dos
mitades malas: el nivel de expedición cuenta los estrenos, así que crear talentos
invisibles te sube de nivel por algo que no hiciste, y el módulo se abre con
cosas dentro que no recuerdas haber puesto. Así, desbloquear es un regalo. Los
dos módulos salen además en la escalera de Mi expedición con su nivel escrito al
lado, y el nivel de esa fila no está copiado: se lee de `MODULO_NIVEL`, que es
quien lo aplica. Un candado sin fecha desespera; uno con el nivel al lado tira.

**La bienvenida, de tres preguntas a seis.** Las tres de antes preguntaban por lo
que se quiere. Faltaban las que deciden qué NO ponerte, que es donde estaba el
problema: todo el mundo salía con las mismas seis habilidades, la misma misión
diaria y la misma rama de seis peldaños con dos plazos largos y una cima a 240
días, tuviera diez minutos al día o dos horas, y le costara arrancar o le costara
cerrar. Un tablero igual para todos es un tablero pensado para nadie, y la mitad
de lo que trae acaba siendo deuda.

Las tres nuevas y lo que HACEN, que está todo junto en `ramaAMedida`,
`habilidadesPorArea` y `cadenciaDeMision`:

| Pregunta | Lo que cambia |
| --- | --- |
| **Cuánto tiempo tienes al día** | Diez minutos: UNA habilidad por área en vez de dos, misión de tres días a la semana en vez de diaria, rama de cuatro peldaños y plazos un 40% más largos. Una hora o más: los plazos se acortan un 30% |
| **Dónde se te suele caer** | *Arrancar*: los tres primeros peldaños nunca llevan plazo. *Sostener*: toda meta que no sea la cima pasa a hito y suelta su reloj. *Terminar*: la rama nace de cuatro peldaños y la cima cuelga de los dos caminos cortos |
| **Cómo prefieres que te hable** | El género, abajo |

Las tres se pueden saltar y solo las áreas siguen siendo obligatorias: un
cuestionario de seis pantallas con seis paredes no se termina. Y las de una sola
respuesta avanzan solas al tocarlas, que es lo que evita que seis pantallas se
conviertan en doce toques.

Dos topes salieron de medirlo: **ningún plazo baja de 15 días** —por debajo de
dos semanas deja de ser un plazo y pasa a ser una prisa— **y ninguno pasa de un
año**, porque el 1,4 sobre el fondo de emergencia (que ya viene a 365) daba 511
días: año y medio en el primer tablero de alguien que acaba de entrar.

**El género, y con él el primer ajuste de cómo te habla la app.** El español pone
género donde el inglés no pone nada, y Norata estaba escrita esquivándolo uno a
uno —el saludo de madrugada usa tu nombre justo por eso—. Esquivar funciona pero
cuesta, y hay rincones sin salida: los rangos son OFICIOS, y en español un oficio
tiene dos formas. Ahora se pregunta una vez y se usa: **Rastreador,
Rastreadora o Rastreadore**, igual con Explorador y Cartógrafo (Andante y
Navegante ya eran iguales para todo el mundo y no llevan variante, que sería una
copia esperando a desincronizarse). Sin contestar se queda en NEUTRO y no en
masculino: quien no ha dicho nada no ha dicho nada, y suponerle un género es lo
que este ajuste existe para no hacer. Se cambia después en Ajustes → Mi perfil,
junto al idioma y a la exigencia. Tres cosas que hacían falta para que no
mintiera: las variantes se BORRAN al ponerse un mundo (`Object.assign` pisa
`nombre` pero no `nombreF`, así que Semilla habría salido llamándose
Rastreadora), la forma solo manda en español —en inglés el sustantivo no marca
género y buscar «Rastreadora» en el diccionario la habría dejado en español
dentro de una app en inglés—, y lo eligen los cinco sitios que escriben un rango
llamando a un único `nombreDeRango()`, porque con cinco ternarios sueltos el que
se queda atrás es el que un día llama Rastreador a quien pidió Rastreadora. De
paso cayó la única palabra que ya le ponía género a quien lee sin haberlo
preguntado: «Cuenta creada. Bienvenido».

**El candado, que es lo que faltaba en toda la app.** La regla es de una línea:
*lo que está cerrado tiene que verse cerrado*. Había tres maneras de decirlo y
ninguna lo decía —los periodos del informe se ponían al 45% de opacidad, las
cartas de los caminos en blanco y negro, y ya está—. Gris no significa
«cerrado»: significa «desactivado», que es lo que le pasa a un botón que no viene
al caso, y **nadie toca un botón desactivado para preguntarle por qué** — cuando
tocarlo es justo lo que saca el cuadro que explica qué es y cuánto cuesta. Ahora
llevan candado los dos módulos del menú, sus filas en Ajustes, los periodos y las
ramas del informe, y las cartas de los caminos; y el blanco y negro de una carta
trabada se lo queda ahora solo el mapa, porque un `filter` en el padre tiñe
también al hijo y el candado nuevo salía gris sobre gris. Los peldaños de la
escalera que cierra un PLAN pasaron a ser botones y llevan al panel de los
precios. **El orden de las dos puertas no cambia** y es la decisión de fondo,
la misma que ya gobierna el escaparate de apariencias: primero el NIVEL, que se
gana, y después el PLAN, que se paga. A quien no llega al nivel no se le ofrece
pagar — cobrar por saltarse la escalera es lo único que la rompería. Por eso el
cuadro de un módulo cerrado no tiene botón de comprar: tiene uno que lleva a Mi
expedición, que es donde se ve cuánto falta. Medido: el candado del menú en
`--faint` daba 2,8 sobre el fondo flotante, por debajo del 3 que pide una línea;
va en `--muted`, que da 5,5 de noche y 5,7 de día.

**El desplazamiento que se cortaba solo al pasar por encima de un talento.** En
el teléfono, deslizar la página con el dedo apoyado sobre un nodo del mapa abría
la ficha de ese nodo y paraba el desplazamiento. El motivo: cuando el navegador
decide que un gesto es un desplazamiento, se lo lleva y dispara `pointercancel`
— y `pointerup` y `pointercancel` llamaban a la misma función, así que un gesto
que te QUITAN se contaba como un clic. El umbral de 12 px que ya había no lo
cazaba, y no podía: en cuanto el navegador reclama el gesto deja de entregar
movimientos al elemento, así que el gesto llegaba al final sin haberse movido ni
un píxel. **Cancelar no es un clic**, y con eso basta; lo que ya se estaba
arrastrando sí se guarda, que perder el sitio de un nodo por soltar mal sería
peor. Comprobado midiendo, con el archivo viejo y con el nuevo: antes, un
`pointerdown` + `pointercancel` sobre un talento dejaba la app en `view-perk` y
abría la ventana de una caja; ahora no mueve nada, y un toque de verdad sigue
abriendo las dos cosas.

**Los títulos de los encargos, a dos renglones en el teléfono.** Iban a uno con
puntos suspensivos, y los encargos se llaman como se llaman las cosas que uno
construye: «Terminar el curso que dejé a medias» son 41 caracteres y en 375 px se
cortaba antes de decir de qué iba. Una tarjeta que dice «Terminar el curso que…»
no se distingue de la de al lado. Se recorta con `line-clamp` y no con un alto
fijo, que en píxeles corta la segunda línea por la mitad en cuanto una apariencia
cambia la tipografía; y `.proj-top` pasa a `flex-start`, porque centrado un
título de dos renglones bajaba el icono y la pastilla del estado media línea.

**El saludo y la fecha, debajo del título y no encima.** Y no salen hasta que la
app tiene algo dentro. Estaban encima del «Resumen», así que la app abría
diciendo la fecha —un dato que ya está en la barra del teléfono— por delante del
sitio donde estás; y se escribían ANTES del caso vacío a propósito, con el
argumento de que «un perfil recién creado no tiene tablero pero sí tiene día».
Resultó ser lo contrario de lo que hace falta ahí: la primera pantalla de alguien
que acaba de entrar tiene UNA pregunta que hacer —por cuál de los tres caminos
empiezas— y encima salía «Buenas tardes · lunes, 6 de septiembre», que ni es la
pregunta ni ayuda a contestarla. Son dos condiciones y no una, porque son dos
maneras distintas de no haber empezado: el tablero vacío y la bienvenida sin
contestar. Con solo la primera, quien creaba una habilidad suelta y se saltaba el
cuestionario ya se llevaba el saludo encima del cartel que se lo ofrece.

**Cómo se comprobó.** Midiendo el DOM en Chromium, con las animaciones saltadas
al final antes de cada medición, a 375×780 y a 360×480 y en los dos modos: las
seis pantallas de la bienvenida sin desbordes ni opciones fuera de la ventana, la
siembra de una cuenta nueva de principio a fin (nivel 0 → 3 → 5, comprobando que
en el 3 llegan las ramas y en el 5 el proyecto, y que la nota se borra al
quedarse sin nada), el gesto del mapa contra el archivo viejo y el nuevo, los
contrastes de las tres chapas nuevas, y el título de un encargo largo (dos
renglones exactos, 38 px, recortado y sin desbordar).

Dos que se cazaron así y no mirando: **el proyecto sembrado nacía siempre
de menta**, porque Talentos se abre antes que Proyectos y para cuando le tocaba al
proyecto la lista de áreas ya estaba vacía —la había vaciado la siembra de las
ramas—, así que el color se decide ahora al contestar y se guarda; y **el candado
del menú se quedaba puesto encima de un módulo ya abierto** hasta la siguiente
vez que se abriera la app, porque un módulo también se abre por TENER algo dentro
y eso pasa sin que suba ningún nivel. Los candados se repasan ahora en cada
viaje: son cuatro botones, una clase y un rótulo.


### 0.7.92 · 6 sep 2026

**El teléfono deja de pelearse con el mapa de talentos, y detrás de dos
parámetros esperan la app compacta y el modo horizontal.**

Eduardo probó la app tumbado y de pie y cazó cinco cosas. Van todas, más una
sexta que salió de en medio y que era la peor de todas.

**El rótulo de «estás viendo un ejemplo» medía 38 px de alto**, y ese hueco no
lo paga el rótulo: lo paga la app entera, porque el contenido baja lo que la
barra mide (`--alto-aviso`). Ahora mide 26, en las dos pantallas. El alto lo
ponía el BOTÓN y no el texto, así que ahí es donde se recortó — y la zona que
recibe el dedo se sostiene con un `::after` invisible de 37 px, que no ocupa
sitio. Un aviso permanente tiene que estar y no pesar.

**La tira de herramientas y el mando del zoom se encimaban 28 px** a pantalla
completa. Medido en un teléfono de 375: la tira acaba en 244 y el zoom empieza
en 216, y los dos juntos piden 379 px de los 351 que hay entre márgenes.
Achicarlos no era salida —los dos habrían quedado por debajo del tamaño que un
dedo acierta—, porque lo que sobra es el RENGLÓN compartido y no el tamaño. Así
que el zoom se pone **de pie contra el canto derecho**: 40 px de ancho en vez de
147 de largo, es la disposición que tiene cualquier mapa, y la tira recupera el
centro. Este sitio ya se había movido dos veces; la nota de por qué está junto
a la regla, para que no haya una tercera.

**El toque sostenido abre el menú del clic derecho.** En una pantalla táctil no
hay botón derecho, así que TODO ese menú —crear los tres tipos justo aquí,
entrar en edición, deshacer, abrir o duplicar el talento de debajo— sencillamente
no existía en el teléfono. Medio segundo con el dedo quieto y sale. Lo que hace
que no estorbe no es cuándo se dispara, es todo lo que lo CANCELA: el
movimiento (10 px), el segundo dedo y el recorrido del mapa. Por eso el arrastre
y el pellizco siguen igual de sueltos — un gesto que empieza a moverse deja de
ser este.

**El ＋ de la cabecera de una rama se va del teléfono, y el del mapa pregunta
qué.** Fuera de pantalla completa la rama es solo una vista previa —no se
recorre ni se toca por dentro—, así que ese botón ofrecía crear justo donde no
se puede colocar nada, y lo que hacía era abrir el formulario largo y sacarte
del árbol. Dentro del mapa el ＋ se queda, y ahora abre el mismo menú de tres
líneas que el clic derecho; el talento nace en el centro de lo que estás
viendo, porque uno creado fuera de la pantalla se siente como que el botón no
hizo nada.

**Una rama de pie nacía enseñando su extremo más lejano.** Sin encuadre
guardado la cámara se iba «al principio», y a lo ancho eso casi acierta —el
principio de una rama es su raíz— pero de pie el principio es el borde de
ARRIBA, o sea lo más profundo del camino. Medido en 375×812: nacía en `top 300`
y lo que tocaba estaba en `top 605`. Ahora nace mirando lo que sigue, y eso
vale igual para la lista, para la pantalla completa y para después de girar la
rama, porque se arregló en el único sitio que decide ese encuadre.

**Y la que salió de en medio, que era la peor:** una rama vacía a pantalla
completa decía «créale el primero con el ＋ de arriba» y ese ＋ no existía. La
barra de arriba se vacía unas líneas más abajo y la tira solo se pinta cuando
hay nodos, así que el único momento en que hace falta crear era justo el único
en el que no había con qué. Ahora el botón va dentro del mensaje.

---

**Dos pruebas con enlace, las dos apagadas.** Son cambios de aspecto y la
decisión es de Eduardo, así que nadie que no las pida se las encuentra.

**`?compacto=1`** recorta el aire de la app en el teléfono —rellenos, huecos
entre tarjetas, y una cabecera que medía 124 px— sin que ninguna zona táctil
baje de 44: las tarjetas de misión pasan de 62 a 58, los chips de «listo para
hoy» de 58 a 54. Resumen queda en 2.227 px de los 2.422, **un 8%**. Un 8% no es
lo que hace falta y eso también es un dato: el peso de verdad está DENTRO de
dos widgets ilustrados —la escena de la racha mide 499 px y la que le sigue
361—, o sea 860 px entre los dos de los 1.930 que suman los ocho. Eso ya no es
aire, es decidir cuánto teléfono ocupa un dibujo.

**`?horizontal=1`** es el modo apaisado. El diagnóstico, medido a 812×375:
252 px de ancho sin usar (el 31%, porque la columna está topada en 560 y
centrada), Resumen pidiendo 5,8 pantallas de recorrido contra 3 de pie, y un
mapa a pantalla completa al que le quedaban 264 px de 375 entre la cabecera y
la tira.

Y la idea que ordena todo lo demás: **de pie el teléfono se sujeta con una mano
y el pulgar llega ABAJO** —por eso la barra vive abajo y la propia app la llama
cluster del pulgar—; **tumbado se sujeta con las dos manos y los pulgares caen
en los CANTOS**, que es justo donde no hay nada. Abajo en el centro es, tumbado,
el sitio más incómodo de la pantalla. Así que todo lo que se toca se va a los
cantos y el centro queda para mirar, que es la disposición de cualquier juego —
y no por estética, sino por dónde están los pulgares.

En concreto: los cinco círculos de navegar en columna contra el canto izquierdo
y el ＋ en la esquina de abajo a la derecha, uno bajo cada pulgar y sin encoger
nada; el contenido suelta el tope de 560 y va a dos columnas de 349 px, que es
el ancho que la app ya tiene de pie (339), así que ninguna tarjeta se estrecha
y el recorrido se parte; la cabecera del mapa deja de ser una barra y pasa a
ser HUD flotante, con la tira en el canto izquierdo y el zoom en el derecho, lo
que le da al lienzo un 19% más de alto y deja 692×375 de mapa sin nada encima —
el 85% de la pantalla—; y los cuadros se centran en vez de nacer desde abajo,
que tumbado tapan lo que hay detrás.

Resumen pasa de 5,8 pantallas de recorrido a 3,9, Habilidades de 4,3 a 3,2,
Proyectos de 4,3 a 3,2 y Misiones de 3,5 a 3. **Dos no bajan y conviene
decirlo:** Talentos se queda en una columna a propósito, porque la tarjeta de
una rama lleva un mapa dentro y ni la computadora la parte a 1.700 px de ancho;
y el Catálogo ya se repartía en dos por encima de 620 px, así que su largo no
es cosa del reparto sino de cuántos grupos de categoría tiene.

**Se dispara con el ALTO y no con el ancho**, y esa es la parte que hay que
entender antes de tocarla: `orientation: landscape` la cumple también un
monitor, y lo que separa un teléfono tumbado de todo lo demás es medir menos de
500 px de alto —un teléfono da 375-430, una tableta tumbada 768—. Con
`max-width: 899px` no bastaba: un teléfono tumbado mide 812 de ancho y lo
cumple, pero una ventana estrecha y ALTA de computadora también, y ahí este
reparto sería un disparate.

La clase es el PERMISO y no el disparador: puesta, no cambia nada hasta que el
teléfono se tumba. Comprobado que de pie no se mueve una sola medida (Resumen
sigue en 2.422 px, tope 560, relleno 26/18, barra abajo) y que apagarla
devuelve los números exactos de antes.

**Para quitar cualquiera de las dos, borrando por nombre y nunca por rango**
—la primera vez que se quitó una prueba se cortó de «aquí» a «allá» y se
llevaron por delante cuatro bloques que no tenían nada que ver—:

- `css/estilos.css`: el bloque `html.compacto` o el `html.horizontal`, y el de
  su rótulo (`#rotulo-compacto` / `#rotulo-horizontal`), que están justo al lado
- `index.html`: la lectura de `?compacto` o de `?horizontal` en el script de
  arriba, y su `<div>` de rótulo
- esta entrada

---

**Una nota sobre cómo se verificó, porque volvió a morder.** El panel del
navegador de esta sesión **no compone fotogramas**: `requestAnimationFrame` no
llega a correr nunca. Eso hizo que un desplazamiento suave pareciera roto
—`scrollTo({behavior:"smooth"})` no avanzaba ni un píxel— y estuvo a punto de
diagnosticarse como un fallo del lienzo. Lo salvó el control: el mismo
desplazamiento sobre una caja normal recién creada tampoco avanzaba, así que lo
roto era la prueba y no el archivo. Queda apuntado porque es la tercera vez que
esta trampa cuesta tiempo, y el control cuesta tres líneas.

### 0.7.91.1 · 6 sep 2026

**Se acabó el cuadrado azul al tocar.** Lo paró Eduardo: «estamos simulando una
app, provoca confusión y ensucia la experiencia».

En un teléfono, tocar cualquier cosa pinta encima un rectángulo azul
translúcido — el «tap highlight» de Chrome de Android y de Safari. Y sale con
la forma de la **caja** del elemento, no con su silueta, así que debajo de un
botón redondeado o de un círculo aparece un cuadrado.

**No se quita porque estorbe: se quita porque sobra**, y esa es la diferencia
que decide si el cambio es bueno o deja la app rota. La app ya contesta al toque
por su cuenta. Medido en la pantalla de Resumen, de **33 elementos tocables**:

| | |
| --- | --- |
| Con su propio `:active` | 18 — `.btn` encoge un 3% y baja la opacidad, y hay 19 reglas más |
| Contestan cambiando de estado | el resto: `.c-nav.active` marca la sección, `.ob-pace-opt.on` marca lo elegido |
| Se quedan sin respuesta | **ninguno** |

Era doble respuesta al mismo toque, y la que sobraba era la del sistema — la
única que no se parece a nada de la app.

**El control que lo demuestra:** un documento vacío al lado, sin nuestra hoja,
da `rgba(51, 181, 229, 0.4)`. Ese es el azul. Después del cambio, los **108
elementos tocables** de la app dan `rgba(0, 0, 0, 0)`.

Va en `html` y no en `*` porque `-webkit-tap-highlight-color` **se hereda**: una
línea llega a todo, incluidas las ventanas que se dibujan después.

**Y hay un segundo azul que se confunde con el primero.** Al dejar el dedo
encima, el navegador selecciona el texto del rótulo y lo tiñe. En una app nativa
el rótulo de un botón no se selecciona, así que se apaga en los controles. Los
`<a>` se quedan fuera a propósito: aquí viven dentro de párrafos legales, y
volverlos no seleccionables rompe copiar el párrafo.

**Lo que casi se cuela, y solo lo vio la medición.** Al apagar la selección en
`label`, **20 de los 23 campos de escribir se quedaron sin poder seleccionar**:
`user-select` se hereda y aquí cada campo va envuelto en su
`<label class="field">`, así que el `none` de la etiqueta caía dentro del campo.
Habría sido una regresión justo en el teléfono, que es donde no hay otra forma
de seleccionar lo que acabas de escribir. **A ojo se ve idéntico** — un campo
sin selección y uno bueno son el mismo píxel. Se devuelve con una regla para
`input, textarea, select, [contenteditable]`, y ahora son 0 de 28.

**La trampa a futuro, escrita en el comentario para que nadie la deshaga:** si
se añade algo tocable, hay que darle su `:active`. Ese destello era la única
respuesta que un teléfono da por defecto; quitado, lo que no conteste ya no se
siente limpio, se siente roto.

Intactas las 19 reglas `:focus-visible`, que son el recuadro de quien navega con
teclado y no aparecen nunca al tocar con el dedo.

**Y una nota para quien fecha una versión de noche:** el comando que este
documento recomienda para salir de dudas con el huso —
`TZ=America/Mexico_City date`— **no funciona en el Git Bash de esta máquina**.
No hay datos de husos, así que `TZ` se ignora y devuelve UTC: México, UTC y
Tokio dan los tres la misma hora. Entre las 18:00 y la medianoche de México eso
contesta el día siguiente, que es exactamente el fallo contra el que se escribió
la regla. Aquí el reloj del sistema sí es de México —«Central Standard Time
(Mexico)»—, así que lo fiable es `date` a secas.

### 0.7.91 · 5 sep 2026

**El mapa de un proyecto se abre entero desde el menú, y detrás de un
parámetro esperan los nodos con variedad.**

**Lo primero no era una función que faltaba, era una puerta.** La pantalla
completa de un proyecto existe desde la 0.7.23, pero la única forma de entrar
era el botón «Ver el proyecto completo» de debajo del lienzo — y ese botón
lleva `display: none` por encima de 900 px (`.fs-open`, pensado como aviso de
que la vista previa está recortada en el teléfono). En una computadora quedaba
el clic derecho, que es un gesto que nadie va a buscar. En Talentos la entrada
estaba en el menú `···` desde el principio; aquí faltaba, y por eso el mapa de
un proyecto parecía media función.

Ahora el `···` de un proyecto en modo mapa lleva **«Ver en pantalla completa»** y
**«Centrar en lo que sigue»**, las mismas dos que ya tenía una rama de talentos
y en el mismo sitio.

**Y las teclas.** `M` abre y cierra el mapa entero, `C` entra y sale de
edición — antes las dos se salían al principio si lo que estabas mirando no era
el árbol. Q, W y E siguen siendo solo de Talentos, y a propósito: crean un
tipo de talento cada una y un encargo no tiene tres tipos.

**El fallo que salió de camino, y no era del mapa.** `cursorRama` guardaba la
rama que señala el ratón pero no de qué módulo era. Pasar el ratón por el mapa
de un proyecto y volver a Talentos dejaba a la `Q` apuntando a esa rama de
**Proyectos**, así que sembraba un talento en una rama de Talentos con ese
nombre — que casi nunca existe. Ahora el módulo viaja dentro.

### La prueba de los nodos: `?nodos=variedad`

Eduardo lo pidió mirando el mapa de un proyecto: «se ve muy vacío y muy básico
comparado con Talentos». Medido, tenía razón dos veces — cuatro encargos son
cuatro cajas idénticas, y al abrirlo a pantalla completa el dibujo ocupaba el
**14 %** de lo que se ve. Va apagada, con la receta de siempre: nadie que no
escriba el parámetro se la encuentra, un rótulo fijo recuerda que la pestaña
está en modo prueba, y con la pestaña cerrada desaparece. `?nodos=no` la apaga.

Lleva cuatro cosas:

- **El avance dentro de la caja.** Una barra pegada al borde de abajo, con su
  carril. No sustituye al «1/3 etapas»: en la tarjeta de la lista conviven
  igual — la barra para el vistazo, la cuenta para leerla.
- **La salud, que ya se calculaba y no se veía.** `projectHealth` decide
  «Estancado» y «Enfriándose» desde que Proyectos existe, pero solo salía en
  la lista, y el mapa es justo donde se decide qué tocar hoy. Chapa coral con
  `!` y amarilla con luna, y solo esas dos: «Con ritmo» es la mayoría de los
  encargos y una chapa en todos no distingue nada.
- **Cuatro tipos de encargo con figura propia**, con su selector en el
  formulario: tarea, entrega (con punta a la derecha), decisión (esquinas
  cortadas) y gasto (el círculo pequeño). **No se usan el rombo ni el
  hexágono**: ya significan «meta» e «hito» en Talentos, y dos mapas hechos de
  las mismas piezas dejarían de saberse cuál es cuál. Las tres primeras
  comparten ancho, alto y radio con la caja de siempre, así que el acomodo no
  se mueve ni un píxel. Un encargo sin tipo es una tarea, que es exactamente
  lo que ya se dibujaba: no hay nada que migrar.
- **Encuadrar al abrir, pero solo cuando ACERCA.** El ajuste ya existía — es
  el botón de la esquina y el doble toque —, faltaba pedirlo al entrar. Y solo
  si el resultado es mayor que 100 %: por debajo del 90 % el nivel de detalle
  empieza a quitar cosas y por debajo del 65 % se lleva los nombres, así que un
  mapa grande en un teléfono habría abierto en una vista de pájaro ilegible.
  Cuando el mapa no cabe se queda al 100 % y te lleva a lo que sigue.

**Qué hay que borrar para quitarla:** la lista exacta, archivo por archivo y
por nombre — nunca por rango —, está escrita junto al interruptor, en el
script de arriba de `index.html`. Y si se queda, lo único que se quita es la
condición: el campo `tipo` guardado en un encargo es inofensivo.

**La huella del lienzo, apagada la prueba, sale `1bde860d`: letra por letra la
misma que antes de tocar nada.** La primera medición no — y el fallo es el que
ya había mordido escribiendo las etapas dentro del mapa: **una interpolación
escrita en su propia línea mete un salto y seis espacios en el SVG de CADA
nodo**, también en los de Talentos, que no tenían nada que ver. Catorce letras
por nodo, cero píxeles, y la huella distinta — que es la peor combinación
posible para una prueba. Se cierra pegándolas a la línea de arriba.

**De camino, la propia prueba estaba rota.** `pruebas/lienzo-huella.html` carga
los `.js` a mano, y al aparecer `js/00-idioma.js` en la 0.7.84 dejó de arrancar
entera con un `tx is not defined`: no medía nada. También había deriva sin
apuntar — «PROYECTOS: estados y candados» cambió entre la 0.7.79 y la 0.7.89 y
`HUELLA-BASE.txt` se había quedado en la 0.7.78.1. Los números de hoy están
anotados arriba de ese archivo.

### 0.7.90 · 5 sep 2026

**El inglés, hasta el fondo: el panel, las seis claves que se tapaban y la
ortografía de las 2.187 traducciones.**

**El panel de administración tenía 27 frases sin `tx()`.** Doce se veían
leyendo el archivo. Las otras quince estaban **dentro de un `${...}`** —una
palabra suelta en un ternario (`persona`/`personas`, `error`/`errores`,
`reporte`/`reportes`), un `title`, un `aria-label`, un rótulo pasado como
argumento a `panelCifra`— y por eso no las había cazado ninguna de las nueve
tandas de idioma. La lección, que sirve para el resto del repositorio: **un
barrido que borra las interpolaciones para leer el HTML se deja ciego justo
donde vive el texto corto.**

El rótulo largo de la gráfica se rehízo entero. Estaba pegado con `+` a trozos
de frase sueltos —`", con una media de " + media`— y eso **ata el orden de las
palabras inglesas al que tenían en español**. Ahora cada trozo pasa por `T` y el
diccionario los coloca donde le toque.

**Y una que sí era un fallo, no un olvido:** el párrafo de la gráfica de catorce
días llevaba `tx()` y traducción, pero alguien reescribió el ESPAÑOL —de «los
puntos son personas… las barras del fondo» a «dos líneas sobre la misma
escala»— y aquí la clave *es* la frase en español. La traducción quedó
apuntando a un texto que ya no existe y el párrafo volvió al español sin que
nada fallara.

**Las seis claves repetidas que la 0.7.89.1 dejó apuntadas.** En un objeto de
JavaScript la segunda escritura de una clave se lleva por delante a la primera,
sin error y sin aviso. Las dos veces pasó lo mismo: **alguien corrigió una
frase, escribió la buena ARRIBA, y la vieja de más abajo siguió ganando.**

- **Las cinco anclas de una misión.** La buena es de la 0.7.88.4 (11:18), con un
  comentario al lado explicando que van en gerundio porque así suena «después
  de» en inglés. La vieja era de la 0.7.88.2 (10:58), veinte minutos antes y
  2.250 líneas más abajo. Ganaba ella: se leía **«After pour my coffee»**.
- **`Descartado`.** La buena es «Dropped», de la 0.7.86.4 — el estado se llama
  `dropped` en el código y su explicación es «Lo soltaste». Ganaba «Discarded».

**Se añade la regla 5 a la cabecera de `js/00b-textos-en.js`**, que tenía cuatro
y ninguna sobre esto, con el `grep` que lo evita. Quedan ocho claves repetidas
más, pero con el mismo valor a los dos lados: no hacen daño hoy, son la mecha de
la próxima.

**La ortografía de las 2.187 traducciones, leídas una por una.** El diccionario
está escrito en inglés **americano** —`color` 5 contra 2, `catalog` 6 contra 0,
`organization` 2 contra 0, `practice` 27 contra 2— y se habían colado formas
británicas. 33 correcciones hacia la casa: `kilometres`, `metre`,
`Watercolour`, `colour`, `recolour`, `recognised`, `Practise`, `licences`,
`cancelled`, `cancelling`, `Levelling`, `Mum's`, «any more», «Sit it» por
«Take it», «holiday» por «vacation», «film» por «movie», y la fecha del tipo de
cambio, que estaba en orden británico.

Y cuatro que no eran ortografía sino sentido:

| Estaba | Por qué está mal |
| --- | --- |
| «Get out of a debt» | en inglés ese giro no lleva artículo |
| «three days ago's» | el posesivo no se encadena a un adverbio: esa construcción no existe |
| «putting the quarter away» | «guardar el trimestre» de un plan; en inglés «the quarter» se lee como trimestre **fiscal** |
| «with no major building work» | «sin obra mayor» en una cocina es remodelar |

**Cómo se comprobó, que es la parte que da confianza.** Con el modo auditor
encendido (`?i18n=audita`), el panel se dibuja con datos falsos en **seis
escenarios** —el cobro sin desplegar y con planes, los singulares de 1, todo
vacío, un escalón del embudo que crece— y en los seis `faltantesI18n()` devuelve
**cero**. El español sale **byte a byte idéntico** al de antes: la misma pantalla
con el archivo viejo y con el nuevo da 18.333 bytes iguales carácter por
carácter, así que a quien la use en español no le cambió nada.

Y la comprobación que de verdad importaba: **comparar el juego de CLAVES antes y
después.** Una clave rozada por accidente no da error — deja esa frase saliendo
en español para siempre. Sale exactamente una fuera (la vieja de la gráfica,
cuyo español se reescribió) y 44 nuevas. Ninguna otra se movió.

**Lo que se vio y no se tocó, porque es voz y no ortografía:** tres preguntas de
las habilidades dormidas empiezan por «Shall we…», que en inglés americano suena
británico y algo formal; y «A one-page CV», que en Estados Unidos sería
*résumé*. Las dos son de Eduardo.

**Y lo que no se puede arreglar desde aquí:** los rótulos que pone el servidor
—«Teléfono», «Instalada», «Se registraron», «Menos de una semana»— viven dentro
de `supabase/administracion.sql` (líneas 272, 279 y 354). Se traducirían
mapeándolos al pintar, no tocando la consulta.

### 0.7.89.1 · 4 sep 2026

**Dos claves repetidas del inglés, que tapaban otras.** Salió al verificar la
tanda anterior, y era mío. En `js/00b-textos-en.js` dos claves iguales no dan
error: **gana la última, en silencio.**

- `"Color"` la añadí para el `aria-label` del selector sin ver que ya existía
  más arriba con otra grafía. La mía iba después, así que tapaba la de todo el
  mundo. Se quita la mía.
- `"tu cuenta"` la escribí dos veces con el mismo valor. Ruido — pero del que
  hace perder media hora al siguiente que busque por qué «no le toma el
  cambio».

Y de paso, mis tres cadenas del selector estaban en inglés británico —«Your
colour»— mientras la clave de al lado decía «Color». Igualadas a sus vecinas.

**Quedan seis conflictos que no son de esta tanda**, apuntados aquí para quien
la lleve: cinco frases de hábitos —`servirme el café`, `comer`, `llegar a
casa`, `lavarme los dientes`, `cerrar la computadora`— que están en gerundio
arriba y en infinitivo abajo, así que hoy gana el infinitivo en los dos sitios;
y `Descartado`, que es «Dropped» en un sitio y «Discarded» en otro.

**Cómo se cazan, que no hay aviso ninguno:** recorrer el archivo y agrupar por
clave. Las que salgan dos veces con valores distintos son las que mienten.

### 0.7.89 · 4 sep 2026

**Mi perfil: tus datos arriba, la cuenta abajo y junta.** Lo pidió Eduardo con
la captura delante: «no veo lógico que arriba esté el inicio de sesión actual,
lo de Supabase, y hasta abajo otras cuentas y los botones; yo recomiendo poner
todo lo de ese tema abajo».

Tenía razón, y era peor de lo que parece: **el tema estaba partido en TRES.**
Arriba el estado de la sincronía y tu correo, en medio los campos de tu nombre,
y al final las otras cuentas y los tres botones. Además el correo salía dos
veces —en el estado y en la ficha— con dos letras distintas, que se lee como si
fueran dos cosas.

Ahora son **dos bloques con una raya en medio**:

| | |
| --- | --- |
| **Tus datos** | nombre, apodo, dispositivo, color |
| **Tu cuenta** | quién eres · cómo va la sincronía · con qué otras cuentas puedes entrar · qué puedes hacer |

**Y la chapa de «Actual»**, que es lo otro que faltaba: la ficha enseñaba tu
cara y tu correo, pero nada decía que ESA es la sesión abierta — y con otras
cuentas listadas justo debajo, eso se volvía una adivinanza.

**Fuera el nombre del proveedor.** «Al día con Supabase» pasa a **«Al día con tu
cuenta»**. Lo pidió por seguridad y por estética, y las dos razones valen:
anunciar dónde vive el progreso de la gente no le sirve a nadie salvo a quien
vaya a por él, y a quien lee esa frase el nombre de un proveedor no le dice nada
— lo que quiere saber es que SU cuenta está al día. Va como getter para que
pase por `tx()`: con una cadena fija se colaba «tu cuenta» en medio de una
oración en inglés. Y el error «Supabase respondió: X» pasa a «El servidor
respondió: X».

**Dos cosas que solo salieron al medir**, y las dos habrían pasado la revisión a
ojo:

- **La chapa no era menta ni de 10,5 px.** Dentro de la ficha manda
  `.perfil-quien span`, que es el estilo del CORREO, y le gana en especificidad
  a una clase sola: la chapa salía gris y del tamaño del correo — medido,
  `rgb(139,153,165)`. Con el selector largo va a **6,4 de noche y 5,33 de día**.
- **Un nombre largo empujaba la chapa fuera de la ficha.** El nombre era un nodo
  de texto suelto dentro de un flex, y a un elemento anónimo no se le puede
  poner `min-width: 0`: no encoge, y lo que se sale es lo de al lado. Ahora va
  envuelto en su propio `span` y se recorta él. Probado con 4, 17, 43 y 220
  letras: la chapa cabe entera en los cuatro y el cuerpo no desborda.

### 0.7.88.4 · 4 sep 2026

**La revisión de idioma, hasta el fondo.** La pidió Eduardo —«¿ya está todo
traducido?»— y la respuesta era que no: quedaban **setenta y tantas frases**
repartidas en tres capas, y cada capa la ve una herramienta distinta. Ninguna de
las tres sola habría encontrado ni la mitad.

| Herramienta | Qué ve | Qué NO ve |
| --- | --- | --- |
| Buscar `tx("...")` en el código | frases escritas ahí mismo | las que se piden con una variable |
| Recorrer las TABLAS de rótulos | los valores de una tabla | lo que nunca pide traducción |
| `?i18n=audita` + `faltantesI18n()` | lo que llegó a pedirla | lo que jamás la pide |
| **Leer la pantalla en inglés** | **todo lo que se ve** | lo que no se dibujó en ese paseo |

La cuarta es la única que cierra: recorrer las diecisiete vistas en inglés y
buscar palabras españolas en el `innerText`. Las otras miden intención; esta
mide resultado.

**Capa 1 — las tablas de rótulos.** `tx(STATUS_LABEL[st])`,
`tx(EXP_ETIQUETAS[k])`, `tx(TIPOS[t].nombre)`: la frase vive en una tabla de
nivel superior —que es donde tiene que vivir, porque un `tx()` ahí congelaría el
rótulo en el idioma de arranque— y ninguna búsqueda de literales la mira. En
inglés se veía «Compra», «Hito», «Meta», «Disponible», «Permanente»,
«Perdido», «Plan vencido», «Talentos logrados», «Etapas hechas», «Estrenos»,
«Semana», «Mes», «Año», «Columnas», «Panorama», «Mirador», «Gratuito»,
«Fundador», «al mes», «Recomendado» y las cinco anclas de ejemplo.

Los nombres de los planes se traducen porque **las frases de al lado ya lo
hacían**: la columna decía «Gratuito» debajo de un párrafo que decía «You're on
Free». Los precios no: son importes de verdad y los cobra Stripe.

**Capa 2 — lo que NUNCA pedía traducción**, y por eso el auditor no podía
verlo. Aquí estaban las peores, porque no fallan: simplemente salen en español.

- Los días de la semana del informe salían de una lista fija: «Tu día más flojo
  es el lunes» con la app en inglés. Ahora los da `Intl` (`nombreDeDiaLargo`),
  que además acierta la mayúscula que lleva el inglés y no el español — y por
  eso se quitó el `toLowerCase()`.
- La tira de «lo que abre cada nivel» decía «Rango Cartógrafo», «Nivel 12»,
  «Desbloqueado» y «Fundador».
- Los contadores que se componían pegando trozos: «2 de 4 etapas», «2/4
  etapas», «2 hechos · 1 sin terminar», «Permanente desde el…», «0 de 1 hoy»,
  «Último avance hace 3 días», «puntos para el nivel 8».
- La tira de atajos del mapa: «editar el mapa», «pantalla completa»,
  «deshacer».
- Y una frase MEZCLADA, que es la peor de todas: «Se desbloquea al completar
  **any** de los 2». La palabra iba traducida suelta dentro de un marco español.
  Se arregla como manda la regla de las frases con datos dentro: entera, con
  una sola clave.

**Capa 3 — el contenido del ejemplo.** «Ver un ejemplo completo» sembraba las
habilidades y las etapas en español mientras sus descripciones sí se traducían:
la ficha salía con el nombre en español y la explicación en inglés. Ahora
`mkS()` traduce el nombre y la categoría al guardarlos —son rótulos, no la
clave del catálogo— y el ejemplo entero nace en el idioma de quien lo pide.

**Y un fallo del motor, no del diccionario: `T` perdía los espacios de los
extremos.** La clave se busca recortada porque en el código las frases vienen
sangradas, pero varias plantillas **empiezan por un espacio a propósito** —son
un trozo que se pega detrás de otro: `` T` · última vez ${x}` ``—. Al encontrar
la clave recortada, `T` devolvía solo la traducción y ese espacio desaparecía:
en inglés salía «Synced· last time today». `tx()` ya lo hacía bien desde
siempre. En español no se veía nunca, porque ahí `T` devuelve el texto crudo sin
pasar por el diccionario; se cazó midiendo la misma plantilla en los dos
idiomas. Son seis sitios y se arreglan en el motor, no uno por uno. De paso
sobra el espacio que alguien le había metido al VALOR de «Al llegar arriba se
enciende con {0}.» para compensarlo a mano: era el mismo fallo parcheado en el
sitio equivocado.

**Comprobado al final**, en inglés y con el ejemplo sembrado: las diecisiete
vistas, la ficha de cada habilidad, cada talento en sus cuatro estados, cada
proyecto, los informes, la colección, los formularios, el catálogo, Ajustes, el
plan, el tutorial y el cuestionario. **Cero frases en español en pantalla y
`faltantesI18n()` vacío.** Y de vuelta en español, ninguna en inglés.

Dos cosas que se aprendieron midiendo, y valen para la próxima:

- **Recargar la pestaña no trae el archivo nuevo.** Los `<script src>` salen de
  la caché del navegador; media hora persiguiendo un arreglo que ya estaba en
  disco. Se fuerza con `fetch(src, {cache:"reload"})` sobre la dirección EXACTA
  —con un `?loquesea` se refresca otra entrada— y luego se recarga.
- **El auditor necesita un control.** Pedir a propósito una frase que no existe:
  si no aparece en `faltantesI18n()`, lo que está roto es la prueba.

### 0.7.88.3 · 4 sep 2026

**Los mundos no reaccionaban al ratón ni marcaban cuál estás mirando.** Tres
fallos, los tres de CSS, los tres cazados por Eduardo en una captura.

**1. Ningún mundo se marcaba al tocarlo.** `pintarSeleccion()` pone la clase
`mirando` desde el principio, y su comentario ya decía que «la que llevas
PUESTA lleva su palomita y la que estás MIRANDO lleva el aro» — pero la regla
`.mun-m.mirando` no existía. El JavaScript estaba bien; el aro nunca se
escribió, así que tocar un mundo para verlo arriba parecía no hacer nada.

**2. Solo el de Fundador respondía al cursor**, que es justo el único que no se
puede tener. La única regla de hover de la lista era `.mun-m.cerrado:hover`, la
que sube la opacidad de un mundo bloqueado. No había `.mun-m:hover`.

**3. Los ambientes tampoco, y este es el más sutil porque la regla sí existía:**

```css
.amb-m:hover .amb-mini { box-shadow: var(--sombra-s); }
```

`--sombra-s` es un **color**, no una sombra entera. Al resolverse queda
`box-shadow: rgba(0,0,0,.35)`, que no es válido, y la propiedad se cae a `none`.
No salta a la vista porque **el `var()` esconde el error del analizador**: la
regla se guarda entera y solo revienta al calcular el valor, así que en las
herramientas se lee escrita y correcta. Medido con `getComputedStyle`: `none`.
Ahora lleva las tres medidas delante, que es como ya se usaba esa variable en el
resto del archivo.

El aro se dibuja con `outline` y no con el borde: aquí el borde es una imagen
(`border-image`) y además ya lo usa «lo llevas puesto», así que las dos marcas se
ven a la vez sin pelearse. Es el mismo aro que ya tenían los ambientes.

**Y en Mi perfil, «Nombre de este dispositivo» sube por encima de «Tu color».**
Los tres campos de arriba se escriben; el color es lo único que se toca, y va al
final.

Medido: tocar Averno le pone un aro menta de 2 px de verdad mientras «Noche de
expedición» conserva su marca de puesta, sin confundirse; con el cursor encima
un mundo pasa de `rgb(29,37,48)` a `rgb(34,44,57)` y un ambiente de `none` a
`rgba(0,0,0,.35) 0 6px 18px`, y los de al lado siguen sin nada. En modo claro el
aro da 3,41 sobre el fondo —por encima del 3 que pide una línea— y el tono del
cursor es el «levantado» de la paleta.

### 0.7.88.2 · 4 sep 2026

**La pantalla de la primera vez, ensayable desde el modo administrador.**
Sale una vez en la vida de un perfil, así que revisarla costaba vaciar la app y
empezar de cero. Ahora hay un botón en «Norata por dentro», al lado del
escaparate de celebraciones y por el mismo motivo, y **abre un ensayo**: lleva
su propio rótulo en amarillo, el botón dice «Cerrar el ensayo» y al cerrarse
devuelve idioma, moneda y la marca de contestada a como estaban, y te deja
donde estabas mirando.

Que sea un ensayo no es prudencia de más: `regionMoneda` cambia la moneda **sin
convertir** —lo correcto en un perfil recién nacido, que no tiene ni un importe
guardado— y en un perfil con años dentro eso dejaría los mismos números
leyéndose como dólares. Medido con un talento de $4.500 con $1.800 invertidos:
se toca inglés y euros dentro del ensayo, se cierra, y las dos cifras y las tres
llaves vuelven idénticas.

**«beta» en el botón de inglés.** Lleva un día en vivo y cada recorrido saca
frases nuevas; decirlo por delante cambia lo que alguien hace al toparse una.
Es una bandera en `IDIOMAS` y se quita borrándola, sin tocar ninguna pantalla.

**Los tres botones de la cuenta, dos arriba y uno abajo.** Los de arriba no te
quitan nada —traer los cambios, y entrar con otra cuenta, que además conserva
la de ahora— y el de abajo toca la sesión. Tres botones iguales del mismo alto
no dicen cuál pesa. Por debajo de 380 px vuelven a apilarse: dos de esos
rótulos en media pantalla de teléfono parten en tres renglones.

**Y otra tanda de traducción**, de recorrer otra vez la app entera en inglés: la
sección de cambiar de cuenta que él vio, las tarjetas del escaparate de planes
—«al mes», «una sola vez», los pies y la garantía—, las anclas sugeridas de una
misión con su «Después de», «Ver la rama completa», los `aria-label` de plegar
una rama, y la pista del ＋ de un tablero, que estaba traducida a medias.

De paso, un doble `tx()` en el título de Ajustes: `seccionesAjustes()` ya
traduce desde ayer, así que el segundo pase buscaba el inglés en el diccionario
y lo apuntaba como si faltara.

### 0.7.88.1 · 4 sep 2026

**Lo que se había quedado en español con la app en inglés.** Eduardo lo vio en
el menú de su ficha, y de tirar del hilo salieron treinta y ocho frases más.

*El menú de la ficha.* «Mi perfil», «Mi plan», «Mis módulos», «Mi apariencia» y
«Mi almacenamiento» salían en español ahí y en inglés en el índice de Ajustes:
**la misma lista se dibuja en DOS sitios y solo uno traducía.** Ahora se traduce
en `seccionesAjustes()`, que es de donde salen los dos, y el segundo pase sobra.

*«Look» decía el interruptor de claro y oscuro, y ahora dice «Theme».* «Look» se
queda para «Mi apariencia», que es la pantalla de mundos y ambientes.

*Los mundos y los recolores ya se renombran.* Estaban traducidos en el
diccionario desde el primer día pero los sitios que los pintan no llamaban a
`tx()`, así que salían las descripciones en inglés y los nombres en español.
Con ellos van sus cinco rangos —lo que de verdad separa un mundo de un
recolor es que te RENOMBRA lo que llevas recorrido— y las dos chapas,
«Predeterminado» y «Nuevo».

*Y el resto, que salió de recorrer las nueve pantallas más los cinco paneles de
Ajustes con la app en inglés y recoger todo el texto visible que aún tenía pinta
de español.* Los rótulos de crear («Nuevo tablero», «Nueva rama», «Nueva
habilidad»), los `aria-label` de los botones de añadir —que solo lee quien usa
lector de pantalla, y por eso nadie los había visto—, los mandos del zoom del
lienzo, lo que dice cómo va un encargo, los cinco rangos de expedición y lo que
se anuncia al conseguirlos, la nota de la zona horaria y los dos enlaces del
pie. **Los documentos legales siguen en español a propósito; lo que estaba mal
eran sus enlaces.**

*Un cambio de copia en español, de paso:* «Reliquia es de Fundador» pasa a
«Solo Norata Fundador tiene Reliquia». La frase de antes daba una clave
—«{0} es de {1}»— que se podía confundir con cualquier otra cosa.

Medido: nueve pantallas, cinco paneles y la reja de apariencias en inglés, y
**no queda ni una frase sin traducir ni una clave sin entrada**. En español,
las mismas superficies siguen exactamente igual.

### 0.7.88 · 4 sep 2026

**Una misión puede decir después de qué va a pasar.** Un campo opcional bajo el
nombre, una línea en la tarjeta, y nada más.

Hasta ahora una misión decía QUÉ haces y QUÉ DÍAS; el momento lo ponía la fuerza
de voluntad, que es justo lo que falla los martes. La conducta nueva se sostiene
cuando se engancha a una que ya existe —eso es lo de Fogg (2019)—, y esa era la
pieza que faltaba: Norata ya acertaba en las dos difíciles, porque celebra al
cumplir y porque las Habilidades son identidad y no metas.

- **El «Después de» vive en la caja, no en lo que escribes.** Lo guardado es
  «servirme el café» y la frase se arma sola en la tarjeta. Sin eso, media app
  acabaría con «Después de después de comer».
- **Cinco sugerencias**, por lo mismo que las llevó la pregunta 3 de la
  bienvenida: un campo vacío que pide una frase pide ESCRIBIR donde todo lo demás
  pide ELEGIR. Son cosas diarias y a la misma hora, que es lo que las hace servir
  de gancho — «cuando tenga tiempo» no es un ancla.
- **Opcional de verdad**: sin ancla, la clave ni se guarda, y la tarjeta se ve
  exactamente igual que antes. Vaciar el campo la borra.
- **NO es un recordatorio, y conviene que no se convierta en uno**: sin hora, sin
  aviso y sin que la app compruebe nada. En cuanto pida permisos del sistema deja
  de costar una tarde y pasa a ser otro proyecto.

Y sin prometer nada: Gardner y sus colegas (2024) avisan de que formar el hábito,
por sí solo, puede no bastar —el contexto pesa tanto como la repetición—, así que
esto se presenta como lo que es: un campo que ayuda a recordar.

### 0.7.87.2 · 4 sep 2026

**Se acabó «aparato».** La app entera decía «dispositivo» y la palabra se coló
tres veces en pantallas nuevas. Eduardo la paró y pidió el barrido completo:
«de todos lados, no por tandas». **117 cambios en 32 archivos, de una pasada.**

Lo único que el usuario leía estaba en **las dos páginas legales** —términos y
aviso de privacidad, seis apariciones entre las dos—. El resto son comentarios
del código, esta misma lista, los LEEME y las láminas.

**Lo que NO se tocó, y es la mitad del trabajo.** `aparato` es también el nombre
de una columna de verdad —`public.pulsos` y `public.tropiezos`—, y `aparatos` y
`dos_aparatos` son claves del JSON que el panel lee (`m.aparatos`). Renombrarlas
no es cambiar un texto: es un despliegue, y la app se queda rota hasta que el
SQL se corra en el servidor. Así que en los `.sql` solo se tocó lo que va
detrás de `--`, y no cambió ni una línea de código.

Y dentro de esos comentarios había una trampa que un barrido ciego se lleva por
delante: una **consulta comentada** —la número 4 de `medicion.sql`— que está
ahí para pegarla y correrla. El barrido le había cambiado
`count(distinct aparato)` por `dispositivo`, que no existe como columna. Se
devolvió: **una consulta comentada sigue siendo código.**

Comprobado: los 26 archivos parsean —un global real de cada uno—, sin aviso de
fallo ni errores en consola; ningún cambio cayó dentro de un `tx()` ni de
ninguna cadena, solo comentarios; las dos páginas legales ya no dicen la palabra
y siguen leyendose; y el panel sigue leyendo `m.aparatos`, que es lo que el
servidor devuelve.
### 0.7.87.1 · 4 sep 2026

**La categoría de una habilidad también es un rótulo, y se quedaba en
español.** Quien armaba su tablero con las tres preguntas teniendo la app en
inglés acababa con «Listening» dentro de «Vida adulta»: el nombre traducido y
el grupo no.

Se veía peor en cuanto añadía una del catálogo, porque ese camino sí traducía:
la lista de Habilidades quedaba con «Adult life» y «Vida adulta» como dos
grupos distintos, y el filtro de arriba los ofrecía como dos categorías
separadas cuando son la misma.

La regla es la que ya estaba escrita para el nombre: **`SKILL_CATALOG` está en
español porque es la clave interna —es quien decide icono y color, y buscar por
el nombre inglés no encontraría nada—, pero lo que se GUARDA dentro de la
habilidad es lo que la persona va a leer.** Los caminos
(`js/10j-caminos.js`) y el catálogo ya lo hacían así; faltaba la bienvenida.

De paso, la ficha de una habilidad (`js/06-detalle.js`) enseñaba «Sin
categoría» sin traducir. Era la única de las dos pantallas que lo hacía: la
lista de Habilidades ya lo tenía envuelto.

Las ocho claves ya estaban en el diccionario —las seis categorías, «General» y
«Sin categoría»—, así que no hizo falta tocarlo.

Y al mirar ese filtro salió el tercero: el primer chip decía «Todas» en la app
en inglés. Ese sí es del programa, pero es a la vez el rótulo y el VALOR con el
que se compara, así que se traduce solo al escribirlo — traducirlo en la lista
dejaría `activeCategory` en inglés y el filtro no encontraría nada al volver al
español. **Y se traduce ESE y no los demás:** las otras categorías salen de las
habilidades de la persona, y pasarlas todas por `tx()` sería traducir sus datos
—una categoría suya llamada «Guardar» se volvería «Save» sola—.

Comprobado sembrando el tablero en inglés desde cero y añadiendo encima una del
catálogo: las siete habilidades salen con «Creativity», «Home», «Adult life» y
«Health», y el filtro ofrece esos cuatro grupos con «All» delante, en vez de los
ocho que salían mezclando idiomas.

### 0.7.87 · 4 sep 2026

**Las tres preguntas de la bienvenida, rehechas enteras.** Cinco encargos de
Eduardo sobre la misma pantalla, y los cinco salieron de mirarla con ojos de
quien la ve por primera vez.

**Van primero, y ahora se dice en los cinco módulos.** Mientras la bienvenida
siga sin contestarse, el botón de menta de cualquier pantalla vacía es ella y
lo del módulo baja a `btn-soft`: quien empezaba por «Crear mi primera misión»
se ponía a crear cosas sueltas sin haber elegido siquiera el ritmo con el que
sus habilidades bajan. Es recomendación y no puerta cerrada — el botón propio
sigue ahí, al lado.

Se recuerda en `settings.bienvenida`, y quien ya tenía la app montada a mano
queda marcado como `previa` al abrir: sin eso, un tablero de meses vería la
recomendación el día que vaciara un módulo, y el cuestionario le añadiría ramas
encima de las suyas.

Y son **dos botones, no tres**. El hueco que la regla de `.empty .stack`
reserva en escritorio da para dos, y con tres se descuadran las cinco pantallas
vacías a la vez. Medido antes y después: los cinco montones miden 134 px y la
burbuja cae a 264 en cuatro y a 274 en el Resumen, exactamente igual que antes.

**Los ocho títulos empiezan por un verbo en primera persona**, como el único
que ya lo hacía. «Salud y cuerpo» era un tema; «Mover mi cuerpo» es algo que
uno va a hacer.

| Antes | Ahora |
| --- | --- |
| Salud y cuerpo | Mover mi cuerpo |
| Aprender algo | Aprender algo nuevo |
| Crear cosas | Dibujar y pintar |
| Ordenar mi dinero | *(ya estaba)* |
| Casa y cocina | Cocinar en casa |
| Descanso y calma | Descansar de verdad |
| Gente que quiero | Cuidar a mi gente |
| Carrera y trabajo | Avanzar en mi trabajo |

**Las dos habilidades de un área tienen que ser del mismo oficio.** Dos no lo
eran y lo cazó Eduardo: «Crear cosas» creaba Dibujo y Escritura —dos artes que
no se practican igual— y «Gente que quiero» creaba Oratoria y Carisma, que es
hablar en público y no es cuidar a nadie. Repasadas las ocho contra el
catálogo, esas dos eran las únicas cuyas habilidades caían en categorías
distintas o describían otra cosa; las otras seis ya estaban bien.

- La creativa se estrecha a **Dibujo · Pintura**, que es lo que sus talentos
  decían desde siempre: «diez bocetos», «llenar un cuaderno». La rama se sigue
  llamando Creatividad, que es donde caben después la escritura o la foto.
- La social pasa a **Carisma · Escucha**, y `Escucha` nace en el catálogo para
  esto. A `Carisma` se le quitaron «escucha» y «empatía» del léxico: dos
  habilidades que reclaman la misma palabra convierten el acierto de
  `adivinarHabilidad` en un sorteo. Y su léxico no lleva **términos de dos
  palabras**: la lista se parte por espacios, así que «sin interrumpir»
  entraba como «sin», que sobrevive al filtro de paradas y le habría dado
  puntos a Escucha en cualquier título con un «sin» dentro —«Un día entero sin
  prisa», por ejemplo—. Comprobado después: ese título ya no propone ninguna.

Los seis pares se comprueban de un vistazo, y es la prueba que hay que repetir
al tocar esta lista: las dos habilidades de cada área tienen que caer en la
misma categoría de `SKILL_CATALOG`. Hoy las ocho lo cumplen.

**Seis talentos por rama, y en rombo.** Eran cinco en fila, y una fila enseña
de Talentos justo lo único que no tiene de especial: que las cosas van en
orden. Ahora es uno arriba, dos caminos de dos y una cima que se abre con
CUALQUIERA de los dos, así que la primera rama que alguien ve ya trae dentro
las tres cosas que el lienzo sabe hacer: encadenar, abrirse y volver a
juntarse.

Los dos caminos no son dos mitades cualesquiera: uno es la **constancia**
—sostener algo en el tiempo— y el otro son las **marcas** —logros que se
cierran de un golpe—. A quien se le rompa la disciplina le queda una ruta viva,
que es lo que un mapa puede hacer y una lista no.

Medido con tres áreas puestas: 6 talentos por rama, el acomodo automático los
reparte en cuatro capas (110 · 325 · 540 · 755) con el rombo simétrico, solo el
primero sale `available` y los otros cinco con candado, y la cima lleva su
sello **O**.

**Las tejas de las áreas van de línea y no macizas.** Ocho manchas de ocho
colores apiladas de dos en dos, en la primera pantalla que alguien ve, son ocho
cosas peleándose por la mirada justo donde lo que hay que leer es el título.

El tono sale del de trazar hundido otro tanto con `--hundir-trazo`, y esa
segunda vuelta es lo único que lo hace funcionar de día: `--paleta-N-linea`
está calculada contra la TARJETA, y la teja se apoya en `--sup-panel`, que de
día es más oscuro. Medidos los ocho sobre su propio fondo:

| | Antes (maciza) | Solo `--oc-l` | Como quedó |
| --- | --- | --- | --- |
| Noche | — | 7,07 – 12,20 | **7,07 – 12,20** |
| Día | — | 2,07 – 4,13 | **4,13 – 6,93** |

De noche la teja se ve del tono exacto que tenía, solo que vacía por dentro,
porque `--hundir-trazo` vale 0% ahí. Marcada, se rellena con un velo del 16% —
la única pista de color que le queda a una tarjeta que ya está bordeada—, y el
peor de los ocho (el amarillo) da 3,98 de día y 5,50 de noche sobre ese velo.

Lo que costó media hora: **una comilla inversa dentro de un comentario de un
template literal** parte el archivo entero. Misiones dejó de dibujarse con un
error que hablaba de `stack` y no de comillas. El comentario de Proyectos ya
avisaba de esto; ahora también el de Misiones.

Se subió sobre la 0.7.86.3 con un `cherry-pick` en un worktree aparte, porque
la carpeta donde se construyó llevaba 29 commits de retraso y otra sesión
estaba escribiendo en ella. Los seis conflictos eran todos el mismo patrón que
ya describe la entrada de la 0.7.84: ellos habían envuelto el texto con `tx()`
y yo había cambiado la estructura debajo. Se resuelve quedándose con lo suyo y
volviendo a poner lo mío dentro — y las frases nuevas van al diccionario, que
es el paso que se olvida.

### 0.7.86.5 · 4 sep 2026
**Los cinco rangos dejan de ser alias de los acentos de la casa.**

Eduardo preguntó si las celebraciones se ven afectadas por los recolores.
Midiéndolo salieron dos fallos, y el segundo llevaba ahí desde el principio.

**1. Un ambiente movía el color de un rango.** Los cinco iban en `--mint`,
`--celeste`, `--rosa`, `--astro` y `--coral`, y tres ambientes redeclaran
`--mint` dentro de la escena — lo hacen a propósito, con un selector más
específico (`html[data-apariencia="x"] .ncel`), que es como un ambiente llega a
una escena que por lo demás se queda de noche. Consecuencia: con **Escarcha**
puesto, Andante valía `#8ecdf5`, **exactamente el mismo color que Rastreador**,
y los dos aparecen juntos en el estante de medallas. Con **Tinta**, Andante
salía hueso; con **Marea**, turquesa.

**2. Y dos rangos ya se confundían sin ningún ambiente.** Rastreador (celeste
`#8ecdf5`) y Cartógrafo (`--astro`, `#cfe2f7`) estaban a **18,4** de distancia
de color en la casa — los dos son azules claros—; y el `--astro` estaba a
**16,6 del BLANCO**, que es justo el color de la estrella recién encendida, así
que en la constelación del cartógrafo no se distinguía cuál acababa de nacer.
El comentario del código decía que el astro «separaba» rosa de coral; era falso
y ahora cuenta lo medido.

**La solución: familia propia `--rango-*`, cerrada y verificada.** No son alias
de nada, ningún ambiente los declara, y se validan como CONJUNTO. Cartógrafo
pasa de azul pálido a un verde oliva de pergamino (`#bcd977`, `#4f6b12` de
día), que es además lo que evoca un mapa viejo.

| | Antes | Ahora |
| --- | --- | --- |
| Par más cercano, de noche | 18,4 (y 0,0 con Escarcha) | **38,8** |
| Par más cercano, de día | 30,4 | **30,4** |
| Peor contraste sobre el cielo | 8,09 | **8,09** |
| Peor contraste sobre la tarjeta clara | 5,40 | **5,40** |
| Lo más cerca del blanco | 16,6 (Cartógrafo) | **34,5** (Rastreador) |

Comprobado en los **siete ambientes por los dos modos** —catorce combinaciones—
y en los tres mundos que renombran rangos: los cinco tonos salen idénticos y
sin un solo duplicado. La pantalla de Mi expedición sí cambia con el modo
claro, y ahí toma las cinco parejas de día.

**Lo que NO cambia:** el ambiente sigue tiñendo la escena por donde debe —el
cielo, el rescoldo del centro y las tarjetas de lo desbloqueado—; lo que deja
de mover es la identidad de un rango, que se lleva puesta durante meses y no
puede cambiar de color por probarse un recolor.

### 0.7.86.4 · 4 sep 2026

**La app estaba rota de verdad, y no era la caché.** Ayer se subió como una
caché envenenada lo que era un error de sintaxis en `js/10g-informe.js`: el
paso que envolvió los textos para traducirlos escribió `tx("Con ritmo"):` como
CLAVE de un objeto, y una clave no puede ser una llamada a función. El archivo
entero dejaba de compilar, y con él se caía el arranque.

Cómo se me pasó, que es lo que importa: comprobé los 26 archivos con `import()`
—la prueba correcta— pero **la pestaña estaba en `/login/`, que solo carga
ocho**, y `10g-informe.js` no es uno de ellos. La prueba dijo «todo bien»
porque nunca miró el archivo roto. Al hacerla en la página de la app salta a la
primera. Y hay una forma de que la ubicación no se pierda: una página de prueba
que registre `addEventListener("error")` ANTES de los `<script>` da archivo,
línea y columna; la consola a secas solo dice «Unexpected string».

De paso, ese mapa de colores se agrupaba por el RÓTULO de `projectHealth`, que
va traducido: en inglés no habría coincidido con ninguna clave y las seis
barras habrían salido del mismo azul de reserva. Ahora se agrupa por `h.key`,
que es interna y no cambia de idioma, y el rótulo se guarda aparte para
escribirlo.

Y los cinco veredictos que seguían en español —«Terminado», «Descartado»,
«Estancado», «Enfriándose», «Casi listo»— ya están traducidos. El barrido no
los vio porque se devuelven como propiedad de un objeto.

**La pantalla de idioma y moneda no se repite, y está medido.** Se contesta una
vez: al continuar se guarda `regionLista` en el perfil, y quien ya tenía datos
el día que llegó esta versión no la ve nunca. Cinco aperturas seguidas y un
perfil con datos pero sin la llave: cero apariciones.

### 0.7.86.3 · 3 sep 2026

**La primera pantalla ya recibe.** Idioma y moneda se preguntan antes que nada
—antes del tablero y antes del tutorial— y salían con un compás genérico, un
«Antes de empezar» y dos preguntas frías: sin decir dónde estabas, sin saludar
y sin explicar por qué se te preguntaba eso. Lo paró Eduardo en cuanto la vio
en su sitio.

Ahora lleva el logo de Norata arriba, un saludo, una línea que dice qué es la
app y otra que dice para qué son las dos preguntas —y que no son definitivas—.

**El saludo es distinto al del tutorial** («Te doy la bienvenida») a propósito:
el tutorial llega después y explica los módulos. Son dos momentos, no dos
veces el mismo.

La cabecera va centrada y las preguntas no: arriba se presenta la app y eso se
lee como un cartel; abajo se elige, y una lista de opciones centrada no tiene
dónde alinear la vista. El logo sale de `logoNorata()`, el mismo del menú, y
cae al compás si por lo que sea no estuviera dibujado.

Medido: el logo da 14,5 de contraste de noche y 15,7 de día —`--marca` cambia
sola—, los dos textos 5,3 y 6,2, y a 360 × 480 la tarjeta se recorre con el
logo y el botón alcanzables.

### 0.7.86.1 · 3 sep 2026

**Las constelaciones de un mundo se quedan con sus VÉRTICES.** Eduardo, viendo
Averno: «no representan correctamente ninguna de las formas». Tenía razón y la
causa era el muestreo: se sembraban estrellas a intervalos IGUALES de recorrido,
y eso se come justo lo que hace reconocible una silueta. Las esquinas caen entre
dos muestras, así que el pentagrama de Abadón salía como un polígono cualquiera
y la calavera de Ceniza como un hexágono.

Ahora se muestrea denso y se simplifica con **Ramer-Douglas-Peucker**, que
conserva los vértices y los extremos de las curvas y tira los puntos que caen
sobre una recta ya dibujada. Con eso la forma se lee aunque tenga la mitad de
estrellas.

**Y se acabó el tope de una estrella por nivel**, que lo pidió él: manda la
forma. Esa atadura ya se había roto en la 0.7.65 para las figuras de la casa
—`ncelHasta()` reparte el progreso entre las que haya— y aquí solo faltaba
aprovecharlo. Averno va de 21 a 34 estrellas según la figura; la escuadra de
Blueprint se queda en 6, que es lo que pide una escuadra.

Cuatro detalles que costaron su rato:

- **Hay que empezar por una esquina.** Una figura cerrada se recorre en
  círculo, y el punto por donde arrancas se conserva siempre por ser un
  extremo del recorrido — con lo que la esquina que tenía al lado se pierde. Se
  rota el contorno al punto más lejano del centro, que en una silueta es
  siempre un pico.
- **Una curva pura no tiene vértices** y el simplificador la reduce a nada. Los
  ojos de Ceniza, un aro: ahí se vuelve al reparto uniforme, que para un
  círculo es lo correcto.
- **El umbral se afloja hasta entrar en el tope**, empezando fino. Así una
  silueta sencilla conserva todos sus vértices y una muy picada pierde primero
  los detalles pequeños, que es el orden correcto.
- **El recorrido denso se mide UNA vez por pieza.** `getPointAtLength` es lo
  caro, el umbral se prueba hasta cinco veces, y remuestrear en cada intento
  costaba 276 ms para los cinco rangos de Averno. Midiendo una vez son 106, y
  0,1 con la caché caliente.

Las estrellas se achican con la raíz del número cuando pasan de trece: a los
radios de siempre, una calavera de treinta y cuatro salía como una mancha en el
estante.
**Los diez caminos, también en inglés** — 347 frases: los nombres, los
peldaños, los pasos de cada uno, las ramas y las misiones que traen. El JSON se
queda en español y se traduce al dibujar, porque `caminos/caminos.json` lo
genera `caminos/app.py` desde `plantillas/LEEME.md`: traducirlo a mano lo
borraría el generador.

**Y, sobre todo, esta versión existe para limpiar una caché envenenada.** Al
publicar la 0.7.84, alguien abrió la app justo dentro del minuto que tarda
GitHub Pages en desplegar. Su CDN no cambia todos los archivos a la vez, así
que el service worker instaló una mezcla y se quedó con ella: `CACHE` ya decía
`norata-0.7.84`, y **ese número es el único canal por el que llega una versión
nueva**, así que ese dispositivo no se iba a arreglar solo nunca.

Lo que se vio: «Uncaught SyntaxError: Unexpected string (línea 825)» y media
app sin responder. Comprobado que **no era el código**: los 26 archivos
publicados compilan sin un solo error —cargados uno a uno con `import()`, que
los compila en su propio ámbito y por eso no choca con lo ya declarado— y la
app del live carga entera desde otro navegador.

Subir el número reinstala el worker, que se trae los archivos de nuevo y tira
el almacén viejo. Es el arreglo y no hace falta que nadie toque nada.

**Lo que esto deja escrito, porque va a volver a pasar:** publicar y abrir la
app en el mismo minuto es la ventana peligrosa. Con `cache-first` desde 0.7.38,
un dispositivo que se envenene ahí se queda envenenado hasta la siguiente versión.
El `?h=` de `css/mundos.css` y de `caminos/caminos.json` existe justamente por
esto, pero solo cubre lo que NO está en `ASSETS`; lo que sí está viaja en el
`addAll` de la instalación y ahí no hay huella que comprobar.

### 0.7.86 · 3 sep 2026

**Ya se elige el color de tu círculo.** El círculo con tu inicial sacaba su
color de un sorteo estable a partir del identificador de la cuenta, y con ocho
colores dos cuentas coinciden más a menudo de lo que parece. Eduardo vio las
suyas **las dos en rosa, una debajo de la otra, y las dos diciendo «Eduardo»**
— que es justo el momento en que el círculo tenía que servir para algo. Un
sorteo no puede prometer que salgan distintas, así que ahora se elige.

Nueve casillas en **Mi perfil**, debajo del apodo: «el de siempre» —el que sale
del identificador, para poder volver sin adivinar cuál era— y los ocho. Se
guarda al tocarlo, sin botón de confirmar: es una decisión de un golpe,
reversible en otro, y el resultado se ve en el mismo instante en la ficha de
arriba. Pedir además un «guardar» sería preguntar dos veces lo mismo.

Tres cosas de cómo está hecho:

- **El color viaja con la cuenta, no con el dispositivo.** Va dentro del perfil,
  al lado del nombre y el apodo, porque es parte de quién eres: verse de un
  color en la computadora y de otro en el teléfono sería peor que no poder
  elegirlo. Por eso lo respetan también la fila de la lista de cuentas y el
  saludo de la puerta.
- **Se valida contra la lista**, y no es paranoia de manual: ese valor llega del
  servidor y acaba metido en un `style=`. `colorValido()` devuelve vacío a
  cualquier cosa que no sea uno de los ocho, que es exactamente lo que hace
  volver al color de siempre.
- **Los tres sitios que guardan el perfil pasan el color.** El guardado
  reemplaza el perfil entero, así que mandar solo lo que cambió borra el resto
  — la misma trampa que ya tenía el apodo, ahora con un campo más. Medido en
  las dos direcciones: cambiar el nombre no borra el color, y elegir color no
  borra un apodo recién escrito.

**Y los dos «dispositivo» que quedaban**, en el panel de números. Había que cambiar
la frase **y su clave** en `js/00b-textos-en.js` a la vez: `tx()` busca por la
frase en español, así que tocar solo una de las dos deja el inglés sin
encontrarla y esa línea vuelve a salir en español, callando. Ya no queda
ningún texto visible con esa palabra en toda la app.

Medido: las nueve casillas en una fila a 412 px —con 30 y separación de 10 se
caía la novena a un segundo renglón, que se lee como si sobrara— y en dos a
320 sin desbordar, con objetivo de dedo de 42 px sobre círculos de 28.
### 0.7.85 · 3 sep 2026

**El botón de crear una rama abre un cajón con diez caminos ya armados.**
Cada uno trae la rama entera —de doce a catorce peldaños encadenados, con sus
pasos, sus plazos, sus habilidades y las misiones que la alimentan— sacada de un
método que ya funcionó. Vienen con Pro.

Dónde vive: **en el botón de crear**, y no en una sección propia. Es el instante
en que alguien se queda mirando un lienzo vacío, y un catálogo guardado en el
menú no lo encuentra nadie. Dentro, «De cero» sigue siendo la primera opción y
hace exactamente lo de siempre.

**Los datos NO van en `ASSETS`, y es a propósito.** Son 21 KB que solo necesita
quien abre el cajón, y solo si paga; en la lista de instalación se los bajaría
todo el mundo, y el arranque son hoy una petición y ~120 ms. Se piden al abrirlo,
con `?h=<huella>` en la dirección porque lo que no está en esa lista no lo
renueva nadie. `sw.js` ya sabía comprobar esa huella, así que no hubo que
tocarlo.

**El LEEME manda y el JSON se genera.** `caminos/app.py` saca los 132 peldaños
de `plantillas/LEEME.md`. Escritos dos veces se desincronizan a la primera
corrección, y la copia que se queda vieja es siempre la que nadie mira.

Cinco decisiones que el código explica con su motivo:

- **El tope se mira DENTRO del cajón, no antes.** Se abre igual cuando no caben
  más ramas o cuando no hay plan, con las cartas apagadas y el cuadro que dice
  por qué. Es la diferencia entre un escaparate y un muro con un precio: sin eso,
  quien no paga nunca vería los caminos, así que nunca los querría.
- **La vista previa es obligatoria.** Es la misma regla que gobernará a la IA
  cuando llegue: propone, tú confirmas. Su cuenta acaba en «0 datos tocados».
- **Lo que se crea no lleva marca de origen.** Los mismos objetos que salen de
  `savePerk()` y `saveProject()`. Lo único que se apunta aparte es la rama, en
  `state.ui.caminos`, y `10-fusion.js` la une para que el sello no se pierda al
  abrir en otro dispositivo.
- **Nunca se fusiona con una rama que ya existe**: si «Salud» está ocupada, la
  nueva es «Salud 2». Eso resuelve solo el problema de repetir un camino — la de
  antes se queda entera con su historial y no hay nada que sobrescribir.
- **El método se usa, la marca no.** La ley deja fuera del derecho de autor los
  métodos y los planes, pero los nombres son de sus titulares: en pantalla va el
  principio con palabras propias («plan de intervalos progresivos»), la obra se
  cita en la referencia, y hay descargo de no afiliación.

Un sello con forma de mapa marca las ramas que vinieron de un camino, y el mismo
dibujo marca en el cajón los que ya tienes. Al aceptar, una celebración de las
pequeñas que no felicita: señala el primer peldaño, que es lo único que se puede
hacer mañana.

**Un fallo que salió midiendo:** el sello estaba puesto en `branchHeader()`, que
está escrita y **no la llama nadie** — el mismo caso de `planPermite()`. Ahora va
en las dos cabeceras de verdad, las de `06-detalle.js`.

### 0.7.84 · 3 sep 2026

**Norata habla inglés.** Se elige el idioma y la moneda, y las dos preguntas
salen antes de nada la primera vez que alguien abre la app.

**1.332 frases traducidas, ninguna a medias.** El motor está en
`js/00-idioma.js` y el diccionario en `js/00b-textos-en.js`. La clave de cada
frase es la propia frase en español: `tx("Guardar")` busca "Guardar" y, si no
está, devuelve "Guardar". Con mil trescientas frases repartidas en veintitrés
archivos, inventar una clave por frase obligaba a tocarlas todas antes de poder
enseñar nada, y a vivir con que un despiste dejara `ajustes.perfil.titulo` en
pantalla. Así lo que falte sale en español, nunca roto.

Se llama `tx` y no `t` porque `t` era ya el nombre de una variable local en
cuarenta sitios: ahí la traducción habría reventado en silencio.

**La moneda ahora convierte.** MXN, USD y EUR. Hasta aquí el comentario del
código decía que cambiar de moneda NO convertía nada, y el argumento era bueno
—no se sabe a qué cambio estaba cada compra— pero la conclusión estaba mal:
para quien se mudó, un talento de $1.890 pasando a decir «$1.890 USD» no es un
dato conservado con honestidad, es treinta mil pesos donde había mil
ochocientos. Se convierte una vez, con el tipo de cambio delante y editable, y
guardando antes una copia entera con la máquina que ya existía para los
conflictos de sincronía.

**El tipo de cambio se pregunta al servidor.** Función `cambio` en Supabase
(ver `supabase/LEEME.md`), pedida solo al abrir el selector —nunca al
arrancar— y con la tabla del código como red de abajo. Al escribirla salió que
la tabla de referencia estaba a ojo: decía 18,50 el dólar y 21,80 el euro
cuando los dos proveedores daban 17,0 y 19,7.

**Los meses y los días dejan de estar escritos a mano.** Había cinco listas en
español en cinco archivos; ahora los da `Intl` desde `nombreDeMes()` y
`letrasDeSemana()`. El español sale idéntico y el inglés sale con la mayúscula
inicial que lleva allí y aquí no.

**Discos con el símbolo, no banderas.** Una bandera es un país y una moneda no
lo es: el euro no es de ninguno. Cada opción con su color, porque el peso y el
dólar comparten símbolo — y el dólar con dos palos, que es lo que lo separa
del de peso. La moneda va maciza y el idioma en aro: de los ocho colores del
usuario con tinta oscura encima, siete pasan el 4,5 de un texto en los dos
modos y el lila da 3,67 de día.

**Las tres cosas que costaron una revertida cada una**, y valen para la
siguiente tanda:

- **La herramienta tiene que leer el archivo como lo lee JavaScript.** La
  primera versión envolvía por expresión regular y metió 24 llamadas dentro de
  cadenas con comillas simples, donde `${...}` es texto y no un hueco: la
  pantalla habría impreso `${tx("Nuevo")}`.
- **Nada que se traduzca puede vivir en una CONSTANTE de nivel superior.** Se
  evalúa una vez al cargar el archivo y se queda con el idioma de arranque.
  Mordió con `CONTRA` en `10f-informes.js`, y no se veía porque vive en un
  `title`.
- **Una clave que sirve para dos frases traduce mal una de las dos.**
  «{0} de {1}» valía para «3 de septiembre» y para «Septiembre de 2026».

**Lo que queda en español a propósito:** el contenido de los diez caminos
(363 frases en `caminos/caminos.json`, que además genera `caminos/app.py`
desde `plantillas/LEEME.md`, así que traducir el JSON a mano lo borraría el
generador) y las dos páginas legales, que son un documento jurídico y no una
pantalla.

**Para que el cambio de moneda use el cambio del día hay que correr dos pasos
en Supabase** (`supabase/tipos-de-cambio.sql` y desplegar la función). Sin
ellos no se rompe nada: se usa la tabla del código y la pantalla dice que es
una referencia.

### 0.7.83 · 3 sep 2026

**Norata ya tiene aviso de privacidad y términos, publicados y enlazados.** Era
el bloqueador más viejo de la lista —desde el 22 de agosto— y el único que no
dependía de escribir código, sino de tres datos que solo tenía Eduardo.

Dos páginas nuevas, servidas por el mismo GitHub Pages que la app:
`mi.norata.app/privacidad/` y `mi.norata.app/terminos/`.

**No son pantallas de la app y eso es a propósito.** Tienen su propia hoja
(`css/legal.css`, 4 KB contra los 300 de la de la app), no cargan ni un script
ni una tipografía de fuera —contradecir por la puerta de atrás lo que el propio
documento promete sobre seguimiento habría sido un buen chiste—, y llevan la
misma CSP que `index.html`. Respetan el modo claro leyendo la MISMA llave que la
app, y si quien llega no ha entrado nunca a Norata siguen lo que pida su
sistema: un documento legal lo abre cualquiera, no solo quien ya es de la casa.

**Los enlaces van en tres sitios, y el orden importa:**

- **En la puerta, debajo del botón de crear cuenta.** Es el instante en que se
  recoge el correo de alguien, que es justo lo que un aviso de privacidad tiene
  que anunciar ANTES de que ocurra. Debajo del botón y no encima: quien viene a
  crear una cuenta viene a pulsarlo.
- **Al pie de Ajustes**, y no dentro de la sección de la cuenta: quien usa
  Norata sin cuenta también aceptó los términos, y esa sección solo se pinta con
  sesión. A diferencia del número de versión, este pie **no se esconde en la
  computadora** — el número ya vive en la barra lateral, estos enlaces no viven
  en ningún otro sitio.
- **En el pie de los seis correos**, junto a la dirección de contacto.

**La ruta se resuelve con `legalBase()`** y no escrita a mano, por el mismo
motivo que existe `logotipoSrc()`: la portada se pinta en DOS sitios —la puerta,
que vive en `/login/`, y la app, que vive en la raíz— y una ruta relativa que
sirve en uno se rompe en el otro. Relativa y no absoluta, para que el proyecto
siga abriéndose desde una carpeta local en las pruebas.

**Lo que costó tres conversaciones y no una línea de código:** el responsable es
él como persona física —Hopara es un registro de marca, no una sociedad—, así
que su nombre y un domicilio van publicados. Se le ofrecieron tres caminos para
el domicilio (el del IMPI, una oficina virtual, o el de su constancia) y eligió
el tercero sabiendo lo que implica. La dirección de contacto es
`norata@hopara.com.mx`, creada para esto.

**Medido en local antes de subir**, en los dos modos: cero huecos en las dos
páginas, las dos contestan 200 desde la puerta, los enlaces salen con `../`
desde `/login/` y sin prefijo desde la app, y el contraste del cuerpo es 12,35
en claro y del enlace 4,62.

**Y una trampa de la verificación que conviene recordar:** el navegador servía
`10c-portada.js` de su caché HTTP —53 KB contra los 64 del archivo nuevo—, así
que la función nueva salía «undefined» mientras el archivo en disco ya la tenía.
No era el service worker: no había ninguno registrado. Se vio comparando
`decodedBodySize` con el tamaño real y se rodeó abriendo por `127.0.0.1` en vez
de por `localhost`, que para el navegador es otro origen y otra caché.

### 0.7.82 · 3 sep 2026

**Cambiar de cuenta se hace desde donde ya se ve quién eres.** Eduardo abrió el
menú de Google al lado y dijo lo justo: «siento que está muy escondido y siguen
siendo muchos pasos». Tenía razón — la lista vivía en Ajustes → Mi perfil, que
es un buen sitio para administrar y uno malo para cambiar.

Ahora las cuentas salen **justo debajo de la ficha de «quién eres»**, en los dos
sitios donde la app ya contesta «¿en qué cuenta estoy?»: el menú del engrane en
la computadora y el índice de Ajustes en el teléfono. **Dos toques en los dos.**

Es una sola función con dos pieles —`mm` para el menú, `aj` para el índice—
porque los dos renglónes tienen la misma forma: un hueco para el icono y dos
líneas de texto. Con dos funciones, una se queda atrás a la primera. Y **la ×
de quitar no va ahí**: en un menú corto, un botón de borrar pegado a uno de
entrar es un accidente esperando. Quitar sigue en Mi perfil, que es donde se
administra.

**Y el fallo que salió de tener dos cuentas a mano, que es lo importante de
esta tanda.** Lo contó exacto: se venía de una cuenta con un mundo puesto, se
cambiaba a otra que no lo tiene, y **el mundo seguía puesto** hasta elegir otro
a mano. Lo mismo con los recoloreados que se ganan por nivel.

La causa no estaba en lo nuevo. `refrescarApariencia()` —la única puerta que
revisa si lo que llevas puesto sigue siendo tuyo— vivía **después de
`if (!esAdmin) return`** dentro de `revisarAdmin`. O sea que no corría para
nadie salvo para la cuenta administradora: estaba muerta para el 100% de las
cuentas desde que se escribió. No se notaba porque el plan y el nivel de una
persona no bajan solos — al poder cambiar de cuenta en el mismo dispositivo
bajan de golpe, y ahí se vio.

Tres arreglos, y hacen falta los tres:

- **Sale de detrás del `return`.** La apariencia la lleva puesta todo el mundo.
- **Mira lo ELEGIDO y no lo que está puesto.** Leyendo el atributo era de un
  solo sentido: en cuanto una llamada devolvía a la casa —porque en ese
  instante el nivel era 0, que es lo normal mientras el progreso va llegando—
  la siguiente veía «casa», decía que casa está permitida, y se quedaba así
  para siempre. Quitaba y no devolvía. Ahora hace las dos cosas y da igual
  cuántas veces se pregunte.
- **Se vuelve a preguntar cuando termina una sincronía.** El plan lo contesta
  el servidor, pero el NIVEL sale del progreso, y el progreso llega ahí:
  preguntarlo antes es preguntarlo con el nivel en 0.

Medido, los cuatro casos: un mundo de Fundador con plan libre se cae a la casa;
un ambiente de nivel 20 con nivel 0 también; lo que sí es tuyo aguanta tres
llamadas seguidas sin moverse; y subiendo el nivel de 0 a 25 el ambiente
**vuelve solo**. La elección guardada no se borra nunca, así que volver a la
otra cuenta devuelve su mundo.

**Y una palabra.** La app entera dice «dispositivo» y la 0.7.80 coló «dispositivo»
en seis textos que ve el usuario. Corregido, con su entrada de esta lista.

### 0.7.81 · 3 sep 2026

**La regla de alinear ya funciona también con el lápiz encendido.** Eduardo la
echó en falta y creyó que se había roto con el giro; no era eso. El imán y sus
líneas vivían SOLO en el arrastre normal desde que se hicieron, y en el editor
no había ninguno de los dos — que es justo donde uno acomoda un mapa, porque
para conectar y cortar hay que encender el lápiz. Comprobado contra el código
de antes del giro: allí tampoco estaba.

Va solo cuando se mueve UNO. Arrastrando varios en bloque, pegar el grupo
entero porque uno de sus miembros quedó cerca de alinearse movería a los otros
a sitios que nadie pidió.

Tres cosas que hubo que atar para que funcione ahí:

- **Sembrar `posLienzo` con esta rama al empezar el arrastre.** El imán compara
  contra el último mapa dibujado, y ese puede ser el de OTRA rama, porque la
  página las dibuja todas. El arrastre normal lo tenía resuelto de casualidad
  —`fijarPosiciones` lo sembraba de paso—; aquí hay que hacerlo a mano.
- **Pintar las líneas DESPUÉS de redibujar y en el mismo fotograma.** El
  redibujado sustituye el SVG entero, así que pintarlas antes es tirarlas.
- **Y guardar las reglas pendientes fuera del manejador**, porque el redibujado
  del editor va acelerado: cuando ya hay un fotograma pedido, los movimientos
  siguientes no piden otro, y con una variable local el fotograma habría
  pintado las reglas del movimiento que lo pidió en vez de las del último.

**Y la M abre y cierra la pantalla completa**, como el mapa en cualquier juego.
Lo pidió Eduardo. Hace las dos cosas porque un atajo que solo entra deja al que
lo usó buscando cómo salir, y no se dispara editando —ahí la mano está
conectando y cortando— ni escribiendo en un campo. La línea de ayuda ya la
menciona.

Medido: desde 88 unidades de distancia el talento entra, pega a 14, se queda
pegado y suelta al pasarse; la línea aparece solo mientras está pegado y no
queda ninguna al soltar. Las dos huellas del lienzo siguen donde estaban,
`16afb4ed` sin girar y `055c6952` de pie.

Y una nota de método, que costó media hora: **en el panel del navegador de este
entorno `requestAnimationFrame` NO dispara nunca**, así que todo lo que se
repinta por fotograma —como el editor— parece muerto. No lo está. Para medirlo
hay que sustituir `requestAnimationFrame` por uno que llame al momento. Es la
misma familia que la trampa de las transiciones ya apuntada en CLAUDE.md.

### 0.7.80.1 · 3 sep 2026

**El nombre de un talento no volvía a la derecha aunque la derecha ya estuviera
libre.** Se iba a un lado y se quedaba ahí, y para devolverlo había que
arrimarle otro talento a propósito. Lo cazó Eduardo, y era fastidioso de la
peor manera: te obliga a arreglar a mano algo que el mapa debería resolver
solo.

Eran dos cosas encima de la otra.

**La primera, que el talento se estorbaba a sí mismo.** El nombre se separa
diez píxeles de su figura, y la lista de estorbos incluía la figura de todos
los talentos — incluida la del suyo. Mientras el margen exigido fue siete no
se notó; en cuanto pedir un cambio de lado exigió diecisiete, la figura
bloqueaba a su propio nombre y no lo dejaba ni a la derecha ni a la izquierda.
Solo sobrevivía "abajo", y de ahí ya no salía nunca. Ahora cada estorbo lleva
de quién es, y un talento nunca se estorba a sí mismo.

**La segunda, que la memoria del lado estaba puesta al revés.** Probaba
primero el lado que ya tenía, así que un nombre que se había ido a la
izquierda se quedaba mientras la izquierda cupiera, sin volver a mirar la
derecha. Ahora el orden es SIEMPRE derecha → izquierda → abajo, y la memoria
solo decide cuánto hueco hace falta: quedarse donde está pide el margen
normal, y mudarse pide el margen normal más un escalón.

De ahí sale una **banda muerta**, que es lo que hace que vuelva sin temblar: se
va de la derecha cuando de verdad ya no cabe, y vuelve cuando hay hueco de
sobra — no en el mismo píxel donde se fue. Medido acercando y alejando un
vecino de uno en uno: se va en 85 y vuelve en 96, once unidades de banda. Y con
el vecino clavado justo en el punto de cruce y cien repintados seguidos, el
nombre no cambió de lado ni una vez.

El dibujo no se mueve en ninguno de los dos casos: el `viewBox` fue el mismo en
las cincuenta y siete posiciones del barrido. Las dos huellas siguen donde
estaban, `16afb4ed` sin girar y `055c6952` de pie.
### 0.7.80 · 3 sep 2026

**Cambiar de cuenta deja de costar una contraseña.** Lo pidió Eduardo con el
motivo puesto: tiene dos cuentas, la de pruebas y la de verdad, y **la de verdad
no la usaba** porque volver a ella costaba cuatro pasos —Ajustes, cerrar sesión,
la puerta, teclear— y siempre acababa dándole pereza.

Ahora las cuentas con las que ya se entró en este dispositivo se quedan en una
lista y se cambia tocándolas. Sale en dos sitios, que son los dos momentos en
que hace falta: **en Ajustes**, para cambiarse sin salir, y **en la puerta**,
arriba del formulario, para entrar.

**Cerrar sesión y cambiar de cuenta pasan a ser dos cosas distintas**, y esa
separación es la que sostiene todo lo demás. Cerrar sesión sigue haciendo lo
que promete su aviso —se lleva la credencial— y ahora borra también el atajo.
Para tener las dos a mano está **«Entrar con otra cuenta»**, que lleva a la
puerta sin cerrar la que hay; sin ese camino la lista nunca pasaría de una.

Dos cosas que no se ven y son la mitad del trabajo:

- **Antes de cambiar se sube lo que falte, y si no se puede NO se cambia.** El
  relevo aparta los datos de este dispositivo y baja los de la otra cuenta; lo que
  no hubiera subido quedaría solo en una copia de conflicto, que hay que ir a
  rescatar a mano desde Ajustes. Mientras cambiar costaba una contraseña eso
  casi no pasaba; con un toque iba a pasar seguido.
- **Antes de entrar se comprueba que el permiso guardado sigue valiendo.** El
  token de refresco no caduca por reloj: se lo lleva por delante cambiar la
  contraseña o pedir «cerrar las otras sesiones» desde el teléfono. Sin
  preguntarlo, la app entraba igual y se quedaba dentro de una cuenta que no
  sincronizaba nada, con el aviso escondido en Ajustes. Ahora quita la fila,
  deja el correo escrito y lo dice.

**Dónde se guarda, que es lo único delicado.** En su propia llave de
localStorage (`norata-cuentas-v1`), fuera de `sync` —que se vacía al cerrar
sesión, justo cuando más falta haría— y sobre todo **fuera de `state`**, que es
exactamente lo que se sube al servidor: una credencial ahí dentro sería
publicarla. Lo guardado no es la contraseña —esa no se guarda nunca— sino el
permiso de refresco, que el servidor puede revocar y que ya vivía en ese mismo
almacén para la cuenta activa. Tener dos no abre una puerta que estuviera
cerrada, abre la misma dos veces; y cada fila lleva su × para quitarla.

**No hay un camino de entrada nuevo**, y eso fue deliberado: se deja la sesión
puesta y se recarga con la marca `norata-recien`, o sea lo mismo que ya hacía
la puerta al entrar con la contraseña. Apartar los datos de la cuenta anterior
y bajar los nuevos sigue siendo `adoptarSesion`, sin tocarla — lo que lo hace
posible es que `sync.dueño` NO se toca al poner la sesión, que es la señal por
la que aquella se entera de que entra otra persona.

Medido a 412×915 y a 360×480, en los dos modos: sin desbordes, el botón de
entrar se alcanza con la lista llena, y los contrastes del rótulo y de la ×
suben a 5,21 y 6,27 —con `--faint` daban 3,97, por debajo del 4,5 que pide un
texto de 12 px aunque vaya en negrita—. Un nombre de 220 letras sin espacios se
derramaba por encima de la ×: ahora las dos líneas se cortan con puntos
suspensivos y todas las filas miden lo mismo, que es lo que deja recorrer una
lista de un vistazo. El tope son cinco.

### Sin número · 3 sep 2026 — una dirección que contesta

**No lleva versión** por lo mismo que las otras dos entradas sin número: nada de
esto está en `ASSETS`. Los seis correos son plantillas que se sirven del sitio y
la función de bienvenida se despliega aparte —ya está desplegada—.

**La dirección de contacto de Norata es `norata@hopara.com.mx`**, y la eligió
Eduardo entre cinco candidatas. El motivo de esa y no otra: va impresa en un
documento legal, la gente la va a dictar en voz alta y a teclear a mano, así que
gana la corta y sin separadores. Y la primera palabra que se lee es «norata»,
que es lo que amortigua el tercer nombre — el aviso dice que el responsable es
él, la app se llama Norata, y el correo dice Hopara.

Dos datos del DNS que decidieron esto, verificados y no supuestos:
`norata.app` **no tiene MX**, así que hoy no puede recibir nada; y
`hopara.com.mx` está en Proton, donde añadir una dirección al dominio propio no
cuesta nada extra.

Dónde queda puesta:

- **En el aviso de privacidad y en los términos**, que con esto se quedan con un
  solo hueco: el domicilio.
- **En el pie de los seis correos.** No es un adorno: el aviso promete una
  dirección donde ejercer tus derechos, y hasta hoy ninguno de los correos la
  llevaba.
- **Como `reply_to` de la bienvenida.** Antes, responder a ese correo era
  escribirle a `no-reply@norata.app`, que no tiene bandeja: el mensaje se perdía
  y quien escribió se quedaba esperando.

**Y el remitente NO cambia.** `no-reply@norata.app` está verificado en Resend y
`hopara.com.mx` no lo está; enviar desde ahí tiraría el correo o lo mandaría a
spam. Enviar y recibir son dos cosas distintas, y `reply_to` es justo la que las
junta sin tocar la primera.

Los otros cinco correos los manda Supabase y ahí no se puede poner un
`reply_to`, así que en esos la dirección vive en el pie y nada más. Es una razón
más para pegar las plantillas nuevas cuando toque: las que están puestas hoy en
el panel no llevan la dirección.

### 0.7.79 · 3 sep 2026

**La cifra de arriba deja de ser un promedio y pasa a decir cuánta gente hay.**
Es el segundo de los tres fallos diagnosticados, y el que Eduardo preguntó con
la frase exacta: **«0,6 personas al día, ¿es normal eso?»**.

No lo era, y el número estaba bien calculado. **El problema no era el número:
era la pregunta.** Con tres cuentas, un promedio diario habla más de cuántos
días pasaron que de cuánta gente hay — y baja cada vez que se añade un día
tranquilo, que es justo cuando menos falta hace desanimar a nadie.

Se le enseñaron cuatro salidas con sus propios datos —la media, la mediana, el
promedio de los días con actividad, y dejar de promediar— y eligió la última.

Ahora esa casilla dice **«3 cuentas distintas · 11 de 14 días con actividad»**.
Dos cifras que se sostienen a cualquier escala: cuánta gente hay, y con qué
constancia aparece. Ninguna se rompe con pocos ni con muchos, que es lo que se
le pide a la cifra que va arriba del todo.

**Y el 3 no estaba en el panel por ningún lado.** Había «activos esta semana» y
«cuentas creadas», pero no «cuánta gente hay en el periodo que estás mirando»,
que es justo lo que resume el dibujo. La cuenta el servidor y no el navegador
por una razón que no se ve: **sumar los días contaría catorce veces a quien
abrió catorce días**. Eso solo lo sabe la base.

Dos detalles del rigor de la ventana:

- **`current_date - 13` y no `- 14`.** Son catorce días contando hoy,
  exactamente los mismos que dibuja la gráfica. Una ventana de quince días bajo
  un rótulo de catorce es la clase de mentira pequeña que nadie revisa nunca.
  De paso se corrigió lo mismo en la lista de versiones, que había quedado con
  quince en la tanda anterior.
- **Si el dato no viene, se cae a la media de antes** en vez de enseñar un
  hueco. Un panel servido por un servidor a medio actualizar tiene que seguir
  diciendo algo cierto.

### 0.7.78.1 · 3 sep 2026

**El talento dejaba de estarse quieto cuando su nombre cambiaba de lado.** Lo
cazó Eduardo arrastrando al milímetro, y no era un temblor: era un bucle.

El nombre entraba en la caja del dibujo, así que pasarlo de la derecha a la
izquierda cambiaba esa caja, y con ella el `viewBox`. Pero `svgPt` —lo que
traduce el dedo a una coordenada del dibujo— lee ese mismo `viewBox`, o sea
que el mismo punto de la pantalla pasaba a significar otra coordenada, el
talento que estabas arrastrando se movía solo, se volvía a decidir el lado, y
otra vez. Derecha, izquierda, derecha, izquierda, sin parar.

Ahora al encuadre se le da la **envoltura** de los tres sitios posibles y no
la del lado que le tocó, así que el hueco que ocupa un talento no depende de
dónde acabó su nombre. Cuesta dos dedos de lienzo y corta el bucle de raíz:
medido con veintiún pasos cruzando el umbral —el nombre cambió de lado dos
veces, pasando por los tres sitios— el `viewBox` **no cambió ni una vez** y el
ancho del dibujo fue el mismo en los veintiuno. Y con el dedo quieto en el
límite y cuarenta repintados, el nombre no se movió de sitio.

Y por si acaso, **el lado que ya tenía se prueba primero**: un nombre solo
cambia de lado cuando de verdad dejó de caber, y una vez que se mueve se
queda.

**El icono del botón dice ahora en qué estado está la rama.** Son dos y no
uno: el rectángulo tumbado con la flecha que lo levanta, y el rectángulo de
pie con la flecha que lo tumba. Con un icono fijo, una rama ya de pie seguía
enseñando el dibujo tumbado y el botón contaba lo contrario de lo que pasaba.
Lo pidió Eduardo.

Sin girar, el dibujo sigue idéntico letra por letra: `16afb4ed`, las mismas
59 627 letras de la 0.7.77. De pie ahora da `055c6952`.

### 0.7.78 · 3 sep 2026

**Los reportes se atienden uno a uno, y las versiones miran catorce días.** El
punto 3 de la lista del 28 de agosto y el tercero de los fallos diagnosticados.

#### Uno a uno, que es lo que pidió

«Los reportes deben ser palomeables uno a uno, para irlos archivando y ver qué
está corregido y qué no». Hasta hoy solo existía `tropiezos_vistos()`, que marca
**todos de golpe**: dar por atendido un reporte enterraba también los que no
habías mirado, así que en la práctica no se podía usar para lo que se quería.

Ahora cada reporte lleva su botón. Tres decisiones dentro:

- **Es un interruptor, no una acción de un solo sentido.** Se puede volver a
  dejar abierto, dice en qué estado quedó («Atender» / «Atendido») y lleva
  `aria-pressed`. Un botón que desaparece al pulsarlo no dice si funcionó.
- **El menta del «Atendido» es la única menta de esa caja**, y sigue la regla de
  color del panel: ahí sí hay un juicio, y el juicio es «esto ya está».
- **Solo en los reportes de personas, no en los errores automáticos.** Lo dejó
  claro Eduardo el 28 de agosto: para un error que caza la app sola, nadie sabe
  todavía cómo saber cuándo está corregido. Construirlo antes de contestar eso
  sería una palomita que miente.

**El identificador es el `id` de la fila y no los cuatro campos de la clave
única.** La otra opción era pasar el mensaje entero de ida y vuelta
—trescientos caracteres— y cualquier diferencia de espacios o acentos dejaría la
fila sin archivar sin decir por qué. La tabla ya tenía `id`; simplemente no
salía de `metricas()`, así que la pantalla no podía nombrar una fila concreta.

Y la pantalla **pinta con lo que contesta el servidor**, no con lo que suponía
antes de preguntar: si la fila ya no está —dos pestañas archivando a la vez— la
respuesta es nula y se vuelven a pedir los números. En el caso normal no se
recarga nada: se toca la fila que hay en memoria y se vuelve a pintar, porque
recargar las métricas enteras para cambiar una palabra son cientos de
milisegundos y un salto de toda la lista.

#### El dato basura de las versiones tenía otra causa

Le aparecía una versión vieja aunque él ya hubiera actualizado, y la sospecha
apuntaba a los dispositivos. **No eran dispositivos: eran CUENTAS.** `pulsos` tiene la
clave `(user_id, dia)`, así que no hay filas por dispositivo; lo que pasaba es que
una cuenta de pruebas que no se abre desde hace tres semanas se queda con la
versión de aquel día, y la ventana de treinta días la seguía contando como si
alguien estuviera ahí parado.

La ventana pasa a **catorce días**, que lo eligió Eduardo. Es la misma que la
gráfica de arriba, así que las dos cajas hablan del mismo periodo, y la pregunta
que contesta pasa a ser la correcta: no «qué versión vio cada cuenta que existió
alguna vez», sino **qué versión tiene la gente que está usando la app**.

**Las dos cosas de SQL ya están aplicadas en el servidor** y comprobadas leyendo
la definición de las funciones en la base. Quien vuelva a correr
`administracion.sql` entero no rompe nada: todo es `create or replace`.

### 0.7.77 · 3 sep 2026

**Una rama se puede ver de pie.** Lo pidió Eduardo: el primer talento abajo y
el camino creciendo hacia arriba, con un botón que la levanta y otro toque que
la devuelve. Va rama por rama, y también en Proyectos.

**Lo que NO se hizo es lo que lo hizo barato: no se gira la cámara.** Girar el
SVG con CSS habría roto de golpe las cinco funciones que traducen un píxel de
la pantalla a una coordenada del dibujo —`puntoEnLienzo`, `pixelEnLienzo`,
`encuadreDe` y los dos `svgPt` de los manejadores—: todas hacen
`getBoundingClientRect()` más el `viewBox` en línea recta, y con el elemento
girado esa cuenta manda la x de la pantalla a la x del dibujo, que ya no es la
misma. Arrastrar, cortar, conectar y el imán habrían caído todos desplazados.
Y el contenedor que se recorre no gira con su contenido, así que la barra de
desplazamiento habría seguido midiendo lo de antes.

Lo que se gira es **dónde cae cada nodo**, en `branchLayout` y en un solo
sitio. El SVG sigue derecho, así que el zoom, el recorrido, el corte y el imán
siguen valiendo sin tocarlos — y los rótulos y los ICONOS salen rectos solos,
sin contra-girar nada, que es la mitad del trabajo que uno esperaría hacer.

**Lo guardado no se toca nunca.** `branchLayout` devuelve dos mapas: `pos`, en
coordenadas guardadas, y `dib`, donde cae cada nodo. Son dos y no uno a
propósito: quien congela un sitio en los datos (`fijarPosiciones`) y quien
alinea con la regla (`imantarNodo`) trabajan en las guardadas, y darles las
giradas les habría metido el giro en los datos. Sin girar son el MISMO objeto
y no cuesta nada. Girar y desgirar es exacto por construcción.

**Y la gramática de las flechas gira con ellas.** Si no, la rama queda de pie
pero las conexiones entran de costado, que es peor que no girarla. Los ocho
rumbos son nombres, así que basta un mapa de ocho: `e→n, ne→nw, se→ne, n→w,
s→e, w→s, nw→sw, sw→se`. Se gira el NOMBRE y no la figura, y eso es lo que
mantiene bien la cuenta del radio: el hexágono es picudo por arriba y plano
por los lados, y como la figura no gira, salir por el norte tiene que medir lo
que mide el norte de verdad.

**El nombre del talento busca sitio: derecha → izquierda → abajo.** De pie los
hermanos quedan hombro con hombro y el nombre a la derecha se metía dentro del
talento de al lado; lo paró Eduardo en la primera mirada. Abajo es el último
recurso, porque debajo es por donde ENTRA el camino y ahí vive el círculo
**Y/O**, que se ve siempre y no solo editando. Se comprueba contra los otros
talentos Y contra los nombres ya colocados: sin lo segundo, dos hermanos
mandan su nombre al mismo hueco.

Dos cosas que salieron midiendo y no mirando:

- **Cuando el nombre acaba abajo, baja EXACTAMENTE lo que baja en horizontal**
  —32 y 44 desde el centro, no desde el borde—. Apartarlo por el borde lo
  mandaba al doble de distancia y se veía despegado del talento; lo paró
  Eduardo. Solo se aparta más cuando el nodo de verdad lleva el círculo Y/O,
  porque entonces tiene que caer por debajo de su cuenta.
- **El ancho del rótulo se mide, no se estima.** Por número de letras fallaba
  justo con los nombres que importan: "Aprender las escalas" y "Tocar en
  público" tienen casi las mismas letras y no miden ni parecido.

**La tarjeta de la lista lleva techo.** La regla de siempre —la tarjeta mide lo
que mide el dibujo— es buena a lo ancho, donde una rama larga crece hacia un
lado que no cuesta nada; de pie crece hacia abajo, y una rama de cinco niveles
pedía más de mil píxeles. Con eso, dos ramas de pie ya no dejaban ver ninguna
otra en la lista.

**Girar una rama es preferencia DE ESTE DISPOSITIVO**, como el modo claro: vive en
su propia llave de localStorage y no en `state`, así que no viaja con la cuenta
ni entra en los respaldos. Si viajara, ponerla de pie en el teléfono te la
pondría de pie en la computadora, y son dos pantallas de formas distintas.

**Cómo se comprobó que esto no le hizo nada a nadie.** La huella del lienzo
(`pruebas/lienzo-huella.html`) dibuja nueve escenas —Talentos y Proyectos,
editando y sin editar, una caja abierta, una rama vacía— y las resume en ocho
letras. Sin girar, el SVG sale **idéntico letra por letra** al de antes:
59 627 caracteres, huella `16afb4ed`. De pie da `9b57e808`.

Esa prueba cazó lo único que se me había colado en el dibujo de todos: los
discos que cuelgan del nodo pasaban a pedir su radio por rumbo, y `nodeRadius`
redondea donde `radioEnRumbo` no. Eran medio píxel en el rombo y tres y medio
en el hexágono — para todo el mundo, girase o no. Sin girar se escribe ahora
exactamente lo de siempre, con la `H` del cabo y todo.

Y dos trampas de la propia prueba, ya arregladas ahí:

- **La huella leía si TÚ habías girado esa rama**, porque `ramaGirada` mira
  localStorage. Una huella que cambia según quién la mire no mide nada; ahora
  se fija a mano, igual que ya se fijaba `isDesktop`. Con `?girada=1` se mide
  el dibujo de pie a propósito.
- **Los archivos se servían de la caché del navegador.** Se refresca la copia
  de `pruebas/head/` desde git, se vuelve a medir, y el navegador sirve los
  viejos: el "antes" contra el que comparas es de hace cinco versiones y sale
  una diferencia que no es tuya. Costó una vuelta entera; ahora las direcciones
  llevan huella de tiempo.

### 0.7.76 · 3 sep 2026

**El embudo por fin es un embudo, y las aperturas dejan de llamarse personas.**
Dos de la lista del 28 de agosto: el punto 2 y el primero de los tres fallos
diagnosticados.

#### El embudo mentía, y era de los fallos peores

El texto de la caja prometía que **cada paso es un trozo del anterior**, y el
último no lo era: «Siguen esta semana» se contaba suelto —cuántas cuentas
distintas tienen un pulso en los últimos siete días— sin filtrar por ninguno de
los pasos de arriba. Alguien que abrió la app por primera y única vez anteayer
no entraba en «Volvieron otro día» y sí en «Siguen esta semana», así que el
embudo podía enseñar **un 3 debajo de un 2**. Lo cazó Eduardo mirándolo.

Es de los fallos peores que puede tener un panel: **no se ve roto, se ve raro**,
y quien lo mira acaba desconfiando de todas las cifras en vez de desconfiar de
una.

Ahora el último paso sale de la misma CTE que los dos anteriores —de los que
volvieron otro día, los que además siguen apareciendo esta semana—, y eso es lo
que impide que alguien vuelva a separarlo sin darse cuenta.

**Esto vive en `supabase/administracion.sql`, así que no viaja en la app: ya
está aplicado en el servidor** —comprobado leyendo la definición de la función
en la base, no de memoria—. Quien vuelva a correr ese archivo entero no rompe
nada: es `create or replace`.

Y el centinela del lado de la app se queda: si un escalón vuelve a crecer, la
pantalla lo dice en oro en vez de disimularlo con un «no se pierde nadie».

#### Personas y aperturas eran dos cosas y se llamaban igual

El punto 2 pedía «distinguir usuarios únicos por cuenta, no solo aperturas». En
los datos ya estaba bien: `pulsos` tiene la clave `(user_id, dia)`, así que hay
**una fila por cuenta y día** y la serie de la gráfica cuenta cuentas, no
dispositivos ni visitas.

Lo que estaba mal era una cifra del pie: sumaba esas cuentas de los catorce días
y al resultado le ponía **«aperturas con cuenta»**. Eso no eran aperturas — era
la suma de cuentas-por-día, que no es una magnitud que le interese a nadie:
alguien que abrió los catorce días contaba catorce. Y las aperturas de verdad
venían en los datos, en su propia columna, **sin que ninguna pantalla las
usara**.

Ahora son dos cifras distintas, y el par dice algo que ninguna decía sola:
**cuántas veces se abre la app por cada cuenta que la abre**. Medido con datos
sembrados: 59 cuentas-día y 142 aperturas dan «142 aperturas · 2,4 por cuenta al
día».

### 0.7.75 · 3 sep 2026

**Las cuentas nuevas dejan de ser barras y pasan a ser una línea.** Es el punto
1 de los cinco que dictó Eduardo el 28 de agosto, y su palabra describía el
problema mejor que cualquier explicación: mezclar barras y líneas en el mismo
dibujo se le veía **sucio**.

Tenía más razón de la que parecía. Dos formas distintas se leen como dos cosas
de distinta naturaleza, y aquí no lo son: las dos series cuentan **personas**.
La diferencia de forma no significaba nada y solo estorbaba.

**Pero lo que de verdad estaba mal no era la forma: era la escala.** Las barras
se dibujaban con su propio tope, estiradas al 42% del alto del lienzo. Con eso,
un día de 2 cuentas nuevas se veía casi tan alto como un día de 9 personas, y
las dos series no se podían comparar aunque compartieran el dibujo. **Un
segundo eje escondido es la forma más común de que una gráfica mienta sin que
nadie escriba una cifra falsa** — y esta lo tenía.

Ahora las dos líneas se leen contra los mismos números de la izquierda. La de
altas va a ir casi siempre pegada al suelo, y eso **es** el dato: las cuentas
nuevas son una parte pequeña de quien abre la app. El párrafo de la caja lo
dice con esas palabras, para que no se lea como un fallo del dibujo.

**Se distinguen por tres cosas y no por una:** el color (menta contra celeste),
el trazo discontinuo y el grosor. El discontinuo no es adorno — es lo que las
separa para quien no distingue bien el verde del azul.

Dos detalles del dibujo:

- **Un punto solo en los días que tuvieron alguna alta.** La línea ya dice el
  cero, y catorce puntos pegados al suelo solo ensucian el suelo. Los que se
  dibujan llevan el título que se lee al pasar por encima.
- **La leyenda pasa a ser dos líneas.** Pintaba una barra vertical al lado de
  «cuentas nuevas» y ya no hay ninguna barra en el dibujo.

**Medido, que aquí no se puede juzgar a ojo:** con datos sembrados de 9
personas como máximo y 3 altas, el punto de las 3 altas cae exactamente en el
0,33 de la altura donde el de 9 personas cae en el 1,00. Esa es la prueba de
que la escala es una sola. Cero `rect` en el SVG, dos `polyline`, y las dos con
las mismas catorce equis.

### 0.7.74.2 · 3 sep 2026

**Siete días para los tres planes, y el reembolso deja de depender de cómo se
llame el suceso en Stripe.** Dos cosas de la misma conversación.

**Lo primero lo decidió Eduardo:** la garantía era de 7 días en Pro y 30 en
Fundador, y la unificó en 7 para todos. Así que ahora es UN número
(`GARANTIA_DIAS`) y no dos: una constante con dos claves iguales invita a que
alguien las vuelva a separar sin saber que ya se decidió. La frase se acorta
sola —«te devolvemos los primeros 7 días»— y de paso mejora: una promesa que
tenía que explicar a qué plan aplicaba cada plazo dejaba de tranquilizar, que es
lo único que vino a hacer. Cambiado también en la página de términos, que es el
tercer sitio donde vive el número y el único que no lee la constante.

**Y lo segundo salió de que no funcionara:** Eduardo fue a marcar
`charge.refunded` en su panel de Stripe y **ese suceso no estaba en la lista**.
No era un error suyo — según la versión de API del endpoint y de si la cuenta
usa el panel nuevo, Stripe ofrece `charge.refunded`, `refund.created`,
`refund.updated`, o solo algunos.

Es exactamente el fallo que este proyecto ya tiene escrito en su `CLAUDE.md`:
**dar por hecho el comportamiento del servidor.** El código estaba bien y no
iba a correr nunca, porque el nombre no estaba donde yo dije que estaría, y sin
ninguna señal de que faltara.

Ahora la función atiende **los tres nombres**. Diez líneas, y quitan la
dependencia entera: se marca el que ofrezca el panel, o los tres, que tampoco
duplica nada —lo que se escribe es un estado final y no un incremento, así que
repetirlo deja la fila igual—.

Lo que sí cambia entre ellos es la forma: **un aviso de `refund.*` no trae el
cargo, trae el reembolso**, que es otro objeto. Así que primero se normaliza
—se le pide a Stripe el cargo del que cuelga— y de ahí para abajo el código es
el mismo para los tres. Con una parada más por el camino: un reembolso puede
nacer pendiente y tardar días en completarse, y hasta que Stripe no diga
`succeeded` no se le quita el plan a nadie. `refund.updated` vuelve a avisar
cuando cambie.

**Dónde se marcan, que tampoco está donde uno cree:** Webhooks → el endpoint →
los tres puntos → «Update details». La pestaña «Eventos» del panel es el
registro de lo que ya llegó, no el selector.

### 0.7.74.1 · 3 sep 2026

**La garantía de devolución, escrita donde se decide pagar.** Existía en los
términos —7 días en Pro, 30 en Fundador— y no se veía en ninguna pantalla. Una
promesa que solo vive en un documento legal no tranquiliza a nadie, porque nadie
lo lee antes de pulsar el botón.

Sale de una conversación que empezó por otro lado: Eduardo propuso una **prueba
gratis de 7 días** y alinear con ella la ventana del reembolso. Se descartó, y
el motivo es el que ordena todo lo demás: **Norata ya tiene una prueba gratis y
es mejor, porque no caduca** — el plan Gratuito da tres ramas, doce talentos en
cada una, dos proyectos y tres encargos. Encima de eso, una prueba de siete días
sería ofrecer algo peor de lo que ya se da, y además pediría la tarjeta por
adelantado a alguien que hoy no tiene que darla. Fundador tampoco podría
tenerla: es un pago único, no una suscripción.

Lo que sí acertaba la idea era el miedo que señalaba —pagar sin conocer—, y eso
se contesta con la garantía. Dos renglones:

- **Debajo de las dos tarjetas de plan**, uno solo para las dos: la garantía es
  la misma promesa con dos plazos, y repetida en cada tarjeta se lee como letra
  pequeña.
- **En el cuadro que sale al topar con un límite**, en corto y solo con el plazo
  de Pro: ahí nadie está comparando planes, va a pulsar Pro.

**Los días viven en una constante (`GARANTIA`) y no dentro de las frases**, por
lo mismo que los topes viven en `LIMITES`: son el mismo dato en dos pantallas.
El tercer sitio es la página de términos y esa se cambia a mano — queda dicho en
el comentario, porque una garantía que dice siete en un sitio y cinco en otro es
la peor clase de segunda verdad.

**Y por qué 7 y 30 y no el mismo número en los dos:** Fundador cuesta trece
veces más y no tiene renovación de la que arrepentirse. Bajarlo a siete sería
recortar la confianza justo en el plan que más confianza pide.

**La trampa que volvió a morder, y van dos:** el comentario que dejé encima del
renglón llevaba la ruta de la página de términos escrita **entre comillas
invertidas**, y ese comentario vive dentro de una plantilla de JavaScript. La
comilla invertida corta la plantilla. El síntoma no señala a ningún comentario:
sale un `ReferenceError` de una palabra que nadie declaró —aquí, «terminos is
not defined»— y la función entera deja de existir. Ya está anotado en
`CLAUDE.md` desde la primera vez; esta vez lo cazó la prueba en el navegador
antes de commitear.

### Sin número · 3 sep 2026 — el reembolso de un Fundador

**Tampoco lleva versión, y por el mismo motivo que la entrada de abajo:** lo que
cambia es `supabase/functions/cobro/index.ts`, que no viaja en la app. Se
despliega aparte con `supabase functions deploy cobro --no-verify-jwt`, y hasta
que eso ocurra este cambio no existe en ningún sitio.

**El agujero que cierra.** La función atendía cinco sucesos de Stripe y ninguno
era de reembolso. Con una suscripción no se notaba, porque lo que quita el plan
es la CANCELACIÓN y esa sí avisa. Pero **Fundador es un pago único**: entra por
`checkout.session.completed` en modo `payment` y no hay nada después que se lo
quite. Devolverle los $890 a alguien le dejaba el plan puesto **para siempre**.

Y había un segundo agujero debajo del primero: `lugares_fundador()` cuenta las
filas con `plan = 'fundador'` **sin mirar el estado**, así que marcar la fila
como cancelada le quitaba el plan pero no devolvía el lugar al cupo. Por eso lo
que se escribe ahora es el `plan` y no solo el `estado` — es lo único que
arregla las dos cosas de una vez, y encaja con `mi_plan()`, que tampoco mira el
estado: su regla es `plan = 'fundador'` o `vence_el` en el futuro.

Tres casos y solo uno toca la base:

| Lo que llega | Qué hace |
| --- | --- |
| Reembolso de una factura (suscripción) | Nada. Manda la cancelación, que sí avisa |
| Reembolso parcial | Nada. Una devolución de buena voluntad no apaga un plan |
| Pago único devuelto entero | Retira el plan y devuelve el lugar |

**Hay que darlo de alta en Stripe a mano.** El endpoint ya existe desde el 27 de
agosto con cinco sucesos marcados; `charge.refunded` es el sexto y hay que ir a
editarlo. Sin eso, el código de aquí no corre nunca y **no hay ninguna señal de
que falte**: se descubriría el día que se devuelva el primer Fundador, que es
justo cuando ya es tarde. Los pasos están en `supabase/LEEME.md`.

Sale ahora porque la política de reembolsos que se acaba de escribir da **30
días** para devolver Fundador, y prometer una devolución que deja el plan puesto
es peor que no prometerla.

### Sin número · 3 sep 2026 — las diez plantillas

**No lleva versión a propósito, y es la primera entrada de esta lista que no la
lleva.** Lo que entró es `plantillas/LEEME.md`: documentación, fuera de
`ASSETS`, que no cambia un byte de lo que sirve la app. Subir `CACHE` habría
obligado a todos los dispositivos instalados a volver a bajarse los 460 KB para
recibir exactamente lo que ya tienen. Queda anotado aquí porque el trabajo
importa; el número se reserva para cuando cambie la app.

Diez caminos listos para soltar en el tablero de alguien, con sus peldaños, sus
pasos, sus plazos y las misiones que los alimentan. Viven fuera de `js/` porque
**todavía no existe la pantalla que los dispara** — la misma regla que ya se
saltó una vez con `03-cambio-de-correo.html`.

Tres decisiones que el documento explica con su motivo:

- **El método va DENTRO, no citado al pie.** «Semana 1: correr 1 minuto y
  caminar 90 segundos, ocho veces» y no «aguantar más corriendo». Si al quitar
  la línea de la fuente nadie sabría de dónde sale, el método está nombrado
  pero no usado.
- **Se revisa la vigencia, no la fecha.** Tres preguntas por método —¿lo
  reemplazó su autor?, ¿sigue siendo lo recomendado?, ¿hay evidencia
  posterior?— y una columna «Revisado» para no repetir la investigación entera
  cada vez. De los cinco métodos con nombre, tres necesitaban algo y dos no.
- **El método se usa, la marca no.** Norata Pro cobra, y aunque la Ley Federal
  del Derecho de Autor deja fuera «los métodos, sistemas» y «los esquemas,
  planes o reglas», los nombres sí son de sus titulares. En pantalla va el
  principio con palabras propias —«intervalos progresivos»—; la obra se cita en
  la referencia, y hay descargo de no afiliación.

**Y una dependencia eliminada en vez de gestionada:** el marco europeo de
idiomas exige permiso escrito y solo lo concede gratis para uso no comercial.
La plantilla del idioma se ancló a horas acumuladas y a lo que la persona puede
hacer, y de paso se lee mejor: «sostienes una charla de verdad» dice algo que
«nivel B1» no dice. El patrón queda escrito: *antes de gestionar un permiso,
mirar si se puede construir sin él.*

Las plantillas **entran con Pro**, no se venden sueltas: no cuestan nada por
uso, así que no hay coste que recuperar cobrando aparte.

### 0.7.74 · 3 sep 2026

**El panel deja de ser todo verde.** Es el punto 5 de los cinco que dictó
Eduardo el 28 de agosto, y su frase lo resume mejor que cualquier explicación:
«que todo se vea verde no me dice nada». Tenía razón por debajo de lo que
parecía —no era fealdad—: las seis cifras de La gente, las tres de la gráfica,
los cuatro escalones del embudo y todas las barras salían en menta, así que el
verde solo significaba «esto es un número».

**La regla, y solo hay una: el color aparece cuando hay un JUICIO, y la tinta
normal cuando solo hay un dato.** Un número sin vara contra la que compararse no
puede estar bien ni mal, y pintarlo le pone encima una opinión que nadie ha
calculado. Menta llega a la vara, luciérnaga hay que mirarlo, coral se pierde
gente. Vive en `panelTono` (`js/10e-panel.js`) y en las mismas tres clases en
todo el panel.

Lo que cambia al mirarlo:

- **Las dos cifras que tienen vara** —siguen a los 30 días, volvieron otro día—
  se pintan solas contra ella, y la vara es UN dato que escribe el pie («señal
  buena: 20%») y decide el color. Iban por separado: el texto a mano en la
  llamada y el color en ningún sitio. Ahí es donde nacen las dos verdades.
- **El embudo marca UN escalón**, el que más gente pierde, que es justo lo que
  su propio texto prometía y luego no señalaba. Se mide en personas y no en
  porcentaje, que es lo que dice la frase y además lo que se puede arreglar: un
  80% sobre tres personas son dos personas. Si se marcan dos, vuelve a no haber
  ninguno.
- **Un escalón que CRECE ya no cae en «no se pierde nadie»** —la lectura más
  halagadora posible de un dato roto—: sale en oro diciendo que ese paso no se
  cuenta como un trozo del anterior. Es el fallo del embudo no anidado, dicho en
  vez de escondido. El cálculo sigue igual y sigue pendiente.
- **Las versiones, oscuras todas menos la de hoy**, que era el punto 4 y sale
  gratis aquí. La marca la pone `VERSION`, así que se mueve sola con cada
  publicación y no hay una segunda lista que actualizar.
- **Los tres avisos ya no salen del mismo oro:** «pidieron borrar su cuenta» es
  coral, que es una pérdida, y los otros dos son gente que todavía se recupera.
- **Ningún gajo de una dona puede ser coral.** Un reparto de dispositivos no tiene un
  lado malo, y con la nomenclatura puesta un gajo coral se leería como alarma.
  Pasan a lila y gris, que aquí no significan nada.
- **Y una clave al pie**, con los tres puntos y sus tres palabras. Va al final y
  no arriba porque es una referencia: puesta encima sería un bloque de texto
  antes de lo que se viene a ver.

**Cómo se verificó**, que aquí no se podía a ojo: el panel solo se dibuja para
la cuenta administradora y contra datos del servidor, así que se sembraron
métricas de mentira desde la consola y se midieron los estilos calculados en los
dos modos. Incluido el caso vacío —una cuenta sin nada: todas las cifras en
tinta, ningún escalón marcado— y un embudo sin pérdidas, donde tampoco se marca
nada. Que es lo correcto: sin datos no hay juicio.

**Dos trampas de color que salieron al medir el modo claro:**

- **El oro dentro del carril claro da 1,21.** Es la trampa que ya está escrita en
  `CLAUDE.md` con otras palabras, y solo la pisa el amarillo: la menta da 1,63 y
  el coral 2,2, que se separan por matiz. Lleva su excepción de dos selectores
  (`html.claro`), y de día las barras siguen siendo macizas como manda la regla.
- **Tres píxeles son una LÍNEA, no una superficie.** Los bordes de las cifras y
  los puntos de la clave van sin `-macizo`, porque de día el tono de rellenar no
  llega a 3 sobre 1 contra la tarjeta. De noche las dos variables valen lo mismo,
  así que ahí no cambia nada. Es la misma variable que ya usaba `.pn-aviso`.

**Va con número propio y no dentro de la 0.7.73** porque son dos tandas de dos
sesiones distintas trabajando en la misma carpeta a la vez, y cada tanda necesita
su número: dos publicaciones bajo el mismo `CACHE` dejan a quien abra en medio
con la copia vieja puesta hasta el siguiente cambio de número.
### 0.7.73 · 3 sep 2026
**La bienvenida arma tu tablero por áreas, y el plan Gratuito por fin tiene
todos sus topes puestos.**

La mayor parte de esta tanda llevaba ocho horas escrita y **sin commitear** en el
árbol de trabajo, de otra sesión que no volvió. Se revisó pieza por pieza, se
probó entera, se le puso el tope que le faltaba y se publica. Lo que sigue
distingue lo que ya estaba de lo que se añadió aquí.

#### Lo que ya estaba escrito

**La bienvenida pregunta tres cosas y arma el tablero.** Ocho áreas —salud,
mente, creativo, dinero, casa, calma, social y trabajo—, se eligen de una a tres,
y cada una trae **dos habilidades y una cadena de cinco talentos**. Probado de
punta a punta: eligiendo tres áreas salen 6 habilidades, 15 talentos y 3
misiones. Elegir una cuarta área no hace nada, que es lo correcto.

**Proyectos gana los topes que nunca tuvo.** No tenía ninguno —ni ramas ni
encargos, en ningún plan— mientras la tabla de precios ya hablaba de límites.
Ahora son 2 proyectos y 3 encargos por proyecto en el plan Gratuito, y los dos
van juntos por lo mismo que en talentos: limitar ramas sin limitar lo de dentro
invita a meterlo todo en una y no pagar nunca.

**Y el tope se aplica también donde se creaba sin mirar:** el atajo de teclado
sobre el mapa creaba ramas sin pasar por ninguna puerta, y dejarlo así convertía
el límite en una sugerencia que se salta quien conozca el atajo.

**Los tres ritmos, con icono.** Un medidor en vez de metáforas: con una tortuga,
un reloj y un rayo hay que descifrar tres ideas antes de elegir.

#### Lo que se añadió al publicar

**El tope de habilidades, que estaba prometido y no existía.** Un comentario de
`ONBOARD_AREAS` decía que seis habilidades son «justo el tope del plan
gratuito» — pero `LIMITES` no tenía ninguna clave que lo aplicara. La frase
prometía un límite que nadie cumplía y crear la séptima a mano no encontraba
ninguna puerta.

Seis son dos por área y tres áreas, o sea exactamente lo que reparte la
bienvenida. Se aplica en los **dos** sitios donde nacen habilidades a mano:

- **El formulario**, y solo al crear — editar lo que ya existe no se toca nunca,
  que es la regla de «congelar, nunca quitar».
- **El catálogo**, contra el LOTE entero y no de una en una. Ahí se añaden
  varias de golpe: con cinco puestas y cuatro marcadas habrían entrado las
  cuatro, y el plan se saltaría por el sitio más fácil de encontrar.

Lo que **no** se limita, y a propósito: la bienvenida —reparte seis, que es justo
el tope— y el perfil de ejemplo, que crea diez y no es de nadie.

#### Comprobado

Con la app corriendo, no leyendo el código:

| Prueba | Resultado |
| --- | --- |
| Arranque | sin un solo error de consola |
| Bienvenida desde cero | 6 habilidades, 15 talentos, 3 misiones |
| Una cuarta área | rechazada |
| Cuarta rama de talentos | rechazada (tope 3) |
| Séptima habilidad por el formulario | rechazada, con su cuadro |
| Tres del catálogo con el tope pasado | lote entero parado |
| Perfil de ejemplo | **10 habilidades, sin capar** |

El título del cuadro no lleva el número escrito a mano, por lo mismo que avisa
el comentario de al lado: el día que seis sean ocho, una frase con el número
dentro seguiría diciendo seis.

### 0.7.72.10 · 2 sep 2026

**Una pulsación, la última versión.** El botón de actualizar salía, se pulsaba,
y volvía a salir —a veces tres o cuatro veces seguidas— hasta que por fin se
quedaba quieto. Lo contó Eduardo y son dos fallos, no uno:

- **Anunciaba sin comparar.** El aviso del service worker llega en `activate`,
  que ocurre MIENTRAS la página nueva está cargando. Así que la pestaña recién
  recargada —que ya ES la versión anunciada— recibía el mensaje y volvía a
  enseñar el botón con el mismo número que acababa de estrenar. Ahora se compara
  con `VERSION`, que es la constante que esta pestaña está ejecutando y no la
  que promete el servidor: si coinciden, no hay nada que actualizar y el botón
  se va solo.
- **Avanzaba de una en una.** `location.reload()` te lleva a la versión que
  estaba bajada cuando llegó el aviso, no a la última. Con varias
  publicaciones en el mismo rato —aquí pasa a diario— hacían falta tantas
  pulsaciones como versiones hubieran salido. Ahora el botón pregunta primero
  (`registration.update()`) y espera a que el worker nuevo termine de
  instalarse, con un tope de seis segundos para que una red que no contesta no
  lo deje girando. Cumplido el plazo se recarga igual: lo peor que puede pasar
  entonces es lo que pasaba antes.

El botón dice «Actualizando…» mientras espera, porque seis segundos sin señal
de vida se leen como que no funcionó.

**Y `norataActualizar` vive fuera del `if` del service worker** a propósito: el
botón la llama por su nombre, y donde no hay worker —en `http:`, o en un
navegador que no lo tenga— tiene que seguir recargando como siempre.

#### Y se viste como una recompensa

Lo pidió Eduardo: el estilo de las tarjetas de lo que desbloqueas al subir de
nivel (`.ncel-premio`). No es solo un parecido —son la misma cosa: algo que
llegó solo, que no estabas buscando y que espera a que decidas—, y hasta ahora
una se veía como un hallazgo y la otra como un botón con un color puesto.

Se traen las cinco señas, con sus mismos números: el degradado del acento
cayendo desde arriba (13 % → nada al 46 %), el marco al 42 % —estaba al 26—,
el halo exterior de 26 px al 18 %, el barrido que cruza UNA vez —mismo tiempo
y misma curva que `ncelBarrido`, en un `::after` para no tocar el HTML por un
adorno— y la entrada con `--curva-rebote`, que es la del botín. El recorrido
sí se acorta, de 16 px a 10: esto mide 47 px de alto y aquello 260 de ancho,
y lo que se copia es el gesto, no la distancia.

**Dos piezas no viajan, y las dos por lo mismo: la tarjeta vive dentro de una
escena y el botón vive en la barra.** Una escena es de noche siempre —es un
dibujo—; la barra cambia con el modo claro.

- **El vidrio.** La tarjeta se apoya en `rgba(var(--escena-vidrio), .62)`. Con
  eso puesto, de día el botón sería un rectángulo carbón en mitad de una barra
  clara. Se apoya en `--fire-soft`, que ya tiene sus dos caras.
- **El tono de la luz.** De día `--fire` es `#755c05`, la luciérnaga de
  escribir: el mismo degradado hundiría la mitad de arriba en vez de
  levantarla, y el barrido pasaría como una sombra y no como un destello. Así
  que la luz tiene su propio tono con sus dos caras —`--nu-luz`, declarada en
  el botón igual que `--premio` en la tarjeta—: de noche el acento, de día el
  blanco. El BOTÓN sigue saliendo entero de `--fire`; lo único que cambia de
  tono es lo que le pasa por encima.

Y el halo se apaga de día, escrito y no deducido: es la regla de la casa, la
misma que apaga el fulgor de los nodos del árbol. Medido el contraste del
rótulo sobre el fondo ya compuesto, en el punto más fuerte del degradado y en
el más débil: **8,99 y 6,51 de noche; 5,35 y 5,49 de día**, con el umbral en
4,5. De día el degradado levanta (238 → 240), que es justo lo que se buscaba.

### 0.7.72.9 · 2 sep 2026
**El Resumen vacío deja de tener una barra de desplazamiento que no llevaba a
ninguna parte.**

Con el perfil recién creado, la pantalla del Resumen se podía desplazar diez
píxeles. No había nada debajo que ver: lo único que hacía ese gesto era mover de
sitio el cartel que está en el centro.

**Es una regresión de la 0.7.57, y es mía.** Los estados vacíos se centran con
`min-height: calc(100vh - 150px)`, y esos 150 están medidos contra una cabecera
de 99 px — la que tienen Misiones, Habilidades, Talentos y Proyectos. Cuando el
saludo y la fecha se mudaron encima del título del Resumen, esa cabecera pasó a
medir 120, y nadie volvió a mirar el estado vacío. Medido con el perfil vacío a
1440 × 900: **las otras cuatro pantallas daban cero de sobra y el Resumen daba
diez.**

Así que el Resumen descuenta 21 px más, que es exactamente lo que creció su
cabecera: 18 de la línea del saludo más 3 de margen. No es un número elegido a
ojo para que cuadre — si algún día el saludo se va de ahí, este descuento se va
con él y no antes.

**Queda donde Eduardo lo pidió**, que era la composición que daba el
desplazamiento hasta abajo: el título caía en 393 con el scroll al fondo y ahora
cae en **392 sin scroll ninguno**. Un píxel.

Comprobado en las cinco pantallas y a cuatro alturas de ventana: 1440 × 900,
1000 × 700 y 1440 × 1200 dan cero de sobra en las cinco. A 1920 × 560 sigue
habiendo desplazamiento y está bien que lo haya: ahí el cartel mide 483 px y no
cabe, que es el caso que el comentario de `.empty` ya contemplaba.

### 0.7.72.8 · 2 sep 2026
**El fuego de la racha se apaga un segundo antes del cierre, no dos.**

Eran dos desde la 0.7.72.6 y Eduardo los bajó a uno al verlos, con el motivo
apuntado porque explica el error de cálculo: lo que le sobraba no era el hueco
entre el apagado y el cierre, sino el rato de **llama congelada** que había
antes de arreglarlo —seis segundos de animación contra doce de escena—. Quitado
eso, dos segundos de silencio al final dejaban la escena terminada mucho antes
de irse. Seis latidos de 1,5 s y el apagado desde el 8,58: termina en el
segundo 11,0 de un reloj de doce.

### 0.7.72.7 · 2 sep 2026

**De este arreglo solo había llegado al live una regla de CSS que no usaba
nadie.** `.ms-hueca` y `.mt-hueco` estaban publicadas y las dos sobraban,
porque la clase que las enciende se escribe desde JavaScript y el JavaScript
no llegó: los dos cambios de `js/05-resumen.js` se perdieron entre sesiones
antes de commitear. El árbol de trabajo se comparte, y lo que no ha pasado por
`git add` no existe para git.

**Y no hay ninguna 0.7.71.5 de esta tanda.** Se le escribió ese número, pero
la entrada también se perdió en la misma pisada —`git log -S` no la encuentra
en ningún commit—, y para cuando se fue a buscar, el número ya lo ocupaba otra
tanda: la del escaparate de apariencias, que no tiene nada que ver con esto y
que está bien como está. Buscar ahí la explicación de este arreglo manda al
sitio equivocado: está aquí y en ninguna otra parte.

Esta versión repone el arreglo entero, tal cual estaba medido:

- **La tarjeta de Misiones deja de borrarse sola cuando hoy no toca ninguna.**
  Devolvía vacío, y una tarjeta que devuelve vacío se cae del tablero. Ahora se
  queda y dice lo que pasa, con dos vacíos distintos —quien no tiene ninguna
  necesita saber qué es una misión; quien las tiene solo necesita el camino
  para adelantar algo—.
- **La columna que pierde una tarjeta se cierra.** Son TRES puertas al mismo
  agujero y ninguna se había tapado: un módulo apagado, la ✕ del Modo Editor y
  una tarjeta sin nada que decir. Que el módulo apagado se lleve su tarjeta sí
  está decidido así; lo que sobraba era el hueco. Suben solo las columnas que
  perdieron algo, no se guarda nada —el sitio sigue en `pos`, y por eso la
  tarjeta vuelve exacta al encender el módulo— y con un arrastre en curso no se
  toca.

**La lección, que es de cómo se trabaja y no de código:** al repasar el diff
final, `css/estilos.css` no aparecía en `git status`. Eso ya era la señal —un
archivo que tocaste y no sale modificado no es que el cambio fuera trivial, es
que ya no está—. Se reescribió y esa mitad sí llegó; la otra se detectó un
día después, preguntando si estaba en el live. Lo que salvó el trabajo fue la
copia en el scratchpad, que ningún `git` toca.

**Y una segunda de propina: contar el daño de memoria sale mal.** Al dar el
parte se dio por publicada la entrada de la lista porque un `grep` del número
devolvía uno — y ese uno era la entrada de la otra sesión. Para saber si un
texto propio sobrevivió hay que buscar el TEXTO (`git log -S`), nunca el
número: el número lo puede estar usando cualquiera.

### 0.7.72.6 · 2 sep 2026
**La escena de nivel, centrada de verdad; y el fuego dura hasta el final.**

**El conjunto seguía corrido a la izquierda, y eran dos fallos encadenados.**

El primero, de una línea: `.ncel-mapa` lleva `margin: 0 auto`, que es lo que
lo centra en la columna del teléfono. En fila, **un margen automático se come
TODO el espacio libre del eje antes de que `justify-content` reparta nada**, así
que el `center` que puse en la 0.7.72.5 no hacía absolutamente nada. Medido en
1892 px: 114 de margen a la izquierda contra 246 a la derecha. El margen se
apaga dentro de la consulta de medios y las cajas quedan simétricas.

El segundo es el que él nombró — *«que prioricen la alineación óptica por
encima de la matemática»*—, y no se arregla con márgenes. La columna del dibujo
medía 780 px SIEMPRE, ocupara la constelación 68 px o 500. En el nivel 2, con
cuatro estrellas encendidas, las cajas estaban centradas al píxel y lo que se
VE estaba a 524 px de desequilibrio. Dos cambios:

- **La figura se centra por su caja de tinta, no por el 50 de su cuadro.**
  Ninguna de las cinco está centrada dentro del suyo: la bota va de 22 a 86, el
  farol de 24 a 76.
- **Y la caja del mapa abraza lo dibujado** (`ncelAbrazarTinta`). El viewBox se
  recorta a lo ANCHO y nunca a lo alto, que es el truco para que el dibujo no
  cambie de tamaño entre niveles: mantiene sus 100 unidades de alto contra un
  elemento de alto fijo, así que los píxeles por unidad son siempre los mismos
  —6,08 medidos, idénticos del nivel 2 al 30—. Lo único que encoge es el marco.

Y el TAMAÑO se separa del ENCUADRE, que era la confusión de fondo: el tamaño
sale de la figura entera —para que las estrellas apagadas ya tengan su sitio y
el dibujo no se hinche de un nivel al siguiente— y el encuadre sale de lo que
está dibujado, porque es lo único que se ve. De paso cada figura llena su
franja en vez de compartir un 0,74 para todas: dibujadas a mano, unas miden 52
unidades de ancho y otras 80.

Medido en los diez niveles de prueba, los dos márgenes salen **iguales al
píxel** (521/521, 391/391, 352/352, 288/288…) y lo que cambia entre ellos es
cuánto ocupa la constelación, que es exactamente lo que se pedía.

**El rótulo del botín, del color del rango.** Estaba en oro y era la única
palabra de otro color en una pantalla que ya se tiñe entera. Los botones se
quedan en menta: eso es el lenguaje de los botones de la casa, no el color de
la fiesta.

**El fuego de la racha dura hasta dos segundos antes del cierre.** Latía seis
segundos y la escena aguanta doce, así que la mitad del tiempo se miraba una
llama congelada — que parece un fallo, no una decisión. La cuenta, por si se
toca: el reloj de los doce arranca al LLAMAR a `celebrateStreak`, y las
animaciones no arrancan hasta que la escena entra, 0,42 s después; así que
duran 9,58 s desde ahí —cinco latidos de 1,5 s y un apagado de 2 s que empieza
en el 7,58— y terminan en el segundo 10,0 del reloj de verdad. El cerco de la
brasa avivada se apaga en el mismo instante: si se fuera antes, el fuego se
quedaría un rato flotando sin su luz detrás.

### 0.7.72.5 · 2 sep 2026
**Segunda tanda sobre las celebraciones, otra vez de la mano de Eduardo.**

**1. En un monitor, el texto a la izquierda y la constelación a la derecha.**
Es el orden en que se lee: primero qué pasó, luego el dibujo que lo celebra.
Va con `row-reverse` y no reordenando el marcado, porque en columna —el
teléfono— el orden correcto es el contrario, el dibujo arriba. Y con AIRE: las
dos columnas se juntaban en medio y se pegaban a los bordes, que es lo que hace
que una pantalla completa parezca un recorte. Medido en 1920×1080: 115 px a la
izquierda, 260 a la derecha, 150 arriba y abajo.

**2. La medalla no había crecido.** Un fallo tonto que él vio y yo no: la
0.7.72.3 subió la constante de escala a 0,16 y las dos llamadas que la usan
seguían pasando el `0.1` escrito a mano, así que la medalla se quedó igual de
diminuta. Arreglado y subido a 0,18, con el hueco entre medallas a 19: la
medalla pasó de ~40 px a 83-100, y con las cinco la fila ocupa 88 de las 100
unidades del cuadro —entra justa—. De paso el tope de la constelación sube a
780 px en los DOS lados: la figura se dibuja en un cuadro, así que subir solo
el ancho no la agrandaba ni un píxel.

**3. La tarjeta enseña la miniatura de VERDAD.** Había un dibujo propio —fondo,
una tarjeta y un punto— con sus propias medidas; ahora son las cuatro piezas de
`.amb-mini`, las del escaparate de «Mi apariencia», con las mismas
proporciones: suelo, tarjeta, acento e icono del ambiente. La vista de un
premio tiene que ser la que vas a reconocer cuando llegues a buscarlo. Y el
hueco que deja la miniatura cuadrada dentro de la caja apaisada se pinta con el
suelo de ese ambiente, en vez de dejarlo en el gris de la escena.

**4. El humo de la racha dejaba ver el suelo.** Termina de subir en
`translateY(-4vmin)`, y con el borde del degradado pegado a `bottom: 0` esos
4 vmin descubrían la franja de abajo: un corte horizontal a lo ancho de la
pantalla. Ahora el degradado sobresale 18 vmin por debajo y sigue tapando
durante todo el recorrido. Aprovechando, el ancho del humo y el cerco de la
brasa pasan de `vmin` a `vmax`: en un monitor apaisado 120 vmin son 120
unidades del lado CORTO y no llegaban a los bordes.

**5. El velo de la fiesta pequeña tapa de verdad.** Arrancaba en 0,55 en el
centro, así que la app se leía entera por debajo y el rótulo competía con lo
que hubiera detrás. Ahora va de 0,86 a 0,985, y el modo claro tiene su propio
par —0,92 a 0,995— porque de día lo de debajo es más luminoso y se cuela más.

**6. Cada rango con SU color.** Los cinco ya lo tenían elegido en `EXP_RANGOS`
—menta, celeste, rosa, astro y coral— y la celebración los pintaba todos de
menta: las cinco constelaciones se veían la misma. Ahora el trazo, las
estrellas, el halo, la insignia, la cifra y el nombre salen de `--rango`, que
`ncelPintarMapa` escribe en el contenedor; y **cada medalla del estante lleva
la suya propia**, porque una colección de cinco cosas del mismo color es una
sola cosa repetida. Sin transición en ninguna, que es la trampa conocida de la
casa. Los botones se quedan en menta: eso es el lenguaje de los botones y no
el color de la fiesta.

### 0.7.72.4 · 2 sep 2026

**«Aplicar» en vez de «Ponérmelo».**

Lo paró Eduardo mirando el botón de los temas. La app tutea y habla cerca, pero
un botón no es una frase: «Ponérmelo» le pone voz de primera persona a algo que
solo tiene que decir qué hace, y encima suena a ropa. «Aplicar» dice lo que hace
y se lee igual para un recolor que para un mundo.

Es el único sitio donde estaba. Los comentarios que hablan de «ponérsela» se
quedan: eso es prosa describiendo la acción, no texto de pantalla.

### 0.7.72.3 · 2 sep 2026
**Seis correcciones de Eduardo sobre las celebraciones.**

Las miró en un monitor y en el teléfono y salieron seis cosas. Van juntas
porque son la misma pantalla.

**1. El cielo, que seguía saliendo distorsionado.** Iba por el segundo intento
y el segundo fallaba distinto. El primero era un viewBox de 100×187 con
`preserveAspectRatio="none"`: en 1600×900 eso escala 16 en horizontal contra
4,8 en vertical, así que cada estrella salía como una elipse tres veces más
ancha que alta. El segundo, un cuadro de 100×100 con `slice`, arregló la forma
y rompió el tamaño: 100 unidades repartidas en 1600 px dan 16 px por unidad, y
la estrella que en un teléfono medía 2 px en un monitor medía 13. Lo que
arregla las dos cosas es no tener un cuadro fijo — el viewBox se calcula del
tamaño de la ventana, a razón de **una unidad por cada 4 px**. Medido: 513
estrellas en 1440×900 y 120 en 375×812, con el mismo diámetro medio (2,1 px) en
las dos, y la mayor desviación de la redondez en 0,0001.

**2. La constelación terminada, diminuta en un monitor.** Dos causas. La de la
maqueta: apilada en columna, el dibujo y el texto se reparten el alto, y en
cuanto el texto trae botín al dibujo le quedan las sobras — medido, 187 px de
alto en 1600×900. De lado no hay reparto: **en pantalla ancha y apaisada la
escena va en dos columnas**, la figura en una y el texto en la otra. La figura
completa pasó de 187 a 352 px de alto. La de tiempo: la figura terminada se
encogía hacia el estante 1,5 s después de dibujarse, así que la noticia del
nivel duraba un suspiro; ahora **se queda 2,6 s** y el relevo espera. Y las
medallas del estante pasaron de 0,105 a 0,16 de escala: de cuatro rayas a algo
en lo que se distingue qué figura es cada una.

**3. Las tarjetas de lo que desbloqueas, de verdad grandes.** Eran de 132 px
—lo mismo que un chip— para anunciar una recompensa. Ahora miden 260×244 y
traen las tres cosas que un juego pone en una carta de botín: marco del color
de lo que ganaste, un destello que la barre una vez, y entrada escalonada.
En vertical la carta encoge lo justo (la vista y la letra, no el ancho) y en
pantalla baja ceden todos —insignia, cifra, márgenes—, porque el dibujo es la
noticia: a 360×640 la constelación había quedado en 24 px y ahora son 114.

**4. La escena de racha vuelve a ser la que se aprobó.** El nivel 9 estrenaba
un amanecer con abetos y un degradado, y esa no es la escena de racha: la
aprobada es **la brasa**. Cambiarla por un bosque no era subirla de nivel, era
sustituirla. Ahora el nivel 9 aviva la misma: un cerco de brasa que late tres
veces, la llama más grande y el doble de pavesas (48 contra 26). El peldaño se
llama «Racha avivada».

**5. El círculo congelado.** El segundo aro de la celebración grande llevaba
`opacity: .6` puesta en el elemento para verse más apagado que el primero. Pero
esa opacidad no es de la animación: es la del aro parado, y la animación no
rellena hacia ningún lado. Resultado, un círculo de 180 px clavado en medio de
la pantalla durante los 0,56 s de espera y otra vez al terminar. Lo apagado se
dice ahora en el **borde**, y los dos aros vuelven a ser invisibles fuera de su
momento.

**6. El lenguaje.** «Se abre» no es lo que pasa cuando desbloqueas algo. El
rótulo del botín dice **«Desbloqueaste»**; la lista de la expedición, «Lo que
desbloqueas al subir», y sus chips «Desbloqueado» en vez de «Tuyo»; las cuatro
frases del árbol de talentos dicen «se desbloquea al completar». Y el botón de
la racha decía «Seguir así», que es un consejo: cuando acabas de cruzar un hito
la app dice **«¡Excelente!»**.

De paso, dos cosas que salieron al medir: `.ncel-brillo` ya existía —es el halo
de la estrella recién encendida— y el destello nuevo de las tarjetas lo estaba
pisando; se llama `.ncel-fulgor`. Y un ambiente al que le faltara un tono
dejaba la variable declarada y vacía, lo que no cae en el respaldo de `var()`:
el `color-mix` del marco se volvía inválido y la tarjeta salía con el borde
blanco. Van los tres tonos o ninguno.

### 0.7.72.2 · 2 sep 2026
**El suelo de donde salen nodos, más claro en el modo claro de la casa.**

Las ramas de talentos y las de proyectos puestas en «Verlo como mapa» son la
misma clase de pantalla —un lienzo con nodos encima— y salían con dos grises
distintos según por dónde entrabas. Ahora las dos van en `#e7e9f4`, que eligió
Eduardo.

**Se apunta a «la tarjeta que TIENE un lienzo dentro»** (`:has(.const-wrap)`) y
no a `.branch-card` a secas, y esa es toda la precisión que hacía falta: en
Proyectos el lienzo solo se dibuja en modo mapa, así que la misma regla deja la
vista de lista como estaba **sin una clase nueva y sin tocar el JavaScript**. Una
rama de talentos plegada tampoco lo pinta —dibuja `.branch-collapsed`—, y ahí
tampoco hay ningún nodo que apoyar.

**El alcance, que es lo que se pidió expresamente:** solo el modo claro y solo la
casa — el mundo que en el código se llama «Noche de expedición». Un mundo o un
ambiente ponen `data-apariencia` en `<html>` y con eso quedan fuera por
construcción, cada uno con el suelo que declaró. De noche la regla no existe.

**No se toca `--sup-hondo` global**, y por eso: ese suelo lo comparten dos cosas
que NO son mapas —las columnas del tablero de Misiones y el marco del
previsualizador de mundos—. Tocarlo ahí cambiaría tres pantallas para arreglar
dos. Va en una variable propia, `--lienzo-suelo`.

**Medido, no mirado.** Talentos y el mapa de Proyectos en claro+casa dan
`rgb(231,233,244)`; la rama de Proyectos en vista de lista se queda en
`rgb(211,213,232)`, y las columnas del tablero también. Comprobado que la regla
no alcanza ni a `.col-mis` ni a `.ms-card` —`matches()` da `false` en las dos— y
que `--sup-hondo` global sigue en `#d3d5e8`. Por apariencia: oscuro+casa
`22,28,38`; claro+tinta `215,216,221`; claro+reliquia `205,197,222`;
claro+averno `217,210,204`; oscuro+reliquia `13,9,22`. **Solo cambió
claro+casa.**

**Y una regla de la casa que ahora tiene excepción**, anotada en `CLAUDE.md`: el
suelo hondo iba «de día un pelo más oscuro» que la página. Este es más claro. No
rompe lo que esa regla pide —que se SEPAREN—, porque separa igual: **1,10 contra
el 1,07 de antes**. Y deja una escala de tres peldaños que antes no existía:
página `#dcdef0` → lienzo `#e7e9f4` → tarjeta `#f2f0f9`.

### 0.7.72.1 · 2 sep 2026

**Fundador vuelve al lila, y «Predeterminado» deja de estorbar en el teléfono.**

#### El lila no es negociable

El botón que lleva a Fundador iba en menta, y es la segunda vez que hay que
corregirlo: en esta app **todo lo de Fundador va en lila**, sin excepciones. Un
botón menta que dice «Ver Norata Fundador» lo pinta del color de Pro, que es
justo lo que la pantalla del plan existe para separar — y el mismo error que la
0.7.70 arregló en las cápsulas ya se había colado otra vez en el botón.

`.btn-fundador` se declara al lado de los otros seis y **no es un séptimo
nivel**: el nivel es el mismo que `btn-primary` —«lo que has venido a hacer»— y
lo único que cambia es de qué plan habla. La tinta es `--sobre-vivo` y no
`--sobre-macizo`, porque el lila es un tono vivo y no el acento. Medido: 5,18
sobre el lila de día y 8,17 sobre el de noche.

#### La etiqueta que le robaba el ancho a la frase

«Predeterminado» ocupaba sitio en la fila, y es la etiqueta más larga de las
cuatro — «PRO» son tres letras, ésta son catorce — y encima le toca justo a la
fila que más texto tiene. En un teléfono el resultado era «Noche de expedición»
partido en dos renglones y la premisa en una columna de media pantalla.

Ahora **flota sobre el borde de arriba, a la izquierda**, como una pestaña de la
pieza. Fuera del flujo, el nombre vuelve a caber en un renglón y la frase
recupera el ancho entero. Lleva el suelo de la tarjeta y su borde para leerse
pegada a ella; con fondo transparente se veía la línea del borde cruzándole el
texto por la mitad.

Va igual en los dos sitios donde sale: la fila de la lista y la ficha del
escaparate.

### 0.7.72 · 2 sep 2026

**Las escenas dejan de aparecer de golpe, dejan de estirarse en un monitor y
dejan de ser una pared de color. Y lo que se desbloquea se ENSEÑA.**

Cuatro cosas que se vieron al mirarlo en PC, y las cuatro estaban medidas:

**1. Entraban como un screamer.** Ahora entran en tres tiempos: lo que tenías
puesto se aleja un poco y se apaga (`.app.escena-detras`, 0,42 s), el velo se
hace encima, y solo entonces sale lo de dentro. La escena tiene ahora dos
fases —`entrando` y `show`— porque con una sola clase el número y la
constelación arrancaban a la vez que el velo. El zoom va sobre `.app`, que no
contiene las escenas —están fuera, al final del `body`—, así que no se escalan
a sí mismas.

**2. Se estiraban.** En un monitor de 1600 la franja de la constelación medía
1590 de ancho y la figura salía a **234 px: el 15% de la pantalla**, perdida
arriba. La escena vive ahora en una columna de `min(520px, 92vw)` centrada, y
la misma figura ocupa el 45% de esa columna.

**3. Eran una pared de color.** El fondo ERA el tono del ambiente y encima
llevaba un 12% de menta: con Musgo puesto, verde de borde a borde; con Adobe
—que es el que la propia escena se pone al abrirlo en el nivel 7—, naranja. En
un teléfono se pasaba; en un monitor no. Ahora se parte del negro de escena y
el ambiente entra como un rescoldo en el centro, que es lo que hacían los
borradores aprobados.

**4. «Se abre: Musgo» no decía nada.** Los premios eran renglones con un icono
y un nombre. Ahora cada uno es una **tarjeta con una vista de lo que es**, y
van en fila con arrastre horizontal — lo que hace un juego al enseñarte un
botín, y lo que permite que quepan tres sin apretar la pantalla. El carrusel se
sale del padding del núcleo a propósito: así la tarjeta de la derecha asoma
cortada y se ve que hay más.

**La vista de un ambiente sale de SUS PROPIOS tonos**, leídos de la hoja de
estilos con `ncelTonosDe()`: su suelo, una tarjeta encima y el punto de su
acento. Nadie mantiene una segunda tabla de colores — el día que alguien
retoque Musgo, la miniatura cambia con él. Las de celebración son el propio
gesto dibujado quieto.

Y los peldaños de celebración estrenan `corto`, el nombre que cabe en una
tarjeta: «Destello propio al cumplir una misión» en 132 px son cuatro líneas y
descuadraba la fila.

### 0.7.71.5 · 2 sep 2026

**El escaparate vuelve arriba, y el camino de pago pierde dos ventanas.**

#### Un escenario arriba, y todo lo de abajo se ve igual

Vuelve el preview a lo alto del panel: un escenario que enseña lo que estás
mirando —ambiente o mundo, los dos entran igual— y debajo las dos rejas. Tocar
una tarjeta MIRA; ponérsela es un botón aparte.

Es la tercera forma que ha tenido esta pantalla en dos días y la que se queda.
Hubo una galería de tarjetas con un preview vivo cada una (0.7.70) y luego una
ventana emergente por mundo (0.7.71.3), y las dos fallaban por lo mismo: le
daban a los mundos un peso que los ambientes no tienen, cuando en esta pantalla
las dos cosas son opciones de lo mismo. «Se ejecutaba mejor cuando arriba se
veían todos igual y no solo los mundos aparte» — y con un solo escenario arriba,
lo que cambia es lo que enseña el de arriba y no el tamaño de las cosas de
abajo.

Se retira la ventana emergente entera: `#mundo-modal` de `index.html`, su
`--piso-mundo`, su línea en `CAPAS_QUE_TAPAN` y las reglas `.mv-*` y
`.mundo-card`. Y con ella `abrirMundo()` y `cerrarMundo()`.

#### «Predeterminado»

Noche de expedición lleva su etiqueta. Va en el gris de la app y no en un color
de plan, porque es lo que dice: el mundo original, no algo que se abra pagando
ni subiendo de nivel.

#### La insignia se queda; el texto, no

Lo que ya tienes y **sigue siendo de plan** conserva su piedra —la gema de Pro,
la gema con corona de Fundador— pero sin una palabra al lado. Lo pidió Eduardo y
resuelve las dos mitades del problema: una cápsula que dice «PRO» sobre algo que
ya es tuyo es ruido, pero borrarla del todo hace que un tema de plan y uno
gratis se vean idénticos en cuanto pagas, y entonces lo que compraste deja de
notarse. La piedra sola dice «esto viene con tu plan» sin sonar a candado.

#### Un paywall, no tres

El botón de la ficha va **directo al panel del plan**, que es donde están los dos
precios, lo que abre cada uno y los botones de pagar.

Antes pasaba por `topeAlcanzado("apariencia")`. O sea que para comprar había que
atravesar la ficha —que ya explica por qué está cerrado—, luego un cuadro que
vuelve a explicarlo con otras palabras, y solo entonces llegabas a la tabla:
tres pantallas diciendo lo mismo antes de poder decidir. «Hay demasiadas
ventanas emergentes.»

`topeAlcanzado` sigue viva y sigue siendo la buena para los otros topes —una
rama llena, un informe—, y ahí no sobra: en esos caminos no hay ninguna ficha
que haya explicado nada antes, así que el cuadro es la primera y única
explicación. Aquí era la segunda.

**Ojo con una consecuencia honesta:** sin cuenta, ese botón lleva a «Crear mi
cuenta» y no a la tabla de precios. Es correcto —sin cuenta no hay plan, porque
es donde se guarda— pero conviene saberlo antes de mirarlo.

#### Dos fallos que salieron al medir

- **El nombre de la ficha se salía por encima de la cápsula de al lado.** A 375
  px el flex lo aplastaba a 32 px y el `overflow` estaba en `visible`, así que
  «Averno» se pintaba encima de «NUEVO». Se arregló con la cápsula corta también
  aquí —la frase entera sigue justo debajo, en el bloque del motivo— y acotando
  el nombre con puntos suspensivos, que es el freno para el día que un mundo
  tenga el nombre largo.
- **El modo claro no llegaba dentro del preview.** `sincronizarVistas` buscaba
  `iframe[data-mundo][data-puesto]`, que era el reparto de cuando había una
  galería con un iframe por mundo; con uno solo, `data-puesto` ya no lo pone
  nadie. Ningún error y ninguna pista: el preview simplemente se quedaba de
  noche mientras la app se ponía de día. Ahora va por el `id`.

### 0.7.71.4 · 2 sep 2026

**Mi expedición por fin dice qué es.** Lo cazó Eduardo: la pantalla explicaba
los rangos, los peldaños que abre el nivel y el reparto de los puntos, y en
ninguna parte decía qué es una expedición ni de dónde sale el número grande de
arriba.

Entra un panel corto justo debajo del cielo, que es donde responde a lo que
acabas de ver, y visible en vez de plegado: es lo que hace falta ANTES de leer
lo demás.

Dice dos cosas, y ninguna la decían los otros paneles:

- **que es el nivel de la CUENTA**, no el de una habilidad suelta. Ése es el
  error natural, porque el otro nivel que existe en Norata es justamente el de
  una habilidad;
- **que no hay nada que administrar**: sube solo con lo que ya haces y no tiene
  techo.

Nada de constelaciones ni de rangos: de eso ya habla el panel de abajo, y
repetirlo aquí abarataría los dos.

El último renglón manda al acordeón a propósito. «De dónde salen tus puntos»
está cerrado de inicio desde la 0.7.68 —es la letra chica y ocupaba media
pantalla—, y sin una línea que lo nombre casi nadie descubre que el reparto
exacto está ahí.

### 0.7.71.3 · 2 sep 2026

**Los mundos vuelven a ser renglones. La galería duró una versión.**

La 0.7.70 convirtió la lista de mundos en una galería: cada uno con su vista
previa viva en su tarjeta, los cuatro a la vez, al estilo de la tienda de
Discord. Eduardo la vio publicada y prefiere lo de antes — «se ejecutaba mejor
cuando arriba se veían todos igual y no solo los mundos aparte».

Y tiene razón en lo que señala: una tarjeta grande por mundo convierte esa
sección en algo con más peso que los ambientes de arriba, y en esta pantalla las
dos cosas son opciones de lo mismo. La galería vendía mejor cada mundo por
separado y peor la pantalla entera.

Así que vuelve el renglón: icono, nombre y frase. **El mundo se sigue viendo
entero, con su material, en la ventana que abre el renglón** — eso se queda, y
con ello todo lo demás de la 0.7.70: las insignias del plan en las cápsulas, los
tres colores de candado, la marca «Nuevo», `APARIENCIAS_EXHIBIDAS`, las razones
detalladas con su paywall, y los nombres del punto cero (*Norata Clásico* el
recolor, *Noche de expedición* el mundo).

Las filas bajan de 172 px a 110-126, y la cápsula sigue a la derecha con el
texto corto —«Pro», no «Con Norata Pro»—, que es lo que la 0.7.70 arregló y lo
que hace que quepa sin robarle el ancho a la premisa.

#### El andamiaje que se fue con ella

- `vigilarVistas()`, `montarLasVisibles()`, `VIGIA` y el observador de
  intersección. Existían solo para no montar quince documentos de golpe; con un
  preview cada vez no hay nada que aplazar.
- `tarjetaMundo()` y las reglas `.mun-t` / `.mun-vista` / `.mun-pie`.
- El cuerpo recortado de `escenaCuerpo()`, que era la versión de miniatura.
- `.mun-t` vuelve a ser `.mun-m` en la lista de piezas con marco de
  `mundos/app.py`.

Y dos huérfanos que quedaban de antes y que salieron al barrer: `mundoAbierto`,
que se escribía en dos sitios y no lo leía nadie, y un comentario que nombraba
`mirarApariencia`, una función que ya se había borrado.

#### `css/muestras.css` NO era andamiaje de la galería

Se queda, y con él su línea en `index.html` y en `ASSETS`. Lo pensé al revés al
empezar y la comprobación dice lo contrario: lo leen dos sitios que no tienen
nada que ver con las tarjetas —`.mun-ic`, para pintar el icono de cada mundo en
la lista con SU acento, y `.ap-ic` en la ventana—. Hasta la 0.7.70 los tres iban
en lila, que en esta app es el color de Fundador: con un solo color, catorce
mundos distintos entraban todos por la misma puerta morada. Son 3,3 KB.

#### La idea no estaba mal, el peso sí

Queda apuntado en el comentario de cabecera de la sección por si vuelve: lo que
hundió la galería fue el peso visual, no el mecanismo. Un documento por mundo
sigue siendo la única manera de que dos se vean a la vez —el CSS de un mundo
cuelga de `html[data-apariencia="…"]`—, y el montaje perezoso funcionaba.

### 0.7.71.2 · 2 sep 2026
**El botón de actualizar deja de parecer una fila del menú.**

Estaba pintado como un elemento más de la barra —transparente, plano, con el
rótulo en amarillo y nada más—, y por eso se veía simple: **los otros cinco son
sitios a los que ir, y por eso son transparentes.** Una lista de destinos no
necesita caja, y ponérsela sería subrayar cinco cosas a la vez.

Pero este no es un destino. Es algo que llegó y que está esperando a que
decidas, y una cosa que llega tiene cuerpo.

Ahora tiene tres: **fondo, marco y un disco para el icono.** Los tres salen de
la misma luciérnaga en tres fuerzas —13 %, 26 % y 20 %—, que es lo que hace que
se lea como una pieza y no como un botón al que le pegaron un color encima. El
número pasa del gris a un amarillo apagado por lo mismo: con el gris parecía una
nota que alguien dejó pegada debajo del rótulo.

**El disco no es adorno: plegada la barra es lo único que queda.** Ahí antes
había una flecha de trazo fino suelta en mitad de ochenta y cuatro píxeles, y
eso no se leía como un aviso — se leía como un icono que se cayó.

**Y sube un poco al aparecer.** Aparece de la nada en mitad de lo que estabas
haciendo; que llegue moviéndose es lo que lo convierte en algo que ocurrió, y no
en algo que llevaba ahí todo el rato y no habías visto. Dura lo que un cambio de
pantalla y respeta `prefers-reduced-motion`.

Todo sale de variables, así que no hay nada que mantener en dos sitios: el modo
claro pasa solo a la versión de escribir de la luciérnaga (#755c05 sobre el
papel crema) sin una regla más. Medido componiendo la transparencia sobre el
fondo real de la barra: **8,94 de contraste el título de noche y 5,35 de día**,
y el número 6,54 y 5,68. El umbral es 4,5.

Una línea que hacía falta repetir: `html.sc #nav-update-side { padding-left: 0 }`.
La regla que quita el relleno al plegar lleva dos clases y esta un id, así que
sin repetirla el disco de 30 px no cabía en los 47 que quedan.

### 0.7.71.1 · 2 sep 2026

**La insignia va del color de tu rango en todas partes, no solo dentro del
cielo.** Lo pidió Eduardo al ver que la ruedita del menú de la cuenta seguía en
menta mientras Mi expedición ya iba por colores. Es la misma insignia, y donde
más paga es justamente ahí: en el Resumen y en la fila de la cuenta es lo único
que se ve del recorrido.

Había un interruptor que la dejaba en menta fuera del cielo, y **su motivo ya
no existe**: entonces uno de los cinco rangos era luciérnaga, que de día tiene
que hundirse hasta el dorado apagado que Eduardo rechazó por leerse como una
alerta interna. Al sacar la luciérnaga y el lila del reparto, la objeción se
fue con ellas, así que el interruptor se quita en vez de quedarse apagado.

Medido antes de encenderlo, porque un aro de dos píxeles es un **trazo** y no
texto —umbral 3, no 4,5—: sobre la tarjeta clara los cinco van de 5,44 a 7,55 y
sobre la de noche de 6,71 a 11,68. Pasan los dos umbrales con holgura.

**Y un hueco que destapó la 0.7.71 sin dar conflicto.** Esa versión pasó a
`listo` las tres celebraciones de la escalera, y en «Lo que abre el nivel» un
peldaño sin `id` no es una apariencia: su plan no lo sabe
`aparienciaDisponible`. La de pantalla completa decía «Tuyo» a un plan libre en
cuanto pasabas el nivel 15. Ahora se le pregunta a `planPermite` con la misma
llave que usa `celebracionesAbiertas()`.

### 0.7.71 · 2 sep 2026

**Las tres celebraciones que la escalera prometía y nadie había construido.**

Estaban escritas en `EXP_ESCALERA` sin `listo`, que es la bandera que impide
anunciar lo que no existe — y por eso llevaban meses invisibles. Ya se pueden
cumplir, así que se marcan y aparecen.

| Nivel | Qué abre | Qué es |
| --- | --- | --- |
| 3 | Destello propio al cumplir una misión | El mismo gesto de siempre con una estrella de cuatro puntas naciendo dentro del aro |
| 9 | Escena nueva de racha | **El amanecer**: la luz sube una vez sobre la línea de abetos, en vez del humo y las pavesas de la brasa |
| 15 | Celebración de pantalla completa · **Pro** | La misma noticia con el peso del sello: la insignia cae, golpea y la onda se abre |

Ninguna es una pantalla nueva: son variantes de lo que ya hay, encendidas por
una clase. El marcado, el texto y los tiempos no se mueven, así que no hay tres
maquetas más que mantener.

**De dónde salen.** El amanecer y el sello son dos de los borradores que
Eduardo eligió cuando se rediseñaron las escenas y que se quedaron sin sitio:
la casa se llevó la constelación y la racha la brasa. Aquí encuentran el suyo.

**Tres reglas que las hacen seguras:**

- **Se derivan del nivel, no se guardan.** Mismo trato que los puntos y por el
  mismo motivo: son retroactivas y la sincronía no las puede perder.
- **La de pantalla completa pregunta a `LIMITES`** con una llave nueva,
  `celebracion`, y no lleva escrito el nombre de ningún plan. Al dejar de
  pagar vuelve la de siempre — **apagar no es quitar**, porque la celebración
  base sigue saliendo igual y no se pierde nada de lo hecho.
- **Sigue sin interrumpir.** La grande se va sola a los 2,2 s y no se puede
  pulsar, que es lo que permite celebrar subir una habilidad cien veces sin
  cansar.

Con esto, `escaleraDeExpedicion()` **no promete ni un peldaño sin construir**.
### 0.7.70.2 · 2 sep 2026
**El botón de actualizar dice qué versión entra, y se pone del lado correcto de
la línea.**

Dos retoques del botón que estrenó la 0.7.59.1.

**La línea vuelve a ser de Ajustes.** La tenía el botón, y estaba del revés: al
otro lado de esa raya está lo que se toca todos los días, y de este lado lo de la
app. Ahora el orden es «Actualizar → línea → Ajustes». Lo que **no** vuelve es el
anclaje al fondo: ese se queda con el botón, porque si se lo quedara Ajustes todo
el hueco elástico se metería ENTRE los dos y el botón se iría arriba a hacerle
compañía a Proyectos.

Y la línea baja dos píxeles, de −9 a −4. Estaba a −9 cuando encima solo tenía el
hueco elástico y flotaba sola; con el botón justo arriba el hueco es de 8 px, así
que −9 la metía un píxel **dentro** del botón: invisible en reposo y visible al
pasar el ratón, cortándole el fondo.

**Y dice el número.** Un botón que solo dice «Actualizar» pide un acto de fe: no
sabes si lo que entra es la tanda que estabas esperando o el arreglo de un
rótulo. Ahora lleva debajo `V0.7.70.2`, en el gris de los textos secundarios y
con la V delante, como el pie de la barra.

El número no se inventa ni se pide aparte: **lo manda el service worker en el
mismo mensaje que avisa**, y es el nombre de la caché que ya está bajada. O sea
que no es una promesa de lo que habrá, es lo que ya está ahí esperando a que
pulses. Si algún día llegara sin número, el renglón desaparece solo (`:empty`) y
el botón se queda como estaba. El toast del teléfono lo dice también: «Ya está
lista la versión 0.7.70.2».

**Una línea de CSS que hacía falta escribir:**

```css
html.sc #nav-update-side .nav-label { display: none; }
```

El rótulo de dos renglones se estiliza con un selector que lleva un id, y un id
le gana a `html.sc .nav-label` por especificidad. Sin esa línea el rótulo
sobrevivía al plegado y se salía de una barra de 84 px.

Medido con las animaciones saltadas: desplegada 209 × 64 —cuatro píxeles más alto
que antes, por el segundo renglón— con la línea de Ajustes a 767, dentro del
hueco y no dentro del botón; plegada 47 × 52, solo el icono, sin salirse.

**Y dos fechas más de la lista, corregidas.** La 0.7.65 y la 0.7.67 decían «1
sep» y se commitearon a la 01:02 y a la 01:26 del 2 en hora de México: quedaban
por debajo de la 0.7.66, que ya decía «2 sep», o sea una entrada más vieja
fechada después que una más nueva. Es el caso de trabajar pasada la medianoche, y
la regla lo resuelve igual: manda el reloj de México.

### 0.7.70.1 · 2 sep 2026

**El cielo de Mi expedición se ensancha, y las fugaces dejan de verse antes de
tiempo.** Las dos las cazó Eduardo mirando la 0.7.69.

**El fallo de las fugaces:** «muestra las estrellas caer antes de tiempo y sin
animación». **Una animación con retardo no pinta su primer fotograma mientras
espera — pinta el estilo BASE del elemento**, que era opacidad 1. Así que las
tres se quedaban quietas y visibles en su punto de partida durante los primeros
segundos: 0,4 s la primera, 5,7 la segunda y 10,2 la tercera. Se arregla con
`backwards` —que hace que el retardo use el 0% del keyframe— más `opacity: 0`
de base, que cubre el instante anterior a que la animación exista. Medido: en
el instante 0 y a mitad del retardo, las tres a opacidad 0; cruzando, 0,875.

**Y el cielo se siembra por fuera del encuadre.** Lo pidió así: «que sea más
amplio hacia los bordes y esté enmascarado dentro de su espacio, para que se
vean más estrellas que no se ven cuando uno mueve el cursor». Sembrado justo en
el encuadre, el paralaje arrastraba el borde a la vista y por ese lado no había
nada: el cielo se acababa, que es lo contrario de la profundidad que se
buscaba.

Ahora hay `EXP_MARGEN` de 44 unidades de más por los cuatro lados y el SVG pasa
a `overflow: hidden`, que es lo que lo enmascara. **De 79 estrellas a 145, con
76 de ellas fuera del cuadro esperando a que muevas el cursor.** El paralaje
del polvo sube de 9 a 16 px para que de verdad entren.

El margen tiene que ser mayor que lo que el paralaje mueve el polvo o se vería
el borde del sembrado, que es el mismo fallo con otro tamaño.

### 0.7.70 · 2 sep 2026

**Mi apariencia se vuelve una galería: cada mundo se enseña solo.**

Era una reja de muestras y una lista de renglones, y de un mundo no decían casi
nada — tres tonos y una frase describen un RECOLOR, y lo que un mundo cambia es
el material. La única prueba de verdad era ponérselo, que además recarga la app.

Ahora cada mundo es su propia vista previa **viva**, en su tarjeta, y se ven
todas a la vez: su tipografía, su textura, su marco y el nombre que ese mundo le
da a tu rango. Averno sale en gótica sobre piedra quemada y te llama *Leviatán*;
Blueprint en papel de plano y te llama *Proyectista*; Reliquia en terciopelo con
marcos de latón y te llama *Colección*. Tocar una abre su ventana, con la
premisa, los cinco nombres del camino y —si está cerrado— por qué y por dónde se
abre. La referencia es la tienda de Discord y la puso Eduardo.

#### Por qué un documento por tarjeta, y por qué no se montan todos

El CSS de un mundo cuelga de `html[data-apariencia="…"]`, así que la única
manera de que dos mundos se vean a la vez en la misma pantalla es que cada uno
tenga su propio `<html>`. No hay truco que lo evite. Lo que sí se puede es no
pagarlo hasta que haga falta: un `IntersectionObserver` los monta al entrar en
pantalla y los deja puestos. Con quince mundos, quien no baje monta tres.

Antes de esto hubo un intento de **un solo escenario compartido** arriba del
panel, que enseñaba el mundo que tocabas. Escalaba mejor y estaba mal: obliga a
elegir antes de ver, y lo que esta pantalla tiene que hacer es lo contrario.

#### Las cápsulas del candado

- **Llevan la insignia del plan**: `plan-pro` (la gema) y `plan-fundador` (la
  gema con corona), las mismas que la app ya usa en la chapa del menú, en la
  fila de Ajustes y en el cuadro del tope. Cuatro sitios, un símbolo.
- **Son tres colores y no uno.** Iban las tres en lila, que en esta app es el
  color de Fundador: «Con Norata Pro» pintado de Fundador dice que Pro y
  Fundador son lo mismo, que es justo lo que la pantalla del plan existe para
  separar. Menta lo que abre el plan, lila lo que solo abre Fundador, y
  luciérnaga lo que todavía se está ganando — que no se compra, y por eso no
  puede ir del color de lo que se paga. Medidos los tres pares en modo claro:
  5,33 · 5,35 · el lila ya estaba medido.
- **Y son pequeñas.** Iban a 10 px con peso 800 y espaciado ancho, y al lado de
  «Averno» se leían antes que el mundo. En una tienda la etiqueta del precio no
  puede gritar más que el producto. Ahora pesan 700, van a 9 px, y en la tarjeta
  el texto va corto («Pro», no «Con Norata Pro»); entero solo en la ventana.
- **`NIVEL 5` no lleva insignia de plan**, y es la misma regla de siempre: el
  nivel no se compra, y la piedra ahí diría lo contrario del texto de al lado.

#### Lo cerrado ya dice por qué

Un candado decía «Nivel 5» o «Con Norata Pro» y se acababa ahí; al tocarlo salía
un toast de cuatro segundos. Eso es contestar el instante de más intención de
compra que tiene la app con un aviso que desaparece antes de que a nadie le dé
tiempo a decidir.

Ahora la ventana dice el motivo entero, y **saca el cuadro del plan** cuando lo
que falta es pagar — `topeAlcanzado("apariencia")`, el mismo que sale al llenar
una rama, con lo que abre y el precio dentro. El orden de las dos puertas no
cambia: primero el NIVEL, que se gana, y después el PLAN, que se paga; a quien
todavía no llega al nivel no se le ofrece pagar, se le dice cuánto le falta.
Fundador no pasa por ese cuadro y va directo al panel del plan: ese cuadro vende
Pro, y Reliquia no se abre con Pro.

De paso, la frase de `topeTexto("apariencia")` dejó de hablar de «paletas de
color» y «apariencias completas», que eran dos nombres para cosas que ya se
llaman **ambiente** y **mundo** en toda la app. Era el peor sitio para llamarlas
de otro modo: es el único que se lee con la cartera en la mano.

#### «Nuevo» durante mes y medio

Cada apariencia lleva `estrena`, la fecha en que se publicó, y sale marcada
**Nuevo** durante `NOVEDAD_DIAS = 45`. Se apaga sola, así que lo viejo no
necesita que nadie vaya a limpiarlo. La fecha se escribe a mano al soltar el
tema y no sale de la versión: una apariencia puede estar en el código tandas
antes de que se exhiba, y lo que cuenta es el día que apareció en la pantalla de
alguien. Va con la hora pegada (`+"T00:00:00"`) porque una fecha sola la lee el
navegador como UTC y el estreno empezaría seis horas antes.

#### El interruptor del lanzamiento

`APARIENCIAS_EXHIBIDAS`, una sola línea en `js/10i-apariencia.js`. En `null`
—como está— se enseña todo lo que esté listo. Con una lista se enseña solo eso,
y ése es el plan de Eduardo: ir soltando los temas conforme se compruebe que
funcionan, y salir a la calle enseñando únicamente el clásico y el de Fundador.

```js
const APARIENCIAS_EXHIBIDAS = ["casa", "reliquia"];
```

Va aquí y no como un `oculta: true` repartido por las quince entradas por eso
mismo: apagar ocho cosas de una en una son ocho sitios donde olvidarse uno.
Quien ya tenga un tema puesto lo conserva aunque se deje de exhibir — congelar,
nunca quitar.

#### Los nombres del punto cero

El recolor de partida es **Norata Clásico** y el mundo de partida es **Noche de
expedición**. Son dos ejes y `casa` es el punto cero de los dos, así que lleva
un nombre en cada reja y la ventana usa el de la reja por la que entraste.

Separarlo destapó una mentira que llevaba puesta la fila de los mundos: decía
«Sin mundo: el material de siempre, con el ambiente que lleves puesto», y
elegirla te quitaba también el recolor. Claro que te lo quita — ambiente y mundo
comparten UN atributo, son excluyentes a propósito. Ahora lo dice: «Elegirlo te
quita el mundo y el recolor que lleves puestos.»

#### `css/muestras.css`, un archivo nuevo

Tres tonos por mundo —suelo, tarjeta y acento—, generados por `mundos/app.py`
desde los mismos datos que el mundo de verdad, así que no pueden discrepar. Va
suelto y **sí** en `ASSETS`, al contrario que `css/mundos.css`: son 3,3 KB
contra 180, y el catálogo tiene que verse entero sin haberse bajado ningún
mundo, que es el caso de todo el mundo la primera vez que abre esa pantalla.
Lleva los quince y no solo los tres construidos, para que el día que un mundo
pase a `listo` nadie tenga que acordarse de volver ahí.

Con eso, el icono de cada mundo va con **su** acento y no con el lila de
Fundador que llevaban los tres: con un solo color, catorce mundos distintos
entraban todos por la misma puerta morada.

#### Un fallo de caché que salió por el camino

El preview pedía `css/mundos.css` **sin la huella `?h=`** cuando lo que se
miraba no era un mundo. Eso es la copia vieja congelada para siempre de la
0.7.55.3 entrando por una puerta nueva: ese archivo no está en `ASSETS`, así que
no lo renueva la instalación; se pide suelto, lo que llegue se guarda bajo esa
dirección, y a partir de ahí ya es un acierto que no se vuelve a pedir nunca.
Ahora, sin `link` con huella no se pide nada — de un mundo no hay nada que
enseñar hasta que la haya.

Y `css/mundos.css` se pide al **abrir el catálogo** y no al encender un mundo:
quien llega a esa pantalla vino a mirarlos, y la galería no puede enseñar
ninguno sin él. Quien nunca la abre sigue sin bajárselo.

#### Cómo se comprobó, y lo que no se pudo

Comprobado midiendo el DOM: los cuatro previews con material distinto lado a
lado (tipografía, radio de esquina, color de tarjeta, acento y nombre de rango),
los dos modos con sus dos caras, el paywall desde la ventana, ponerse un tema,
la palomita de «puesta», y sin desbordes a 375 y a 320 px. Y una comprobación
que importaba: **cargar `css/mundos.css` en la app no cambia nada** cuando no
hay mundo puesto — 654 elementos, 0 diferencias de estilo calculado, medido
encendiendo y apagando el `link`.

**Lo que no se pudo comprobar aquí: el camino de bajar en la galería.** La carga
perezosa se montó con `IntersectionObserver` y la galería salía entera en
blanco. Se cambió por un oído de `scroll` y tampoco: **ese panel no despacha
eventos de scroll en absoluto** —comprobado con un oído recién puesto y un
`scrollTop += 200`: cero avisos—, porque los dos dependen de que el navegador
componga fotogramas. Es la misma familia de trampa que deja las transiciones
congeladas para siempre, la que ya está en CLAUDE.md. O sea que el cambio se
había hecho por un artefacto del entorno y no por un fallo, y se deshizo.

Se queda el observador, que es la herramienta correcta, y al lado
`montarLasVisibles()`: una medición síncrona de rectángulos, que sí funciona sin
dibujar nada y garantiza que la primera pantalla nunca salga vacía en ningún
sitio. Con tres mundos todos caben en la primera pantalla y da igual; **conviene
mirar el scroll en un teléfono de verdad cuando haya ocho.**

#### Al añadir un mundo, ahora hay una trampa más

El sellador de la huella busca por TEXTO la línea donde se asigna el `href` del
archivo de los mundos. Un comentario que cite esa marca se sella también, y se
queda con una huella vieja dentro para siempre. Pasó al escribir el comentario
de `direccionDeLosMundos()` en esta misma tanda.

### 0.7.69 · 2 sep 2026

**Las estrellas fugaces se rehacen con cabeza y cola, y la barra del nivel se
muda a la racha.**

Las dos cosas las pidió Eduardo mirando la 0.7.68.

**La fugaz ahora es luz y no una raya.** Lo corrigió con una captura delante:
«un punto destelleante y un degradado en la cola para simular la animación de
la luz, y que se atenúe todo para desaparecer en el cielo». Así que son dos
piezas:

- la **cabeza**, un disco de 1,15 con su halo — es lo que se ve, y lo que hace
  que parezca luz y no un círculo pintado;
- la **cola**, un triángulo de 19 de largo con un degradado que se apaga hacia
  atrás. Triángulo y no línea: una línea tiene grosor constante, y una estela
  que no se estrecha es un palo.

El degradado se declara una vez en `<defs>` y lo usan las tres. Va en
`userSpaceOnUse` porque en el sistema de la caja un degradado horizontal sobre
un triángulo casi plano sale impredecible; como las tres colas viven en las
mismas coordenadas locales, con una definición basta. El halo va en la cabeza
sola y no en el grupo: sobre la cola lo ensucia. Y la atenuación se lleva los
últimos catorce puntos de la vuelta, para que se apague en vez de cortarse.

**Y la barra se comparte.** «Me enamoré de tu barra de carga… se podría sacar
provecho en otras áreas, como en Racha». Ya no vive en Mi expedición: es
`.barra-viva`, con su llenado de entrada, su punta encendida y su estela, y la
usan cuatro sitios. El alto se pide con `--alto` porque ninguno lo quiere
igual: 5 px debajo del nivel, 4 en las cifras de la racha y 8 en el próximo
hito.

En la tarjeta de la racha entran tres:

| Dónde | Color | Por qué |
| --- | --- | --- |
| esta semana | luciérnaga | es el color de la llama, que ya manda en esa tarjeta |
| en \<mes\> | menta | el acento, que es el del calendario de al lado |
| próximo hito | menta | la barra grande, y donde más paga |

«4/7» dice el dato y no dice de un vistazo si vas bien: una fracción hay que
resolverla, una barra se ve. Y el próximo hito era un carril muerto debajo de
lo único de esa tarjeta que mueve a volver hoy.

**El día en curso deja de estar quieto.** También lo pidió. Es un pulso que
sale del borde de la casilla y se abre, como el eco de un radar: dice «este es»
sin robarle la atención a las casillas llenas, que son las que cuentan la
racha. Va en un `::after` y no en el `box-shadow` de la casilla porque lo que
se anima es una escala, y escalar la casilla movería su número. **Y la llama
respira** mientras la racha esté viva —tres segundos y medio, un halo que crece
poco—; con la racha rota se queda quieta, porque una llama que late encima de
un cero anima algo que no está pasando.

`.sgh-b` pierde su `overflow: hidden`: la punta encendida tiene que poder
salirse del carril, que es justo lo que la hace parecer luz.

**Comprobado midiendo el DOM:** las tres barras de la racha con su alto, su
color y sus tres animaciones (`expLlena`, `expPunta`, `expEstela`); el pulso de
hoy y el de la llama; las tres colas con su degradado y sus tres cabezas con su
halo, congeladas a media travesía para verlas. En los dos modos —la tarjeta de
la racha es una escena y se queda de noche, así que sus tonos no cambian— y sin
desbordar a 375 px.

### 0.7.68 · 2 sep 2026

**Mi expedición se rehace entera: el cielo sube a la pantalla y se mueve, los
rangos dejan de decir «Pasado», la barra del nivel se enciende y la letra chica
se pliega.**

La pantalla existía desde el nivel de expedición y no había vuelto a tocarse.
Eduardo la miró y la resumió: «cero informativo, cero interesante y bastante
olvidable».

**1. El cielo, que ya estaba dibujado y no se veía.** Las cinco constelaciones
—la bota, la huella, el farol, el mapa y la brújula— solo salían durante los dos
segundos de la celebración de subir de nivel. Ahora encabezan la pantalla, con
la misma composición de la celebración porque es lo que hace que las dos sean el
mismo sitio: la que estás cerrando en grande, y las cerradas en un estante
arriba, titilando. Las estrellas que faltan quedan como **aros vacíos que se
cuentan**, que es lo que convierte «te faltan 235 puntos» en «te falta media
figura».

Cuántas van encendidas lo decide `ncelHasta()` y no una cuenta propia: desde la
0.7.65 cada figura tiene las que pide el dibujo, y dos verdades sobre lo mismo
es justo lo que no puede haber.

Tres altos y no uno —con altar (190), vitrina (150) y vacío (118)—: con un alto
fijo, los dos extremos de la vida de una cuenta dejaban media tarjeta de negro.
Y una primera versión con las cinco en hilera y del mismo tamaño no se sostuvo:
a esa escala una constelación son cuatro rayas de medio píxel.

**2. El cielo se mueve.** Lo pidió Eduardo: «que reaccione al paso del mouse y
que se anime ligeramente, como leves estrellas fugaces». Dos cosas:

- **Paralaje de tres capas.** El polvo se mueve a favor del puntero (+4,3 px
  medidos), las medallas en contra (−2,9) y la figura viva más (−6,2). Solo
  donde hay puntero de verdad: en un teléfono `pointermove` llega con el dedo y
  dejaría el cielo torcido sin forma de enderezarlo.
- **Tres estrellas fugaces**, y la palabra que manda es *leves*: cada una cruza
  en 1,7 s y pasa otros once quieta y a opacidad cero. Pasa una cada cuatro
  segundos y medio y nunca dos a la vez. Es lo que separa esto de los rayos
  giratorios que se quitaron en la 0.7.48 —«algo que gira sin final es
  decoración de fondo, no un acontecimiento»—.

Señalar una constelación la acerca, la enciende y dice de qué rango es.

**3. La barra del nivel, con estela.** Se llena al entrar, lleva una punta
encendida en la cabeza y un brillo que la recorre cada dos segundos y medio,
todo del color del rango que llevas puesto. Se anima con `transform` y
`opacity` y nunca con un color: un color que sale de una variable se queda
congelado en Chrome, y esa trampa ya mordió cuatro veces en esta app.

**4. Un color por rango — y ni lila ni luciérnaga.** El primer reparto usaba los
cinco acentos de la casa y Eduardo lo paró en la primera mirada: el **lila** es
de Fundador y de nada más —se sacó del amarillo justo para que dijera una sola
cosa— y la **luciérnaga** es «mira esto», el color de un cobro que falló o de la
trastienda. Un rango pintado con cualquiera de los dos no es variedad de color,
es un mensaje equivocado.

En su sitio entran dos tonos propios que no dicen nada más:

| | Noche | Día (sobre la tarjeta clara) |
| --- | --- | --- |
| `--rosa` | `#f2a0c4` | `#ad2e74` · 5,44 |
| `--astro` | `#cfe2f7` | `#2f4d7a` · 7,55 |

El rosa se queda en la banda de los otros tres (menta 5,46, celeste 5,48, coral
5,48) para que los cinco se lean como una familia. **`--astro` es la excepción a
propósito**: es el último de los cinco, de noche es luz de estrella —que es lo
que tiene que ser el color del final del camino— y de día eso no existe, así que
se convierte en la tinta más honda. Va saturado porque con `--faint` al lado
(4,69 y sin saturación) un azul apagado se habría leído como «desactivado».

El reparto queda menta (160°), celeste (204°), rosa (330°), astro (sin matiz) y
coral (12°): el único par cercano sería rosa-coral, y entre los dos va el astro.

Y el candado de un peldaño sigue la misma regla: **lila solo si lo que cierra es
Fundador**; lo que cierra Pro va en celeste, que aquí no significa nada más.

**5. Los rangos ya no se apagan.** Decían «Pasado» en gris —más apagado incluso
que los que ni has alcanzado—, y un logro escrito en pasado y en gris se lee
como algo que se te fue. Ahora dice **Conseguido** con su palomita, conserva su
color, y los cinco pasan de una reja de pastillas a filas: en 84 px no cabe la
línea que explica de qué va ese tramo del camino. Las notas están escritas sin
nombrar el rango, para que un mundo pueda renombrarlos sin romperlas.

**6. Lo que abre el nivel, que nunca se enseñó.** `EXP_ESCALERA` existe desde el
primer día y esta pantalla no la pintaba, con el archivo diciendo al lado que
«un premio sorpresa no mueve a nadie y uno que se ve venir, sí». Salen los cinco
ambientes con su nivel, su propio dibujo y su estado, y por qué no lo tienes se
lo pregunta a `aparienciaDisponible()`: un solo dato por chip.

**7. De dónde salen tus puntos se pliega.** Cerrada de inicio y sin recordar
estado. Al abrirla **explica cómo se gana cada fuente** —las reglas estaban
medidas en `EXP_PUNTOS` desde siempre y nunca se le habían dicho a quien las
está viviendo— y cada una lleva su color.

**Tres arreglos que salieron por el camino:**

- **`--celeste` faltaba en la lista de la escena** (`.scene-card, .celebrate,
  .ncel, .scel`) desde que esa lista existe. No se había notado porque ninguna
  escena lo usaba; el cielo sí, y en modo claro una constelación tomaba el
  celeste de día —`#0f688f`— encima de un cielo casi negro. Medido, 1,6 sobre 1.
- **El nivel 31 en adelante.** El cielo pregunta por `desde + EXP_POR_RANGO` y
  no por `ncelIndiceRango()`, que cuenta sin techo y en el 31 devolvía la quinta
  figura recién empezada cuando ya está cerrada.
- **El paralaje no se movía aunque el oyente funcionaba.** El `0` de reserva
  estaba declarado en cada capa, y una propiedad personalizada declarada en el
  propio elemento gana a la que hereda: pisaba el valor que se escribe arriba.
  Medido: `--mx` llegaba a 0,477 y el `transform` seguía en la matriz identidad.
  El valor de reserva va en el elemento de fuera.

**La insignia toma el color del rango solo dentro del cielo.** Fuera —el
Resumen, la fila de la cuenta— sigue en menta: ahí cae sobre papel en modo claro,
donde los cinco se hunden a tinta y un aro de dos píxeles ya no dice de qué color
es. Se enciende con un segundo argumento.

**Comprobado midiendo el DOM** en quince niveles (0, 1, 5, 6, 7, 12, 13, 18, 19,
24, 25, 30, 31, 50 y 120): medallas y altar cuadran con el nivel en los quince,
los cinco rangos siempre están, las tres fugaces se siembran siempre y no
desborda de lado en ninguno. En los dos modos, con paralaje medido en las tres
capas y su vuelta al centro, y a 320×480 sin cortar un solo rótulo.
### 0.7.67 · 2 sep 2026

**Un rango se consigue al cerrar su constelación, no al estrenarla.**

Lo paró Eduardo mirando los textos: la escena decía «Ahora eres Rastreador» el
día que se enciende su PRIMERA estrella, cuando lo que hay ahí es un dibujo por
hacer. Empezar y conseguir son dos momentos y ahora se dicen distinto:

| Cuándo | Qué dice |
| --- | --- |
| El primero del tramo | Empiezas a trazar **Rastreador** |
| Los de en medio | Alcanzaste el nivel 9 de tu expedición |
| El sexto, que la cierra | Rango **Rastreador** conseguido |

Y arrastra tres cosas más, que son las que hacen que el cambio sea de verdad y
no de rótulo:

- **`EXP_ESCALERA` anuncia los rangos donde se ganan**, en 6, 12, 18, 24 y 30
  y no en 1, 7, 13, 19 y 25. Con lo de antes, la tarjeta del Resumen prometía
  «Rango Rastreador» para el nivel 7 — el nivel en que ese rango empieza a
  dibujarse. Los peldaños de celebración se corren a los huecos: 3, 9 y 15.
- **El emparejado de `escaleraDeExpedicion()` va por el nivel donde se
  consigue** (`desde + EXP_POR_RANGO - 1`) y no por `desde`, para que un mundo
  con sus propios nombres siga cuadrando.
- **La cita del rango sale al conseguirlo.** La añadió otra sesión colgada de
  «estrenar»; puesta ahí coronaba un nombre que aún no era tuyo.

### 0.7.66 · 2 sep 2026
**Averno: el banner deja de tener un hueco de 200 px, y el modo claro se limpia.**

Cinco cosas que salieron de mirarlo puesto, y la primera es un bug mío.

**El banner.** Al sustituir la ilustración de la banda por los anillos la apagué
con `opacity` en vez de `display`, razonando que «así conserva su alto y la
banda no se encoge». El razonamiento estaba al revés: ese `<svg class="scene">`
va EN FLUJO y aporta 193 px, así que apagarlo sin quitarlo dejaba una banda de
**376 px con 177 de contenido**. Doscientos píxeles de nada. Ahora mide 179 con
177 — dos de hueco. Y los anillos dejan de escalar con ella: con `contain`
crecían hasta 574x349 porque seguían a la caja.

**Y dejan de ser transparentes**, que es lo mismo por otro lado: sin
ilustración debajo, lo que se veía por el hueco era la ceniza de la página
compitiendo con las cifras. La superficie la pone el panel, y el velo —que
existía para tapar un paisaje— se apaga porque ya no hay paisaje.

**Las cifras salen de la gótica.** Grenze Gotisch tiene numerales muy
dibujados: un titular en esa cara es carácter, pero un «3» a 18 px dentro de un
banner es un acertijo. Pasan a Outfit y los títulos se quedan góticos — es lo
único del mundo que usa la letra de la casa, y a propósito: una cifra se LEE y
un título se MIRA.

**El fondo, aligerado.** «Demasiado cargado de elementos y agobia con el
tiempo», que es la frase clave: un fondo se mira mil veces, así que lo que en la
primera pasada es atmósfera en la décima es ruido. La ceniza pasa de 18 motas,
3 brasas y 2 volutas a 10, 2 y 1, con las opacidades de .495 a .34 y de .765 a .5.

**Y el modo claro deja de ser barro.** El diagnóstico no era el croma sino la
LUZ: la página de día estaba en L 0,852 contra el 0,904 de la casa, y el suelo
de los mapas —que se deriva hundiéndola— caía en 0,821. Ahí es donde un cálido
con algo de color deja de ser beige y pasa a ser barro; la casa se salva porque
su gris es AZUL, y un azul sucio no se ve sucio. La página sube a 0,900 y el
suelo pasa de `#cdc2bc` a `#d8d4d1`.

**Tres arreglos que salieron de quitar la ilustración.** La banda ya no es una
escena, así que en modo claro se quedaba como una losa negra sobre el papel:
ahora sigue al modo. Con eso la pastilla de foco se quedó con el vidrio de noche
y la tinta de día —1,30 de contraste— y los deltas verdes se quedaron claros
sobre papel; los dos se arreglan trayendo sus variables, no con reglas aparte.
Y la pastilla pierde su tinte en los dos modos: se pinta con `color-mix(--mint
14%, …)` y su rótulo es de ese mismo `--mint`, así que el tinte empujaba el
fondo justo hacia donde está la tinta.

Medido con el barrido de control sobre 427 elementos: **cero fallas de contraste
exclusivas de Averno en los dos modos**. De día Averno falla 11 y la casa 70; de
noche 24 contra 25.

### 0.7.65 · 2 sep 2026

**La constelación deja de contar niveles y pasa a dibujar el objeto del rango,
y la escena dice lo que acaba de pasar.**

Atar una estrella a un nivel parecía elegante y era una jaula: obligaba a seis
puntos por rango, y con seis puntos no se dibuja una bota —salían formas
abstractas que nadie leía como su oficio—. Ahora **cada figura tiene las
estrellas que pide el dibujo** (doce la bota, catorce la huella y el mapa) y el
progreso se reparte: `ncelHasta()` enciende el tramo que toca en cada uno de
los seis niveles del rango. Lo que se ve es que cada nivel AVANZA el dibujo,
no que cada nivel valga un punto.

**Los textos dicen lo que pasó, no un rótulo.** «Rango Andante» era una
etiqueta cierta siempre, y por eso no era noticia en ninguno de los seis
niveles. Ahora hay tres frases y cada una solo vale en su momento:

| Cuándo | Qué dice |
| --- | --- |
| Un nivel cualquiera | Alcanzaste el nivel 4 de tu expedición |
| El sexto del rango | Rango **Andante** completado |
| El primero del siguiente | Ahora eres **Rastreador** |

Y el botón pasa de «Seguir» a **«Continuar»**.

**La escena se reparte el alto en columna**, y eso no es cosmética. Con el
dibujo y el texto superpuestos, la escena con premio —que trae la lista de lo
que se abre y dos botones— subía el texto hasta dentro de la constelación:
medido, **98 px de solape**. En columna el mapa ocupa lo que sobra: 467 px sin
premio y 329 con él, sin tocarse en ninguno de los nueve niveles probados.

**Una trampa nueva para la lista, y ya costó media hora:** al medir esto, el
banco de pruebas seguía aplicando la hoja de estilos ANTERIOR aunque el
servidor mandara `Cache-Control: no-store`, aunque el `fetch` a esa misma URL
devolviera la versión nueva y aunque se cerrara la pestaña. Lo que lo delata
es leer `document.styleSheets` del iframe y comparar su regla con lo que
responde el servidor: si difieren, lo que está mal es la prueba. La salida es
inyectar las declaraciones con un `<style>` y medir eso.

### 0.7.64 · 1 sep 2026
**Averno cambia de concepto, baja el naranja y por fin trae sus anillos.**

El mundo se subió en la 0.7.59 con los rangos equivocados: eran los estados del
fuego —Ceniza, Chispa, Brasa, Llama, Hoguera— y describían una fogata, que es
el tema *visual* de Averno pero no su concepto. Eduardo lo corrigió: **el
concepto es demonología cristiana.**

La línea que separa esto de un disfraz —y es la que hay que sostener al tocar
cualquier cosa de este mundo— es **teología, no utilería**. Cada peldaño cita
un texto, y de utilería no hay nada: ni diablillos ni tridentes.

| Nivel | | De dónde sale |
| --- | --- | --- |
| 1 | **Ceniza** | «Me arrepiento en polvo y ceniza» · Job 42:6 |
| 4 | **Sello** | «Lo ató, y puso su sello sobre él» · Apocalipsis 20:2-3 |
| 10 | **Leviatán** | «No hay sobre la tierra quien se le parezca» · Job 41:33 |
| 18 | **Legión** | «Legión me llamo, porque somos muchos» · Marcos 5:9 |
| 28 | **Abadón** | el ángel del abismo, rey de las langostas del pozo · Apocalipsis 9:11 |

El orden lo puso Eduardo y es el que hace que la escalera suba de verdad: lo
que quedó, lo que tiene nombre, lo que es grande, lo que es muchos y quien
reina sobre ellos. Los dos primeros son cosas y los tres últimos son seres, así
que el salto del peldaño 2 al 3 es además el salto de ser *algo* a ser
*alguien*.

**Ninguno inflexiona**, que es la prueba que dejó escrita Blueprint: dos son
cosas y tres son nombres propios, así que «Ahora eres Leviatán» le dice lo
mismo a todo el mundo. Los títulos de la Goetia —Duque, Marqués, Conde— eran lo
primero que pedía el tema y se descartaron por eso, no por el concepto: es el
mismo fallo que costó cambiar «Arquitecto».

#### El versículo, al estrenar el rango

Un rango puede traer ahora una **`linea`**, y se lee debajo de «Ahora eres X»
**sólo el día que ese rango se estrena** — cinco veces en toda la vida de una
cuenta. En la insignia, en la reja de «Tu recorrido» y en la tarjeta del Resumen
no va: ésos se leen todos los días, y una frase que se ve cuarenta veces deja de
ser una frase.

Es un campo opcional de **cualquier** rango y no una cosa de Averno: no hay
ningún `if` con el nombre de un mundo dentro. La casa no trae ninguna, Averno
trae sus cinco versículos y el día que Reliquia quiera su cédula de museo se la
escribe. La referencia va en su propio `<cite>`, porque una cita tiene que verse
citada o parece que la escribió la app — y se separa de la frase por tamaño y
caja, no por color: con el tono tenue daba 3,64 sobre el fondo de la escena a
11 px, por debajo del 4,5 de un texto.

#### El balance: demasiado naranja

Lo paró Eduardo mirándolo puesto, y medido en OKLCh el problema era el **croma**
y no la luz:

| | Croma | |
| --- | --- | --- |
| La brasa del degradado | **0,091** | sobre el 38% de abajo de cada pantalla |
| El borde de las tarjetas | **0,059** | el doble que el de la casa, × ~40 piezas |
| La tarjeta | 0,028 | |
| El acento | 0,178 | — éste sí debe estar |

Los tres primeros no son naranja de acento: son naranja de **fondo**, y se
suman. El borde era el peor con diferencia — una línea sola no se nota,
cuarenta sí. Baja el color y no la luz, que es lo que deja los contrastes donde
estaban: la tarjeta a 0,017 —por debajo del 0,024 de la casa, o sea un negro
cálido de verdad y no un marrón—, el borde a 0,020 y la brasa a 0,048.

De paso la pila queda mejor repartida: tarjeta/página 1,24 (la casa da 1,19),
tarjeta/menú 1,11 y menú/página 1,11. Tres escalones parejos donde había dos
juntos y uno lejos. Y **las líneas del mapa**: el suelo de los mapas y de las
tarjetas de rama sale derivado de la página, así que cayó en `#120f0e` y las
líneas dan **1,46** contra el 1,48 de la casa.

#### Los anillos, que era el pendiente más viejo

La firma del mundo —los círculos del poema, que se estrechan al bajar y sólo el
de dentro sigue ardiendo— vivía en `extra=`, que lee la lámina y no la app.

Lo que costó fue decidir **dónde**, y los dos intentos fallidos valen más que el
resultado. La regla que dejó escrita Talavera dice que a plena tinta sólo hay
dos sitios: detrás de algo opaco, y en lo que aparece una sola vez.

1. **En `.scene-card`**, que sale una vez por pantalla. Pero son DOS piezas con
   la misma clase, y al mirarlo puesto salió que la del Resumen es la escena de
   la **racha**: no es interfaz, es un dibujo — un paisaje de noche con sus
   estrellas—. Motivo sobre motivo.
2. **En `.sec-hero`**, la banda de cabecera de un módulo: una por pantalla en
   cuatro de las siete, y ésa sí es superficie. Salvo que también trae su propia
   ilustración, en un `<svg class="scene">` hijo. Otra vez lo mismo.

Así que no se encima: la **sustituye**. Es además lo correcto —un mundo trae su
propia ilustración a esa banda, no la decora— y sale gratis en CSS: el svg de la
casa se apaga con `opacity` y no con `display`, para que siga ocupando su alto y
la banda no se encoja.

Contado antes de decidirlo: `.panel` sale tres veces en el Resumen y `.sum-card`
cuatro, así que las tarjetas quedaban descartadas de entrada — sería el marco de
latón de Reliquia otra vez.

#### Los glifos, en tres vueltas

Ninguno falló por estilo. **Legión** eran cinco trazos verticales sobre una
línea y se leía como una **gráfica de barras**; ahora son tres siluetas
encapuchadas iguales, la de en medio con el hueco de la cara relleno — una cara
a 20 px es una caricatura, un hueco a 20 px es una presencia. **Abadón** era un
pozo que «parecía un paliacate de boca de vaquero», y el problema venía del
concepto: un agujero no tiene silueta. Ahora es el **pentagrama invertido en su
círculo**, que eligió Eduardo. Y **Ceniza** era un montón con una voluta, o sea
un montón de cualquier cosa: ahora es un **caput mortuum**, el nombre que la
alquimia le dio al residuo que queda tras calcinar — literalmente el concepto de
ese peldaño.

El mundo estrena además marca propia: el **sol eclipsado** (`eclipse` en
`ICONS`), que es su mismo sello pasado a trazo. Iba con `flame`, la llamita
genérica que ya usan las habilidades.

#### Y una que llevaba ahí desde Blueprint

El script de arriba de `index.html` —el que precarga el CSS del mundo para que
no haya fogonazo— tenía la lista clavada en `["reliquia"]`. Con Blueprint o
Averno puestos, la app abría con los colores de la casa y saltaba al mundo un
instante después. Ahora conoce a los tres.

### 0.7.63.1 · 1 sep 2026
**El negro va JUNTO al azul, no en su lugar. Y la tarjeta de racha ya tiene
borde.**

Dos correcciones de Eduardo sobre la 0.7.61, y la primera deshace un
exceso mío. Al bajarle el azul a Blueprint puse el negro frío **en la página**
y dejé la tarjeta en azul: con eso las dos superficies quedaron en el mismo
valor —contraste 1,18— y el mundo entero se apagó. «Opacaste de más el tema»,
y «sigues trabajando demasiado cerrado a los monotonos».

Ahora al revés, que era lo que había que hacer desde el principio: **la página
vuelve a su azul de plano** —es la identidad del mundo— y el negro frío se va
a las TARJETAS. El equilibrio sale del contraste entre las dos cosas, no de
bajarle el tono a las dos: campo azul, piezas negras, líneas azules encima.
La separación sube de 1,21 (como estaba al principio) a **1,33**, y por fin hay
dos matices en pantalla en vez de uno — la página en croma 0,079 y la tarjeta
en 0,018. La retícula vuelve a su calibración original.

**Y el borde del banner estaba en el sitio equivocado.** Se puso en `.sec-hero`,
que son los cuatro encabezados de sección, y la tarjeta de racha del Resumen es
otra escena: se quedó sin marco. Sube a `.scene-card`, que es lo que las dos
comparten. Comprobado en las cuatro apariencias y las dos luces.
### 0.7.63 · 1 sep 2026

**El ambiente que abre un nivel se pone antes de anunciarlo.**

La 0.7.62 dejó apuntado que el ambiente Adobe, que abre en el nivel 7, «caía
encima» del rango Rastreador. **Ese aviso estaba equivocado y conviene
borrarlo de la cabeza de todos:** `apariencias/LEEME.md` empareja rango y
ambiente a propósito en cuatro peldaños —«Rango Brote, y con él el ambiente
Musgo»— y pide justo lo contrario de separarlos: «la celebración al
desbloquear un ambiente, **con el ambiente ya puesto**».

Eso es lo que faltaba, y es lo que se construye aquí. Al subir a un nivel que
abre un ambiente, la escena se lo pone antes de enseñarlo: un color anunciado
por su nombre no dice nada; puesto, se ve. Tres reglas que lo hacen seguro:

- **Va en `soloVista`**, la puerta que ya dejaba abierta `ponerApariencia`:
  cambia el aspecto sin escribir la elección. Mientras la escena está abierta,
  lo guardado sigue siendo lo de antes.
- **Si se cierra sin aceptar, vuelve lo que había.** Quedarse un ambiente por
  no haber pulsado nada es lo contrario de «se avisa, no se hace en silencio».
  El botón que lleva a Mi apariencia es el que lo deja puesto de verdad.
- **Un ambiente que pide Pro y no se tiene NO se pone**, aunque sí se anuncia.
  Enseñar puesto lo que no puede quedarse sería prometer y quitar en la misma
  pantalla, y la regla del cobro es la contraria: se enseña lo que hay.

Y las filas de tipo `ambiente` de `escaleraDeExpedicion()` ahora llevan su
`id`. Sin él habría que buscar el ambiente por el nombre, que es atar una
función a un rótulo.

### 0.7.62 · 1 sep 2026

**Los cinco rangos dejan de ser piezas de un grafo y pasan a ser oficios, y la
celebración de subir de nivel deja de girar.**

`EXP_RANGOS` era Nodo, Enlace, Rama, Trama y Red, y falla por tres motivos que
conviene dejar escritos para que nadie los deshaga:

1. **La app escribe «Ahora eres X»**, así que X tiene que ser algo que una
   persona pueda SER. «Ahora eres Trama» no significa nada. Ésta es la regla
   que manda al nombrar los rangos de cualquier mundo, y deja fuera igual los
   estados de Averno y las etapas de Blueprint.
2. **«Rama» ya estaba ocupada**: el lienzo de Talentos dice «Tus ramas» en
   pantalla.
3. Nombraban las piezas del dibujo, no a quien lo recorre.

Ahora son **Andante, Rastreador, Explorador, Cartógrafo y Navegante**, y van
**cada seis niveles** (1, 7, 13, 19, 25). Eso no es un número redondo, es el
ritmo: con el reparto viejo el primer rango se cerraba en semana y media y el
cuarto tardaba **11,6 meses** —medido con `EXP_PUNTOS` y la curva real, perfil
de cuatro días por semana—. Cada seis da 5 semanas, 3 meses, 4,8, 6,6 y 8,4.

Los peldaños de celebración de `EXP_ESCALERA` se mueven a 4, 10 y 16: donde
estaban caían justo encima de un cambio de rango, y dos noticias en la misma
pantalla se estorban.

**Los cinco iconos, rehechos.** Son objetos de una expedición —bota, huella,
farol, mapa y brújula— y no formas geométricas: una figura abstracta no se lee
como «Andante», se lee como una raya. Dos cosas que hay que respetar al
tocarlos:

- **Un solo dibujo a cualquier tamaño.** Hubo una versión que se simplificaba
  por debajo de 30 px y sobra: el aro de la insignia (18 px) y la lista de «Mi
  expedición» (26) se ven A LA VEZ en la misma pantalla, así que el mismo
  rango salía dibujado de dos maneras. Lo que no se lee a 18 px tampoco entra
  en el de 78 — por eso la llama del farol va siempre y la brújula perdió el
  aro interior y los cardinales.
- **Ni un relleno.** `.ic svg` impone `fill: none` y le gana a cualquier
  atributo, así que los cinco son solo trazo y no hubo que tocar el CSS.

La brújula del Navegante no choca con `compass`, que ya existe y lo lleva
«Noche de expedición»: aquélla es un aro con la aguja suelta, ésta tiene
anilla. Y el mapa no choca con `map`, que es el plegado en tres paneles.

**Y las dos escenas dejan de girar.** Los rayos de `.ncel` y `.scel` eran
`repeating-conic-gradient` en `infinite` — el recurso de la tragamonedas, y
las únicas animaciones sin final de toda la app. Lo que las sustituye:

- **Subir de nivel: la constelación del rango.** Seis estrellas, una por
  nivel, y la sexta cierra la figura justo al cambiar de rango. Las cerradas
  se quedan de medallas arriba: esa fila es la colección. Al estrenar rango,
  la figura anterior se cierra a la vista y se va al estante antes de que nazca
  la nueva, y el texto espera a que termine ese relevo (clase `estrena`).
- **Hito de racha: la brasa.** El fuego se queda, que ahí sí significa algo,
  pero el humo sube UNA vez y las chispas pasan de estallar en abanico desde
  el centro a subir como pavesas desde el borde. Dos fiestas distintas tienen
  que moverse distinto.

Con esto **no queda ninguna animación `infinite` en las celebraciones**: la
llama de la racha late cuatro veces y para, y la insignia de nivel dos.

**Lo que hay que revisar y no se toca aquí:** el catálogo `AMBIENTES` abre en
los niveles 3, 5, 7, 12 y 20, y el 7 cae ahora encima del rango Rastreador.
Ese archivo es de otra sesión.
### 0.7.61 · 1 sep 2026
**Blueprint deja de gritar azul, y su celebración deja de hablar en fuegos
artificiales.**

**El azul era demasiado, y no era cuestión de gusto.** Medido en croma, la
página de Blueprint estaba en 0,079 contra el 0,018 de la casa —más de cuatro
veces la saturación, en la superficie más grande que tiene la app—. Reliquia
anda por 0,028 y Averno por 0,009: el raro era él. La página pasa a un negro
FRÍO (0,017, como la casa) y el azul se queda donde dice algo: la retícula, el
marco, el acento y la cota. Un plano no es un campo de color, es un dibujo — y
sobre negro el dibujo se lee mejor. La tarjeta se pone ENCIMA del fondo como en
toda la app (1,18 contra el 1,19 de la casa) y la retícula se recalibra para
pesar lo mismo que antes. La cara de día no se toca: medida, es la MENOS
saturada de los cuatro mundos.

**La celebración de subir de nivel, en el idioma del mundo.** La de la casa
habla en rayos que giran 26 s, resplandor, un rebote elástico y chispas
redondas saliendo del centro. Un plano no se ilumina: se traza. Cinco tiempos,
todos con la curva mecánica del mundo y sin rebote — la retícula se plotea de
izquierda a derecha; la insignia SE DIBUJA sola trazo a trazo; el número llega
acotado entre dos cotas que entran desde los lados; las chispas se vuelven
cruces de registro que aparecen en su sitio y se quedan; y con rango nuevo, el
sello. Los cinco dibujos de rango ya eran trazo puro, así que dibujarse solos
salió gratis: un solo `stroke-dasharray: 60` para los cinco. Las cruces reusan
los mismos nodos y su `--dx/--dy`, o sea que no toca JavaScript.

Entra por `app_extra`, un campo nuevo para el CSS que un mundo aporta cuando lo
suyo no cabe en un token. La casa y los otros dos mundos siguen exactamente
igual: comprobado, con Blueprint puesto no queda ni un `ncelGiro`, y con la
casa puesta no aparece ni una regla de `plano-`.

**Y cuatro cosas más que vio Eduardo:**

- **Los banners no tenían borde.** Eran la única pieza grande de la app sin
  marco, y sobre un mundo con superficie propia se les desdibujaba el canto.
  Sale del mismo par que el resto, así que cada mundo pone el suyo.
- **Cinco radios escritos a mano no pasaban por el factor**, y por eso Proyectos
  en el Resumen seguía con la burbuja de la casa teniendo Blueprint puesto. Se
  barrieron las siete pantallas: eran seis sitios —esa tarjeta, los chips de
  «Listos para empezar», las tarjetas de proyecto, el menú de una rama y las
  casillas de color—. Ahora no queda ni uno resistiendo.
- **Un delta con triángulo no es un acento, es un signo.** Estaban pintados con
  el acento del mundo: un «▲ 33» salía AZUL en Blueprint y naranja en Averno.
  Ahora verde si sube y rojo si baja, en todos los temas, con sus dos caras
  —porque «siempre verde» es del matiz, no de la luz—. Medido en los cuatro
  mundos y las dos luces: el peor caso da 5,16 sobre un umbral de 4,5. El verde
  se eligió a 21° de matiz de la menta a propósito: pegado a ella, «subió» y
  «es un acento» se confundían. Solo el delta; los totales no se tocan.
- Y la misma flecha del panel de números, que tenía el fallo idéntico.

### 0.7.60 · 1 sep 2026
**La cota de Blueprint cruza a la app, y el disparador no es una clase: es la
cifra.**

`--m-cenefa` —la franja del borde de arriba de una pieza, que en Blueprint es
la línea de cota— se quedó fuera cuando se construyó el mundo. Ya cruza, con dos
correcciones sobre lo que parecía obvio.

**La cota no medía nada.** Era un SVG de 200 px centrado: en la ficha estrecha
de la lámina colaba, pero sobre una tarjeta ancha las puntas de flecha se
quedaban flotando en medio sin tocar los bordes —o sea un adorno con forma de
cota—. Ahora se arma por capas de `background` y se estira, con las puntas a
tamaño fijo en su propio archivo porque estiradas se deformaban. Se corrige en
`mundos/datos.py`, así que la lámina mejora igual.

**Y ponerla por clase habría sido el error de siempre.** Contado con el ejemplo
puesto: **nueve `.panel` en Ajustes** y siete piezas entre paneles y tarjetas en
el Resumen. Es exactamente lo que ya pasó con el marco de latón de Reliquia
—«se gasta el recurso muy rápido»—. Así que el disparador es el atributo
`data-cota`, que lleva dentro la cifra: **sin número no hay cota**, de modo que
nunca puede ser decorativa y ninguna pantalla se llena sola.

**Y no añade el dato: se queda con él.** La app ya escribe casi todos los
totales —«4 de 10» en cada rama— y repetirlo dentro de la cota lo abarataba.
Así que la cota se lleva esa pastilla y el mundo la esconde. Misma información,
mejor puesta: deja de ser un chip gris al lado del título y pasa a ser la línea
que mide la tarjeta.

Queda en las tarjetas de rama de Talentos y Proyectos. Medido: 3 cotas en
Talentos, 3 en Proyectos y **cero en las otras cinco pantallas**, Ajustes
incluido. La cifra va en `::after` con `content: attr(data-cota)` y no dibujada,
así que es texto de verdad, sale en Rajdhani y la lee un lector de pantalla; su
fondo opaco es lo que INTERRUMPE la línea, que es como se acota en un plano.

Verificado con las cuatro apariencias puestas: Blueprint enseña la cota,
Averno, Reliquia y la casa no la tienen y su pastilla sigue a la vista —el
atributo es inerte para ellas—.

**Y una trampa nueva para la lista:** un backtick dentro de un template literal
lo CIERRA. El comentario que explica todo esto los lleva, se puso dentro de la
plantilla de `js/06-detalle.js` y la app entera dejó de arrancar con «Unexpected
identifier 'data'». Los comentarios con backticks van fuera, como comentario de
JS.

### 0.7.59.1 · 1 sep 2026
**«Actualizar» deja de ser un aviso que pasa y se vuelve un botón que espera.**

La 0.7.58 arregló *cuándo* se entera la app de que hay versión nueva. Faltaba
*dónde* se dice: seguía siendo un toast, y un toast tiene un problema que ningún
retoque de duración arregla — **el momento en que aparece lo elige el servidor,
no tú.** O estabas mirando la pantalla justo entonces, o te lo perdiste.

Ahora es un botón en la barra lateral, encima de Ajustes, que es donde ya se
busca «lo de la app». Espera lo que haga falta y no tapa nada. En luciérnaga,
que es el amarillo de avisar: entre cinco botones grises que llevan a sitios,
este no lleva a ningún sitio — dice que hay algo que hacer. No es coral porque
no se rompe nada si lo ignoras; la versión nueva entra sola en la siguiente
apertura. Es exactamente el hueco de `btn-aviso`.

**Se lleva consigo el anclaje abajo y la línea de separación.** Las tenía
Ajustes; con el botón puesto delante pasan a ser suyas, o salían dos rayas
seguidas y Ajustes se quedaba pegado al resto del menú.

**Plegada la barra no hace falta ni una regla más:** es un `.c-nav` como los
otros cinco, así que de esconder el rótulo ya se encarga `html.sc .nav-label`.
Medido con las animaciones saltadas —en el panel de pruebas las transiciones no
avanzan nunca y la barra parecía medir 209 px—: desplegada 209 × 52 con su
rótulo, plegada 47 × 52 con solo el icono de 20, y en las dos por encima de
Ajustes y sin salirse de la barra.

**Y una línea de CSS que no es obvia:**

```css
.side-only[hidden] { display: none !important; }
```

`.side-only` declara su `display` con `!important`, y el `display: none` que el
navegador le pone a un elemento con `hidden` es una regla normal: pierde. Sin
esa línea el botón de actualizar sale siempre, desde el primer arranque, en
todas las sesiones.

**En el teléfono sigue saliendo el toast**, porque ahí no hay barra lateral y no
hay otro sitio donde ponerlo. No se decide por el ancho de la ventana sino
preguntándole al botón si de verdad se está pintando (`offsetParent`): la regla
que lo esconde vive en el CSS, y duplicar aquí ese umbral es tener dos números
que algún día dejarían de decir lo mismo. Ese toast conserva su suelo de cinco
minutos entre apariciones; el botón no lo necesita, porque se queda puesto.

### 0.7.59 · 1 sep 2026
**Dos mundos más: Blueprint y Averno.** De quince, ya se pueden encender tres.

Los dos estaban terminados y esperando número. Se suben juntos porque uno se
construyó encima del otro: los dos arreglos que costó **Blueprint** —la tabla
`FUENTES`, que da a cada mundo su tipografía, y el freno `plano_o_muere`, que
para el generador en vez de inventarle un `--card` negro a quien declara la
tarjeta sin un hex dentro— son justo lo que hizo que **Averno** saliera en una
tanda en vez de en tres.

Ninguno cambia nada para quien no entre a Ajustes → Mi apariencia y lo elija, y
los dos piden Pro. De los quince, el único que no abre Pro es Reliquia.

**Blueprint** es el papel de plano: retícula de dos pesos, cotas con puntas de
flecha y marcas de sección. De día no es la noche aclarada, es la **copia
heliográfica** —papel claro y línea azul, que es lo que un plano ha sido siempre
a la luz—. Sus cinco rangos son los oficios del taller, de Aprendiz a
Arquitecto.

**Averno** es piedra quemada con la brasa debajo: los círculos del poema, ceniza
cayendo con tres motas que aún no se han apagado, y un sol eclipsado por icono.
De día es **la ceniza a plena luz**, y el grano cambia de signo en vez de
aclararse: de noche la ceniza es lo claro sobre el carbón, de día es el hollín
sobre la ceniza apagada. Sus cinco rangos son los estados del fuego: Ceniza,
Chispa, Brasa, Llama, Hoguera.

#### Lo que enseñó Averno: la lámina no enseña los fallos de la app

`mundos/vista.html` enseña una tarjeta sola sobre un recorte de página. La app
la enseña en una lista de veinte. Tres fallos que solo se ven al medir:

| Qué | Estaba | Quedó | Por qué |
| --- | --- | --- | --- |
| La tarjeta | `#1d0f0b` | `#2e1e18` | daba **1,03** contra la parte plana de la página y se INVERTÍA cerca del borde de abajo, donde la brasa la aclara |
| El carril | `#1a0c08` | `#422c23` | **1,02** sobre la tarjeta, o sea no verlo (la casa da 1,23) |
| El peligro | `#ff3b6b` | `#ff5c80` | su chip daba **3,95** sobre su propio velo, por debajo del 4,5 que pide un texto |

Y el apagado de día bajó a `#654736` por lo mismo al revés: se medía contra la
tarjeta, cuando media docena de rótulos —los chips sin elegir, el signo de
añadir, la leyenda del mapa, la nota de Ajustes— no viven dentro de ninguna.
Sobre la página daba 4,36.

**La regla que sale de ahí, y vale para los doce que quedan: una página en
degradado se comprueba parada por parada.** El generador traduce a `--bg` solo
la parada más honda; si otra queda por encima de la tarjeta, las tarjetas se
hunden en esa franja de la pantalla y flotan en el resto.

#### El suelo de los mapas, cuando el mundo no tiene marco

`croma.lienzo` separa `--sup-hondo` de la página con un desplazamiento fijo de
luz. En los extremos eso no separa nada: sobre la página casi negra de Averno
daba **1,013** contra los 1,071 de la casa, y el encuadre del lienzo, de la
tarjeta de una rama y de las columnas del tablero desaparecía.

Se arregla en `mundos/app.py` y **no** en `croma.py`, que es la parte que hay
que entender antes de tocarlo: ese archivo lo comparten los siete ambientes, y
su tope de día está puesto para Reliquia, que a propósito deja el suelo
valiendo lo mismo que la página **porque su encuadre lo hace el latón y se ve
solo**. Así que la regla es: si el mundo no declara `--m-marco`, el suelo se
empuja hasta la separación de la casa. Movió a Blueprint un pelo (1,068 →
1,098) y no tocó a Reliquia.

#### Cómo se comprobaron

Un barrido por las **siete pantallas en los dos modos**, midiendo el contraste
de cada nodo de texto contra su fondo compuesto, **y el mismo barrido con la
apariencia de la casa puesta como control**. El veredicto no es «Averno falla N
veces» —la casa también falla, en su tramo tenue y a propósito— sino que **no
falla ni una que la casa no falle también**: 296 elementos, 15 de noche y 8 de
día, exactamente los mismos.

Medido además: la tarjeta sobre el fondo 1,29 de noche y 1,40 de día; el carril
1,23 y 1,21, que es lo que da la casa; el texto 12,28 y 14,54; y el peor de los
ocho colores del usuario encima del carril 5,32 contra los 5,16 de la casa.
Grenze Gotisch mide **−17,4%** contra Outfit —lo que decía el catálogo—, así
que su escala se queda en 1.

Dos cosas hay que saltarse o el barrido miente: **la escena** de la racha, que
se queda de noche en los dos modos y cuyo fondo no se lee con
`backgroundColor`, así que mide contra el papel del día y saca números falsos;
y que **`--bg` es un hex y no un `rgb()`**, así que un lector que solo entiende
`rgb()` saca los dígitos del hex como si fueran un número y devuelve NaN.

#### Lo que no llega todavía

Los **anillos concéntricos** de Averno —la firma del mundo— viven en `extra=`,
que solo lee la lámina: el generador no traduce ese bloque. No se resuelve
escribiendo una regla global sobre `.ficha::after`, que es exactamente lo que ya
costó tres rondas. Y el logotipo de la barra sigue en el verde de la marca con
cualquier mundo puesto.

Queda una duda anotada en el código, y es de Eduardo: **«Ceniza» va primero**, y
la ceniza es lo que queda *después* del fuego. Se lee bien como «de las
cenizas», que es una imagen que se entiende sola; se lee mal como escalera,
porque de una ceniza no sale una chispa. La palabra que encajaría en ese peldaño
es Yesca.

### 0.7.58 · 1 sep 2026
**El aviso de versión nueva deja de pedir que adivines que hay versión nueva.**

Había que recargar **dos veces**: una a mano para que apareciera el aviso, y otra
al pulsar «Actualizar». O sea que el aviso solo servía si ya habías hecho por tu
cuenta lo que el aviso te iba a pedir.

La causa es de manual y estaba a la vista: **el navegador vuelve a pedir `sw.js`
al navegar, y nada más.** Una pestaña abierta desde hace horas no navega nunca,
así que no se enteraba de nada. El mecanismo de la 0.7.38 estaba bien montado
para quien abre la app; no para quien la tiene abierta.

Ahora se pregunta desde la app con `registration.update()`, que es exactamente
lo que hace el navegador al navegar, pero sin navegar. Se pregunta:

- **cada quince minutos** mientras la pestaña esté a la vista;
- **al volver a ella** — cambiar de pestaña o de ventana no dispara lo anterior,
  y volver es justo cuando se agradece encontrarlo;
- **al recuperar la conexión**, porque sin red la pregunta no vale nada.

Y nunca con la pestaña escondida: preguntar por una versión que nadie está
mirando gasta batería y datos para nada, y al volver se pregunta igual. Hay un
suelo de un minuto entre preguntas, porque volver a la pestaña y recuperar la
conexión pueden pasar en el mismo segundo.

**El aviso también se recuerda.** Un toast dura doce segundos —eran seis— y el
service worker avisa UNA vez, al activarse. Si eso pasaba mientras estabas en
otra ventana, el aviso se lo llevaba el viento y no volvía. Ahora, mientras no
se actualice, vuelve a salir al regresar a la pestaña, como mucho una vez cada
cinco minutos. Informa cuando estás delante; no persigue.

De paso, `toast()` acepta `ms` en su acción. Es el único que lo usa hoy y no
cambia ninguna llamada de las que ya había.

**Comprobado de verdad, y no razonando sobre el código:** con la app abierta en
`0.7.57` y sin tocarla, se publicó la `0.7.58` y se simuló volver a la pestaña.
El worker nuevo se instaló solo, la caché pasó de `norata-0.7.57` a
`norata-0.7.58`, llegó el mensaje y salió el toast con su botón — **sin una sola
recarga por delante**. Y pulsar «Actualizar» ya es la única recarga que hace
falta.

### Y las fechas de esta lista van en hora de México

Se coló tres veces desde una sesión que commitea en UTC: la `0.7.56.1` decía
«2 sep» y se escribió a las 20:33 del 1, y la `0.7.49` y la `0.7.50` decían
«31 ago» siendo del 30. Con eso la lista deja de leerse en orden — una entrada
nueva puede quedar encima de otra fechada un día después.

Corregidas las tres, y la regla escrita arriba y en `CLAUDE.md` para que no
vuelva a pasar. Solo muerde entre las 00:00 y las 06:00 UTC, que es la franja en
la que se trabaja de noche.

### 0.7.57 · 1 sep 2026
**El saludo sale de la racha y se pone donde vive el día.**

Era lo único que quedaba abierto de la 0.7.56. «Buenas noches · martes, 1 de
septiembre» se escribía dentro de la tarjeta de la racha, y ahí `greeting()`
tenía **su única aparición en todo el código**: quien quitaba esa tarjeta del
tablero —cosa que el Modo Editor permite y que hacen los tres acomodos que no
la ponen delante— se quedaba sin saludo y sin fecha en el Resumen entero.

Y no era solo un accidente de colocación: **la fecha no es un dato de la racha.**
Es de hoy, y hoy es de la pantalla.

Ahora va encima del título del Resumen, en tono normal y no en las versalitas de
menta de `.kicker` —que existía sin usarse desde hace tiempo—: una fecha en
mayúsculas y con tres píxeles de entreletra deja de leerse como un saludo y pasa
a leerse como una etiqueta de sección, y aquí se busca lo contrario. Se escribe
**antes** del caso vacío a propósito: un perfil recién creado no tiene tablero
que pintar, pero sí tiene día, y esa pantalla es justo la que más agradece que
alguien la salude.

**Y en su sitio, el nombre de la tarjeta.** Sin él empezaba directamente por un
número grande y no decía de qué era. Se llama «Racha», que es como se llama en
`DASH_META` y en la bandeja del Modo Editor: una cosa, un nombre.

**El mes viaja con el título cuando hay dos bloques**, y esto salió de mirar el
resultado. Con «RACHA» puesto, el rótulo del calendario quedaba doce píxeles más
abajo, en el mismo borde izquierdo y con el mismo tamaño —10,5 px contra 10—:
dos etiquetas apiladas, no un título con su sección. Así que a partir de 430 px
el título dice «RACHA · SEPTIEMBRE 2026» y el calendario suelta el suyo. Apilada
no puede mudarse —allí el mes queda lejos del título y necesita decir de cuándo
es—, así que se escribe siempre y lo esconde el CSS. El año sigue incluido: un
calendario suelto no dice de cuándo es, y esta tarjeta va a llevar años abierta.

**Comprobado:** el alto de la tarjeta en 22 anchos entre 340 y 2200 px, por los
ocho ambientes y mundos, en los dos modos —352 medidas—: ninguna se sale, y el
margen más apretado sigue siendo el de 6 px del píxel exacto donde deja de estar
apilada. Los tres acomodos en cuatro ventanas, sin huecos y sin cifras apiladas.
El saludo sale igual con el perfil vacío, y en el teléfono el título dice
«RACHA» a secas mientras el calendario conserva su «SEPTIEMBRE 2026».

### 0.7.56.1 · 1 sep 2026
**Los encabezados de módulo y la tarjeta de la racha también llevan marco en
Reliquia.** Lo preguntó Eduardo: «siento que desentonan mucho en comparación
con todo lo demás». Y era eso exactamente — no es que les sobrara nada, es que
les faltaba lo que llevaban sus vecinas: el aro de latón se dibujaba solo en
`.panel` y `.sum-card`, así que la pieza más grande de cada pantalla era la
única sin enmarcar.

No amplía el reparto del recurso, que es lo que había que cuidar («se gasta muy
rápido», 0.7.55): los cuatro encabezados y la racha SON la misma pieza
(`.scene-card`), así que un selector cubre los cinco sitios y sigue habiendo
como mucho dos aros por pantalla. Dentro de una lista el marco sigue siendo un
borde liso.

Dos detalles que hicieron falta y no se ven:

- **El aro va con `z-index: 2`.** Una escena lleva el paisaje y su velo puestos
  encima con `position: absolute`, y un `::before` es el primer hijo: sin eso,
  el marco quedaba pintado DEBAJO del dibujo.
- **El metal de una escena es el de NOCHE en los dos modos**, como todo lo
  demás que hay dentro. Una escena es el dibujo de una noche, y un marco de día
  alrededor de un paisaje nocturno se ve como lo que sería: una pieza de otro
  sitio.

**Y de paso, el calendario de la racha dejó de salir verde.** Verificando lo
anterior aparecieron cuatro casillas con la menta de la casa en mitad de una
vitrina violeta: la escala de intensidad estaba escrita con el hex a mano en
`js/05-resumen.js`. Es el mismo fallo que ya tenía la caja de un grupo en el
mapa de talentos, en otro sitio. Ahora sale de `var(--mint)`, que dentro de una
escena es el acento de la apariencia puesta.

Foto de estilos con la apariencia de la casa: **0 diferencias sobre 26 638
elementos**. Todo el cambio vive dentro de Reliquia.
### 0.7.56 · 1 sep 2026
**El mes manda en la racha, y el tablero deja de tener agujeros.**

Expedición entró al tablero en la 0.7.44 y se dio de alta en los doce acomodos
con un guion. Eso evitó el olvido, pero ninguna de las doce decisiones se volvió
a tomar: **once de los doce quedaron con al menos una celda vacía**, y en siete
de ellos dos de las tres tarjetas de cifra acabaron pegadas.

**Cuatro cosas, y las cuatro salieron de medir.**

#### 1. La racha recibía una fila de más en todos los anchos

`ALTO_RACHA` era `7 / 5 / 6` y el contenido medía 486, 266 y 326 px, o sea que
recibía 536, 376 y 456. Como `.scene-body` centra en vertical, eso salía como
cielo vacío repartido arriba y abajo: **166 px de los 456 de una tarjeta de
1176 de ancho, el 36 %** — justo el problema del que venía la 0.7.33. Y no lo
recuperaba nadie, porque `encajarEnPantalla` se salta la racha a propósito.

Ahora es `7 / 4 / 5`, y lo que sobra pasó de 110-130 px a 7-30.

#### 2. La tarjeta de la racha: dos bloques en vez de tres

Eran tres en fila —la marca, el hito, el mes— y ese reparto tenía tres
problemas que se veían y ninguno era de color:

- **217 px de sangría a la izquierda contra 18 a la derecha.** Doce veces más
  aire de un lado que del otro; se lee como un agujero, no como margen.
- **Cada bloque empezaba a una altura distinta**: 166, 125 y 109.
- **El saludo arrancaba en el borde** y el contenido 217 px más adentro.

Ahora el mes va a la izquierda y todo lo demás baja a un solo carril a su
derecha. Medido después: márgenes de 18 y 18, saludo y mes empezando en la
misma vertical, y 25 px arriba y 25 abajo, que es el relleno de la tarjeta y no
un hueco. El carril tiene tope de 820 px y lo que sobra cae a la derecha, donde
está la luna del dibujo.

**Y el hito se ve siempre.** «Próximo hito · 7 días» vivía detrás de un
`@container` de 1150 px, o sea que la pieza que más mueve a volver no aparecía
en teléfono, ni en tableta, ni en laptop — exactamente los dispositivos donde se
mira una racha. Se escribía en el HTML y se tiraba con `display: none`. Ahora lo
único que espera a que haya sitio es «qué la sostiene», que son tres filas más.

Dos números que costaron una vuelta cada uno:

- **El hito pasó a una línea.** Con la cifra en 26 px competía con el número de
  la racha —que es el número de esta tarjeta— y costaba 33 px de alto. Esos
  33 px son exactamente los que separan cinco filas de seis.
- **El segundo umbral es 900 y no 680.** A 688 px —la racha de dos columnas en
  una tableta— el carril se queda en 294, la frase y las cifras parten en varias
  líneas, y la tarjeta pedía 459 px cuando recibía 376. Se salía por abajo sin
  que nada lo dijera.

#### 3. Una forma de ventana que no tenía lista

`formaTablero` daba el segundo salto por el ALTO de la ventana (`VENTANA_BAJA`,
860), y esa cuenta dejaba fuera una forma entera: **una ventana alta de menos de
1700 px de ancho tiene DOS columnas y recibía la lista de tres.** Una MacBook
Pro de 14 pulgadas abre la app a 1512 x 950 y veía un primer botón que prometía
«tres columnas parejas, las misiones al centro» delante de dos columnas sin
centro. Medido y ya encogido: 1096 px «Columnas», y 1416 —1.72 pantallas— los
otros dos.

Ahora el salto es el número de columnas, que es lo que de verdad cambia el
reparto. `VENTANA_BAJA` desaparece; el alto lo sigue resolviendo
`encajarEnPantalla`, que mide en vez de suponer.

#### 4. Los doce acomodos, rehechos con dos reglas

1. **Ninguna columna termina antes que las otras.**
2. **Dos tarjetas de cifra no se tocan.** Expedición, Niveles e Invertido son
   la misma pieza; dos iguales apiladas no se leen como dos datos, se leen como
   una repetición. Entre dos va siempre una lista.

Se buscó el reparto por fuerza bruta sobre las 40.320 ordenaciones posibles de
cada acomodo, con el empaquetador de verdad. Once de los doce salen ya sin un
solo hueco.

**Pero las alturas escritas a mano no son la garantía, y esto es lo importante:**
cambian después de escribirlas. `encajarEnPantalla` las encoge, quien quitó una
tarjeta reparte de otra manera, y «Misiones de hoy» mide lo que midan las
misiones de esa persona. Así que hay dos piezas nuevas que lo sostienen pase lo
que pase:

- **`emparejarColumnas`** rellena los huecos DESPUÉS de colocar: busca cada
  celda vacía y estira hacia abajo la tarjeta que tiene justo encima. Como solo
  ocupa celdas que ya estaban vacías, nadie se mueve y el tablero no crece ni
  una fila.
- **`compactarEnSuColumna`** sustituye a `empaquetar` dentro de
  `encajarEnPantalla`. Antes se recolocaba todo desde cero, y eso deshacía el
  acomodo recién elegido: al encoger «Misiones de hoy», «Invertido» se colaba en
  su columna y el tablero dejaba de tener las misiones al centro, que es lo que
  promete el botón que se acaba de pulsar.

**Comprobado:** los tres acomodos en seis ventanas —2560x1400, 1920x1000,
1512x950, 1366x657, 1024x700 y 768x1024— más el teléfono a 375, más el modo
claro, más el caso vacío, más quitando una tarjeta cualquiera del tablero. En
las dieciocho combinaciones: **cero huecos, cero cifras apiladas, ninguna
tarjeta desbordada y ningún desplazamiento lateral.** «Columnas» en tres
columnas mide 856 px y cabe entero en una pantalla de 1000.

**Y con las apariencias puestas**, que es lo que obligaba a medirlo otra vez:
esta tanda se escribió sobre la 0.7.47 y se reaplicó encima de la 0.7.55.3, con
Reliquia y los siete ambientes ya dentro. Un mundo cambia la tipografía de las
cifras —Reliquia pone Syne— y el alto de esta tarjeta está medido al píxel, así
que un tipo más ancho podía sacarla de su hueco. Comprobado: **22 anchos entre
340 y 2200 px, por los ocho ambientes y mundos, en los dos modos.** Ninguno se
sale, y el margen más apretado es de 6 px. Los ambientes solo declaran color
dentro de `.scene-card`, y la tipografía del mundo sí llega pero no mueve nada
porque las casillas del mes son cuadradas por `aspect-ratio` y las cifras
llevan `line-height` escrito.

**Lo que NO se hizo, y sigue abierto:** sacar el saludo y la fecha de la tarjeta
de la racha. Hoy `greeting()` se escribe en un solo sitio de todo el código y es
ahí dentro, así que quien quite la racha del tablero se queda sin fecha en el
Resumen. Se arregla llevándolo a la cabecera del Resumen, pero es un cambio que
se ve en la primera pantalla de todo el mundo y esa decisión es de Eduardo.

### 0.7.55.5 · 1 sep 2026
El modo claro de Reliquia, que era donde se veía todo lo que faltaba. **En modo
oscuro no se movió ni un píxel** — medido: de las 107 diferencias de la foto de
estilos, las 107 son de la cara de día.

**Las ramas ya no salen casi grises.** El suelo hondo se hunde 0,026 respecto de
la página, y eso está bien mientras la página sea papel; Reliquia es una vitrina
y su página ya es oscura para ser un modo claro, así que las ramas acababan en
0,81 de luz. Ahora ese hundimiento tiene un tope —nunca por debajo de 0,845— y,
si el tope dejara el suelo más claro que la propia página, se usa la página: el
encuadre lo hace el marco, que en un mundo con latón se ve solo.

**El amarillo de la caja de un grupo era el de la CASA.** Estaba escrito dentro
de `js/07-lienzo.js` (`"#f5d76e"`, y `"#5fe0b0"` para una caja terminada), así
que sobrevivía a cualquier apariencia. Sobre el lienzo claro de Reliquia daba
**1,28** de contraste: el rótulo y el contorno no se veían. Ahora sale del
acento de la apariencia, que ahí da **3,84**. De noche los dos valen lo mismo
que valían, así que no cambia nada.

**Los hilos apagados y los candados, un escalón más abajo.** Medidos sobre el
lienzo de día daban **1,39** y **1,23**: sobre papel eso no es «apagado», es que
no está. Ahora 2,2 y 2,4. Los recolores y los mundos ya salían de esta relación
calculada; la casa era la que se había quedado con los tonos viejos.

**Y las figuras del mapa son SÓLIDAS de día.** De noche un velo del color a un
20% sobre el carbón ya se lee como una pieza encendida; de día el mismo velo
deja la figura casi del color del suelo, y con ocho colores en el mismo mapa no
se distingue cuál es cuál. Lo pidió Eduardo señalando un nodo con candado, que
ese sí se ve. Ahora el velo se apoya en una base opaca —la superficie levantada,
casi papel— y con más fuerza: la figura pasa de ser un tinte del suelo a ser una
pastilla de su color puesta encima.

Va en dos variables (`--relleno-base` y `--relleno-fuerza`) y no en un `if` de
JavaScript, y el motivo no es elegancia: el mapa se dibuja una vez y **no se
vuelve a dibujar al cambiar de modo** —`ponerTema` solo cambia variables—, así
que un color decidido en JavaScript se quedaría con la cara del modo en que se
dibujó.

### 0.7.55.4 · 1 sep 2026
**El mundo se quedaba congelado, y el número de versión decía que no.** Eduardo
lo vio tal cual: «no veo ningún cambio y la versión sí está subida». Tenía toda
la razón, y no era el CSS: era la caché.

`css/mundos.css` no va en `ASSETS` a propósito —pesa lo que pesa un mundo y
bajárselo a quien nunca va a encender uno es justo lo que la caché vino a
evitar—, pero eso le quita la única red que tiene todo lo demás: la instalación
pide cada archivo de `ASSETS` con `cache: "reload"` y falla entera si alguno
viene mal. Este se pide suelto cuando hace falta, y **lo que llegue se guarda en
la caché de esa versión y a partir de ahí ya es un acierto: no se vuelve a pedir
nunca**. Como GitHub Pages tarda un minuto largo en publicar y su CDN no cambia
todos los archivos a la vez, hay una ventana en la que `sw.js` ya es el nuevo y
el mundo todavía es el viejo. Quien abra ahí se lo queda congelado — con el
número de versión nuevo puesto, porque `js/01-base.js` sí está en `ASSETS`.

Reproducido de punta a punta con un navegador de verdad, un servidor que manda
`max-age=600` como Pages y un perfil que sobrevive a las recargas: se instala la
.2, se sirve la .3 con el mundo de la .2, y el dispositivo se queda en «versión .3,
mundo .2» para siempre. Exactamente lo que él veía.

**Tres piezas lo cierran, y hacen falta las tres:**

1. **Una huella en la dirección.** `css/mundos.css?h=<sha-256 del contenido>`,
   estampada por `mundos/app.py` al generar el archivo — así se actualiza sola
   y no hay un quinto sitio que acordarse de tocar al subir la versión.
2. **El worker comprueba esa huella antes de guardar.** Cambiar la dirección no
   basta: Pages sirve el archivo sin mirar lo que va tras la interrogación, así
   que durante la ventana contesta al `?h=nuevo` con el archivo viejo y con un
   200. Si no cuadra la huella, se sirve —es lo único que hay— pero no se
   guarda, y la siguiente apertura vuelve a pedirlo.
3. **`cache: "no-store"` en lo que se pide bajo demanda**, para que el navegador
   no se quede una copia propia que mande por encima de la del worker.

Y de paso, lo que no estaba: **lo que no está en `ASSETS` ahora se renueva por
detrás**. Se sigue sirviendo la copia al instante, y si lo que llega es distinto
queda guardado para la siguiente apertura. El trato pasa de «nunca» a «la
próxima vez», que es el mismo que ya tenía la app entera.

**Dos cosas que aprendí midiendo, y que están apuntadas en `CLAUDE.md`:**

- **Recargar la misma pestaña no es abrir la app.** En una recarga las hojas de
  estilo salen de la caché del navegador **sin pasar por el service worker**
  (`workerStart` en cero); en una pestaña nueva sí pasan por él
  (`deliveryType: "cache-storage"`). Media tarde midiendo con recargas decía
  que el arreglo no funcionaba, y lo que no funcionaba era la prueba.
- **Una sonda con un contador dentro del worker no cuenta nada**: el worker se
  apaga entre carga y carga y el contador vuelve a cero, así que todas las
  peticiones se escribían encima de la primera. Parecía «solo vio una».

### 0.7.55.3 · 1 sep 2026
**La sarga del terciopelo de Reliquia baja a un tercio.** Es la misma historia
que los puntitos del lienzo, en la otra textura: el tejido se dibujó cuando la
página del mundo era tres escalones más clara, y al hundir el fondo el mismo
trazo pasó de sumar 13 puntos de luz sobre el suelo a sumar 25. Una sarga que
se ve deja de ser tejido y pasa a ser rayas encima del contenido.

Medido sobre píxeles, en la variación entre vecinos —que es donde se ve una
textura fina y no en el mínimo y el máximo de una zona, porque ahí lo que se
mide es el degradado—: el percentil 95 baja de **14 a 5** de noche y de **17 a
6** de día. Las motas de polvo se quedan: son puntos sueltos, no líneas, y son
lo que dice que la pieza lleva un tiempo ahí.

La nota de por qué están tan bajas va escrita dentro del propio SVG, para que
nadie las vuelva a subir sin saber que el suelo cambió.

### 0.7.55.2 · 1 sep 2026
Cuatro retoques de tono, y uno de ellos destapó otra variable que nadie
declaraba.

**Los puntitos del lienzo, más tenues** (del 9% al 5,5% de noche, 7,5% de día).
El punto no se movió; lo que se movió fue el suelo de debajo al pasar el lienzo
al tono hondo, y con más contraste debajo la cuadrícula empezó a robar
atención. Un punto de orientación tiene que estar cuando lo buscas y no antes.

**El encuadre de una rama vuelve a verse en modo claro.** La tarjeta pedía el
mismo tono que la página y sobre papel eso es invisible: el marco desaparecía
del todo. Ahora el suelo hondo se separa del fondo en la dirección que deja ver
el marco — de noche un pelo MÁS CLARO (la página es lo más hondo que hay) y de
día un pelo MÁS OSCURO (la página es papel) —, que de paso es el «un tic más
claros, pero muy poco» que pidió Eduardo para las ramas de noche.

**Y ahí salió `--borde-panel`**, que ninguna apariencia declaraba: el marco de
un panel y de una tarjeta de rama seguía siendo el gris azulado de la casa
encima de cualquier ambiente. Ahora se deriva de la línea de cada apariencia —
apagada al 70% de noche, aclarada +0,11 de luz de día, que es la relación
medida en la casa.

**Las columnas de Misiones pasan al suelo hondo.** Son tres cajas de 345×518 y
con el tono de una tarjeta el tablero entero se leía como una plasta del mismo
color, con las misiones encima sin escalón que las levante. Es el mismo trato
que ya tenía la tarjeta de un encargo, que es justo lo que Eduardo señaló como
ejemplo. Y con la mudanza, el rótulo de una columna vacía y la cuenta de la
cabecera suben de `--faint` a `--muted`: sobre la tarjeta clara el tenue daba
4,69 y sobre el suelo nuevo cae a 3,64.

La variable dejó de llamarse `--lienzo-suelo` y pasó a `--sup-hondo`: ya no es
solo el lienzo de un mapa, es el fondo de toda superficie que se come media
pantalla.

Foto de estilos: 96 diferencias, todas de estas cuatro.

### 0.7.55.1 · 1 sep 2026
Lo que Eduardo paró en la primera mirada de 0.7.55, y una cosa que faltaba.

**El lienzo vuelve a ser un tono liso.** Se le había puesto debajo el forro de
terciopelo de Reliquia, con el argumento de que el mapa es la superficie más
grande de la app. Era un error y la regla que sale de ahí queda escrita en el
CSS y en `CLAUDE.md`: **donde se vean nodos, el fondo es un tono liso más los
puntitos de orientación, nunca un dibujo.** Una textura ahí no es carácter, es
suciedad — compite con lo único que hay que leer en esa pantalla.

**Y la tarjeta de una rama es de una pieza.** La barra de arriba y la tira de
atajos de abajo iban en el tono de la tarjeta y el centro en el del lienzo; con
dos tonos muy distintos eso se ve parcheado. Ahora las tres llevan el mismo
suelo (`--lienzo-suelo`), que es el tono hondo que ya se usaba en el centro. Es
lo que pedía de verdad «que el fondo abarque todo»: no era la página, era esta
tarjeta.

**Los talentos, ahora sí, se ven distintos.** «No les cambiaste el diseño, se
ven igual que antes», y tenía razón: lo que cambió en 0.7.55 fueron los cables y
los rótulos —el suelo del dibujo— y las figuras seguían siendo las mismas.
Ahora hay **engaste**: un aro fino por fuera de cada figura, del material del
mundo, como el metal en el que va montada una pieza de vitrina. No toca la
forma —un rombo sigue siendo un rombo, que es lo que se pidió desde el primer
día— y en la casa está apagado (`--nodo-engaste: none`), así que un talento de
siempre se dibuja exactamente igual. De paso, el contorno de un nodo con
candado deja de salir de `--pip` —que ninguna apariencia mueve, así que los
talentos cerrados seguían siendo gris azulado sobre el lienzo violeta— y pasa a
`--lienzo-candado`, derivado como las otras siete.

**Las reglas de alinear: continuas y que se van al soltar.** Iban punteadas, y
en este mapa el punteado ya significa algo —un hilo apagado, un requisito sin
cumplir, el contorno de una caja—, así que se leían como una pieza más del
dibujo. Y se quedaban puestas después de soltar, porque soltar guarda pero no
vuelve a dibujar el mapa: la última regla sobrevivía al gesto. Medido: durante
el arrastre salen dos líneas sin `stroke-dasharray`, y al soltar quedan cero.

Foto de estilos: 102 diferencias, todas de estas dos (`.branch-card` y las capas
de `.const-wrap`).

### 0.7.55 · 1 sep 2026
**El fondo ya no se queda a medias: un ambiente pinta también el suelo.** Era
el fallo de «que lo del fondo abarque todo, no solo en medio», y medido resultó
literal: `--sup-pagina` vale `var(--fondo-pagina)`, y ningún ambiente declaraba
esa variable — solo `--bg`. Así que las tarjetas, los banners y los acentos
cambiaban de color y el SUELO de la página seguía siendo el carbón azulado de
la casa. Con la columna de contenido en 560 px, en una computadora eso se veía
exactamente como lo dijo Eduardo: el ambiente en el centro y la casa a los dos
lados. Ahora cada ambiente y cada mundo declaran su `--fondo-pagina` y su
`--fondo-raiz` —la franja que asoma al rebotar el scroll—, derivados de su
propio suelo con la misma forma que el degradado de la casa.

**Los suelos se hunden y dejan de leerse como una plasta.** «Muy cargados de un
tono, a tal punto que se ven monótonos.» Medido en OKLCh, el salto de la página
a la tarjeta era de 0,056 a 0,068 en los siete ambientes; ese salto es lo que
hace que una tarjeta se vea APOYADA encima y no pintada al lado. Se arregla por
abajo —la página baja, la tarjeta se queda— y al fondo se le baja además el
croma mientras a la tarjeta no: un campo enorme muy teñido es lo que se lee
como plasta; la tarjeta, que es la pieza pequeña, es la que puede permitirse el
color. El salto queda entre 0,10 y 0,14. La casa no se toca. La receta está en
`apariencias/croma.py`, en `HONDURA_NOCHE`.

**Los resplandores verdes donde no aplica: eran treinta y seis.** Tres orbes de
fondo (`.orb-1/2/3`) con la menta, la luciérnaga y el coral de la casa escritos
dentro de la regla, y treinta y tres más repartidos por el archivo —anillos de
foco, sombras de botón, bordes encendidos— como `rgba(95, 224, 176, 0.25)`. Los
orbes salen ahora del acento de cada apariencia (en Adobe son ámbar, en Duna
violeta, en Tinta el blanco de papel de su premisa); los otros treinta y tres
pasan por `color-mix` sobre `--mint-macizo`, así que además de seguir al
ambiente, en modo claro dejan de ser la menta de NOCHE, que es lo que eran.

**Reliquia tiene cara de día, y la de noche baja tres escalones.** El modo claro
estaba roto de una forma concreta: el bloque del mundo le gana a `html.claro`
porque `css/mundos.css` se carga después, pero solo en lo que declara — así que
salía la noche del mundo con los tonos de papel de la casa metidos por los
huecos. Ahora un mundo declara sus dos caras (`dia={...}` en `mundos/datos.py`)
y el bloque de noche lleva `:not(.claro)`, igual que los ambientes desde que
Escarcha destapó lo mismo. La vitrina de día no es la noche aclarada: el latón
no se mueve —un metal es el mismo a cualquier hora— y el lila se parte en dos,
porque sobre papel el mismo tono no puede rellenar y escribir.

**El mapa de talentos, tematizado.** Las ocho `--lienzo-*` que dibujan los
cables, los rótulos y los nodos con candado tampoco las declaraba nadie: el
mapa seguía entero en el gris azulado de la casa por debajo de cualquier
ambiente. Salen del suelo de cada apariencia con los MISMOS desplazamientos que
tiene la casa, medidos en OKLCh, y con el croma recortado al del propio suelo —
un cable es una raya de 2 px y no puede llevar más color que el suelo que lo
sostiene; el primer intento pintaba los hilos de Musgo de un verde encendido.
Los redondeos del mapa, que se dibujan desde JavaScript como atributos `rx`,
pasan ahora por `--r-factor`: con Reliquia puesta la app entera se cuadraba y el
mapa seguía con las esquinas blandas de la casa. Y el forro de un mundo también
va debajo del lienzo. **La letra del mapa se queda en Outfit**, escrito en la
regla para que un mundo futuro no se lleve por delante veinte rótulos de 10 px.

**Y tres arreglos que salieron de medir, no de mirar:**

- **El recorte del hilo era del color viejo del suelo.** `--lienzo-halo` es lo
  que separa un cable del fondo, y valía `#1d2530` —la tarjeta— desde antes de
  que el lienzo pasara a ser `--bg` en 0.7.54. O sea que cada hilo iba rodeado
  de una línea de otro color. Ahora vale `var(--bg)` y vuelve a ser invisible,
  que es su trabajo.
- **La tinta sobre un relleno vivo se separa de la del acento.** Lo destapó
  Tinta de día: su acento es tinta china, casi negro, así que su bloque pone la
  tinta de encima en claro — y esa misma variable inkaba también el amarillo y
  el coral, que en Tinta siguen siendo vivos y claros. Salía claro sobre claro:
  el rótulo «Estás viendo un ejemplo» daba **1,57** y el chip de una habilidad,
  **1,00**. Llevaba así desde que existe el ambiente. Ahora hay `--sobre-vivo`.
- **El isotipo de la barra plegada.** Se quedó fuera del arreglo de 0.7.54
  porque pinta con `currentColor` desde el CSS y el de la portada lleva el
  `fill` escrito en el SVG: dos caminos al mismo dibujo, y solo se arregló uno.
- **`.scel` entra en la lista de escenas que se quedan de noche.** Es una
  pantalla entera con un degradado oscuro escrito a mano, igual que las otras
  tres, y llevaba fuera desde que existe: en modo claro sus rótulos tomaban los
  tonos de papel.

**Lo que NO se tocó, a propósito:** el peso del movimiento de Reliquia
(`--m-dur` y `--m-curva`). Eduardo lo pidió explícitamente — «ese deslizamiento
me encantó, no lo cambies ni lo apliques aún en otro lado».

**Cómo se comprobó.** Foto de estilos calculados de las siete pantallas en los
dos modos, antes y después: 25 447 elementos, 449 diferencias reales y todas a
propósito (las otras 282 eran `color-mix` escribiendo el mismo color de otra
forma). Y una medida de legibilidad sobre PÍXELES —el color más repetido dentro
de la caja de cada rótulo, que es el fondo de verdad con degradado y textura
incluidos— para las ocho apariencias en los dos modos. La primera versión de esa
medida subía por los padres buscando un `background-color` opaco y se saltaba
los degradados, así que reprobaba media tarjeta de la racha en la app **sin
tocar**: la pista fue la de siempre, el número salía imposible también en el
estado de partida.

### 0.7.54 · 31 ago 2026
**El isotipo se queda menta pase lo que pase con el tema.** Iba pintado con
`--mint-macizo`, que es el acento de la APP — y Escarcha lo pone celeste, así
que la marca acababa azul. Ahora sale de `--marca-iso`, una variable que se
declara en los dos modos y que **ningún ambiente ni mundo toca**. Es la única
cosa de la app que un tema no puede cambiar, y creo que es la correcta: un tema
puede cambiarlo todo menos quién eres.

**El rótulo de arriba vuelve a ser una pastilla.** Fue tira de lado a lado en la
0.7.50 para acabar con dos pastillas apiladas que tapaban el título; el problema
eran las dos, no la forma. Con una sola pastilla se resuelven las dos cosas:
ocupa lo que mide su texto —medido, 215 px de 412— y el hueco de abajo sigue
reservado, así que no tapa nada.

**El lienzo de talentos usa el fondo hondo también en el previsualizador.** Antes
solo lo tenía a pantalla completa y fuera dejaba ver la tarjeta de debajo, así
que el mapa cambiaba de suelo al abrirlo. Ahora sale de `--bg` en los dos
sitios, en todas las apariencias, y vale igual para las ramas de proyectos —que
usan este mismo lienzo—.

**El imán de alinear.** Al arrastrar un nodo, si queda a menos de seis unidades
de estar alineado con otro, se alinea del todo y aparece una línea punteada que
lo dice. Seis no es a ojo: un nodo mide 44, así que es poco más de un décimo —lo
bastante para no saltar solo mientras recorres el mapa y lo bastante para no
tener que afinar al píxel con el dedo—.

Lo que hizo que funcionara: se compara contra **el mapa de posiciones del último
dibujo** y no contra `nodo.x`. Un nodo solo tiene coordenadas propias si alguien
lo movió a mano; los demás los coloca el acomodo automático. Con `nodo.x` el
imán solo se pegaba a nodos ya movidos, que es casi nunca. Comprobado: a 4
unidades se imanta en los dos ejes y salen las dos líneas; a 20 no se imanta y
no sale ninguna.

**Adobe, más oscuro.** Se veía cargado por CLARO, no por saturado, así que se le
baja la luz 0,045 en OKLCh dejando el matiz y el croma donde estaban. Medido
después: texto sobre tarjeta 14,78, secundario 6,12, apagado 3,38 —que además
sube—, acento 10,58. Ninguno baja de su umbral.

**Y la hoja de los iconos, más redonda** en sus cuatro esquinas (18/9 en vez de
16/5).

### 0.7.53 · 31 ago 2026
**El marco dorado no seguía la esquina, y no era un descuido: era una regla del
navegador.** Un `border-image` IGNORA el `border-radius` — está en la
especificación y no hay forma de pedirle que lo respete—, así que un mundo con
esquinas redondeadas enseñaba una tarjeta redonda con un marco CUADRADO. «No se
percibe mucho a simple vista pero sí se nota», y era exactamente eso.

Ahora el metal se dibuja como un **aro en un `::before` con máscara**: una capa
del tamaño de la caja con el degradado pintado hasta el borde y una máscara que
le quita todo menos el anillo. `border-radius: inherit` hace que siga la esquina
de su tarjeta, sea la que sea. Medido: el aro y la tarjeta comparten los 14,86
px de radio, y en toda la app no queda **ni un solo `border-image`**.

Y de paso el grosor se homologa: Reliquia pedía 2 px porque el `border-image`
necesitaba ancho para dibujarse. Sin él, dos grosores distintos son solo dos
grosores distintos. Todo a 1 px.

**Dos esquinas más que el factor no alcanzaba** —`.panel.alt` y `.sum-card.a`,
escritas a mano— ya pasan por él.

**La gota deja de ser un cuadrado y se vuelve una hoja**, con dos esquinas
redondas y dos rectas, y **se alterna**: los elementos pares llevan la silueta
volteada (`--r-gota-alt`). Una lista de diez iconos con la misma figura repetida
se lee como una plantilla; alternando la orientación se lee como diez piezas. Va
por `nth-of-type` en el CSS y no por una clase desde JavaScript, porque quien
pinta una lista no tiene por qué saber nada de la forma de un icono.

**Y el mapa de talentos, tres cosas:**

1. **El mando del zoom desaparece del previsualizador.** Una vista previa es una
   MUESTRA —cabe medio mapa y se entra tocándola—, así que un control de zoom
   ahí ni cabe ni hace falta. A pantalla completa sigue.
2. **A pantalla completa y en el teléfono, los dos mandos se reparten**:
   herramientas a la izquierda, zoom a la derecha, en la misma línea. Antes la
   tira iba centrada abajo, chocaba con el zoom, y había una función que subía
   el zoom a media pantalla para esquivarla — que es justo lo que se veía mal
   colocado. Se borra esa función: un reparto fijo se entiende; uno que se mueve
   solo, no. Medido a 412 px: tira en x=12, zoom en x=243, sin solaparse.
3. **El previsualizador es más alto en el teléfono**, de 261 a 414 px. La regla
   de «la tarjeta mide lo que mide el dibujo» es buena para no arrastrar hueco
   vacío, pero en una pantalla estrecha el dibujo es mucho más ancho que alto:
   cabía por los lados recortado y la ventana quedaba en una rendija por la que
   no se entiende la forma de la rama. En la computadora no se toca.

### 0.7.52 · 31 ago 2026
**La primera revisión de Reliquia, y la mitad de lo que salió no era de
Reliquia: era de la app.** Eduardo miró el mundo puesto y encontró siete cosas.
Cinco eran huecos del sistema —sitios donde una esquina o un color estaban
escritos a mano y por eso un mundo no llegaba— y dos eran del mundo.

**Del sistema:**

- **La GOTA es una variable.** La silueta irregular que va detrás de un icono
  —la de una habilidad, la de la celebración, la de los colores— era el mismo
  `border-radius` de ocho valores escrito a mano en cinco sitios. Con la app
  cuadrada por Reliquia, esas cinco seguían siendo gotas. Ahora es `--r-gota`;
  va en porcentajes, así que NO pasa por el factor y un mundo que se cuadra
  tiene que decirlo — Reliquia la pone en 7 px.
- **Las esquinas del encabezado de sección pasan por el factor.** Iban escritas
  `12px 34px 34px 34px` y eran las únicas de la app que un mundo no podía
  tocar: la app entera se cuadraba y los cuatro banners seguían con la burbuja
  de la casa.
- **El icono de una misión** llevaba `9px` a pelo; ahora es `calc(9px ×
  factor)`, que pasa por el sistema sin cambiarle un píxel a la casa.
- **Las curvas del encabezado de Talentos salían del color del BORDE**, y en un
  mundo con marco dorado eso son líneas de oro brillante justo detrás del texto.
  Ahora salen del suelo, apenas por encima del lienzo: relieve, no dibujo.
  Medido, el peor rótulo de ese banner pasa a **8,79** de contraste.
- Y **una salida a «Norata clásico»** en la lista de mundos. Lo preguntó
  Eduardo y la pregunta era la buena: con un mundo puesto, había que tocar un
  RECOLOR para volver, que se lee como «elegir Musgo» y no como «quitar
  Reliquia». La puerta de vuelta va donde uno la busca — en la misma lista por
  la que entró.

**Del mundo:**

- **Las esquinas dejan de estar en punta.** «Ni muy redondas como el clásico,
  pero tampoco tan en punta», y tenía razón: 4 px es un canto, no una esquina.
  El factor sube de 0,29 a 0,57 —la tarjeta pasa de 4 a 8, el panel de 7 a 15—
  y los chips de 3 a 6.
- **El latón deja de ser el contorno de todo.** «Se gasta el recurso muy
  rápido», y el número lo confirma: contados en las siete pantallas, **53
  elementos** llevaban el marco dorado —quince etapas de proyecto, diez
  tarjetas de habilidad, ocho botones—. Ahora son **11**, y solo en las dos
  piezas que de verdad enmarcan: el panel y la tarjeta del Resumen. Todo lo
  demás vuelve a un borde liso del latón apagado. Once marcos en siete
  pantallas se leen como un marco; cincuenta y tres, no.
- **Syne se frena en 700.** Es variable de 600 a 800 y a 800 se ESTIRA —es lo
  característico de esa familia—, lo que alarga los rótulos y descuadra los
  renglones. El freno se pone en el propio `@font-face`, declarándolo de 600 a
  700: el navegador recorta al techo cualquier petición de 800 sin tener que ir
  a buscar una por una las reglas de la app que la piden.

**Y el aviso al cambiar de tema ya no dice el nombre**, solo «Cambiando tema…».
El nombre ya está en la tarjeta que acabas de tocar.

La prueba de que ninguno de los cinco arreglos del sistema le movió nada a la
casa: la foto de los estilos calculados de siete pantallas en los dos modos,
**25 645 elementos, cero cambios**.

### 0.7.51 · 31 ago 2026
**Reliquia no se ponía, y la causa era una línea.** `elegirApariencia` —la
función por la que se entra al tocar una tarjeta— seguía preguntando por
`ambientePorId`, y un mundo no está en la lista de ambientes. Así que tocar
Reliquia salía por el `return` de la línea siguiente: sin un error, sin un aviso
y sin cambiar nada. Al construir el mundo se corrigieron `aparienciaDisponible`,
`ponerApariencia` y `motivoApariencia`, y se quedó justo la puerta de entrada.

**Y elegir una apariencia recarga la app.** Lo propuso Eduardo y resuelve de raíz
una clase entera de problemas: un mundo trae su propio archivo de estilos, que
llega por la red DESPUÉS de que el atributo ya esté puesto, y el árbol de
talentos y las escenas se dibujan una vez con los colores que había al
dibujarlas. Aplicarlo en caliente deja media app con lo nuevo y media con lo
viejo. Dentro del ejemplo NO se recarga: el ejemplo vive en memoria y una
recarga lo borraría sin avisar — comprobado, ahí se aplica en caliente y el
ejemplo sigue puesto.

Y para que la recarga no enseñe un fogonazo, **la hoja del mundo se pide desde
el script de arriba de `index.html`**, a la vez que el resto, en vez de esperar
a que arranque el motor. La lista de mundos va escrita a mano ahí porque ese
script corre antes que todo; si algún día discrepa de la de verdad, lo que se ve
es el fogonazo, no un error.

**Cada apariencia lleva su icono**, que era lo otro que pidió: dentro de la
muestra y del color de su acento. Dice cuál es cuál sin leer el nombre, que es
justo lo que tres tonos de fondo no pueden decir. Brújula para la casa de noche,
pluma para Tinta, planta para Musgo, globo para Marea, sol para Adobe, luna para
Escarcha, estrella para Duna. Y la piedra para Reliquia, que no se inventó: es
el mismo dibujo con el que la app ya nombra la insignia de Fundador.

**El botón de reportar un fallo dejó de salir cinco veces.** Vive al pie del
ÍNDICE de Ajustes junto al número de versión, pero los dos cuelgan FUERA del
envoltorio de las secciones: en el teléfono, al abrir una sección el índice
desaparece y estos dos se quedaban debajo de cualquier panel. Comprobado en las
cinco secciones y en el índice, a 412 y a 1280.

### 0.7.50.1 · 31 ago 2026
**La franja del navegador, terminada.** La 0.7.50 dejó de pintarla con los dos
colores de la casa, pero preguntando Eduardo salió lo que de verdad le pasaba:
**en modo día no se leía la barra de notificaciones del teléfono.**

Tres cosas, y la del medio es la que lo explica:

- **La etiqueta se REEMPLAZA en vez de cambiarle el atributo.** Parece lo mismo
  y no lo es: Chrome en Android elige el color de los iconos del sistema —la
  hora, la señal, la batería— al leer `theme-color`, y cambiando solo su
  `content` hay versiones que repintan el fondo de la barra y **no vuelven a
  elegir el color de los iconos**. El resultado es iconos claros sobre una barra
  que acaba de ponerse clara: una barra ilegible, que es exactamente el
  síntoma. Quitar y poner el elemento la obliga a decidir otra vez.
- **El color se lee del fondo ya calculado** y no de la variable en crudo. Antes
  se leía `--bg` y se abandonaba si traía un paréntesis —o sea, ante cualquier
  degradado—, y abandonar quería decir dejar puesto el color de otra cosa.
- **Y el mundo repinta la franja cuando su archivo llega.** `css/mundos.css` se
  pide al encenderlo, y hasta que carga `--bg` sigue siendo el de la casa:
  medido, Reliquia declaraba `#10151d` teniendo `#100c1a` de fondo.

De paso, el valor que el navegador lee AL ABRIR en modo día pasa de `#f2f4f8`
—que es el fondo de los correos, no el de la app— a `#dcdef0`, que es lo que la
app pinta de verdad.

Comprobado en las doce combinaciones de modo y apariencia: la etiqueta coincide
con el fondo pintado (contraste 1,00-1,03, o sea el mismo color), sigue al
alternar de modo en los dos sentidos, y nunca queda más de una etiqueta. Los
mundos no cambian con el modo y eso es correcto: un mundo declara sus propios
colores y Reliquia es de noche.

**Lo que no se puede comprobar desde aquí:** cómo pinta Android la barra de
verdad. Lo que sí se garantiza es que el color que la app declara es el que la
app pinta, en toda combinación.

### 0.7.50 · 30 ago 2026
**Tres fallos que vio Eduardo en su teléfono, y los tres tenían un número
detrás.**

**1 · «No cambia el tema y quita el recolor».** El ambiente elegido se caía sola
en cada apertura. La causa es CUÁNDO se preguntaba: `arrancarApariencia()` corre
al arrancar, antes de que el servidor haya contestado quién eres, y en ese
instante tu nivel es 0 y tu plan es el libre — así que la puerta decía que no y
la apariencia se quitaba. Y no había segunda mirada. Medido: con
`norata-apariencia = duna` guardado, el atributo salía en `null` y **seguía en
null aunque después el nivel llegara a 50**.

Ahora el arranque solo PINTA lo guardado, y la puerta se revisa en
`refrescarApariencia()` — que llaman `revisarAdmin` cuando el servidor contesta,
y los dos sitios que mueven el plan. Sigue valiendo «congelar, nunca quitar»: si
de verdad ya no se puede, se vuelve a la casa y la elección guardada no se
borra.

Y de paso, la ceja del navegador: `ponerTema` la pintaba con los dos colores de
la CASA, así que una app morada se quedaba con una franja azul encima. Ahora lee
el fondo ya calculado, que siempre dice la verdad sea cual sea la apariencia.

**2 · El aviso de versión nueva salía en seis renglones.** `#toast` declaraba
`max-width` pero no `width`, y una caja fija que solo declara `left: 50%` se
encoge a lo que le quepa DESDE ese 50% hasta el borde derecho — media pantalla.
En una computadora sobra y no se veía; en un teléfono de 412 px el aviso medía
201 px y el texto se quedaba en una columna de 49. Con `width` en vez de
`max-width`: **de 6 renglones a 1** a 412 px, y a 2 en uno de 360.

**3 · El encabezado deja de ser dos pastillas y pasa a ser una barra.** Eran dos
—«cuenta de pruebas» y «estás viendo un ejemplo»— apiladas y flotando encima del
contenido, y entre las dos tapaban el título: medido a 412 px, la de pruebas
caía justo sobre «Resumen». Ahora es **una sola barra de ancho completo** y la
app baja lo que ella mide. Una barra de sistema se lee como parte del marco; una
pastilla flotante siempre tapa algo.

Tres detalles que salieron al medirla: el hueco se mide en JavaScript sobre la
barra ya dibujada y no se clava a un número, porque en una pantalla estrecha el
texto se parte en dos renglones; el texto se PARTE en vez de recortarse, porque
lo que se perdería con los puntos suspensivos es justo el final —qué plan estás
fingiendo—; y el relleno de arriba hay que escribirlo también en la regla de la
computadora, porque esa viene después y su `padding` corto borraba el
`padding-top` de la de antes. Sin esa línea el fallo seguía vivo en la
computadora y arreglado en el teléfono.

Comprobado en las seis combinaciones —412, 360 y 1280 px, con las dos, con una y
con ninguna—: la barra nunca toca el título, no recorta, el botón de salir mide
27 px de alto y el contraste del rótulo es 12,9.

### 0.7.49 · 30 ago 2026
**Reliquia, el primer mundo.** Un mundo no es un ambiente: un ambiente reusa el
material y le cambia la luz; un mundo cambia de qué está hecha la app. Reliquia
es una pieza en su vitrina —forro de terciopelo, marco de latón, la letra Syne y
el vidrio por encima—, y va antes que Averno y Blueprint porque lo decidió
Eduardo: es lo único que Fundador tiene además de Pro, y un pago único de $890
necesita algo que se vea.

**El traductor, que es la parte que sirve para los catorce.** Los mundos se
diseñaron en `mundos/` con su propio vocabulario (`--m-*`), nacido en la lámina
que los enseña a los catorce juntos. La app lleva desde 0.7.37 el suyo
(`--sup-*`, `--r-*`, `--tipo-*`, `--marco-*`). Con dos vocabularios sueltos,
cada mundo sería una traducción a mano y el número catorce no se parecería al
primero; ahora `mundos/app.py` traduce, y el siguiente mundo es correr un
comando.

**`css/mundos.css` no va en `ASSETS` ni en `index.html`**, y eso es la regla que
dejó escrita la caché de 0.7.38: lleva la tipografía y las texturas —51 KB— y
bajárselo a quien nunca va a encender un mundo es justo lo que se vino a evitar.
Lo pide el motor la primera vez que se enciende uno, y el service worker lo
guarda solo cuando pasa por ahí. Syne va incrustada y no traída de un servidor
de fuentes: la app se sirve de su propia copia y no pide nada a la red, y una
fuente de fuera es una petición a un tercero que sabe quién la hizo. Licencia
SIL OFL 1.1, que permite incrustarla.

Medido con el mundo puesto: la letra carga, el marco de latón se dibuja sobre
sus 2 px de borde —hacen falta las DOS variables—, las esquinas bajan a canto de
vitrina por `--r-factor`, los rangos pasan a llamarse Hallazgo, Pieza,
Colección, Sala y Legado, y el texto sobre tarjeta da 14,4 de contraste. Sin un
error y sin desbordes, a 430 y a 1280.

**Y con Reliquia entran por fin las tres líneas de la tabla de precios** que
llevaban escritas desde el 30 de agosto esperando a que el mundo existiera: la
comparativa deja de decir lo mismo para Pro y para Fundador («Todas, y
Reliquia»), la tarjeta de Fundador gana su ventaja, y la lista de lo que se
acaba de abrir lo nombra.

---

**Los ambientes se notan mucho más, que es lo que faltaba.** Lo dijo Eduardo con
dos frases exactas: «los banners se comen la presencia de los módulos y dan la
impresión de que no cambió nada» y «en PC los fondos casi no se notan de noche».
Las dos tenían un número detrás.

1. **Los suelos de noche tenían MENOS color que el carbón de la casa.** Medido
   en OKLCh: Musgo 0,0168 de croma y Adobe 0,0114 contra los 0,0180 del azul de
   casa. O sea que el ambiente sí llegaba — y lo que llegaba era más gris que lo
   que sustituía. Ahora los suelos de los cinco suben al perfil de croma de
   Duna, que es el único que Eduardo dijo que sí se distingue. **Se sube el
   croma y NO la luz**, y ese es todo el truco: el contraste se calcula con la
   luminancia, así que dejando la L quieta los treinta y dos contrastes ya
   aprobados siguen valiendo. Comprobado: el que más se movió lo hizo 0,12.
   Tinta no se toca — es un monocromo elegido, y darle color sería convertirlo
   en otro ambiente.
2. **El velo del encabezado pasa de 0,5→0,7 a 0,3→0,52.** Con el velo espeso, la
   mayor parte de lo que se ve de un banner es el velo, y el velo es casi negro
   en cualquier ambiente: el color quedaba debajo de una manta. Se puede bajar
   porque el contraste sobraba —el peor rótulo estaba en 9,5 contra un umbral de
   4,5— y lo que de verdad sostiene el texto es su sombra.
3. **Los botones del banner llevan el acento**, que es lo segundo que pidió: el
   vidrio del foco y las pastillas de la racha se mezclan con un 14% del acento
   y su borde sube a un cuarto de acento.
4. Y el tinte del paisaje sube de 0,55 a 0,85 en los ambientes de grado 1.

Los números, en dE2000 —que es lo que hay que usar en tonos oscuros—: la
pantalla entera de una computadora de noche pasa a moverse **hasta 7,4** (Musgo
y Adobe) y en un teléfono **hasta 14,0**; los cuatro encabezados, de 0,4-5,6 a
**1,2-7,6** de noche y a **2,4-15,2** de día.

**Lo que sigue sin moverse mucho, y es honesto decirlo:** Tinta (1,1 en una
computadora) y Escarcha (2,5). Tinta es un monocromo a propósito. Escarcha
comparte matiz con el azul de la casa —249° contra 259°— y su premisa es
justamente ésa: la casa con el acento celeste. Moverla más sería cambiarle el
concepto, y eso no se hace sin decirlo.

### 0.7.48 · 31 ago 2026
**Subir de nivel se celebra, y son dos celebraciones y no una.** Lo pidió
Eduardo así: que te lo cante como cuando sube una habilidad pero más llamativo,
y que si el nivel abre algo, lo anuncie ahí mismo con una ventana que no se
salte por accidente.

- **Un nivel a secas** es una fiesta que pasa: se va sola a los ocho segundos y
  se corta tocando fuera. No se interrumpe una tarde por un número.
- **Un nivel que abre algo** es una ventana de verdad: no se cierra tocando
  fuera, no se cierra sola, dice qué se abrió y lleva ahí con un botón. Un
  premio que se anuncia y desaparece antes de leerlo es peor que no anunciarlo.

El nivel no se guarda —los puntos se cuentan, nunca se escriben—; lo que se
guarda es hasta qué nivel se festejó ya, igual que `rachaFestejada`. Y el
marcador se siembra al ARRANCAR y no en el primer registro: sembrándolo ahí, la
primera llamada de una cuenta nueva sería justo la del primer nivel y la fiesta
más importante de todas no saldría nunca.

**Y un escaparate en la trastienda para verlas.** Cinco botones que disparan
cada celebración: las tres de nivel, el hito de racha y el destello chico.
Existe porque algunas pasan una vez en la vida de una cuenta —el rango Red pide
veintiocho niveles— y porque una animación no se puede MEDIR: sin componer
fotogramas se queda en el valor de partida, así que la única prueba real de una
fiesta es mirarla. Antes de dibujarla se sale de Ajustes: las celebraciones
viven en el piso de las fiestas y Ajustes en el de las ventanas, y disparada
desde dentro se dibujaba debajo del panel.

**Los ambientes ya llegan a los encabezados de los módulos.** Lo cazó Eduardo:
la app entera de otro color y sus cuatro cabeceras en el azul de la casa. Eran
tres agujeros distintos y ninguno era el mismo:

1. **Quince transparencias con el color escrito a mano** dentro de las escenas
   —el velo, las pastillas de vidrio, los rótulos a media tinta—. Ahora salen
   de tres tripletas (`--escena-fondo`, `--escena-vidrio`, `--escena-tinta`).
   Tripletas y no colores hechos porque a un `var()` no se le pega la
   transparencia detrás: la misma trampa que obligó a inventar `velo()`.
2. **El paisaje está DIBUJADO con hexes en el JavaScript.** Reescribir sus
   cuatro paletas por ambiente serían veinticuatro tonos a ojo cada uno. En vez
   de eso, una capa del color del ambiente en `mix-blend-mode: color`: se queda
   con su tono y respeta la luz de lo que hay debajo, así que el dibujo no
   cambia —la luna sigue siendo lo más claro— pero cambia de qué está hecho.
   Apagada con `display` y no con un color transparente, para que la casa quede
   exactamente igual.
3. **Las superficies faltaban en la lista de la noche.** Esa lista se escribió
   cuando `--card` era a la vez el color y lo que se pinta; desde 0.7.37 son dos
   cosas. Lo destapó el primer botón dentro de una escena: en modo claro,
   `.btn-ghost` cogía el papel de la página y la tinta clara de la noche —blanco
   sobre blanco, 1,24 de contraste—. Y hay que escribir los `--sup-*` uno por
   uno: un `var()` dentro de una variable se resuelve donde la variable se
   DECLARA, no donde se usa, así que redeclarar `--card` no arrastraba a
   `--sup-tarjeta`.

Medido con dE2000, que es lo que hay que usar en tonos oscuros: de día los
cuatro encabezados se mueven entre 1,7 y 12,2 según el ambiente; de noche, entre
0,4 y 5,6. **De noche se mueve poco y es honesto decirlo**: el velo del
encabezado deja el banner casi negro, y en casi negro no hay color que mover.
Escarcha sale en 0,0 y también es correcto —de noche no toca ningún neutro, solo
el acento—.

Y la prueba de que no se rompió nada por el camino: la foto de los estilos
calculados de siete pantallas en los dos modos, 26 524 elementos, **cero
cambios** con la apariencia de la casa puesta.

**Un arreglo pendiente, de paso.** La tabla de planes decía «Solo las paletas de
color» para Gratuito, y con el reparto nuevo dejó de ser cierto: Escarcha y
Marea son paletas y piden Pro. Ahora dice «Las paletas que vayas
desbloqueando», que además es la invitación buena.

**Lo que NO entra todavía**, y a propósito: las tres líneas de la tabla de
precios que anuncian el mundo de Fundador. Están escritas palabra por palabra en
`apariencias/LEEME.md` y entran **el día que entre Reliquia**, no antes.
Escribirlas ahora sería prometer un mundo que la app no tiene — exactamente la
deuda que costó quitar la fila de «Todas las apariencias».

**Y el número, otra vez repetido.** La otra sesión y ésta volvimos a coger el
mismo —0.7.47— el mismo día. Se corrigió mirando `main` antes de escribirlo,
que es la regla que ellos mismos apuntaron en su entrada: el número se toma en
el momento de publicar, no al empezar la tanda. Ésta sube a 0.7.48 y la suya se
queda como salió.

### 0.7.47 · 30 ago 2026
**El destello: la fiesta pequeña, que es la que más se ve.**

La app tenía dos tamaños de celebración y **los dos interrumpen**: la tarjeta de
2,2 s (`celebrate`) y la escena de pantalla completa de la racha
(`celebrateStreak`). Con solo esos, o se festeja poco o se festeja tapando lo
que estabas haciendo — así que se acababa festejando poco. Faltaba el pequeño.

Dura 420 ms, sale encima de lo que tocaste y no para nada: ni tapa, ni se puede
pulsar, ni mueve un píxel de la página. Seis chispas y un aro, con el color de
la misión. Va en `--piso-confeti`, que ya existía y dice exactamente esto: «la
luz de celebrar, que no se toca».

**Dos cosas que salieron midiendo y que no se veían de ninguna otra forma:**

1. **Buscaba el botón en todo el documento y encontraba el del Resumen**, que
   cuando estás en Misiones está escondido y mide 0×0. El destello se disparaba
   contra un elemento sin caja y no salía nunca, sin dar ningún error. Ahora se
   busca dentro de `.view.active`.
2. **La caja se toma ANTES de repintar.** Al cumplir una misión la fila cambia
   de columna —medido: 286 px a la derecha—, así que celebrar en su sitio nuevo
   es soltar la luz lejos de donde tienes el dedo y la mirada. Comprobado: cae
   a 0,0 de donde tocaste y a 286 de donde acabó la misión.

Sale en **cualquier avance** y no solo al cumplir: una misión de tres veces al
día se toca tres veces, y las dos primeras también son algo que hiciste.
Respeta `prefers-reduced-motion`, y ahí no se pierde nada porque el aviso de
siempre sigue saliendo igual.

Probado el ciclo entero: un toque deja el destello y a los 700 ms no queda
nada; cinco toques seguidos conviven los cinco y se limpian los cinco.

**Lo que todavía no tiene destello:** registrar una práctica y marcar una etapa.
Cada sitio necesita decir a qué elemento se engancha la luz, y eso va cuando se
decida si esas dos también lo llevan.
### 0.7.46 · 30 ago 2026
**La trastienda ya puede mirar lo que abre la escalera.** El plan de fundador
simulado trae ahora también el nivel: 50, que está por encima de todo lo que
hay escrito hoy y deja sitio para lo que venga. Sin esto, revisar cómo se ve un
ambiente del nivel 20 pedía ganárselo —años de uso—, y lo único que quedaba era
mirar el CSS y suponer.

Tres decisiones dentro:

- **Va enganchado al reparto de puntos y no al nivel.** Todo lo demás sale de
  ahí, así que el nivel, el rango, la insignia, la barra y los candados de los
  ambientes quedan de acuerdo entre ellos, y «Mi expedición» enseña una sola
  fuente —«Nivel de pruebas»— en vez de un total que no cuadra con sus
  renglones. Y se sigue sin guardar nada: los puntos se cuentan, nunca se
  escriben.
- **Solo con la simulación explícita**, no con el `PLAN_DE_CASA` que la cuenta
  administradora tiene puesto por serlo. Sin simular nada hay que poder ver la
  app con el nivel de verdad, que es el que ve todo el mundo.
- **La curva se suma, no se escribe.** Hoy son 37 475 puntos; un 37475 clavado
  en el código empieza a mentir el día que alguien mueva un peso.

Y de paso, un fallo que estaba ahí desde antes: `planSimular` decía en su propio
comentario que repintaba TODO y repintaba solo Ajustes — el Resumen se quedaba
con el plan anterior puesto. Ahora redibuja la vista de abajo, como ya hacía
`planRefrescar`. Importaba poco cuando solo cambiaba el plan; con el nivel
dentro, importa el doble.

**Y en la cuenta de pruebas, el rótulo del ejemplo se calla.** Existe para que
nadie confunda datos inventados con los suyos, y quien acaba de pulsar «Ver un
ejemplo» desde la trastienda no puede confundirse: ya lo sabe. Lo que sí
estorbaba era la pastilla encima de la cabecera justo mientras se juzga cómo se
ve la app. **El botón de salir no se quita**, y esa parte no es negociable: es
la única puerta del ejemplo, y apagarla dejaría a alguien encerrado mirando
datos que no son suyos.

### 0.7.45 · 30 ago 2026
Un mundo te renombra el camino. Los cinco rangos de la casa siguen siendo los de
la casa; **un mundo trae los suyos**, con sus nombres y sus dibujos.

Es la decisión que cierra un choque de dos sesiones y, de paso, la que separa
una piel de un mundo: un recolor te cambia la luz — un mundo te cambia hasta
cómo se llama lo que llevas recorrido. En Arboleda no eres Nodo: eres Semilla,
y el que llega arriba no es Red, es Norte.

**Lo que cambia es el nombre y el dibujo. Los niveles de entrada no**, y eso es
a propósito: si cada mundo moviera los peldaños, dos personas con el mismo
nivel estarían en sitios distintos de la escalera y la escalera dejaría de
significar nada. Una sola escalera, muchos vocabularios.

| | 1 | 4 | 10 | 18 | 28 |
| --- | --- | --- | --- | --- | --- |
| **La casa** | Nodo | Enlace | Rama | Trama | Red |
| **Arboleda** | Semilla | Brote | Refugio | Cima | Norte |
| **Averno** | Ceniza | Chispa | Brasa | Llama | Hoguera |
| **Blueprint** | Boceto | Trazo | Plano | Corte | Obra |
| **Consola** | Bit | Byte | Proceso | Núcleo | Sistema |
| **Reliquia** | Hallazgo | Pieza | Colección | Sala | Legado |

Arboleda estrena los cinco dibujos que se habían hecho para la app y que ahora
viven donde tienen sentido. Los otros cuatro tienen nombre y tendrán dibujo el
día que se construya cada mundo, con el resto de sus vectores.

**Un ambiente NUNCA renombra los rangos**: cambia la luz, no el vocabulario.
Eso es exactamente lo que separa un ambiente de un mundo.

### Dónde vive cada cosa

Los dibujos de los rangos **viajan con su mundo y no con la app**. Meter en
`ICONS` los cinco rangos de quince mundos serían setenta y cinco dibujos que se
baja todo el mundo para no usar ninguno. Por eso un rango de mundo trae su
trazo entero y uno de la casa nombra un icono de `ICONS`; `insigniaExpedicionHTML`
sabe dibujar los dos.

### La reconciliación de dos sesiones

Esto sale de un choque que conviene tener escrito, porque volverá a pasar.

**Había dos motores de nivel.** Mientras esta rama escribía
`js/10j-expedicion.js`, la otra sesión publicaba `js/02b-expedicion.js`: los
dos contaban lo mismo, con los mismos pesos y la misma curva, y hasta con la
misma cita de `js/10-fusion.js` para justificar que los puntos se cuentan y no
se guardan. Dos personas llegando por su cuenta a la misma conclusión es buena
señal del diseño y pésima del proceso.

Se queda `02b`, y no solo por llegar antes: **su semana es la de la app**.
`expSemanaDe` usa `weekdayOfKey` —domingo, igual que la tira de la racha—; el
otro contaba semanas desde la época, y dos formas de contar la semana en la
misma app se notan en cuanto alguien compara.

**Y no era solo duplicación: era un fallo de arranque.** Los dos declaraban
`const EXP_PUNTOS` y `const EXP_RAMPA` en el ámbito global. Dos `const` con el
mismo nombre en el mismo ámbito es un SyntaxError, así que con los dos cargados
**la app entera dejaba de arrancar**. La regla que sale de aquí: antes de crear
un archivo de motor, buscar si ya existe uno.

**También había dos tarjetas de expedición en el Resumen.** Se queda la de la
otra sesión, que es mejor —lleva la insignia dentro y va al lado de «Niveles»,
que son primos—. Lo único que se le añade es el destino: Ajustes → Apariencia,
que no existía cuando ellos la escribieron y ahora sí. La colección, que sería
el destino ideal, sigue sin existir y no se inventa.

**Un peldaño no puede tener dos verdades.** La escalera de `02b` decía «un
ambiente nuevo en el nivel 8» mientras el catálogo abría Adobe en el 7. Su
propio comentario ya lo preveía —«los ambientes de verdad los define el
catálogo cuando exista»—, así que la escalera se arma al vuelo juntando sus
rangos y celebraciones con los ambientes del catálogo. Al vuelo y no en la
constante porque `02b` carga **antes** que el catálogo.

Y con eso los ambientes dejan de estar apagados: `APARIENCIA_PUBLICA` pasa a
`true` y la pantalla de Apariencia es de todos. Las dos puertas de un ambiente,
en este orden: primero el **nivel**, que es lo que se gana, y después el
**plan**, que es lo que se paga. A quien todavía no llega al nivel no se le
ofrece pagar, se le dice cuánto le falta — cobrar por saltarse la escalera es
justo lo que rompería la escalera.

**«Apariencia» pasa a llamarse «Mi apariencia»**, que es como se llaman las
otras cuatro entradas de Ajustes: Mi perfil, Mi plan, Mis módulos, Mi
almacenamiento. Los nombres de ese índice dicen de quién es la cosa, no de qué
va el panel, y esta era la única que se había quedado fuera de la familia.

**Y las dos pantallas dejan de discutir.** «Mi expedición» cuenta el recorrido
—tu nivel, los cinco rangos, de dónde salen tus puntos—; «Mi apariencia» es
donde se elige lo que llevas puesto. Lo decidió Eduardo, y lo que sobraba era
tener dos respuestas a la misma pregunta. De ahí salen dos hilos que se atan:
la tarjeta del Resumen deja de llevar a Ajustes y lleva a «Mi expedición», que
es el destino que su propio comentario pedía cuando esa pantalla todavía no
existía —la tarjeta habla de tu nivel—; y «Mi expedición» gana el único enlace
a «Mi apariencia», para no tener que buscar dónde se recoge lo que se acaba de
ganar.

**Y el número, que llegaba repetido.** Esta entrada nació siendo 0.7.44 al
mismo tiempo que la de abajo, en dos sesiones que no se veían: dos árboles
distintos con el mismo `VERSION` y el mismo `CACHE`. Con el `sw.js` de 0.7.38
eso no es un detalle de contabilidad — el nombre de la caché es el ÚNICO
canal por el que una versión entra en un dispositivo, y dos versiones con el
mismo nombre significan que la segunda no llega nunca. Se corrige subiendo
esta a 0.7.45; la de abajo se queda como salió a la calle.

### 0.7.44 · 30 ago 2026
**Mi expedición**, la pantalla del recorrido. Se llega tocando la fila de la
cuenta —el menú del engrane y la ficha de «Mi perfil»—, que es donde vive la
insignia: donde está tu insignia, se toca tu insignia.

Enseña tres cosas: tu nivel con su rango y lo que falta para el siguiente, los
**cinco rangos** con el tuyo marcado y el nivel de los que vienen, y **de dónde
salen tus puntos** —de mayor a menor, que es leer tu propio recorrido—.

**Es un inventario, no una vitrina.** La diferencia importa y es lo que hace
que tenga sentido sin nadie más mirando: lo que guarda no son medallas, son
cosas que se usan. Los ambientes entrarán aquí el día que existan, y esa es la
pantalla donde se elegirá cuál llevas puesto.

**La fila de la cuenta deja de llevar a «Mi perfil»** y lleva aquí. No se
pierde nada: «Mi perfil» tiene su propio botón tres renglones más abajo, que es
justo lo que hace que este cambio salga gratis.

**Y «Mi exigencia» deja de ser sección: se muda dentro de «Mi perfil».** Tenía
sección propia desde 0.7.39.4 y sobraba — quien viene a cambiarla viene a
cambiar algo suyo, y ahí es donde están las otras cosas suyas. El índice de
Ajustes vuelve a tener cuatro entradas.

**Un fallo mío de 0.7.43, corregido antes de que se viera en la calle.** La
tarjeta del Resumen anunciaba «Destello propio al cumplir una misión» para el
nivel 3 y un ambiente para el 2, y **ninguna de las dos cosas existe todavía**.
Es exactamente la deuda que costó quitar la fila de «Todas las apariencias» de
la tabla de planes: prometer lo que la app no tiene. Ahora cada peldaño de la
escalera lleva `listo`, y solo se anuncia lo que ya se puede cumplir — hoy, los
cinco rangos. La escalera entera sigue escrita en el código porque es el plan y
ahí es donde se conserva; el día que un ambiente esté puesto se le pone una
palabra y aparece.

### 0.7.43 · 30 ago 2026
**La tarjeta de expedición en el Resumen.** Una más del tablero, con las mismas
reglas que las otras siete: se mueve, se quita y se puede volver a poner.

Lleva tres cosas y en este orden: la insignia con el número del nivel, los
puntos que faltan para el siguiente, y —lo único que la hace útil— **el próximo
desbloqueo con lo que falta escrito al lado**. Un premio sorpresa no mueve a
nadie; uno que se ve venir, sí. Los de Pro salen igual, con su etiqueta: a la
vista y deseables, nunca escondidos.

**No lleva `onclick`.** El sitio al que debe llevar es la colección, que
todavía no existe, y antes de inventarle un destino se queda sin ninguno — con
`cursor: default`, para que no finja ser un botón.

Dada de alta donde había que darla: el registro, el suelo de altura, el orden
de fábrica y **los doce acomodos** —tres por cada forma de ventana, aunque los
del teléfono solo llevan orden porque en una columna no hay anchos que repartir—.
Se hizo con un guion a propósito: a mano se olvida uno, y ese fallo no se ve
hasta que alguien aplica justo ese acomodo y su tarjeta se va al fondo.

**Y un fallo cazado midiendo, que no venía de esta tanda pero lo destapó.**
Una tarjeta sin sitio guardado —cualquiera que se añada a la app después de que
alguien haya acomodado su tablero— caía en la esquina de arriba y empujaba
todo lo demás hacia abajo, justo lo que promete no hacer el comentario de
`dashLayout`: «nadie ve su tablero cambiar al actualizar». Ahora se coloca en
la primera fila libre por debajo de lo que ya tiene sitio.

El primer intento de eso fue peor y también se midió: con un centinela de
`f: 9999`, el buscador de hueco encontraba esa fila libre y dejaba la tarjeta
**en la fila 9999 de la cuadrícula**, con 800.000 px de vacío detrás que sí se
podían recorrer. La cuenta buena es el fondo de verdad: `fila + alto` de la
tarjeta más baja. Comprobado sobre un tablero ya acomodado: la nueva cae en la
fila 17, ninguna de las otras se mueve, y el tablero mide 1.576 px.

### 0.7.42 · 30 ago 2026
**El nivel ya se ve.** La insignia del rango aparece en la fila de la cuenta
—en el menú del engrane y en la ficha de «Mi perfil»— con el aro de lo que
llevas del nivel alrededor. Es lo primero que se ve del motor de 0.7.41.

**Es su propio círculo y no cuelga del avatar**, y eso lo decidió Eduardo con
el argumento que lo cierra: el perímetro de la cara tiene que quedar libre para
lo cosmético —hoy lo ocupa el anillo lila de Fundador, mañana un marco que
alguien compre— así que el aro que informa rodea la insignia. **Cada aro
pertenece a su propio objeto** y así no vuelven a chocar. La fila queda con dos
círculos y tres renglones en medio: a la izquierda quién eres, a la derecha por
dónde vas.

Y de paso resuelve el tamaño, que fue lo que lo decidió del todo: colgando del
avatar la insignia solo puede medir 20 px, y el aro deja el dibujo en **11** —
por debajo de los 13 que es el suelo de la iconografía de la app, donde las
tres piezas de un rango empiezan a juntarse—. Como círculo propio mide 30 y el
dibujo respira a 18. Se comparó a tamaño real:
`https://claude.ai/code/artifact/011961aa-54a5-4e6c-8926-17d92d57e70d`

El avatar del menú sube de 38 a 48 para equilibrar la pareja, que es la
proporción que él eligió mirando las dos familias juntas.

Detalles que están así a propósito: **antes del nivel 1 no se dibuja nada** —un
aro vacío se lee como algo roto—, el aro engorda de 2 a 3 píxeles a partir de
40 px de diámetro porque a ese tamaño uno de 2 desaparece, y `.perfil-quien`
estrena `flex: 1` para que la insignia se vaya al otro extremo en vez de
pegarse al correo.

Medido en las dos pantallas y en los dos anchos: insignia de 30 con dibujo de
18, a 12-14 px del borde y a 11-13 del texto, sin desbordes; en un teléfono de
390 px con un correo que ocupa dos renglones sigue en su sitio.

### 0.7.41 · 30 ago 2026
**El motor del nivel de expedición**, que es el nivel de la CUENTA. Todavía no
se ve por ningún lado: es a propósito, primero lo que no se ve. Archivo nuevo,
`js/02b-expedicion.js`, dado de alta en `index.html` y en `ASSETS`.

**La decisión que lo sostiene: los puntos no se guardan, se cuentan.** No hay
ningún contador en `state` y no debe haberlo. El motivo ya estaba escrito en
`js/10-fusion.js` y vale igual aquí —«el XP no se suma a mano: se recalcula
contando los movimientos»—: un contador se rompe al fusionar dos dispositivos, y
este número decide qué tienes desbloqueado. Tres cosas salen gratis: **es
retroactivo** (el día que se encienda, cada cuenta ya tiene su nivel, sacado de
meses de datos que ya existen), la sincronía no lo puede inflar ni perder, y no
hay dos verdades que puedan desalinearse.

**Los dos primeros días de cada semana valen 40 puntos; los siguientes, 5.** No
es un adorno: con un valor fijo por día, quien entra dos veces por semana
tardaba **4,4 años** en llegar al último rango y quien entra cinco tardaba 1,7.
Así son 2,3 contra 1,3. Y deja de tener sentido abrir la app diez segundos para
no perder el punto del día. La semana empieza en domingo, igual que la tira de
la racha: dos formas de contar la semana en la misma app se notan en cuanto
alguien compara.

**El nivel de una habilidad cuenta el MÁS ALTO que tuvo, no el de ahora.** El
decaimiento no quita el punto: lo aprendido pasó, y para castigar el abandono
ya está la propia habilidad, que baja. Se reconstruye del historial, que es
donde está todo.

Sin tope, con cada nivel 30 puntos más caro que el anterior y los tres primeros
en rampa (15, 35, 60) para que la primera tarde tenga premio. Todo calibrado
simulando ocho años de uso día por día con tres perfiles, no a ojo.

**Cinco rangos**, que son la cara del nivel y no una colección de trofeos:
Nodo, Enlace, Rama, Trama y Red, en `ICONS`. Ninguno lleva candado — si el
rango es la cara del nivel y el nivel sube para todos, ponerle candado sería
topar el número por la puerta de atrás. **Se topan los premios, nunca el
número.**

Probado con ocho comprobaciones de lógica sobre datos hechos a mano: cinco días
en la misma semana dan 95, el corte de semana cae en domingo, una habilidad que
subió a 900 XP y decayó a 100 sigue contando su nivel 4, y el acumulado hasta
el nivel 10 da 1 475 — el mismo número que la simulación en Python, que es lo
que confirma que el código y la calibración dicen lo mismo.

El número salta a `0.7.41` porque la rama de ambientes tiene apartada la
`0.7.40`, y dos tandas con el mismo `CACHE` dejan a medio mundo con la copia
vieja.

### 0.7.39.4 · 30 ago 2026
La exigencia deja de perderse. Es una sección de Ajustes —**Mi exigencia**— y
por primera vez se puede ver cuál tienes puesta, cambiarla y aplicarla a lo que
ya existe.

**El fallo, que lo cazó Eduardo:** la pregunta 2 del asistente sí hacía algo
—convertía tu respuesta en los `graceDays` y el `decayPerDay` de cada habilidad
que se creaba en ese momento— pero solo una vez. Después desaparecía. Toda
habilidad nueva nacía con 7 y 10 elijas lo que elijas, porque ese par estaba
escrito a mano en el formulario, y había **tres puertas** que ni siquiera
preguntaban: «Empezar de cero», «＋ Crear habilidad» y «Crear una a mano».
Encima no se veía en ningún lado: la única forma de saber qué elegiste era
abrir una habilidad y leer sus dos campos numéricos. O sea que no era una
preferencia tuya, eran datos sueltos por habilidad sin valor por defecto.

**Ahora hay un solo sitio de donde salen los números:** `EXIGENCIAS` en
`js/01-base.js`, con los tres pares que ya usaba el asistente. De ahí beben el
asistente, el formulario y el catálogo. `state.settings.exigencia` guarda la
elección y `exigenciaActual()` la lee tolerando un valor corrupto o de una
versión más nueva, igual que hace `monedaActual()` con la moneda.

**La regla que separa las dos cosas, y conviene no borrarla:** cambiar el
ajuste **no toca ni una habilidad**. Es el valor con el que NACEN las nuevas,
igual que cambiar de moneda no convierte los importes ya escritos. Tocar lo que
ya existe se pide aparte, con un botón que dice cuántas van a cambiar — porque
ahí sí se pisan los números que alguien pudo haber afinado en una habilidad
concreta. Las blindadas no se cuentan ni se tocan: no pierden XP nunca, así que
sus dos números no significan nada.

Y la fila del índice dice cuál tienes puesta —«Tranquilo · 14 días de gracia»—
por la misma razón que la del plan: la queja que trajo todo esto era que no se
veía, y entrar no puede ser la única forma de enterarse.

El número va en el cuarto tramo y no en el tercero por una razón de fuera: la
rama de ambientes ya tiene apartada la `0.7.40`, y dos tandas con el mismo
número dejan a medio mundo con la copia vieja.

### 0.7.39.3 · 30 ago 2026
Dos retoques en las dos primeras pantallas que ve alguien que llega: el cartel
vacío del Resumen deja de ofrecer tres caminos iguales, y las áreas del
asistente enseñan lo que traen dentro.

**«Empezar de cero» baja a enlace.** Eran tres botones del mismo peso en la
pantalla más vacía de la app, y el tercero es justo el que se salta lo único
que ahí enseña algo. No se quita —hay quien no quiere asistentes, y quitarlo
obligaría a pasar por un asistente que crea hasta doce habilidades a quien
venía por un hábito— pero pasa a pesar como lo que es: una salida, no una
opción a la par.

Eso obliga a recalcular el hueco que `.empty .stack` reserva en escritorio,
que no es «tres botones» sino **el cartel más alto de las cinco pantallas**:
existe para que la burbuja caiga al mismo píxel en Resumen, Misiones,
Habilidades, Talentos y Proyectos. El Resumen sigue siendo el más alto, ahora
con 46 + 48 + 20 + 20 = 134 en vez de 162, y el enlace va **dentro** del
`stack` justo para entrar en esa cuenta. Medido: la burbuja cae a 272 px en
las cinco.

El enlace va en `--muted` y no en `--faint`, que sería el tono natural de lo
secundario: sobre el fondo de la página `--faint` da 3,34 sobre 1 de noche y
3,97 de día, las dos por debajo del 4,5 que pide un texto normal. Lo que lo
baja de rango es que mide 13 px, va subrayado y está debajo de dos botones.

**Las áreas pasan a tarjetas horizontales, y con eso dejan de ser una
apuesta a ciegas.** Cada área ya sabía qué tres habilidades iba a crear —lo
dice `ONBOARD_AREAS` desde siempre— y esa lista no se veía por ningún lado:
elegir «Salud y cuerpo» y encontrarse tres líneas nuevas es una sorpresa, y
leer «Ejercicio · Correr · Yoga» antes de tocarla es una decisión. La tarjeta
ancha existe para que quepa esa línea; que además se vea mejor es la
consecuencia, no el motivo.

El icono va en una teja rellena del color del área, y encima **tinta oscura**
(`--sobre-macizo`), que es oscura en los dos modos porque los ocho tonos del
usuario son claros en los dos. Con `--oc-l` —el tono de escribir— el dibujo
se perdía dentro de su propio color. Las columnas salen de `auto-fit` con un
mínimo de 250 px: una por fila en el teléfono y dos desde 540, sin declarar el
corte a mano.

### 0.7.39.2 · 30 ago 2026
Dos retoques de la tanda anterior: los carteles de bienvenida suben un poco y
el bicho de reportar fallos deja de deslizarse al aparecer.

**Los carteles, 24 px más arriba.** Cuadraban bien y aun así se leían hundidos,
y la razón es que el hueco donde se centran arranca 111 px por debajo del
borde, bajo el título de la pantalla: centrarse ahí deja el bloque más abajo
que el centro de lo que se ve. Es justo para lo que existe el centrado
óptico. Con 48 px más de relleno al pie el contenido sube la mitad, y el
título pasa del 43 % al 40 % del alto de la ventana. En una ventana tan baja
que el cartel ya no quepa esto no lo sube: ahí el centrado no actúa y los 48
px solo son aire al final.

**Y el bicho ya no se desliza.**

Con la barra plegada, el botón entraba con un `scale(0.84)` que crecía hasta 1.
Ese gesto se copió del isotipo de arriba cuando el bicho era un icono suelto de
17 px, y ahí no se notaba. Desde que tiene aro lo que crece es un disco de 32,
y esos cinco píxeles de diámetro se leen como un desliz justo cuando el ojo
acaba de llegar ahí. Ahora el disco se queda quieto y se limita a aparecer; el
número de versión, que no lleva caja, conserva su encogido, así que las dos
piezas siguen fundiéndose una en otra.

Medido muestreando la posición cada 16 ms durante todo el paso del ratón: la
caja no se mueve ni un píxel —**un solo valor** de X, de Y y de ancho en las 64
muestras— y su centro coincide exactamente con el de la fila. Antes de esto la
sospecha era una traslación; el `transform-origin` de las dos piezas está en su
propio centro, así que trasladar no podía, y lo que se veía era el tamaño.

### 0.7.40 · 30 ago 2026
El motor de las apariencias y su pantalla, apagados. Norata ya sabe ponerse
otra piel y ya tiene dónde elegirla; nadie la ve todavía.

Es la primera pieza de lo que estaba diseñado y medido en `apariencias/` sin
una sola línea de código: siete ambientes con sus tonos, y la máquina que los
enciende. **Se sube apagado**, detrás de `?apariencia=`, como se probaron los
tonos del modo claro en 0.7.3.1.

Para verlo: `?apariencia=musgo` —o `tinta`, `adobe`, `duna`, `escarcha`,
`marea`— y `?apariencia=casa` para volver. Vive en `sessionStorage`, así que
con la pestaña cerrada desaparece y no se queda pegado como un ajuste. La
pestaña lleva un rótulo fijo recordando que está en modo prueba.

### Un atributo, y no una clase

`<html data-apariencia="musgo">`. Un ambiente y un mundo son EXCLUYENTES —un
mundo declara sus propios colores, así que un ambiente por debajo no se
vería—, y con un atributo el modelo se hace cumplir solo: no puede llevar dos
valores a la vez. El modo claro sigue siendo la clase `claro` y es un eje
aparte: cada ambiente tiene sus dos caras.

### Lo que cambió con la apariencia de casa puesta: nada

Medido, que es lo que vale. La foto de los estilos calculados de las siete
pantallas en los dos modos, antes y después: **25 846 elementos idénticos, cero
huérfanos, y exactamente dos propiedades movidas: el ancho del número de
versión en Ajustes**, que pasó de `0.7.39.1` a `0.7.40` y es más corto.

El resto de lo que el diff señalaba resultó ser contabilidad y no pintura: el
arnés numera cada elemento por su sitio entre los hermanos, así que meter un
`<script>` en el cuerpo y una `<section>` en Ajustes corre de índice a todos
los que van detrás. Comparados contra su número nuevo salen idénticos.

**Y ahí hubo una trampa que merece quedar escrita**, porque la primera versión
de esa comparación decía que 274 propiedades habían cambiado. Emparejaba así:
«usa la clave vieja, y si no existe, prueba la corrida». El problema es que la
clave vieja **sí existe** en la foto nueva — apuntando a otra sección—, así
que nunca llegaba a probar el desplazamiento y comparaba «Almacenamiento»
contra «Administración». Donde algo se corre de sitio hay que usar la clave
corrida SIEMPRE, no como respaldo.

El control también se corrió, porque una prueba que no falla nunca no prueba
nada: dos fotos del mismo código salen idénticas.

### El fallo que salió al medir el modo claro

Escarcha se quedaba **de noche en modo claro**: fondo oscuro con el texto
oscuro encima. Y no era suyo, era del selector.

`html[data-apariencia="x"]` y `html.claro` tienen la **misma especificidad**
—un tipo y un selector simple cada uno—, así que decide el orden de los
archivos, y `ambientes.css` se carga después de `estilos.css`. Los tonos de
noche del ambiente le ganaban a los de día de la casa. Solo se veía en
Escarcha porque es el único cuyo bloque de día no redeclara los neutros: de
día solo mueve el acento y hereda el resto. Los otros seis lo tapaban
escribiendo sus propios fondos.

Se arregla con `html:not(.claro)[data-apariencia="x"]` en el bloque de noche.
Así ese bloque deja de existir de día y la casa vuelve a mandar, que es lo que
el archivo prometía desde su primera línea: **un ambiente a medias cae en los
colores de la casa y no en el vacío.**

### `--tipo-titulo-escala`, que no existía

Una cara de titular puede ser un 29% más ancha que Outfit —Consola lo es—, y
en una pantalla de 320 px la cabecera solo deja 266 px para «Árbol de
talentos», que en Outfit ocupa 236,5. Sin una escala declarable, una
apariencia con letra ancha desborda el titular y no hay forma de rescatarla
sin tocar reglas de la app — que es justo lo que una apariencia no puede
hacer. La casa se queda en 1, así que hoy no mueve nada.

### La pantalla, en Ajustes

Una sección nueva, **Apariencia**, entre «Mis módulos» y «Mi almacenamiento».
Dentro de Ajustes y no en una pantalla nueva ni en una pestaña de la barra:
una tienda con su propio botón abajo es un mostrador en la recámara. Y la app
ya tenía el sitio natural — el interruptor de sol y luna vive en el índice de
Ajustes, y elegir ambiente es la misma familia de decisión.

**El sol y la luna no se movieron.** Están dos centímetros más arriba en la
misma pantalla, y sacarlos de su sitio para hacerle hueco a esto sería
cobrarle el cambio a quien no viene a comprar.

**Cada muestra es la app en pequeño** —fondo, tarjeta y acento— y no un
círculo de color: un ambiente cambia tres cosas y un círculo enseña una. Los
tonos de las muestras se generan de los mismos datos que los ambientes de
verdad, así que no pueden discrepar el día que cambie uno.

**Los que no tienes se ven enteros y apagados, con su nivel escrito al lado.**
No tapados y no en gris: enseñar lo que se puede tener es la mitad de la razón
para quererlo, y el nivel al lado es lo que convierte «no lo tienes» en «lo
tendrás». Los de Pro dicen con qué plan vienen, y tocarlos contesta en vez de
no hacer nada — un botón que no responde parece roto.

### Lo que este archivo NO hace

Ningún ambiente se puede desbloquear: el **nivel de expedición** no existe,
así que un ambiente que se desbloquea no sabe cuándo se desbloqueó. Por eso la
sección entera va detrás de `?apariencia=` y no es de todos todavía — enseñar
cinco premios que nadie puede ganarse los regala antes de que la escalera
exista. La puerta está escrita en `AMBIENTES` con el nivel de cada uno, y el
día que haya cifra se cambia `APARIENCIA_PUBLICA` a `true` y ya está.

Tampoco hay **mundos** en la pantalla, y es a propósito: todavía no existe
ninguno construido, y una lista de quince cosas que no se pueden encender es
justo lo que la Tanda 1 está para quitar.

Y los **mundos** no van en `ASSETS` y no deben ir: esa es la lista de la
instalación, y meterlos le haría bajar más de un mega a quien no va a encender
ninguno. `ambientes.css` sí va —seis kilobytes entre los siete—, porque
cualquiera puede desbloquear uno.

### 0.7.39.1 · 30 ago 2026
La fecha de debajo de Ajustes dice el día que salió.

Decía 29 de agosto, que es el día en que se empezó la tanda; salió el 30. La
fecha está ahí para contestar «¿esto que estoy viendo es lo último?», y para eso
sirve la de publicación, no la del primer archivo tocado.

**Y por eso lleva número propio en vez de ser una corrección callada.** Cambiar
un rótulo es cambiar `js/01-base.js`, que está en la lista de la instalación, y
desde 0.7.38 el único camino por el que una versión llega a un dispositivo es que
cambie el `CACHE` de `sw.js`. Sin subir el número, quien ya tuviera 0.7.39
instalada se quedaría con «29 ago» para siempre y quien la instalara después
vería «30 ago»: la misma versión diciendo dos cosas distintas. La entrada de
arriba también pasa a decir 30.

### 0.7.39 · 30 ago 2026
La app aprende qué forma tiene la ventana, los cinco carteles de bienvenida
dejan de bailar, el bicho de reportar fallos se ve igual con la barra plegada
que desplegada, y la tarjeta de la racha reparte su sitio donde toca.

### Los cinco carteles, a la misma altura

Al pasar de Resumen a Habilidades la burbuja daba un salto de **68 px** —de
311 a 379 en una ventana de 957— y se nota, porque el ojo no se ancla en el
centro del cartel, que sí coincidía, sino en la burbuja y el título. Dos
causas, las dos medidas:

- **Lo que cuelga debajo mueve la cabeza.** Resumen ofrece tres botones,
  Misiones y Habilidades dos, Talentos y Proyectos uno; y el párrafo tiene
  tres renglones en cuatro pantallas y dos en Habilidades. Centrando el
  bloque entero, cuanto más cuelga más arriba empieza. Ahora el cartel más
  alto marca el sitio y los otros cuatro le reservan el mismo hueco: la
  burbuja cae al mismo píxel en las cinco y lo que sobra queda al pie, sobre
  fondo vacío, donde nadie lo mide.
- **Habilidades empezaba 28 px más abajo que las demás.** Sin habilidades no
  hay nada que reordenar ni que filtrar, pero las dos filas vacías seguían
  ocupando: 10 px de margen la de herramientas y 18 de relleno la de
  categorías. Ahora desaparecen cuando están vacías, igual que ya hacía la
  línea de la pista.

El resultado es que **suben**, que es lo que pedía el encargo: el título queda
en el 43 % del alto de la ventana en vez de entre el 44 y el 53 % según la
pantalla. Medido en 1867×957, 1366×657, 1024×700, 1024×1300 y 1366×480, en los
dos modos: **salto de 0 px** en todas. En el teléfono no se toca nada —ahí el
cartel no se centra en ningún hueco, lo empuja el contenido—.

### El bicho enseña su círculo también con la barra plegada

Desplegada, «Reportar un fallo» es un círculo con borde: se ve que se puede
pulsar. Plegada, una regla le quitaba el fondo y el borde a propósito —el
argumento era que ahí la bolita ES la fila entera y un círculo dentro de otra
caja se leería como un botón dentro de otro— y el bicho quedaba flotando
sobre el fondo, con pinta de dibujo y no de botón. La misma cosa no puede
verse de dos maneras según cómo tengas la barra.

Ahora lleva su círculo en los dos estados: 32 × 32 centrados en la fila, con
el mismo fondo y el mismo aro, y el aro se enciende en luciérnaga con el
icono al pasar el ratón (plegada quien recibe el ratón es la fila, así que el
aro se quedaba gris mientras el bicho ya era amarillo). La fila plegada pasa
de 34 a 40 px de alto para que al círculo le quede aire en vez de rozar los
bordes. El gesto no cambia: el número de versión y el bicho siguen ocupando
la misma caja y fundiéndose uno en otro.

### La forma de la ventana

Hasta ahora solo había dos: teléfono por debajo de 900 px y escritorio por
encima. Entre las dos caben todas las laptops y todas las tabletas, y ahí es
donde estaban los fallos — ninguno se veía en un monitor, que es donde se
prueba siempre.

**Tres cosas se salían de la pantalla, y una se comía el calendario.**

- **El encabezado de las cuatro secciones se cortaba** entre 900 y 1300 px de
  ventana. Se puso en una fila a los 900, pero el ancho que decide no es el de
  la ventana sino el que queda después de la barra lateral: en una tableta
  apaisada de 1024 quedan 644 y la fila pide 922. No se partía en dos, se
  cortaba, y el recuadro del foco y el botón «Ver el informe» desaparecían en
  Misiones, Habilidades, Talentos y Proyectos a la vez. Ahora envuelve: cuando
  no caben los cuatro bloques, los dos últimos bajan a un segundo renglón.
- **Las tres fichas empujaban la página de lado** entre 900 y 917 px. La ficha
  mide 360 px fijos, así que a la columna de al lado le quedaban 186 para una
  rejilla de datos que no baja de 252. La ficha en dos columnas ahora empieza a
  los 1000, que es donde de verdad caben las dos.
- **La tarjeta de la racha perdía cinco días de calendario en toda tableta.**
  Su alto salía de una tabla —«una columna, cinco filas»— escrita dando por
  hecho que una columna son unos 470 px. En un iPad son 333: la tarjeta cae por
  debajo del umbral de su propio `@container`, se apila y pide 518 px. Recibía
  376. Ahora el alto se decide midiendo el ancho de verdad contra el mismo 430
  que usa el CSS.
- **El Resumen vacío se quedaba metido en una fila de 56 px** y se salía por
  abajo: ocupaba 429 y decía medir 155.

La tableta en VERTICAL, por debajo de 900 px, se queda con el diseño del
teléfono, y eso no cambia: de 768 px no se puede sacar una barra lateral de
246 sin dejar menos sitio que en un teléfono. Se probó ensancharle la columna
de 560 a 700 px y se descartó por medida: el Resumen bajaba 21 px de alto,
Habilidades y Misiones ni uno, y la racha se veía idéntica. Lo único que
crecía era el largo del renglón.

**Y el Resumen tiene acomodos para cada forma.** Los tres de siempre están
escritos con las alturas de un monitor, y en una laptop de 1366 × 657 salían
2,6 pantallas de tablero —3,3 con «Panorama»— y con tarjetas cortadas. Ahora hay tres listas: la de
siempre para ventana alta, una de **laptop** —columnas anchas y poco alto— y
una de **tableta** —columnas de menos de 430 px, donde la racha solo se ve
entera a lo ancho—. Los tres nombres se repiten a propósito: elegir «Mirador»
tiene que significar lo mismo en las tres pantallas; lo que no puede ser igual
son las alturas con las que se consigue. La forma se guarda junto al acomodo,
para que el botón encendido no señale un reparto que ya no está.

**Y «encajar en pantalla» dejó de recortar.** Su suelo era una tabla fija, y en
una ventana baja eso no encogía: destrozaba —«Misiones de hoy» se quedaba con
283 px de lista cortada a cambio de una pantalla que no se ganaba igual—. Ahora
el suelo es lo que la tarjeta MIDE que necesita, así que quita el aire que
sobra y se para donde empezaría a esconder algo. En un monitor de 1920 × 950
el acomodo «Columnas» cabe ahora entero en una pantalla —0,94— y ninguno de
los tres corta nada.

Medido en trece proporciones —900×620, 1024×700, 1180×720, 1280×620, 1366×657,
1440×790, 1512×860, 1920×950, 2560×1300, 768×1024, 820×1100, 390×844 y
360×640— por once pantallas cada una, en modo oscuro y en modo claro, y
aplicando los tres acomodos en cada una: cero desbordes de lado y cero
tarjetas cortadas. También
con el perfil vacío, con la ventana a 480 px de alto y con nombres de cien
letras.

Quedaba uno fuera, y no era de proporciones: **el rótulo de una caja del árbol
de Talentos se salía por los lados con un nombre largo**, igual en todos los
tamaños. Vive en el lienzo, y se arregla más abajo.

### La racha reparte su sitio donde toca

En una tarjeta ancha siempre sobra espacio, y lo que decide si se ve bien no es
cuánto sobra sino DÓNDE cae. Caía en el peor sitio posible. Medido en la tarjeta
de tres columnas, 1710 px de ancho:

| | antes | ahora |
| --- | --- | --- |
| margen izquierdo | 18 | 344 |
| hueco entre el número y «Próximo hito» | **460** | **72** |
| junta entre «Próximo hito» y el calendario | **28** | **191** |

Estaba justo del revés. La columna del número era flexible y medía mil píxeles
con ciento treinta y cinco de contenido flotando en medio, así que el hueco
quedaba ENTRE dos bloques —que se lee como algo roto— mientras la columna de
texto se pegaba a la rejilla del calendario. El mismo hueco en el borde se lee
como margen, que es lo que es.

Las juntas dejan de ser un `gap` igual para todas y pasan a ser columnas propias
de una rejilla, con tres reglas:

1. **Cada bloque se apoya en el siguiente.** El número ya no flota en mitad de
   su columna: se va al final de ella y toca la junta corta. Conserva su
   alineación de siempre —todo centrado entre sí—; lo único que cambia es dónde
   se apoya el grupo.
2. **La junta contra el calendario es la ancha.** Una rejilla densa y una
   columna de texto piden más aire entre sí que dos bloques de texto, o el texto
   se lee como el pie de la rejilla. Y ahí cae la luna del dibujo, que hasta
   ahora quedaba tapada por la cabecera del mes.
3. **Margen de fuera > junta ancha > junta corta.** Es el orden de cualquier
   página impresa.

Y el número crece de 34 a 46 px cuando hay sitio: un bloque pequeño rodeado de
espacio se lee como un hueco por mucho que se le deslice. Lo que no ocupa su
sitio no se arregla moviéndolo, se arregla escalándolo.

**Dos trampas por el camino, las dos medidas.** La primera: en el marcado la
tercera columna va DESPUÉS del calendario, así que el colocador automático de la
rejilla llegaba a ella con el cursor pasado el último hueco de la fila y la
mandaba a una segunda fila — 87 px desbordados por abajo. Se arregla escribiendo
la fila, no reordenando el marcado, que en los otros dos acomodos es el bueno.
La segunda: los dos huecos crecen con la tarjeta, y en un monitor de 2560 salían
596 px de sangría y 415 de junta, tres piezas que ya no se hablan. Hay tope, y
pasado el tope lo que sobra se reparte por los dos bordes.

**Y un umbral que estaba escrito dos veces.** El JavaScript decidía si había
tercera columna contando columnas del tablero y el CSS repartía el sitio
contando píxeles. No son lo mismo: una racha de DOS columnas en pantalla grande
mide 1510 px, o sea que se repartía como si hubiera tres bloques y solo había
dos. De ahí medio metro de hueco. Ahora la tercera columna se escribe siempre y
la enciende el ancho real, con un único umbral.

Medido de 300 a 2400 px de tarjeta, en los tres anchos del tablero, en teléfono,
en los dos modos y con la frase corta y la larga: sin desbordes, sin segunda
fila, y el alto sigue sin poder arrastrarse.

### Un rótulo se mide, no se cuenta

Es el que quedaba fuera en la lista de arriba. **El nombre de una caja del ático
se salía por los lados**, y la causa era contar letras en vez de medirlas: se
permitían veinte caracteres por renglón, pero veinte caracteres miden 55 px
escritos con íes y 180 con emes. «EQUIPO FOTOGRÁFICO» son dieciocho y **119 px
dentro de una caja de 104**, colgando siete por cada lado. Con el nombre por
defecto —«3º trim. 2026»— no se notaba nunca; con uno escrito a mano, sí.

Ahora el texto se mide de verdad antes de partirlo, con un lienzo de mapa de
bits aunque el dibujo sea SVG: misma familia y mismo tamaño, y a cambio no hay
que meter nada en la página ni esperar a que se recalcule el diseño. Una palabra
más ancha que el renglón se recorta letra a letra hasta que ella y sus puntos
suspensivos caben, y se queda sola en su renglón — pegarle la palabra siguiente
detrás de unos puntos suspensivos se lee como una errata, no como un recorte.

El tamaño de letra se decide al partir y no contando renglones después: un
nombre puede caber en uno solo a 10,5 y no a 12, y preguntando «¿es una línea?»
al final se le volvía a poner el grande y se salía por la misma puerta.

Probado con seis nombres —el corto, el largo, veinte emes seguidas, una palabra
impronunciable de una pieza—: los seis caben, y el más ancho ocupa 85 de los
104. Los rótulos de los talentos no se tocan: esos no viven dentro de ninguna
caja, y medidos uno a uno no se pisan entre ellos ni se salen del lienzo.

### 0.7.38 · 29 ago 2026
Abrir la app deja de esperar a la red.

Se hace ANTES de que existan las apariencias y a propósito: una apariencia con
carácter pesa entre 150 y 250 KB de tipografía y texturas, y con lo que había
eso se habría vuelto a bajar cada mañana. La apariencia bonita habría sido la
razón por la que la app tarda.

**Lo que pasaba.** `sw.js` pedía a la RED PRIMERO para todo menos la
tipografía, y con `no-store`, así que no pasaba ni por la caché del navegador.
Medido contando las peticiones en el servidor, con TLS puesto —el service
worker solo se registra en `https:`, así que sin eso no se estaba midiendo su
camino y la segunda visita salía falsamente rápida—:

| Al abrir | ¿manda el sw? | peticiones |
| --- | --- | --- |
| 1ª vez en la vida | no | 39 |
| la reabro ahora mismo | sí | 23 |
| a la mañana siguiente | sí | 24 |
| a la otra mañana | sí | 24 |

Nunca bajaba de ahí: **460 KB comprimidos, enteros, antes de que se viera
nada, todos los días.** La mitad de ese peso son los comentarios del código
(209 de 412 KB), y no se van a quitar: son lo que impide deshacer por error
algo que costó horas, y quitarlos pediría un paso de compilación que esta app
no tiene a propósito. Con esto, se pagan una vez en la vida en vez de cada día.

**Lo que hay ahora.** De la copia primero. En el mismo laboratorio, a 1,2 Mbps:

| | antes | ahora |
| --- | --- | --- |
| abrir un día cualquiera | 24 peticiones · 1 570 ms | **1 petición · 120 ms** |

Con el CPU frenado cuatro veces —un teléfono de gama media— la app queda
utilizable en **435 ms**, y de ahí solo 12-17 ms son JavaScript. La red era
todo el problema.

**Y no se pierde la red de seguridad.** El aviso de que hay versión nueva no
venía de re-descargar la app: viene de `sw.js`, que el navegador vuelve a pedir
en CADA navegación y sin pasar por su caché. Si cambió —y cambia siempre,
porque `CACHE` lleva el número de versión— se instala el nuevo, se baja todo
por detrás, se activa y se avisa a la app con un toast que ofrece recargar.
Probado de punta a punta: se publica una versión con alguien ya instalado, la
1ª apertura enseña la anterior, la 2ª ya es la nueva, y llega **un** aviso.

Lo único que se cede es esa primera apertura. Es exactamente el precio que
`CLAUDE.md` decía que se pagaba a conciencia, cobrado al revés.

**Tres cosas que se arreglaron por el camino, ninguna visible:**

- **`install` baja copias frescas** (`cache: "reload"` en cada una). Sin eso el
  `addAll` puede llenar la caché NUEVA con los bytes viejos que el navegador
  tuviera guardados, y entonces subir la versión no cambia nada de lo que se ve.
- **Cada worker sirve solo su propia caché.** `caches.match` a secas busca en
  todas las que haya, y mientras se instala una versión nueva conviven dos: el
  worker viejo podía servir un archivo del nuevo y otro del viejo en la misma
  carga. Una app a medias entre dos versiones es peor que una app vieja.
- **El aviso ya no salta en una instalación recién hecha.** Se miraba si había
  cachés, pero para cuando corre `activate` la de esta versión ya existe —la
  crea `install`—, así que a quien acababa de entrar se le decía que su app
  estaba anticuada.

**El susto de la publicación a medias no puede repetirse**, y es mejor que
antes: durante ese minuto no se pide nada a la red, y si el `addAll` de la
instalación pilla un 404, la instalación falla ENTERA y se sigue con la copia
buena. Fallar así es lo correcto.

**`defer` en los veinte `<script>`** (y en los seis de la puerta). Vale unos
68 ms en la primera carga y nada en las demás —ya estaban al final del
cuerpo—, pero no cuesta nada y deja de bloquear el análisis del HTML. Nada
depende de `readyState` ni de `DOMContentLoaded`, así que no cambia el orden de
nada. Comprobado con la foto de estilos: 25 480 elementos, idénticos.

**Lo que NO se hizo, y por qué.** Estaba previsto bajar tarde lo que no se ve
al abrir —el lienzo del árbol, los informes, el panel, los planes: unos 119 KB,
el 26% del arranque—. Medido después de lo de arriba, compilar y ejecutar TODO
el JavaScript cuesta 12-17 ms. Partir archivos que se pasan variables globales
entre ellos, con ese riesgo, para ganar milisegundos, sería mal negocio. Queda
apuntado por si algún día la primera carga vuelve a importar.

### ⚠️ Lo que esto endurece

Subir el número al tocar un archivo de `ASSETS` ya era obligatorio. **Ahora es
lo único que hace que una versión llegue.** Antes, olvidarlo servía una copia
vieja pero la red acababa trayendo los archivos nuevos. Ahora, si `CACHE` no
cambia, el dispositivo instalado **no vuelve a pedir nada nunca**: se queda en esa
versión para siempre. Los cuatro sitios de «Al subir la versión» dejaron de ser
una buena práctica y son el mecanismo.

### 0.7.37 · 28 ago 2026
El material de la app deja de estar escrito a mano.

Esto no se ve. Es el camino por el que van a llegar las apariencias, y se
adelanta a propósito: hacerlo con un tema encima habría sido cambiar dos cosas
a la vez y no saber cuál rompió qué.

**Lo que había.** El color estaba resuelto desde el modo claro: ninguno se
escribe suelto, todos salen de `:root`, y cambiarlos cambia la app entera. El
MATERIAL no lo estaba. En los 300 KB de `css/estilos.css` había **un solo
`url(...)`, y era la tipografía**: la app no tenía ninguna noción de
superficie. Todo era relleno plano con las esquinas redondeadas a mano —221
radios escritos uno por uno—, 142 bordes de un píxel y ni un sitio donde
agarrar nada de eso.

Con eso, una apariencia solo podía recolorear. Y un recoloreado no es una
apariencia: es la misma app pintada de otro color.

**Lo que hay ahora.** Una segunda familia de variables al lado de la de los
colores, con los valores por defecto EXACTAMENTE iguales a los que ya estaban
sueltos:

- **La forma.** Cuatro nombres para lo que era el mismo `999px`, porque son
  cuatro cosas distintas: `--r-redondo` (el aro de marcar una misión, los
  puntos), `--r-barra` (los carriles), `--r-pastilla` y `--r-boton`. Y la
  escala de las superficies, `--r-grande` a `--r-micro`. Encima, `--r-factor`:
  una apariencia forjada pone `0` y **el 79% de las esquinas de la app se
  endereza en una línea** — medido: de 114 esquinas redondas quedan 24. Los
  círculos NO pasan por el factor y siguen redondos, que era justo el motivo
  de separarlos: con un solo nombre para los cuatro, cuadrar las pastillas
  cuadraba también el círculo de marcar una misión, y eso ya no es una
  apariencia, es otra app.
- **La superficie.** `--sup-tarjeta`, `--sup-panel`, `--sup-pagina` y dos más.
  El color de un fondo y el material de ese fondo no son lo mismo y hasta hoy
  eran la misma variable: `--card` se usa también en bordes y en `color-mix`,
  donde una textura no cabe. Ahora una apariencia escribe
  `--sup-tarjeta: url(piedra.webp) center/240px, #241b14` y la textura llega a
  **100 elementos** sin tocar una regla.
- **El marco.** `--marco-tarjeta` y `--borde-tarjeta`, en las 24 reglas que son
  una tarjeta de verdad. Un borde de un píxel es lo que tiene una app de hoy;
  una pieza forjada tiene un marco con esquinas, y eso son `border-image` y un
  borde ancho debajo — las dos cosas, porque con la imagen puesta y el borde en
  un píxel no se ve nada. Con la ranura llena, **50 piezas** se enmarcan.
- **La letra.** `--tipo-titulo` y `--tipo-cifra`. Antes solo se podía cambiar
  la tipografía entera, texto corrido incluido, que es donde una display se
  vuelve ilegible. Los títulos son `h1/h2/h3`; una cifra es lo que ya llevaba
  `tabular-nums`, así que la definición no se inventó: ya estaba en el archivo.
- **El movimiento.** `--dur-corta`, `--dur-media`, `--curva` y
  `--curva-rebote`. Una app ligera sale sin inercia; una pesada frena al llegar.

**Cómo se comprobó que no se rompió nada.** Con el panel del navegador midiendo
el DOM, que es como se verifica aquí. Una foto de los estilos calculados de
**24 326 elementos** —siete pantallas, los dos modos, con el ejemplo completo
sembrado— antes y después. Dos fotos de la app sin tocar salen idénticas, y
mover una sola esquina un píxel se detecta 106 veces: la red tiene la
sensibilidad que hace falta para que un «no cambió nada» signifique algo.

Resultado: **de 24 326 elementos, cambiaron 10.** Y son a propósito.

**Los 10 que sí se movieron, que además son un fallo que llevaba ahí desde
siempre.** Dos reglas usaban `border-radius: var(--r-md)` con `--r-md` sin
declarar en ninguna parte —el hueco de una columna vacía y el contorno al
reacomodar el tablero—. Un `var(...)` sin valor ni respaldo no hereda: invalida
la declaración entera, así que esas dos esquinas llevaban en cuadrado sin que
nadie lo hubiera pedido, y nadie lo vio porque un borde punteado cuadrado no
parece un error. Al declarar la variable se enderezan.

**Lo que se queda escrito suelto, dicho para que nadie lo dé por hecho:** 63 de
los 221 radios siguen a mano. Son los sueltos de verdad —una esquina interior
de 3 px, un medio redondeo donde algo se pega a otra cosa— y las siluetas
giradas de las burbujas. Ninguno lo alcanza el factor, así que una apariencia
que los quiera tiene que ir a por ellos con sus propias reglas.

### 0.7.36.1 · 28 ago 2026
Las pantallas vacías dejan de terminar a media altura.

Las cinco —Resumen, Misiones, Habilidades, Talentos y Proyectos— ocupaban 54vh
y centraban su contenido ahí dentro, así que el bloque terminaba a media
pantalla y debajo quedaban trescientos píxeles de nada: la pantalla se leía
vacía por abajo en vez de centrada. Ahora ocupan el hueco libre de verdad
—todo el alto menos los 111 px del título y un respiro al pie— y su contenido
queda en mitad de lo que se ve. Medido a 900 y a 970 de alto: 39 píxeles de
sobra abajo en vez de 303.

De paso, la comprobación que pedía el encargo: **horizontalmente ya estaban
centradas las cinco**, con desviación cero respecto de su columna de
contenido. Lo único que estaba descuadrado era el alto.

### 0.7.36 · 28 ago 2026
La racha dice a dónde va y de qué está hecha.

**«Los últimos meses» se va, y con razón.** Eran seis renglones con los días
activos de cada mes; Eduardo los leyó y dijo que no le decían nada, y mirándolo
con esa pregunta encima la tenía: es una tabla que casi siempre son ceros o
números parecidos, no contesta nada que se pueda hacer hoy, y compararte con tu
marzo no cambia tu jueves. En su sitio van las dos cosas que sí importan de una
racha, y las dos son de ahora:

- **A dónde va.** Norata ya celebra hitos de racha —3, 7, 14, 30…— pero el
  número de la tarjeta no decía nunca cuál viene ni cuánto falta: **el premio
  existía y era invisible.** Ahora se ve el siguiente, lo recorrido desde el
  anterior y «te faltan 2 días». Sale de `HITOS_RACHA`, la misma lista que
  dispara la celebración, así que la tarjeta y el festejo no pueden decir cosas
  distintas.
- **De qué está hecha.** Casi todas las rachas largas se sostienen sobre una o
  dos cosas concretas. Ahora se nombran, con sus días: «Caminar 20 minutos ·
  18». Es lo único de esta tarjeta que sirve para decidir algo — si tu racha
  vive de una sola misión, ya sabes qué proteger. Se cuenta en **días** y no en
  veces (una misión cumplida tres veces el martes sostiene un día, no tres) y
  sobre los últimos treinta, no sobre la racha viva: con una racha de tres días
  saldrían tres empates de uno.

**El acomodo de tres columnas, reordenado:** identidad, luego lo que sostiene
la racha, y el calendario al final. El calendario es la pieza más grande y la
más densa, y en el centro partía la tarjeta en dos mitades que no se hablaban.
El orden lo pone el CSS y no el marcado, para no tener que mover la tercera
columna también en los otros dos acomodos.

**Y la identidad va centrada en su columna**, en dos y en tres. Alineada a la
izquierda se quedaba pegada a la esquina con todo el hueco a su derecha, y en
una tarjeta que es sobre todo un calendario eso se leía como un descuido.

**El fallo del tirón, arreglado de raíz.** La tarjeta tenía alto automático y
un suelo de 252 px, así que cuando se le asignaba menos hueco —mientras se
arrastra el asa de tamaño— **crecía por fuera de su hueco y se quedaba montada
encima de la de abajo**. Ahora llena su hueco exacto y lo que no cabe se
recorta, con el fundido que ya usa cualquier otra tarjeta del tablero.
Comprobado forzando un hueco de dos filas: la tarjeta se queda dentro.

### 0.7.35.1 · 28 ago 2026
El acomodo se mide en píxeles, y a esa hora te llamamos por tu nombre.

**«Una columna» no quiere decir «estrecha», y ese era el error de fondo.** El
acomodo de 0.7.35 se decidía por el número de columnas del tablero, así que la
misma etiqueta describía dos cosas muy distintas: una columna en escritorio son
unos 470 px —sitio de sobra para poner la identidad al lado del mes— y en el
teléfono son 340, donde no cabe ninguno. Resultado: una tarjeta estrecha en la
computadora se apilaba y acaparaba media pantalla de alto.

Ahora manda el ancho real de la tarjeta, con `@container`, que es exactamente
lo que hace falta aquí y no una consulta de ventana: dos tarjetas de la misma
pantalla pueden medir la mitad una que la otra.

- Por debajo de 430 px, apilada y con la casilla topada a 44 —el caso del
  teléfono—.
- A partir de 430, los dos bloques lado a lado con casillas de 30. Es lo que
  devuelve la tarjeta de una columna a **cinco filas** de alto en vez de nueve,
  que es como estaba antes de todo esto y estaba bien.
- A partir de 760, las casillas vuelven a 42.
- A partir de 1150, la tercera columna con los últimos meses.

**Y el tirón para cambiar el tamaño deja de mentir.** La racha decide su alto
por su ancho, pero el arrastre seguía dejando estirarla hacia abajo y al soltar
volvía de golpe a su sitio: el tirón funcionaba, la tarjeta no obedecía, y eso
no se lee como una regla sino como algo roto. Ahora el alto sigue al ancho
mientras se arrastra, así que lo que se ve es lo que se guarda.

**El saludo de madrugada, otra vez.** Los dos intentos fallaron por el mismo
sitio: «trasnochador» le pone género a quien lee, y «madrugada» acaba saludando
al reloj. A esa hora se usa lo único que siempre es correcto: **su nombre** —el
apodo si lo puso, y si no el primero de su nombre, que es la misma respuesta
que usan los correos y el menú de la cuenta—. Sin cuenta no hay nombre, y
entonces «buenas noches», que a las cuatro de la mañana es lo que dice
cualquiera en México.

### 0.7.35 · 28 ago 2026
La racha sabe de qué ancho es, y el alto deja de ser una decisión.

**Un acomodo por cada ancho.** La tarjeta puede ocupar una, dos o tres columnas
del tablero, y hasta ahora estiraba el mismo reparto en las tres: o el
calendario ahogado o media tarjeta de cielo vacío.

- **De una columna**, todo apilado y el calendario a lo ancho, con la casilla
  topada a 56 px —sin tope, una columna ancha lo convertía en seis filas de
  ladrillos, que es el mismo fallo que ya mordió una vez—.
- **De dos**, la identidad a la izquierda y el mes a la derecha.
- **De tres**, se abre una tercera columna con **los últimos seis meses**: un
  renglón por mes con sus días activos y su barra. Es la pregunta que sigue
  naturalmente a la racha —¿voy mejorando mes a mes?— y es lo que hace que
  agrandar la tarjeta dé algo más que aire.

El ancho llega en `data-ancho`, que escribe el propio tablero al dibujar la
pieza. Se lee del contenedor y no de la ventana a propósito: la misma pantalla
de 1700 px puede tener esta tarjeta de una columna o de tres, y una consulta de
ventana no sabe distinguirlas.

**El alto ya no se elige: sale del ancho.** Nueve filas apilada, seis en dos o
en tres columnas — medido con el peor mes posible, uno de seis semanas como
agosto de 2026. Estirarla hacia abajo solo añadía cielo vacío, que es el
problema del que venimos. Se aplica al leer y al escribir, así que un tablero
guardado con la altura vieja se corrige solo.

**Y el cuerpo va centrado en vertical.** La tarjeta mide un número entero de
filas de la rejilla, así que casi nunca cuadra al píxel con lo que lleva
dentro; pegado arriba, ese sobrante se acumulaba abajo y se leía como un
agujero. Repartido, se lee como el aire de la tarjeta: 60 px arriba y 60 abajo
en vez de 0 y 84.

- **Fuera «mejor: 5».** La gracia está en la racha que tienes viva, no en una
  que ya se rompió: al lado del número de hoy, el récord viejo solo puede hacer
  dos cosas, y las dos sobran — recordarte que ya lo hiciste mejor, o encogerse
  cuando el de hoy lo supera.
- **El calendario dice el año.** Lo preguntó Eduardo y no había ninguna razón
  para no ponerlo: sin él, un mes suelto de treinta y un días que empieza en
  jueves puede ser perfectamente el de hace tres años.
- **Y el saludo de madrugada saluda a la HORA y no a la persona.**
  «Trasnochador» le ponía género a quien lee —y una «a» detrás no lo arregla,
  lo alarga— además de sonar a reproche amable. Ahora dice **«Hola,
  madrugada»**: la hora no tiene género, y a las cuatro de la mañana, con un
  cielo estrellado de fondo, sí hay algo bonito que decir.
- Y una tarjeta guardada de tres columnas ya no llega al teléfono diciendo que
  es de tres: el ancho se topa con las columnas que hay de verdad.

### 0.7.34 · 28 ago 2026
La racha se rehace: el mes al centro, con sus fechas escritas.

La tarjeta estaba desaprovechada y se veía: media tarjeta de cielo vacío
arriba, el contenido apretado contra el borde de abajo y el mes arrinconado en
una esquina. Eduardo lo comparó con la pantalla de racha de Duolingo, que es la
referencia obvia del género, y la pregunta que salió de ahí no fue cómo
copiarla sino **qué hace bien: el mes entero es la superficie que hace volver,
no el número.** Ver el mes llenándose es lo que engancha; el número solo lo
resume.

- **El mes pasa al centro y con sus fechas escritas.** Es primo del calendario
  de los informes pero no el mismo, y la diferencia lo cambia todo: en un
  informe el calendario es un patrón que se mira de lejos y las fechas sobran;
  en la racha se mira de cerca, una casilla es un día concreto de tu semana, y
  sin el número hay que contarlas con el dedo.
- **La tarjeta se reparte en dos columnas** en cuanto hay sitio: a la izquierda
  quién eres hoy —la llama, la racha, lo que llevas de semana y de mes—, a la
  derecha el mes. Por debajo de 640 px se apilan y el calendario se lleva el
  ancho entero, que es donde peor se veía.
- **Y una frase que pide sin asustar**: «Hoy ya cuenta» cuando ya cuenta, y
  «Hoy todavía no cuenta. Cualquier registro la mantiene viva» cuando falta.
  Dice qué falta y con qué se resuelve, nunca cuánto vas a perder.

**Lo que NO se copia, y es a propósito:** ni las cápsulas de colores por
semana, ni los congeladores, ni las flechas para pasear por meses viejos, ni el
susto de «te quedan 2 días para recuperar tu racha». Un aviso en Norata informa
y da la salida; no mete prisa. Y un día sin actividad se queda en el carril, sin
cruz ni rojo: un mes marcado de fallos es un mes que no se quiere volver a
abrir.

**Se va la tira de siete días con sus palomitas.** El mes la contiene entera, y
tener las dos era decir lo mismo dos veces en la misma tarjeta —que es justo lo
que dejaba el cielo vacío arriba—. Lo que hacía falta de ella, «cómo voy esta
semana», queda dicho en una cifra y en la banda que marca la semana en curso
dentro del calendario. Sus reglas de CSS se borran también: no dibujaban nada.

**Y el fallo de fondo que lo explicaba todo.** `.scene-card` mide 252 px fijos
y pone su cuerpo en absoluto pegado abajo: nació para una escena decorativa con
un pie de dos líneas, y el cielo vacío de arriba era el dibujo. Con el mes
dentro dejó de servir —la rejilla medía 259 px en una caja de 252 y se salía
por abajo sin que nada lo dijera—. Ahora la tarjeta crece con lo que lleva
dentro, que es el mismo arreglo que ya tenía `.sec-hero`.

Medido a 1280, 375 y 320: el calendario cabe entero en los tres, casillas de
42, 40 y 32 px, y ninguna página se desborda de lado. **Quien tenga el tablero
acomodado a mano verá la tarjeta con el fundido de abajo hasta que la estire.**

### 0.7.33.2 · 28 ago 2026
La gráfica encoge y sus cifras bajan al pie.

- **Las cifras pasan de encima del dibujo a debajo.** Estuvieron arriba un rato
  y el orden se lee peor de lo que parecía sobre el papel: la caja ya tiene su
  título y su párrafo, así que tres números más antes de la gráfica eran un
  cuarto bloque de texto antes de llegar a lo que se viene a ver. Debajo
  funcionan como el pie de una foto — miras la forma, y ahí está lo que no se
  podía leer de ella. Con una raya que las separa, o se leían como parte del
  eje de abajo.
- **Y la gráfica encoge**: de 190 a 132 de alto. Había subido al añadir la
  escala y quedó demasiado aire entre la línea y el suelo — con cifras
  pequeñas era casi todo hueco. 132 la deja proporcionada sin apretar los
  números del eje.

### 0.7.33.1 · 28 ago 2026
Fundador se llama como se llama, y las dos tarjetas se alinean solas.

- **«Norata Fundador» en la tarjeta**, al lado de «Norata Pro». Un «Fundador» a
  secas se leía como otra cosa y no como el otro plan de la misma app. Fuera de
  ahí sigue siendo «Fundador», que es la regla que ya seguía `NOMBRE_PRO`.
- **El botón dice «Pasar a Plan Fundador»**, simétrico con «Pasar a Plan Pro».
  Antes decía «Pasar a ser Fundador», que es lo único de la pantalla que le
  ponía a la PERSONA una palabra con género.
- **«Piedra» pasa a «insignia»** en los tres sitios que lo decían. «Piedra» es
  como llamamos al dibujo entre nosotros; lo que reconoce quien lo ve es una
  insignia.
- **«Todo lo que Norata añada a Pro»**, sin «sin volver a pagar» detrás: la
  tarjeta ya dice dos veces que es un pago único —en la franja y en el pie—, así
  que ahí sobraba y alargaba la única viñeta que se partía en dos renglones.

**Y el nivelado se generaliza a todas las filas.** Nivelaba solo el renglón de
debajo del conmutador, y se quedó corto en cuanto los textos crecieron: con las
tarjetas estrechas «Norata Fundador» pide dos renglones donde «Norata Pro» pide
uno, y a partir de ahí el precio, el pie y todo lo demás bajan en una tarjeta y
no en la otra. Parchear cada fila cuando falla es una carrera que se pierde:
cambiar una palabra vuelve a romperlo.

`planNivelarFilas` iguala las seis filas de arriba —franja, gancho, nombre,
precio, pie y botón— después de pintar. Es lo que haría un `subgrid`, hecho a
mano porque las dos tarjetas son dos rejillas independientes. Las ventajas NO
entran: no son la misma fila, Pro tiene cuatro y Fundador tres a propósito. Y
solo actúa cuando las tarjetas están en la misma fila: apiladas, igualar
alturas no alinea nada y solo añade aire.

Medido alineado en siete anchos de tarjeta, de 182 a 332 px.

### 0.7.33 · 28 ago 2026
La flecha se pone encima, el mes entra en la racha, el informe deja de bailar,
y el panel de números empieza a decir algo.

**La gráfica de los catorce días no tenía escala.** Tres rayas sin decir qué
valían: un punto a media altura podía ser 3 personas o 300, y el único número
escrito estaba en una frase DEBAJO del dibujo — que es donde nadie busca la
escala de una gráfica. Ahora cada renglón lleva su cifra al lado (cero, la
mitad y el máximo, redondeados y sin repetidos), y el del máximo va más marcado
porque es la referencia contra la que se lee todo lo demás.

**Y encima del dibujo, las cifras que una línea no puede decir:** la media
diaria, el mejor día con su fecha, el total del periodo y **cómo va contra los
siete días anteriores**, en verde o en coral. La comparación es contra los siete
días previos y no contra la semana natural: la ventana es de catorce, así que
parte por la mitad y las dos mitades miden lo mismo — comparar «esta semana»
con «la pasada» un lunes sería comparar un día contra siete. Solo sale con las
dos mitades completas: con menos historia el porcentaje es ruido, y un número
inventado en un panel que existe para decidir es peor que un hueco.

**El cobro decía «anual» a secas.** Una palabra suelta al lado de un número no
dice si eso son personas, pesos o meses, y en la única caja de la app donde se
cuenta dinero eso no puede pasar: ahora son «Plan mensual» y «Plan anual».
Fundador se queda sin «Plan» delante a propósito — no es una suscripción, es un
pago único, y meterlo en el mismo saco lo cuenta mal. Cada barra con su color:
menta los que se renuevan y lila el fundador, el mismo lila de su anillo y su
piedra desde 0.7.15.

**Los reportes de gente salen de «Lo que se rompe» y tienen su propia caja.**
Eran dos cosas distintas en una misma lista: un volcado de JavaScript siempre
igual, y un mensaje que alguien se paró a escribir. Ahora:

- **Se agrupan por dónde dicen que pasó**, no por el texto. Lo pidió Eduardo:
  «no se pueden sumar en uno mismo si el contexto es distinto». Dos personas
  contando dos cosas distintas de la misma pantalla no son «2×» de nada — son
  dos historias, y sumarlas borra justo lo que las hace útiles. El lugar sale
  del `[Talentos]` que escribe el propio formulario; lo que no lo traiga cae en
  «Sin ubicar», que es honesto y no lo esconde.
- **Al tocar un grupo se despliega la lista** con cada mensaje entero, su día y
  su versión, sin sumar ni resumir. Se pueden abrir varios a la vez.
- **La cuenta va a la derecha del título** y dice «5 reportes», y se enciende en
  oro cuando hay algo sin ver.

Y «Lo que se rompe» pasa a llamarse **«Lo que se rompe solo»**, con su propia
cuenta de errores a la derecha: ahora que la otra caja existe, el nombre tiene
que decir cuál de las dos es.

**Una trampa que costó el panel entero:** `gruposAbiertos` ya era una función de
Talentos, y los archivos de la app comparten un único ámbito global —son
`<script>` sueltos, sin módulos—. Redeclararlo con `let` no da un aviso: parte
el archivo con «Identifier has already been declared» y se lleva por delante
todo lo que venía después. Ahora se llama `reportesAbiertos`.

**La flecha de comparación va ARRIBA de la cifra**, y lo cazó Eduardo mirando
el hero de Habilidades. Debajo, el hueco vacío que reservan las columnas sin
comparación se abría entre la cifra y su rótulo —justo donde se lee como un
agujero—. Arriba, ese mismo hueco queda contra el borde de la caja, donde pasa
por aire, y las cifras y los rótulos de las cuatro columnas se alinean solos.
Medido en los cuatro heroes: una sola altura para todas las cifras y una sola
para todos los rótulos.

**El mes entra en la tarjeta de la racha.** Enseñaba siete días y nada más, así
que el dato que le da sentido —cuántos días del mes llevas moviéndote— había
que ir a buscarlo al informe. Es el mismo calendario de «Tus días», pero
leyendo los días con actividad de verdad: práctica, misiones y talentos, que es
lo que la racha cuenta. Va más apretado y sin las iniciales de los días, que ya
están en la tira de la semana justo encima.

- La tarjeta pasa de 5 a 8 filas de alto por defecto. **Quien ya tenga su
  tablero acomodado la verá con el fundido de abajo** hasta que la estire: es
  lo que hace `marcarDesbordes` con cualquier tarjeta a la que no le cabe lo
  que lleva dentro.

**Y un fallo que solo salió al meter el calendario ahí.** `--carril` y `--line`
faltaban en la lista de variables que la escena vuelve a declarar en oscuro, y
no se había notado nunca porque nada de lo que vivía dentro las usaba: de día,
las casillas sin actividad salían gris papel (`#dadce7`) sobre el carbón de la
escena, y el recuadro de los días que aún no llegan igual. Dentro de una escena
todo tiene que ser de noche, no solo los acentos.

**El informe deja de bailar al cambiar de filtro.** Tenía un `scrollIntoView`
que arrastraba el cuerpo hasta el borde de arriba, y como los mandos están
justo ahí, la página se movía aunque ya estuvieras mirando el principio. Fuera:
ahora el contenido se despliega hacia abajo y quien mira se queda donde estaba.
Comprobado saltando entre las cinco ramas desde arriba del todo: el
desplazamiento no se mueve ni un píxel.

**El calendario del mes, más pequeño y centrado.** A 420 px las casillas salían
de casi sesenta píxeles y pesaban más que la gráfica que las acompaña; y pegado
a la izquierda dejaba media tarjeta vacía. Ahora mide 290 y va al medio.

**Y «Hiciste algo N días» pasa a «Cumpliste misiones N días».** Reducir a
«algo» lo que costó hacerse quita valor a lo que se hizo, y lo que se hizo
importa tanto como que se hiciera. Estas casillas cuentan misiones cumplidas,
así que se nombran.

### 0.7.32.1 · 28 ago 2026
El descuento del anual vuelve a verse, y Fundador deja de empezar con un vacío.

- **El renglón de debajo del conmutador habla siempre.** Estaba callado con el
  anual puesto —«ya lo dice el pie de la tarjeta»— y con eso el descuento
  desapareció justo de la pantalla que lo vende: quien llegaba con el anual ya
  elegido no veía por ningún lado que estaba ahorrando. Ahora lo dice en los
  dos estados, y **el pie del anual pasó a contar lo suyo** —cada cuánto se
  cobra y que se puede cancelar—, que es lo que le faltaba y solo tenía el
  mensual.
- **El hueco de Fundador deja de ser un hueco.** Era una copia escondida del
  conmutador, puesta solo para alinear; funcionaba y se veía vacío, que es peor
  que desalineado: en la tarjeta más cara, lo primero que encontraba el ojo era
  nada. Esa fila es donde Pro contesta «cada cuánto se cobra», y Fundador tiene
  una respuesta a esa misma pregunta que además es su mejor argumento:
  **«Un solo pago»**, con «Cuesta menos que dos años del plan anual» debajo.
  Las dos tarjetas se leen fila por fila y la comparación se hace sola.
- **Esa cuenta se calcula, no se escribe.** Sale de `PLANES` —890 contra 590—
  porque una cuenta a mano sobrevive al cambio de precio que la deja mintiendo,
  y de todas las mentiras posibles esta se lee con la cartera en la mano. Si
  algún día los números no dan, no inventa nada: se calla.

**Y una franja estrecha que se arregló midiendo:** con las tarjetas lado a lado
y unas 250 px cada una, la frase de Pro cabía en un renglón y la de Fundador
pedía dos, así que el nombre y el precio de una bajaban 17 px respecto a la
otra. `planNivelarGanchos` las iguala después de pintar, y **solo cuando están
en la misma fila**: apiladas, igualar alturas no alinea nada y añade aire donde
no hace falta. Un `min-height` fijo de dos renglones lo arreglaba igual, pero
dejaba hueco muerto en todos los demás anchos, que son casi todos.

### 0.7.32 · 28 ago 2026
El informe se dibuja, y el cuadro de reportar un fallo se viste de oro.

**El cuadro de reportar un fallo.**

- **Oro y no menta**, que es lo que pidió Eduardo: un fallo no es un logro ni
  una venta. El oro es el tono de «esto tiene un coste que quizá no ves», y
  aquí el coste es el rato que alguien acaba de perder.
- **Al oro le faltaban dos piezas** que la menta sí tenía: el borde de la
  tarjeta y el icono en su color. Las tenía solo `.alarm.oro` —el aviso de
  borrar una cuenta—, así que un cuadro oro que no fuera una alarma salía con
  el borde gris y el icono apagado, y el «oro» se quedaba en el título. Lo
  destapó justo este cuadro, que es oro y no advierte de nada.
- **El título va en blanco** aunque la tarjeta sea oro: el amarillo ya lo lleva
  el icono, y dos amarillos seguidos en la misma columna se anulan.
- **Un párrafo de entrada antes de la primera casilla.** Quien acaba de
  tropezar con un fallo está molesto, y lo primero que lee no puede ser un
  campo: dice que alguien lo lee y lo arregla, y que no hace falta saber nada
  técnico. Dos frases; la tercera ya no se lee.
- **El botón de enviar pasa a `btn-linea`** —fondo oscuro, borde menta—. El
  verde macizo es «lo que has venido a hacer», y aquí nadie ha venido a esto:
  mandar un reporte es un favor, no la acción de la pantalla. Nacen `clase` y
  `okClase` en `askBase` para poder decirlo sin manosear el modal por fuera.
- **Al enviar sale una ventana de agradecimiento**, y no un aviso de los de
  abajo: quien acaba de rellenar tres campos ha hecho un trabajo, y un mensaje
  que se desvanece en tres segundos lo trata como si hubiera pulsado un botón
  cualquiera. Va con `askBase` y no con `avisar`, que nació para advertir —con
  coral y sacudida de pantalla—: un «gracias» que tiembla es un susto.

**Y los reportes se distinguen de los errores automáticos.** En el panel iban
mezclados y solo los separaba un `· reporte` diminuto en el pie. Ahora van
**primero**, con la raya lateral en oro en vez de coral y el bicho junto al
mensaje, y el pie dice «lo escribió alguien». No es adorno: un mensaje que una
persona se paró a escribir trae el contexto de lo que estaba intentando hacer,
que es lo que un volcado de JavaScript nunca dice, y enterrarlo entre cien
errores automáticos es la forma más segura de no leerlo nunca.

**El informe se dibuja: un calendario de verdad, barras que no son ladrillos.**

**«Tus días» pasa a ser un calendario.** Era una parrilla de columnas-semana
que empezaba donde empezara el rango —53 columnas para un año, cinco para un
mes— y no se entendía qué era una casilla ni si el patrón seguía un calendario
o caía donde le tocaba. Lo dijo Eduardo mirándolo y tenía razón.

- **Un mes** se dibuja como un mes: siete columnas con las iniciales de los
  días arriba, el 1 en su día de la semana real y tantas filas como semanas
  tenga. Los de 30, los de 31 y los febreros de 29 salen solos, porque los días
  se cuentan con `Date.UTC(a, m, 0)` —el día 0 del mes siguiente— y eso ya sabe
  de bisiestos. Comprobado: 2024 y 2028 dan 29, 2100 da 28 y 2000 da 29.
- **Un año** son los doce meses en pequeño, cada uno con su nombre: cuatro
  columnas en pantalla ancha y dos en el teléfono. Ni una cinta que hay que
  empujar de lado ni un bloque medio vacío.
- **Los días que aún no llegaron** se ven como un recuadro apenas marcado: se
  nota que el mes sigue y no se cuentan como fallados.
- Y la leyenda dice **«Cada casilla es un día»**, que es lo que faltaba: el
  dibujo era bonito y no se sabía qué contaba.

**Las barras dejan de ser ladrillos.** Cada columna era un bloque del ancho
entero con un carril gris detrás, así que la gráfica se leía como una fila de
rectángulos —y los días sin nada seguían ocupando un bloque macizo de gris—.
Ahora la barra es una columna delgada (20 px) apoyada en una línea de base, sin
carril: lo que no pasó no dibuja nada, que es exactamente lo que significa.

**El aro cambia de color según lo lleno que esté**, y sus tres tonos están
medidos, no elegidos a ojo. Un aro de nueve píxeles no es texto ni es un
relleno: con `--mint` salía verde bosque de día (ese tono es el de escribir,
5,46 sobre la tarjeta) y con el macizo se perdía (1,87). Los nuevos `--aro-*`
pasan de 3 sobre 1 siendo todavía el color que dicen ser: **3,36 · 3,77 ·
3,82**. Los tramos van del mismo lado que las lecturas —bajo por debajo de 40,
alto por encima de 85— para que el color y la frase nunca se contradigan.

Y el de en medio es **celeste y no luciérnaga**: el amarillo no llega a 3 sobre
1 contra la tarjeta clara sin volverse el dorado apagado que ya se rechazó una
vez por leerse como una alerta interna.

**El botón «Ver el informe» en modo claro.** Vive dentro de la escena, que se
queda de noche en los dos modos, y `btn-linea` le daba `var(--card)` de fondo
—una variable que la escena NO vuelve a declarar—, así que de día salía una
pastilla blanca pegada sobre un fondo oscuro. Ahora toma el mismo vidrio que el
recuadro del foco, que es su vecino.

### 0.7.31.1 · 28 ago 2026
La barra deja de escalonarse al desplegarse, y la bolita se alinea.

- **El escalón al plegar y desplegar.** La bolita de reportar vivía dentro de
  la fila de la versión con `flex-wrap`, y ahí estaba el defecto: el ancho de
  la barra se anima entre 84 y 246 px, y a mitad de camino el texto y la
  bolita dejaban de caber en una línea. La bolita saltaba a un segundo
  renglón, la fila crecía de 43 a 60 px de alto, y al terminar la animación
  volvía a subir. Ese ida y vuelta era el escalón — y que se corrigiera solo
  al acabar es justo lo que lo hacía parecer un misterio.
- **Sacada del flujo con `position: absolute`, no hay nada que envolver.**
  Medido recorriendo los 82 anchos intermedios de 84 a 246 px: la fila mide
  43 px en todos ellos y la bolita no envuelve ni una vez. Y de paso se
  comprobaron los cinco hijos de la barra: ninguno cambia de alto en todo el
  recorrido.
- **Alineada con el botón de plegar la barra.** Los 4 px del anclaje salen de
  una medición y no de la vista: ese botón termina en 223 y la fila de la
  versión en 227. Antes la bolita quedaba 10 px más a la izquierda que él, y
  esos 10 px eran todo lo que rompía la columna de la derecha.
- El anclaje se suelta al plegar (`inset: 0` y `margin: 0`), o la bolita se
  quedaría pegada al borde en vez de centrarse para el cambio con el número.
  Y usa `margin-top` negativo en vez de `translateY(-50%)` porque plegada la
  bolita necesita `transform` para su escala, y las dos cosas no pueden
  compartir la misma propiedad.

### 0.7.31 · 28 ago 2026
Las tarjetas de precio dicen mejor lo que venden, y respiran.

- **El conmutador vuelve a ser una franja de un renglón.** Llevaba dos —«Anual»
  y debajo «2 meses gratis»— y medía 62 px: dentro de una tarjeta de 207 se
  comía el sitio del precio y se leía como un botón gordo antes de saber de
  qué plan estabas leyendo. Ahora mide 39, y el gancho del anual se mudó a su
  propio renglón debajo, que ocupa su sitio **aunque esté vacío**: si
  desapareciera, cambiar de pestaña subiría el precio de golpe y la tarjeta
  daría un salto en la cara de quien compara. Medido: cero píxeles de salto.
- **Cada plan lleva su piedra al lado del nombre.** Es la misma que sale en la
  cabecera, en la fila del índice, en la chapa del mini menú y encima de su
  columna en la tabla: se empieza a reconocer aquí y se reconoce después en la
  cuenta. Sale de `icon("plan-*")`, como en los otros cuatro sitios.
- **Las tres ventajas de Fundador, reescritas.** «Todo lo de Pro, sin fecha» no
  decía qué pasaba con la fecha —se leía como una carencia— y no decía lo más
  valioso del plan, que es que **lo que venga después va incluido**. Ahora:
  Pro entero y sin límites para siempre, todo lo que Norata añada a Pro sin
  volver a pagar, y el distintivo. La promesa se hace sobre **Pro** y no sobre
  «Norata entera» a propósito: es lo que el plan abre de verdad, y una promesa
  más ancha sería una que algún día habría que romper.
- **Se acabó la «piedra con corona».** Describía la pieza por dentro; lo que la
  persona ve es un anillo lila en su perfil y una piedra que no se parece a la
  de nadie más. Cambiado en los tres sitios que lo decían: la tarjeta, la tabla
  comparativa y la pantalla de compra.
- **Más aire**: 18 px de relleno en la tarjeta, 9 entre ventajas, 14 entre las
  dos tarjetas. Apretadas, las cuatro cosas que hay que leer —qué plan, cuánto
  cuesta, qué abre, dónde se pulsa— se leían como un bloque único.

**El hueco que alinea las dos tarjetas es ahora una copia escondida del
conmutador**, no una altura escrita a mano. Con el número fijo se quedaba ocho
píxeles corto, y cualquier retoque futuro al conmutador lo habría vuelto a
descuadrar sin que nada avisara. Va con `visibility: hidden` —que sigue
midiendo— y con `span` en vez de `button`, para que no se pueda enfocar.

**Una trampa nueva, y de las caras:** las comillas invertidas dentro de un
comentario de HTML que vive dentro de una plantilla de JavaScript **cortan la
plantilla**. El síntoma no es un error a la vista: desaparecen funciones
sueltas del archivo. Y en la misma tanda, un `s.index(a) : s.index(b)` mal
elegido se llevó por delante el bloque entero de los topes; se recuperó del
commit anterior. Al reemplazar por rangos, comprobar qué hay EN MEDIO.

### 0.7.30 · 28 ago 2026
Talentos deja de encabezar con el dinero, y el informe gratuito dice qué abre.

**Una persona vale por lo que es, no por lo que gastó.** El panel de Talentos
abría con «Invertido en ti» y el total gastado, en la cifra más grande de la
pantalla, y eso decía justo lo contrario de por qué existe el módulo. Ahora
encabeza lo que ya conseguiste y no se puede perder —un talento completado no
decae nunca—: «Ya son tuyos · 4 talentos». El dinero no desaparece; baja a la
fila de estadísticas, al informe y al Resumen, pero deja de presidir. La misma
corrección en la tarjeta «Invertido» del Resumen, que ahora encabeza con los
permanentes.

- **El código de la moneda se pinta más pequeño que la cifra.** «$5,000 MXN»
  con las dos partes al mismo tamaño le daba a MXN el peso de un número, y no
  lo es: es la unidad. Para eso está `moneyHTML()`, que va aparte de `money()`
  y no lo sustituye — la mitad de los sitios que piden un importe no admiten
  HTML (un `title`, un aviso, una confirmación) y ahí la etiqueta se vería
  escrita. La regla: si el importe se inserta como HTML, `moneyHTML`; si viaja
  como texto, `money`.
- **Y las cifras dejan de flotar.** Reservar dos renglones para las cifras
  largas alineó los rótulos (0.7.29) pero dejó las cortas pegadas al techo de
  su caja, con todo el aire debajo. Ahora se centran en el hueco.

**El informe del plan Gratuito, reescrito.** Tenía tres problemas y los tenía a
la vez: decía en una frase lo mismo que los tres números de debajo, no dejaba
claro que le estuvieran invitando a pagar, y los cinco filtros de módulo se
podían tocar sin que cambiara nada.

- **Fuera la frase que repetía las cifras.** Decía «cumpliste 33 misiones,
  ganaste 1310 XP y cerraste 6 cosas» con esos tres números en grande justo
  debajo. Ahora la frase dice lo único que las cifras no pueden decir solas:
  cómo se compara con el periodo anterior. El rango de fechas tampoco se
  repite, que ya está en su rótulo arriba.
- **Lo que abre Pro se cuenta, no se narra.** Cinco renglones, uno por
  pregunta que el informe contesta, en vez de un párrafo con todo dentro.
- **Los cuatro módulos se apagan** cuando no llevan a ninguna parte, igual que
  los periodos cerrados: se ven, y al tocarlos dicen por qué. Solo «Todo» queda
  encendido. Y el periodo que está puesto nunca sale apagado aunque el plan no
  lo incluya —«Semana» seleccionada y gris a la vez se contradecía—, ni abre el
  cuadro de Pro al tocar la pestaña en la que ya estás.

**Los filtros siguen la escala de botones de la app**, no una suya: el que está
puesto es un `btn-linea` —fondo oscuro y borde menta—, porque eso es lo que
hace, llevarte a mirar sin escribir nada. Menta maciza habría dicho «esta es LA
acción de la pantalla», y no lo es.

**Y la gema donde se nombra el plan.** El cuadro del tope cambia la corona por
la gema, y la lleva también su lista y el botón del informe: repetir el mismo
símbolo hace que los tres se lean como el mismo sitio al que te llevan.

**En Resumen**, la tarjeta de Niveles cambia «XP TOTAL» por «XP · 7 días» con
su flecha — un acumulado que solo sube no cambia nada de lo que haces hoy, que
es la misma regla que rige los cuatro paneles grandes. No se añadieron tarjetas
nuevas: las siete que hay ya cubren los cuatro módulos y una más habría
repetido lo que la racha o el informe dicen mejor.

### 0.7.29 · 28 ago 2026
Los informes dejan de ser una prueba y pasan a ser la app.

Eduardo la dio por buena, así que **se quita el interruptor**. Las flechas de
comparación están en los cuatro paneles y el botón «Ver el informe» está
puesto, sin condición y sin escribir nada en la dirección. Borrado por nombre y
no por rango, que es como toca:

1. `index.html` — el bloque del interruptor en el script de arriba.
2. `css/estilos.css` — el `html.informes` que envolvía la altura de los
   rótulos, que ahora vale para los cuatro heroes siempre.
3. `js/10f-informes.js` — `pruebaInformes()`.
4. Los cuatro `pruebaInformes() ? … : …` de `05-resumen.js` y `06-detalle.js`:
   se queda la rama nueva y se va la vieja con su comentario.

**El escaparate se queda, y a sabiendas.** `?informes=demo` sigue enseñando los
paneles y el informe con un mes de vida inventada. No es una función a medias:
es la única forma de mirar estas pantallas sin esperar semanas a tener
historia, y sin ella no se habría podido decidir nada de lo que se decidió —la
primera vez que se miró la reforma en una cuenta vacía, parecía que no había
cambiado nada—. Se paga que su código viaje en la app de todo el mundo, igual
que el panel de administración. Nadie que no escriba el parámetro se lo
encuentra, los números no tocan `state` ni se guardan, y mientras están puestos
el rótulo dice que no son tus datos. El rótulo cambia de texto: ahora habla de
números inventados y su botón dice «salir», que es lo que hace.

**Y un fallo que causó la moneda de 0.7.24.** Al escribirle el código a todos
los importes, `$5,340 MXN` dejó de caber en una columna de 78 px del panel de
Talentos: partía en dos renglones y arrastraba su rótulo 23 px hacia abajo,
descuadrando las otras tres columnas. Ni recortar el número ni quitarle el
código eran salida —las dos pierden el dato justo donde hay que
desambiguar—, así que se reserva la segunda línea en las cuatro columnas
cuando alguna cifra del grupo es larga, igual que se hizo con la fila de las
flechas: o la hay para todas o no la hay para ninguna. Solo paga esa altura el
panel que enseña dinero. Medido a 375 px: Talentos pasa de 332 a 355 px de
alto y los otros tres se quedan igual; a 320 px, donde las columnas van en dos
filas de dos, cada fila queda alineada consigo misma.

### 0.7.28 · 28 ago 2026
El bicho es una bolita, y el reporte pregunta tres cosas.

- **La bolita, del tamaño del botón que pliega el menú** (32 px). Antes era una
  fila entera con su rótulo, y pesaba más que Ajustes por algo que se usa una
  vez al mes. Vive con el número de versión: el texto a la izquierda y ella a
  la derecha.
- **Plegada la barra, el número se convierte en el bicho al pasar el ratón.**
  Es el mismo gesto que ya hace el isotipo de arriba para volverse el botón de
  desplegar —mismos tiempos, misma escala, comprobado declaración por
  declaración—, y se copia a propósito: dos transformaciones distintas en la
  misma barra se leerían como dos mecanismos que hay que aprender por separado.
- **El reporte es un formulario de tres campos** y el número es la decisión:
  «no extenso que si no no lo van a querer reportar». **Dónde pasó** es una
  lista que llega ya contestada con la pantalla en la que estás —nueve de cada
  diez veces se reporta donde acaba de pasar—; **qué hacías justo antes** es
  opcional y es lo que permite reproducirlo; y **qué salió mal** es el único
  obligatorio, porque quien está enfadado escribe una línea y se va, y perder
  ese reporte por exigir dos casillas más sería cambiar un dato por ninguno.
  Llega al panel como `[Talentos] lo que pasó · antes: lo que hacía`.
- **El bicho va encima del título** del cuadro, que es donde el resto de la app
  pone el icono de un modal, y de paso ata el cuadro con la bolita que se acaba
  de pulsar.
- **Y una trampa nueva en CLAUDE.md, que costó media hora:** en este entorno el
  panel no compone fotogramas, así que **las transiciones no avanzan nunca** —
  se quedan en `running` y `getComputedStyle` devuelve el valor de partida. Se
  ve exactamente como un CSS que no se aplica: el `opacity: 0` de una regla
  parecía no llegar mientras el `background` de esa MISMA declaración sí,
  porque el fondo no tenía transición y la opacidad sí. La receta para medirlo
  —saltar las animaciones al final— queda escrita junto a las demás.

### 0.7.27.2 · 28 ago 2026
Los retoques de la pantalla del plan, después de verla funcionando.

- **La franja de la rama baja de 108 a 76 px.** Ocupaba más que el argumento
  que ilustra. Los nodos no encogen: su radio se calcula en píxeles y se pasa
  a unidades del mapa, así que miden lo mismo con cualquier altura; lo único
  que cambia es cuánto mapa se ve.
- **El ancho del recuadro ya no se adivina: se mide.** Estaba adivinado —620 px
  en escritorio— y en una ventana de 1100 el hueco real eran 394: como un SVG
  nunca estira su contenido, `meet` encogía el mapa entero y los nodos salían a
  **3,4 px en vez de 10,8**. Ahora se pinta con un ancho provisional y
  `planAjustarLienzos` rehace el `viewBox` con el de verdad. De paso, la
  decisión de recortar se toma ahí, así que ya no puede encenderse el degradado
  sobre un dibujo que sí cabía.
- **Los dos botones de pagar, a la misma altura.** `margin-top: auto` los pega
  al suelo de su tarjeta, que es la fila que se compara.
- **Las dos tarjetas alinean nombre y precio.** Fundador reserva la fila del
  conmutador con un hueco, solo cuando están lado a lado.
- **Los botones dicen «Pasar a Plan Pro» y «Pasar a ser Fundador».** Con los
  lados apretados a 12 px: a 207 px de tarjeta, el segundo medía 138 px contra
  los 131 que dejaba un botón normal y se partía en dos renglones.

**Dos fallos de CSS que se venían venir y valen como regla:**

- **Una regla que apaga algo va ANTES de la consulta que lo enciende.** El
  `display: none` del hueco estaba escrito después del `@media` y, con la misma
  especificidad, gana la última: el hueco no aparecía nunca.
- **Dos columnas que se comparan se declaran `minmax(0, 1fr)`.** `1fr` es
  `minmax(auto, 1fr)`, así que manda el ancho mínimo del contenido y la tarjeta
  con la ventaja más larga se llevaba 37 px de la otra.

Y **las dos columnas empiezan a los 1100 px, no a los 900**: esta pantalla
tiene una columna de secciones a la izquierda, así que a 900 al panel le
quedaban 300 px y cada tarjeta se estrujaba a 150.

### 0.7.27.1 · 27 ago 2026
El botón de reportar se muda a la barra, y pregunta con una caja de verdad.

- **Estaba flotando en la esquina de abajo a la derecha y Eduardo no lo
  encontraba** —«sigo sin ver el botón por ninguna parte»—, dos veces. Y tenía
  razón: un botón suelto en el borde de la pantalla no se busca, se descubre
  por accidente o no se descubre. Ahora vive donde la gente ya va a buscar «lo
  de la app»: **en la barra, entre Ajustes y el número de versión**. En el
  teléfono, que no tiene barra, va al pie de Ajustes junto al número — el
  mismo sitio equivalente, igual que ya hacía la versión.
- **Y pregunta con una caja de comentario, no con un renglón.** Contar un
  fallo son dos o tres frases —qué hacías, qué esperabas, qué pasó— y en un
  campo de una línea que se desplaza de lado la gente escribe cuatro palabras
  y se rinde. Es la misma caja que la de despedirse de la cuenta, a propósito:
  en los dos sitios lo que hay es una persona escribiéndonos con sus palabras.
  Nace `askComentario`, que enseña solo el área de texto con su contador —
  `askText` ya sabía hacerlo, pero únicamente debajo de un campo de nombre, y
  aquí ese campo no existe.
- **Sin Enter para enviar**, al revés que el campo de una línea: aquí el salto
  de línea es parte de lo que se escribe, y robárselo mandaría el mensaje a la
  mitad de la primera frase. El tope sube de 280 a 500.
- El botón del teléfono se escondía en la computadora con una regla de clase,
  y perdía: `.btn` declara `display` trescientas líneas más abajo con la misma
  especificidad, así que ganaba por orden y el botón salía en los dos sitios.
  Va por el id, que gana siempre y no depende de dónde caiga el bloque el día
  que alguien reordene el archivo.

### 0.7.27 · 27 ago 2026
El informe deja de enseñar y empieza a decir.

Fase 4 y última de la reforma de los paneles: **las lecturas**. Una gráfica
enseña; una lectura dice. «El 70% de tu XP viene de misiones» es lo que
alguien repetiría en voz alta, y es lo que hace que un informe se vuelva a
abrir. Van al final de cada rama —primero se ve, después se lee lo que se ha
visto— y como mucho salen cuatro.

Se dejaron para el final del plan a propósito: se escriben mucho mejor mirando
las gráficas ya dibujadas con datos reales que imaginándolas. Viven en
`js/10h-lecturas.js`, una función por regla, y añadir una es escribir otra
función y ponerla donde toque.

**Cuatro reglas las gobiernan, y ninguna es negociable:**

1. **Ninguna aparece sin datos suficientes detrás.** Cada una lleva su propio
   mínimo escrito, y por debajo de tres días con actividad no se interpreta
   nada: sale «todavía es pronto», que además de ser verdad es una promesa.
   Una frase inventada sobre tres días de uso se lleva por delante la
   confianza en las otras veinte.
2. **No regañan.** Dicen lo que se ve y por dónde se sale. La de constancia
   baja no acusa: propone quitar misiones, que es lo que de verdad la sube. La
   del XP perdido lleva la salida pegada en la misma frase.
3. **No repiten la gráfica.** Si la barra ya dice que el martes es el día más
   flojo, la lectura tiene que añadir qué significa o qué hacer.
4. **Se ordenan por lo que importa.** En Proyectos, lo estancado va primero:
   es la única decisión que la app pide de verdad.

Veintiséis reglas repartidas entre las cinco ramas. Algunas de las que más
dicen: el día de la semana en que se te cae el ritmo (pide dos semanas de
historia, porque con una el «día flojo» es simplemente el día que estabas
ocupado), la misión que sostiene todas las demás, la franja horaria en la que
ya sabes que funcionas, la habilidad que lleva más tiempo parada con su nombre
—un número no dice a cuál ir, un nombre sí—, y el cierre del informe general,
que va en aspiracional como todos los cierres de la app.

Tres cosas que salieron de leerlas ya escritas en pantalla, y que no se habrían
visto de otra forma:

- **«son 1 día completo … puestos»**: la frase de las horas armaba el plural
  por partes y no concordaba. Ahora se arma entera. Una falta de concordancia
  en la frase que más se relee se lleva por delante todo lo demás.
- **«7 de cada 10 de las veces que tocaba»** tenía un «de» de sobra.
- **La constancia de en medio se callaba.** Solo hablaba por encima del 85% o
  por debajo del 40%, así que quien va normal —que es casi todo el mundo— no
  leía ni una frase sobre ella. Ahora la banda de en medio también dice su
  número, sin adjetivos.

Con esto el plan de la reforma queda completo: motor y flechas (0.7.20), la
pantalla y la semana (0.7.22), el mes y el año (0.7.24) y las lecturas.

### 0.7.26 · 27 ago 2026
La pantalla del plan sale de verdad.

**El número, y por qué hay dos.** Lo de esta pantalla está contado entero en
la entrada de 0.7.25, de abajo —ahí se escribió—, pero **el código no iba
dentro de ese commit**: 0.7.25 subió con el renglón de la versión y el bicho,
y `js/10d-plan.js` y su CSS se quedaron sin subir. Como los dispositivos ya
instalados tienen guardado `norata-0.7.25`, volver a subir con ese número les
habría dejado la copia vieja para siempre: el `CACHE` de `sw.js` es lo único
que les dice que hay algo nuevo que pedir.

De ahí la regla, que ya estaba escrita y esta vez se notó por qué: **el número
sube cuando sube el archivo, no cuando se escribe el cambio.**

Aquí van `js/10d-plan.js` y `css/estilos.css`. Nada más.

### 0.7.25 · 27 ago 2026
La pantalla del plan deja de contestar dos preguntas a la vez, Alpha se
despega del número y el bicho parece un bicho.

**El renglón de la versión.**

- **«Alpha» salía pegado al número** —«Alphav0.7.24· 27 ago 2026»— y la causa
  no era el texto: ese renglón es un `flex`, y ahí el espacio en blanco al
  principio o al final de un hijo **se colapsa**. Los espacios estaban
  escritos; simplemente no se dibujaban. Ahora la separación la pone el `gap`
  del contenedor, que es lo único que un flex respeta, y ninguna de las tres
  piezas lleva espacios sueltos dentro. El pie del teléfono usa la misma regla,
  para que los dos sitios donde se lee la versión no puedan acabar diciéndolo
  distinto.
- **La uve va en mayúscula**: `V0.7.25`.
- **Con la barra plegada, «Alpha» se esconde con la fecha.** En 84 px no cabe
  «Alpha V0.7.25», y de las tres piezas la que contesta la pregunta que trae a
  alguien a mirar ese renglón —«¿cuál tengo puesta?»— es el número. El
  comentario ya lo decía y el CSS no lo hacía.

**El botón de reportar fallos.**

- **El bicho se leía como un asterisco**, y por eso costaba reconocerlo: seis
  patas del mismo grosor que el cuerpo y llegando casi al borde del marco. A
  18 px eso es una salpicadura, no un insecto. Redibujado con el cuerpo más
  grande, antenas en vez de un arco de cabeza y las patas más cortas — medido,
  el cuerpo pasa de ocupar poco más de la mitad del dibujo a dos tercios (64%
  del ancho). Y se pinta a 20 px en vez de 18, que dentro de un botón de 38
  tenía sitio de sobra.

**La pantalla del plan.**

**Contestaba «qué tienes» y «qué te vendemos» al mismo tiempo, y ninguna de
las dos ganaba.** Entre la lista de topes y la tabla comparativa se decía lo
MISMO dos veces con otras palabras, y el precio —lo único que hay que decidir
ahí— quedaba al final, después de dos bloques de lectura y un botón.

- **Tres tarjetas pasan a dos.** Mensual y anual no son dos planes: son el
  mismo Pro cobrado con otro ritmo, y eso ya lo decía `LIMITES`, que tiene dos
  entradas y no tres. Ahora son una tarjeta de Pro con un conmutador dentro y
  la de Fundador al lado. El conmutador arranca en **mensual**: una pantalla
  que aparece con la opción más cara ya elegida se nota, y hace desconfiar del
  resto. El incentivo del anual se dice ahí mismo, **en meses** —«2 meses
  gratis»— y no en porcentaje: el 29% hay que traducirlo antes de que
  signifique algo.
- **Las ventajas viven dentro de la tarjeta**, junto a su precio, y salen de
  `ventajasPro()`, que las calcula comparando `LIMITES.pro` con `LIMITES.libre`.
  `planIncluyeHTML` sigue viva y sigue pintándose para quien YA paga, que es
  donde contesta la pregunta correcta.
- **La tabla comparativa baja al pie.** Desplegada en medio tapaba justo las
  tarjetas de precio que la persona estaba comparando.
- **Nuevo: dónde vas contra el tope.** Sustituye a la cabecera cuando aprieta un
  límite, y dice el argumento con los datos de quien mira —«ya llenaste tu
  única rama» pesa más que «ramas ilimitadas»—. Los talentos se cuentan con el
  **mapa de tu rama de verdad**, dibujado desde `branchLayout` de
  `07-lienzo.js`; las ramas, con pastillas que llevan su nombre dentro.

Tres reglas de ese bloque que no se deshacen sin volver a discutirlas:

- **Solo sale cuando aprieta** (`PLAN_AVISA_DESDE`, hoy 3 o menos). Con 2 de 12
  el mensaje sería «te falta mucho»: verdad, pero no dice nada, y una cuenta
  recién creada estrenaría Norata mirando un contador de lo que no tiene.
  Dispara **solo el tope de talentos**: el de ramas está a cero desde el primer
  día —el plan da una— así que si contara, el bloque saldría siempre.
- **El conteo dice lo que QUEDA**, nunca lo gastado, y que llegue a cero es el
  mensaje, no un caso raro.
- **Un hueco vacío solo se dibuja si existe.** Esto empezó siendo un fallo: se
  pintaban dos cuadros de rama —uno lleno y uno por abrir— cuando el plan da
  UNA. Ese hueco prometía una rama que no está.

**Nada crece con el tope.** Ni la fila de cuadritos ni el mapa: lo que sobra se
recorta por la izquierda con `mask-image`, que es donde ya no hay nada que
decidir, y a la derecha se ve entero lo que queda. Con máscara y no con un
degradado encima, porque un degradado sólido tendría que saber de qué color es
el fondo y `--card` cambia con el modo. Y el mapa **nunca se estira**: una rama
larga metida a la fuerza en un recuadro apaisado sale deformada y deja de
parecerse a la que la persona conoce.

### 0.7.24 · 27 ago 2026
El dinero dice en qué moneda está, y el informe llega al mes y al año.

**Todo importe lleva su moneda escrita.** «$1,890 MXN» y no «$1,890». El signo
`$` lo usan media docena de países, y quien lea «$1,890» pensando en dólares
creerá que se gastó treinta mil pesos. Es la misma razón por la que los precios
del plan ya lo llevaban; ahora vale para lo que escribe el usuario también: el
costo de un talento, lo invertido, y las cifras del informe.

- La moneda vive en **un solo sitio**, `state.settings.moneda`, y arranca en
  **MXN**, que es la que tiene que estar sí o sí. Está preparada para USD y
  EUR: para añadir una se pone su línea en `MONEDAS` y no hay que tocar nada
  más — ni los dieciséis sitios que llaman a `money()`, ni el rótulo del
  formulario, que ya pregunta por el código activo y no por «MXN» a mano.
- **Lo que todavía NO existe es la pantalla para elegirla**, y es a propósito:
  Eduardo la quiere pronto, no ahora. Cuando se haga, hay una cosa que decir
  ahí y que no es obvia: **cambiar de moneda no convierte nada.** Los importes
  se guardan como se escribieron; lo único que cambia es con qué código se
  leen. Convertirlos de verdad exigiría saber a qué cambio estaba cada compra
  el día que se hizo, y eso ni se guarda ni se puede reconstruir.
- Se pensó en una versión corta de `money()` sin el código, para las listas, y
  se descartó: en cuanto hay dos formas de escribir un importe, la corta acaba
  justo en el sitio donde había que desambiguar.

**Y la fase 3 del informe: el mes y el año.** El mando de periodo ya estaba;
lo que llega ahora son las tres gráficas que en una semana no dicen nada.

- **El mapa de calor.** Una casilla por día, en columnas de semana. Contesta la
  única pregunta que no contesta ninguna otra: cuántos días de tu vida hiciste
  algo. Cinco escalones de color y no un degradado —con una rampa continua, dos
  días de esfuerzo muy distinto acaban del mismo tono—. La primera columna se
  rellena con huecos según el día de la semana en que empieza el periodo: sin
  eso, el calendario entero queda corrido y un martes aparece en la fila del
  jueves, que es el fallo clásico de esta gráfica.
- **Las curvas acumuladas** de las cinco habilidades que más se movieron. Sin
  ejes a propósito: la pregunta es la forma —si algo se despegó o se quedó
  plano—, y unos números en el borde solo invitan a leerlas como una tabla mal
  hecha. En el año se agrupan por semanas; 365 puntos no son una curva, son
  ruido.
- **El repaso de diciembre**, debajo de los tres números de la portada y solo
  en el informe del año: niveles subidos, la racha más larga *de ese año* —que
  no es la histórica: la del año pasado no cuenta en el repaso de éste— y lo
  invertido.
- Y tres cifras más que necesitan recorrido: **¿cierras lo que abres?** (días
  de media y cuántos dentro de plazo), **en qué trimestre gastaste** (solo en
  el año) y **cuánto tarda un encargo** de crearlo a cerrarlo.

Con esto ninguna rama pasa de cinco gráficas, así que el tope de seis se
mantiene con sitio de sobra. Medido a 1280 y 375 px: el calendario del año mide
557 px y se desplaza dentro de su caja de 297 sin que la página se mueva de
lado, que es la regla —la pantalla decide la forma, nunca el contenido—. Y en
modo claro la menta del mapa pasa sola a la saturada (`#00cc7f`) y el trazo de
las curvas a su versión de línea, porque ningún color va escrito suelto.

### 0.7.23 · 27 ago 2026
El mapa de un proyecto también se ve a pantalla completa.

- **La pantalla completa deja de ser solo de Talentos.** El mapa de un
  proyecto se abre igual, con «Ver el proyecto completo» debajo del lienzo o
  desde el clic derecho, y trae sus herramientas arriba: centrar en lo que
  sigue, editar el mapa y ＋ para un encargo nuevo. En el teléfono es donde de
  verdad se recorre un mapa, porque en la tarjeta de la lista no cabe.
- **Elegir varios no sale en Proyectos.** Ese botón sirve para agrupar lo
  elegido en una caja del ático, y el ático es del árbol de Talentos. Un botón
  que no hace nada es peor que un botón que no está.
- **La capa sabe de qué módulo es.** Los dos módulos pueden tener una rama con
  el mismo nombre y la capa es una sola, así que ahora se compara el par y no
  el nombre: abrir un proyecto llamado «La casa» ya no pinta encima la rama de
  talentos que se llame igual, ni le despliega la suya —que iba por nombre en
  `state.ui.collapsed`—. Por lo mismo, las teclas Q, W y E dejan de crear
  talentos cuando lo que está abierto es un proyecto.
- **Y borrar el último proyecto estando dentro ya cierra la capa.** Se colaba
  por la salida rápida del caso vacío, que va antes del repintado: la capa se
  quedaba encima enseñando algo que ya no existía. Es el mismo fallo que
  Talentos había tenido y que su código ya avisaba; aquí se repitió por copiar
  la estructura sin copiar la lección.

### 0.7.22 · 27 ago 2026
La app tiene informes: una pantalla, cinco lecturas cortas.

Fase 2 de la reforma de los paneles. Se llega con «Ver el informe», el botón
nuevo del panel de cada módulo, y se entra por la rama de la que vienes:
nunca se cae en un índice a buscar lo que ibas a ver.

- **Una pantalla, cinco informes cortos, y ninguno es el general.** Con datos
  de un año, un informe que sumara los cuatro módulos sería ilegible; y cuatro
  pantallas serían cuatro sitios donde arreglar el mismo fallo. Así que es una
  sola pantalla con informes por rama y **tope duro de seis gráficas** cada
  uno. «Todo» no suma: es la portada —una frase, tres números, en qué módulo
  pusiste la energía— y cuatro accesos. Medido a 375 px: ninguna rama pasa de
  dos pantallas de teléfono.
- **Trece gráficas, y cada una arranca de una pregunta.** Misiones: tu
  constancia, en qué día se te cae la semana, qué misiones la sostienen y a
  qué hora cumples. Habilidades: de dónde sale tu XP, si ganas o pierdes,
  dónde creciste y cuánto tiempo llevas puesto. Talentos: en qué se te va el
  dinero, cómo va lo que abriste y qué se te vence. Proyectos: cómo está lo
  que llevas, tu ritmo, y lo que cerraste frente a lo que soltaste. Las que no
  tenían una pregunta detrás no están.
- **Ninguna gráfica se dibuja vacía.** Cuando no hay datos suficientes sale una
  frase que dice que eso se llena solo. Un dibujo hueco parece una app rota y
  encima no se puede leer. Probado con un perfil recién creado: las trece salen
  con su frase y ninguna revienta.
- **Los números no se calculan aquí.** Salen todos del motor de 0.7.20, el
  mismo que alimenta las flechas del panel. Si cada pantalla hiciera sus
  cuentas, acabarían discutiendo entre ellas delante del usuario.
- **El modo claro sale gratis** porque ningún color se escribe suelto: las
  barras usan `pinta()` y los carriles `var(--carril)`, así que de día la
  menta pasa sola a la saturada (`#00cc7f`) y el carril al gris de papel.

**Y el reparto del cobro, que cambia con esto.** Lo cerró Eduardo: el panel de
cada módulo YA es el informe del día, así que un informe diario no añadiría
nada; de la semana en adelante se paga.

- `LIMITES.libre.resumen` pasa de `["semana"]` a vacío, y con él los cuatro
  textos que anunciaban el resumen semanal gratis: el cuadro del tope, la lista
  de lo que abre Pro, el «qué tienes ahora» de Ajustes y la tabla comparativa.
  En pantalla se llaman **informes** y no «resúmenes»; la llave interna sigue
  diciendo `resumen` porque renombrarla obligaría a migrar los planes ya
  guardados.
- Como esa promesa nunca llegó a existir en pantalla, nadie pierde nada.
- **Quien no paga no se topa con un muro:** ve la portada de su propia semana
  con sus números de verdad —la frase y los tres números— y debajo las
  gráficas insinuadas, sin cifras. Esos datos son suyos, y verlos una vez es lo
  que explica para qué sirve pagar. Las siluetas no llevan números a propósito:
  serían datos inventados sobre su vida.

**El demo pasa a ser un mes entero.** `?informes=demo` ya no son ocho cifras
escritas a mano: es un juego de datos completo con la misma forma que `state`
—cinco habilidades, cinco misiones con 35 días de marcas y sus horas, seis
talentos y nueve encargos—, y todo lo demás lo calculan las mismas funciones
que leen tus datos. Es lo único que garantiza que lo que se ve en la prueba sea
lo que se verá de verdad. Sin azar y con las cuentas escritas, para que la
pantalla no se mueva sola al cambiar de pestaña.

### 0.7.21.2 · 27 ago 2026
El arranque aguanta que el HTML vaya una carga por detrás.

- **La primera carga tras subir 0.7.21.1 reventaba**, y el culpable era el
  botón nuevo: `document.getElementById("bug-btn").innerHTML` con el elemento
  todavía ausente. El motivo es el service worker y es la trampa de la casa —
  sirve el `index.html` que tiene en la caché mientras se trae el nuevo, así
  que durante UNA carga conviven el HTML viejo y el JavaScript nuevo. El
  `.innerHTML` sobre `null` mataba el arranque, y con él todo lo que
  `11-arranque.js` hace más abajo: los oyentes del arrastre, los atajos, la
  sincronía. A la segunda carga se curaba solo, que es lo que lo hacía difícil
  de ver.
- Los cuatro iconos del arranque pasan a un bucle con `if (el)`. Los tres de
  siempre nunca lo notaron porque llevan meses en el HTML; el riesgo es
  exactamente el de los nuevos, que es cuando las dos copias discrepan.

### 0.7.21.1 · 27 ago 2026
Alpha en la esquina, y un bicho para avisar.

- **La versión dice «Alpha» delante.** Va en su propio trozo y no pegada al
  número: con la barra plegada solo caben unos caracteres, y ahí la palabra
  que sobra es ésta — quien mira el renglón encogido busca el número. En menta
  para que no se lea como parte de la cifra. Cuando deje de ser alpha se quita
  de un sitio y de ninguno más.
- **Botón de reportar un fallo, abajo a la derecha.** No abre un buzón nuevo:
  reusa `apuntar_tropiezo`, que es por donde ya entran los errores que la app
  caza sola, así que los reportes caen en la misma lista del panel — un buzón
  aparte habría que acordarse de mirarlo, y éste ya se mira. Se apuntan con
  `donde: "reporte"` para distinguirlos de los automáticos, y se les pega la
  pantalla desde la que se escribió (`[en: tree]`), que es el dato que más
  ahorra al buscar y el que nadie escribe por su cuenta.
- **Funciona sin sesión**, igual que los avisos automáticos: quien no puede
  entrar es justo quien más necesita poder avisar de que no puede entrar.
- **Y `sbTropiezo` ahora devuelve si llegó.** Los avisos automáticos siguen
  sin mirarlo, pero el botón sí: darle las gracias a alguien por un reporte
  que no salió del teléfono es mentirle en el único momento en que estaba
  haciendo un favor. Si falla, se dice que no se envió y que lo reintente.
- **Fuera de la barra de navegación a propósito.** No es una sección, es una
  salida de emergencia: tiene que estar en la misma esquina en todas las
  pantallas, incluida aquella en la que algo se acaba de romper. En el
  teléfono sube por encima de la barra; en la computadora la barra vive a la
  izquierda y baja del todo. Medido en las seis vistas: alcanzable en todas,
  sin chocar con la barra ni con el botón de crear, y tapado por el cuadro de
  confirmar cuando hay uno abierto.
- **«Tus ramas de proyectos»** en el rótulo que encabeza la lista de
  contenedores. Dentro de cada tarjeta se les sigue diciendo proyecto a
  secas: ahí el contexto lo da la propia tarjeta.

### 0.7.21 · 27 ago 2026
Un proyecto se puede dibujar como mapa, y sus etapas se marcan sin entrar.

- **Los proyectos ganan una segunda vista: el mapa.** Los mismos encargos,
  dibujados como nodos y unidos por en qué orden van. No sustituye a la lista:
  el menú ··· de cada proyecto cambia de una a otra cuando quieras, así que
  quien no lo pida no se encuentra nodos nunca. **El nodo es el encargo** y no
  la etapa, porque un encargo ya traía rama, etapas, color y estado — solo le
  faltaba de qué depende y dónde está puesto.
- **Dos clases de flecha, y hacían falta las dos.** Una flecha siempre dice
  *esto va después de aquello*; lo que cambia es si el encargo además espera.
  «Va después» se ve apagado y la app deja de sugerírtelo, pero lo puedes
  adelantar. «Espera su turno» no deja marcar etapas hasta que terminen sus
  requisitos, y lo dice con un candado. El interruptor vive en el ENCARGO y no
  en cada línea: tocar la línea ya sirve para cortarla, y meter otro blanco
  encima se pelea en el teléfono.
- **Un encargo que espera su turno deja de contar días de estancado.** Sin
  esto el mapa habría vuelto la app injusta: a los 45 días sin tocarlo, un
  encargo que espera —correctamente— a que termine el anterior aparecía en
  «Decisión pendiente» pidiéndote que lo retomaras o lo soltaras. Era la app
  regañándote por hacerle caso al mapa que ella misma dibuja.
- **Las etapas de la lista se ven también en el teléfono.** No es que se
  hubieran perdido: nunca estuvieron. El CSS las apagaba (`.proj-steps`) y
  solo las encendía en escritorio, así que la lista del teléfono decía «1 de 4
  etapas» y para saber cuáles había que entrar al encargo. Ahora salen en fila,
  recortadas a cuatro —las pendientes primero— y el resto en «+N más».
- **Un toque marca una etapa, y otro la desmarca**, desde la propia lista.
  Antes eran cuatro pasos: abrir el encargo, buscarla, marcarla, volver.
- **Y un ＋ etapa que se convierte en un campo ahí mismo.** Al dar Enter la
  etapa se crea y el campo vuelve a quedar listo, porque las etapas se piensan
  en tanda y no de una en una. Sin cuadro y sin cambiar de pantalla.

**Por dentro:** el lienzo no se duplicó. Todo lo que cambia de un módulo a
otro pasa por `figuraDe`, `estadoDeNodo`, `vistaDeRamaDe` y `listaDe`, con una
regla que hay que mantener — si el nodo NO es de Proyectos, cada una devuelve
lo que devolvía antes. Se comprobó midiendo la huella del SVG que dibuja
Talentos antes y después: idéntica, letra por letra, en las seis escenas de
prueba. Y la tarjeta de un encargo dejó de ser un `<button>` (no puede llevar
botones dentro) para pasar a `<div>` con una zona que abre, el mismo reparto
que ya usaban las misiones.

### 0.7.20.2 · 27 ago 2026
Los datos del hero se leen y se alinean, y la prueba se puede juzgar.

- **La fila de nombres estaba escalonada, y era culpa de la fila de flechas.**
  Las columnas sin flecha no reservaban ese renglón, así que su rótulo subía
  14 px: medido en Misiones, «HOY» a 170 y «CUMPLIDAS» a 184. Ahora, si una
  columna del grupo lleva flecha, las demás llevan el hueco vacío — la fila
  existe para las cuatro o para ninguna. Los cuatro heroes quedan con sus
  rótulos al mismo alto, comprobado a 1280, 375 y 320 px.
- **El rótulo de cada dato pasa de 10 a 11,5 px**, de `--muted` a texto normal
  a media luz, y con algo de peso. A 10 px, en mayúsculas, con el gris de lo
  apagado y encima de una ilustración, era la letra más pequeña de la app y se
  leía como decoración. La prueba de que no se leía: se cambió «Pendientes»
  por «Constancia» en los cuatro paneles y no se notó. La flecha sube igual,
  de 9,5 a 11,5, y suelta las unidades («▲ 5» en vez de «▲ 5 XP») para ganar
  ese sitio; lo que compara se sigue leyendo al dejar el dedo encima.
- **Cuatro columnas no caben en un teléfono de 320 px**, y no cabían desde
  antes: la fila pedía 31 px de más y se veía «Habilidade». Por debajo de
  360 px se reparten en dos filas de dos, y cada dato recibe 120 px en vez de
  59. Vale para los cuatro heroes, con la prueba puesta o sin ella.
- **Constancia deja de contar el día de hoy.** Una cuenta creada por la tarde
  veía «0%» antes de haber tenido ocasión de fallar a nada. La partida se
  cierra cuando el día termina, no mientras se juega; hasta que haya un día
  cerrado dice «—». Las marcas de hoy sí siguen contando arriba.

**Y la prueba gana un tercer valor: `?informes=demo`.** Con datos inventados,
porque no se podía juzgar: en una cuenta sin historia no sale ninguna flecha
—no hay periodo anterior con el que comparar, y un cero contra otro cero se
calla— así que la primera vez que se miró parecía que no había cambiado nada.

- Con datos: `https://mi.norata.app/?informes=demo`
- Con los tuyos: `https://mi.norata.app/?informes=si`
- Apagar: `https://mi.norata.app/?informes=no`

Los números falsos no tocan nada tuyo: no se guardan, no pasan por `state` y
solo existen mientras se dibuja. Están elegidos para que se vean las cuatro
caras de una comparación —sube, baja, se queda igual, y no hay con qué
comparar—, y mientras están puestos el rótulo de la pantalla dice que no son
tus datos.

**Al quitar la prueba**, además de lo que ya dice 0.7.20: en `index.html`, el
tercer valor y el `<span class="rp-demo">`; en `css/estilos.css`, las tres
reglas de `.rp-real` / `.rp-demo`; y en `js/10f-informes.js`, `pruebaDemo()`,
`DEMO`, `statsDemo()` y los cuatro `if (pruebaDemo())`. **No** se borran el
tamaño de `.sh-stats .t`, el hueco de `.sh-var` ni las dos filas de 320 px:
ésos arreglan los cuatro heroes, no la prueba.

### 0.7.20.1 · 27 ago 2026
El reparto del XP deja de contar dos veces lo que se devolvió.

- **Las dos tandas que iban en paralelo se pisaban en un sitio, y solo en uno.**
  El motor de informes reparte el XP ganado por familias —misiones, talentos,
  proyectos, práctica— sumando únicamente los movimientos POSITIVOS. Y desde
  0.7.17 hay movimientos negativos con familia: reabrir un encargo devuelve su
  recompensa, igual que deshacer un talento o descumplir una misión. Resultado:
  cerrar y reabrir el mismo encargo tres veces dejaba «300 XP de proyectos» en
  el desglose cuando lo ganado de verdad era cero. `neta` salía bien y el
  desglose mentía, que es peor que fallar en los dos.
- **La regla que lo arregla, y que es la que distingue los dos casos:** un
  negativo CON fuente es una vuelta atrás y se descuenta de su familia; un
  negativo SIN fuente es desgaste por inactividad —`applyDecay` no escribe
  fuente— y se queda solo en `perdida`, porque no viene de ninguna parte y no
  hay a quién restárselo.
- Medido con tres vueltas de cerrar y reabrir: 5 movimientos, suma real +100,
  y el informe dice ganada 300 · perdida 200 · neta 100 · proyectos 100. Antes
  decía proyectos 300.

### 0.7.20 · 27 ago 2026
Las misiones empiezan a guardar la hora, y los paneles aprenden a comparar.

- **Cada marca de misión guarda la hora en que se puso.** Hasta ahora el
  registro solo sabía el día. La hora es el único dato de la app que **no se
  puede reconstruir después** —el día se sabe siempre, la hora solo si estaba
  puesta cuando pasó—, así que se empieza a guardar ya aunque la gráfica que la
  use llegue en meses. Viaja pegada a la propia marca (`…@1435`) y no en una
  lista aparte: la sincronía une las marcas por igualdad de texto, y dos listas
  que hay que mantener a la par acaban desincronizándose. Las marcas viejas no
  la llevan y eso no es un fallo: `horaDeMarca` devuelve null y quien pregunta
  las deja fuera de la cuenta.
- **El motor de los informes** (`js/10f-informes.js`, nuevo): qué pasó en un
  periodo —semana, mes, año, o una ventana rodante de N días— y cómo se compara
  con el anterior, para los cuatro módulos. Solo calcula: no dibuja nada, no
  toca `state` y no ejecuta nada al cargarse. La pantalla de informes se apoyará
  en él, y tiene que leer exactamente los mismos números que los paneles o
  acabarán discutiendo entre ellos delante del usuario.
- **Cumplir una misión vuelve a contar para la racha.** Desde que una marca es
  una lista con identidad propia en vez de un contador, `ms.log[k] > 0`
  comparaba un array con un número y daba falso siempre. No se veía porque una
  misión enlazada a una habilidad sigue marcando el día por su movimiento de XP;
  las que no tienen habilidad llevaban tiempo sin contar para nada.

**Y una prueba con enlace, apagada por defecto.** Los cuatro paneles con
flechas de comparación: los acumulados que solo suben —«XP total», «Etapas
hechas», «Por abrir»— dejan sitio a lo que se movió en los últimos siete días,
y cada número trae su flecha contra los siete anteriores.

- Encender: `https://mi.norata.app/?informes=si`
- Apagar: `https://mi.norata.app/?informes=no`

Vive en `sessionStorage` y no en localStorage: al cerrar la pestaña desaparece,
para que no se quede pegado como si fuera un ajuste. Quien no pida la prueba ve
el panel de siempre.

**Al quitarla hay que borrar, por nombre y no por rango:**

1. `index.html` — el bloque `---- Prueba de las flechas de los paneles ----`
   del script de arriba, y el `<div class="rotulo-prueba" id="rotulo-informes">`.
2. `css/estilos.css` — el bloque `---- Rótulo de una prueba con enlace ----`,
   la variable `--piso-rotulo-prueba`, y la regla `html.informes .sh-stats .t`
   (si la prueba se queda, esa regla pierde el `html.informes` y se queda:
   es lo que mantiene alineadas las cuatro columnas cuando los rótulos ocupan
   dos renglones).
3. `js/10f-informes.js` — la función `pruebaInformes()`.
4. Los cuatro `pruebaInformes() ? … : …` de `js/05-resumen.js` (uno) y
   `js/06-detalle.js` (tres): se queda la rama que Eduardo decida, y se borra
   la otra con su comentario.

Lo que **no** se borra: el motor, la hora de las marcas, el arreglo de la racha
y `.sh-var` en el CSS.

### 0.7.19 · 27 ago 2026
Un proyecto deja de llamarse encargo, y Pro deja de llamarse solo Pro.

- **Proyecto, encargo y etapa dejan de ser la misma palabra.** La pantalla
  vacía de Proyectos describía un proyecto —«algo que estás construyendo y que
  avanza»— y lo llamaba *encargo*; el tutorial repetía la misma frase con el
  mismo cruce. La jerarquía que fijó Eduardo:

      rama de proyectos  →  encargos  →  etapas

  Con el detalle que lo hace entendible: **una rama de proyectos, una vez
  creada, se llama proyecto.** Se crean ramas y se tienen proyectos — por eso
  el cuadro dice «Nueva rama de proyectos» y el aviso de después dice
  «Proyecto "Mudanza" creado». No es una inconsistencia, es el ciclo de vida
  de la misma cosa. Los encargos son las tarjetas de dentro —«son como
  quests», palabras suyas— y las etapas, los pasos de cada quest.

  Él mismo avisó de que suena raro y de que parece faltar un eslabón. Se queda
  así a propósito: es como entiende hoy el asunto, y el vocabulario de la app
  tiene que ser el suyo y no uno más ordenado que no usa nadie.
- **El botón grande crea el contenedor, no lo de dentro.** «Crear mi primer
  proyecto» abría el formulario de un encargo, así que el primer gesto de la
  pantalla ya enseñaba los dos nombres cambiados. Ahora crea la rama de
  proyectos, y sus encargos se añaden con el ＋ de su tarjeta — la misma regla
  que ya regía en Talentos y en Misiones. El botón de la barra dice «Nueva
  rama» en los dos módulos y el nombre largo va en el cuadro, porque en el
  botón ya se sabe en qué pantalla estás.
- **«Sin tope» pasa a «Ilimitados».** Lo pidió él y tiene razón: «sin tope»
  describe la ausencia de una traba, o sea habla del límite y no de lo que
  abres, y en una lista que existe para convencer cada renglón tiene que decir
  lo que ganas. Ramas y talentos se separan además en dos renglones: iban
  juntos en uno solo —«Ramas y talentos sin tope»— y era la línea que más pesa
  contada de la forma más floja.
- **El plan de pago se llama Norata Pro donde se presenta.** «Pro» a secas es
  un adjetivo, no un nombre: no es Disney+ ni Spotify Premium, marcas que ya
  significan algo antes de leer la frase. Un botón que decía «Quiero Pro» le
  pedía a la persona que adivinara de qué producto le hablaban justo en el
  segundo en que decide si paga. El nombre completo va en el cuadro del tope,
  el botón y el rótulo; «Pro» a secas se queda dentro de la pantalla del plan,
  donde el contexto ya lo dijo.
- **La lista del tope tenía tres palomitas y ningún rótulo encima**, así que no
  decía de qué eran. Ahora lleva «LO QUE ABRE NORATA PRO», que además es donde
  el nombre aparece por primera vez.
- **Y el botón de comprar ya no se va bajo el pliegue.** Medido a 375×480: la
  tarjeta pedía 484 px y cabían 455, así que los dos botones quedaban 28 px por
  debajo del borde — se alcanzaban desplazando, en la única pantalla que existe
  para vender. Ahora van pegados abajo y el texto se desplaza por detrás.

### 0.7.18.1 · 27 ago 2026
El tope del plan deja de parecer un borrado, y el ático deja de venderse.

- **Fuera el ático de todo lo que se cobra.** Se prometía en cinco sitios —la
  tabla comparativa, «qué tienes ahora», la lista de lo que abre Pro, la
  pantalla de volver de pagar y el párrafo de Ajustes— y **la función no
  existe**: el ático no filtra por año ni tiene por dónde hacerlo. Era la
  única fila que además restringía VER en vez de CREAR, justo lo que el
  encabezado de este archivo dice que nunca debe existir («si algún día
  aparece un `puedeVer(...)`, algo se torció»). Se va también `LIMITES.atico`,
  no solo la fila: un tope que no lee nadie es la segunda verdad de la que
  avisa `LIMITES`, esperando a que alguien la cablee sin preguntar. Lo decidió
  Eduardo al verlo. Quedan cuatro promesas y dos están construidas —ramas y
  talentos—; los resúmenes del mes y del año y las apariencias siguen
  pendientes, y él está en ello.
- **El cuadro que aparece al topar con un límite era el mismo `ask()` que
  confirma un borrado**: misma caja, mismos dos botones, y una frase que
  describía el tope. Aparece en el instante de mayor intención de compra que
  tiene la app —alguien que está usando Norata y quiere seguir ahora— y lo
  contestaba con una ficha técnica. Ahora lleva **título, icono, lo que abre
  Pro y el precio**, y el título habla de lo que la persona acaba de hacer
  («Llenaste esta rama») y no de lo que no puede hacer. Los botones pasan de
  «Ver Pro» a «Quiero Pro».
- **Las cuatro ventajas salen de comparar `LIMITES.pro` con `LIMITES.libre`**,
  no escritas a mano: es el único texto de la app que se lee con la cartera en
  la mano y no puede contradecir a la tabla comparativa.
- **Tercer tono para el modal, `menta`**, junto a coral y oro. No tiembla ni
  brilla a propósito: el temblor es para lo que se rompe. El tono ya no se
  comprueba con un `=== "oro"` sino que viaja como clase, así que el siguiente
  no obliga a volver a tocar `askBase`.
- **La pastilla de la lista se hundía en el modo claro** y lo cazó la medición,
  no la vista: `--mint-soft` levanta respecto al fondo de la página pero no
  respecto a la tarjeta, que es donde se apoya. De día usa `--card2`, el único
  tono que levanta en los dos modos. El verde lo ponen las palomitas.
- El cuerpo del cuadro va todo en `<span>` aunque sea un párrafo y una lista:
  `#modal-msg` es un `<p>`, y un `<p>` o un `<ul>` dentro de otro `<p>` los
  saca fuera el navegador y desarma la caja sin dejar rastro en el CSS.

### 0.7.18 · 27 ago 2026
El panel de números, mucho más informativo. Cinco cosas nuevas y un arreglo
que cambia lo que decía una cifra.

**El arreglo: «qué versión corre la gente» estaba mintiendo.** Contaba los
pulsos de siete días agrupados por versión, y eso daba un retrato falso: una
sola persona que hubiera abierto la app en tres dispositivos aparecía tres veces,
y seguía apareciendo en dispositivos donde ya había cerrado la sesión — el pulso
quedó escrito ese día y no se borra. Lo cazó Eduardo mirando sus propios
números. Ahora es **una fila por persona: la última versión que vio**.

**El embudo**, de registrarse a seguir esta semana. Cada paso es un trozo del
anterior y lleva escrito cuánta gente se pierde respecto al de arriba, en vez
de dejarlo deducir: «de 41 a 33» obliga a hacer la cuenta cada vez que se mira.

**Dos donas**: desde qué dispositivo y si está instalada o en el navegador. Se
dibujan con `stroke-dasharray` sobre un círculo y no con arcos calculados a
mano — son cuatro números en vez de trigonometría, y no hay redondeo que deje
una rendija entre dos gajos. Con más de cuatro trozos habría que usar barras:
un pastel de ocho gajos no lo lee nadie.

**La constelación gana una segunda serie y sus referencias.** Las barras del
fondo son cuentas nuevas y los puntos personas que abrieron; las líneas
verticales caen en **lunes**, que es lo que permite comparar una semana con la
anterior — una marca cada tres días sueltos no sirve para eso. La de hoy va
entera y las demás punteadas, porque el último día casi siempre está a medias.

**Los catorce días van siempre completos**, ceros incluidos, con
`generate_series`. Antes solo llegaban los días con actividad y la gráfica
mentió sin que se notara: dos días sueltos con una semana de silencio en medio
se dibujaban pegados, como si fueran consecutivos.

**Cifras nuevas**: cuentas sin confirmar el correo, cuentas que nunca abrieron
la app, cuentas que pidieron borrarse, días de uso por persona y aperturas de
la semana. Las tres primeras salen en una tira de avisos **que solo aparece si
hay algo que mirar**: una fila de ceros permanente enseña a no mirarla, y
entonces el día que deja de ser cero tampoco se mira.

**Antes de escribir un solo color se comprobó cada variable contra
`css/estilos.css`.** Es la leccion de 0.7.6.3, donde un `var(--menta)` que aqui
se llama `--mint` pintó la gráfica entera de negro sin dar ningún error.

### 0.7.17 · 27 ago 2026
El ejemplo se mira y ya no se instala, un encargo no se cobra dos veces, y una
rama recién creada deja de perderse al sincronizar.

La segunda mitad de la revisión: Misiones, Habilidades, Proyectos, el ático,
el resumen y la sincronía. Dos fallos, los dos de los que se llevan progreso
por delante — y el ejemplo, que dejó de escribir.

- **«Ver un ejemplo completo» es ahora un previsualizador de verdad.** Antes
  escribía: metía catorce talentos, tres ramas, seis habilidades y cuatro
  misiones en la cuenta, guardaba, y **las subía al servidor**. Sin vuelta
  atrás: para deshacerlo había que ir a Ajustes y borrarlo todo, que se lleva
  por delante también lo que fuera tuyo. Y en plan Gratuito te dejaba con tres
  ramas cuando el tope es una, así que arrancabas pasado del límite el primer
  día. Ahora el estado real se aparta en memoria, el ejemplo se enseña encima
  con lienzo limpio —sin mezclarse con lo tuyo— y al salir vuelve todo como
  estaba. Lo decidió Eduardo: *«nunca altera lo que ya está en la memoria de la
  cuenta del usuario, ya que solo es un previsualizador»*.
- **El candado está en las dos puertas de salida, no en cada botón.** En
  `guardarLocal` (el disco) y en `syncTouch` y `syncRun` (el servidor). Es a
  propósito: dentro del ejemplo se puede tocar TODO —cumplir misiones, mover el
  árbol, abrir cajas—, que es justamente lo que se viene a probar, y taparlo
  acción por acción sería una lista que se queda corta en la primera pantalla
  nueva. `syncRun` importaba más de lo que parecía: por ahí pasan las siete
  puertas de la sincronía, y cerrando solo `syncTouch` bastaba con entrar al
  ejemplo y cambiar de pestaña para que se subiera.
- **Un rótulo amarillo arriba con el botón de salir**, el mismo trato que el de
  «Cuenta de pruebas» y el mismo color a propósito: es el color con el que la
  app avisa de que lo que se ve no es real, e inventarle otro haría creer que
  son avisos de distinta clase. Si están los dos puestos, el de pruebas baja
  38 px para no quedar montado. Y el botón se agrandó a 27 px de alto: es la
  única salida, y fallar el toque ahí deja a alguien mirando datos ajenos.
- **Recargar a media prueba también sale.** No hace falta nada especial: como
  nunca se escribió, lo que carga del disco es lo real.

- **Terminar un encargo pagaba el XP CADA VEZ.** Reabrirlo y volver a cerrarlo
  lo cobraba otra vez, sin límite: uno de 300 XP daba 600 con una sola vuelta
  y 3.000 con diez. Era el atajo más cómodo que tenía la app para inflar una
  habilidad sin hacer nada. Los otros dos módulos ya lo hacían bien y este se
  había quedado atrás —`revertirTalento` devuelve el XP y el dinero, y sacar
  una misión de las terminadas deshace lo cumplido—, así que ahora los tres
  siguen la misma regla: **deshacer dice que aquello no llegó a pasar.** Y se
  avisa en el propio cuadro de confirmación, antes de decidir, no después.
  De paso, la fecha de término se limpia al reabrir: un encargo activo con
  fecha de cierre se colaba en el historial como si siguiera cerrado.
- **Una rama vacía creada en un dispositivo desaparecía al sincronizar.** La
  fusión clona el lado que guardó después, así que `ui` entero venía del más
  nuevo y lo del otro se tiraba. Solo se notaba con las vacías —en cuanto una
  rama tiene un talento dentro, `ramasDe()` la vuelve a apuntar—, y era justo
  la recién creada: la haces en el teléfono, abres la computadora, y ya no
  está. En silencio. Ahora las dos listas de ramas se unen, como todo lo demás
  en ese archivo. El precio, aceptado a sabiendas: una rama vacía borrada
  puede reaparecer si el otro dispositivo aún no se había enterado. Resucitar una
  rama vacía cuesta un clic; perder una recién creada cuesta trabajo. Los
  talentos que llevaba dentro no vuelven — ésos sí tienen lápida.
- **Lo que se revisó y está bien**, para no volver a mirarlo: el XP de las
  misiones no se fuga al arrastrarlas entre columnas ni al terminarlas y
  sacarlas (probado con tres vueltas); las habilidades respetan el techo del
  nivel 10, no bajan de cero, y las permanentes no decaen; el ático conserva
  el XP al guardar y al desplegar; exportar e importar es ida y vuelta sin
  pérdida; y la fusión sigue siendo idempotente, simétrica y con las lápidas
  intactas después del cambio.

### 0.7.16 · 27 ago 2026
Los botones dejan de ser todos verdes, y Talentos vuelve a dejarse editar.

- **Nomenclatura de color, seis niveles**, y la pregunta que los separa es «¿qué
  me pasa si lo pulso sin querer?». Dos clases nuevas: **`btn-linea`** (fondo
  oscuro, borde menta) para lo que solo mira, consulta o lleva a otro sitio, y
  **`btn-aviso`** (luciérnaga) para lo que toca dinero o algo delicado pero se
  deshace. La regla al dudar entre `soft` y `linea`: **¿ese botón escribe algo?**
  Si solo enseña, es `linea`. Queda escrita en `CLAUDE.md`.
- **El reparto, botón por botón.** «Ver mi recibo» y «Comparar los planes» pasan
  a `linea` —no cambian nada—; «Editar suscripción» a `aviso`. «Exportar
  respaldo» a `linea` y **«Importar respaldo» a `aviso`**, que es el que
  reemplaza todos tus datos y estaba pintado igual que exportar. Los del panel
  de números, todos a `linea`: ahí solo se consulta.
- **«Cerrar sesión» deja de ser coral.** No destruye nada —tu progreso sigue en
  tu cuenta y vuelves entrando— y estaba pintado igual que «Borrar mi cuenta»,
  que sí es para siempre. Dos cosas muy distintas con el mismo color, una al
  lado de la otra. Ahora es `aviso`.
- **Lo que NO se tocó, a propósito:** los botones de Misiones, Talentos,
  Proyectos y los formularios. Ahí el reparto ya era correcto —primary para
  guardar, danger para borrar, ghost para cancelar— y recolorear a ciegas
  pantallas que no estoy viendo es la forma más rápida de empeorarlas.
- **El precio dejaba de estar dos veces en tres centímetros.** Salía en la
  cabecera del plan y otra vez en «Qué pagas» justo debajo. Repetido así no
  informa dos veces, ensucia una. La cabecera se queda con qué plan es y qué le
  pasa; la cifra vive en los renglones de recibo. Sigue en la cabecera en los
  dos casos que no tienen recibo debajo: el Gratuito y la cuenta de casa.
- **La tabla de planes, toda a la izquierda.** Los encabezados estaban centrados
  y los valores no, así que el rótulo no caía encima de su columna sino en medio
  de la nada. Ahora cada rótulo empieza donde empiezan sus respuestas — medido:
  cuadran al píxel.
- **Y los avisos del pie, centrados**, que es lo contrario y por el mismo
  motivo: ahí no hay columnas con las que alinearse, son dos frases sueltas
  debajo de un botón que ocupa todo el ancho.

Una revisión a fondo de Talentos que empezó por «no puedo entrar a pantalla
completa» y acabó encontrando tres fallos más, dos de ellos gordos. Todos se
cazaron **midiendo el DOM**, ninguno mirando la pantalla.

- **Editar el mapa reventaba.** El dibujado del puerto ▸ —el punto del que se
  tira para conectar dos talentos— usaba una variable que no existe en ese
  ámbito (`colT`, que vive cien líneas más abajo). Solo se ejecuta con el mapa
  EN EDICIÓN, así que al entrar a editar una rama el SVG se cortaba a medias y
  se llevaba por delante el resto de la pantalla. El parámetro se llama ahora
  `colL` y dice lo que es: un color de línea, ya pasado por `trazo()`.
- **Pantalla completa en una rama vacía no hacía nada.** Ni se abría, ni
  avisaba, ni fallaba: se encendía y se apagaba en la misma vuelta, porque el
  dibujado confundía «vacía» con «borrada». Y es justo cuando más se toca esa
  opción — acabas de crear la rama y vas a llenarla. Ahora se abre y enseña
  qué hacer, igual que en la lista; solo se cierra si la rama ya no existe.
- **Y al borrar la última rama estando dentro**, la capa se quedaba encima
  enseñando una rama fantasma: `renderFullscreen()` vivía después de la salida
  rápida de `renderTree`. Se salía con Escape, pero lo que se veía era mentira.
- **Un apóstrofo en el nombre de una rama dejaba muerta su tarjeta entera.**
  `escapeAttr` convierte la comilla en `&#39;`, el navegador la deshace ANTES
  de leer el JavaScript, y `abrirRama('Rock'n'roll')` es un error de sintaxis:
  dejaban de funcionar a la vez pantalla completa, renombrar, plegar, editar,
  borrar y crear, sin que nada avisara. Nace `enJS()` para el texto que va
  dentro de las comillas simples de un `onclick`, y `escapeAttr` se queda para
  los atributos normales. Vale también para Proyectos y para las categorías.
- **Los topes del plan Gratuito no los aplicaba nadie.** `cabeUnoMas` y
  `planMensaje` estaban escritas, documentadas y pintadas en la tabla
  comparativa desde 0.7.13, y **ninguna pantalla las llamaba**: se podía crear
  sin límite en las cuatro puertas —el teclado, el menú del clic derecho,
  duplicar y el formulario— y abrir todas las ramas que se quisiera. Ahora las
  cuatro preguntan, y `topeAlcanzado()` es el único sitio desde el que se
  avisa: dice qué hay y ofrece ir a ver Pro. Editar lo que ya existe no se
  toca nunca — congelar, nunca quitar.
- **Enfriamiento de medio segundo en Q, W y E.** `e.repeat` solo frenaba la
  tecla sostenida; repicándola —que es lo que hace cualquiera al probar el
  atajo— se sembraba la rama de decenas de talentos en dos segundos, cada uno
  con su guardado, su repintado y su paso de deshacer. Sin aviso a propósito:
  un atajo que no hizo nada por ir demasiado rápido se entiende al segundo
  intento, y un mensaje por cada tecla sería peor que el problema. La C no se
  enfría, que no crea nada.

### 0.7.15 · 27 ago 2026
La cuenta de casa es fundadora, y el lila enciende.

- **La cuenta administradora tiene Fundador puesto**, sin haber pagado. Hacía
  falta por lo práctico —no se puede revisar la app entera topando con los
  límites cada dos pantallas— y se hace en el navegador y no con una fila en
  `suscripciones`. **El motivo de no tocar la base de datos es de negocio, no
  de código:** esa fila contaría como una venta en el MRR, sumaría uno a
  «pagando ahora» y **gastaría uno de los 200 lugares de fundador**. Un plan
  regalado no es una venta y no puede parecerlo en el panel donde se mira si
  esto se sostiene.
- **`deCasa` lo distingue de un fundador de verdad**, y eso cambia lo que dice
  la pantalla: donde iría «$890 MXN, una sola vez» pone «Cuenta
  administradora», y la nota dice que no hay ningún cobro asociado. Sin eso, la
  única pantalla de la app que habla de dinero le estaría diciendo que pagó
  algo que no pagó. Tampoco se le pintan los renglones de recibo ni el botón
  del portal de Stripe: no hay recibo que ver.
- **El modo de pruebas manda sobre esto.** Si hay un plan simulado puesto, gana
  la simulación — si no, la trastienda no podría mirar nunca la app como la ve
  todo el mundo.
- **`planRefrescar()`**, porque el orden no ayudaba: `planCargar` corre antes de
  que el servidor conteste quién es administrador, así que decidía el plan sin
  saberlo. Ahora `revisarAdmin` vuelve a decidirlo cuando llega la respuesta.
- **Resplandor lila** detrás del aro del avatar y de la tarjeta del plan. Es el
  de los cuadros de borrar cuenta —mismo tamaño, misma suavidad— pero
  **quieto**: allí late porque avisa de algo que hay que decidir; aquí es una
  insignia que está siempre en pantalla, y algo que parpadea sin parar delante
  de los ojos deja de leerse como un premio y empieza a leerse como un
  problema.
- **De día no hay resplandor**, que es la regla de la casa y no un olvido: una
  copia borrosa sobre carbón es luz, sobre papel es una mancha. `--lila-halo`
  pasa a `transparent` en claro, así la regla que lo usa es una sola.

### 0.7.14.2 · 27 ago 2026
El plan, en la primera carga y no en la segunda.

- **Entrar con una cuenta de pago mostraba «Gratuito» hasta recargar a mano.**
  Misma cirugía mal rematada que el fallo anterior: el `return` que puse en
  0.7.14 para la adopción de la sesión **cortaba el arranque entero**, así que
  en esa primera carga no corrían **ni `planCargar()` ni `revisarAdmin()`** —el
  plan se quedaba en el «libre» de fábrica y la sección de administración
  tampoco aparecía—. Fuera el `return`: ahora la adopción es una rama, no una
  salida, y todo lo que va detrás corre por los dos caminos.
- **Y el plan se espera ANTES de pintar**, solo por ese camino. En el arranque
  normal se pide sin esperar porque hay una copia guardada de la vez anterior
  que sirve para dibujar ya; pero quien acaba de entrar puede estar estrenando
  dispositivo, y ahí no hay copia. La espera se mete dentro de una que ya
  estaba —la pantalla de carga la puso la puerta al mandarnos—, así que no
  añade tiempo.
- **Con tope de seis segundos**, que es lo que hace que esperar ahí sea seguro:
  `fetch` no trae ninguno y una petición que ni contesta ni falla dejaría a
  alguien mirando «Entrando…» para siempre, justo después de escribir su
  contraseña. Cumplido el plazo se entra igual y el plan se enciende al llegar.
- El desgaste (`applyDecay`) también se había quedado fuera de ese camino.

### 0.7.14.1 · 27 ago 2026
La puerta se olvidaba de guardar la sesión.

- **Entrar dejaba a todo el mundo atorado en el login**, y la causa cabe en una
  línea: `portadaEntrar` deja la credencial en `sync.cfg` **y nada más**. Quien
  la escribía en el dispositivo era `saveSync()`, desde el final de lo que en
  0.7.14 pasó a ser `adoptarSesion` — o sea, del otro lado del reboto. Así que
  la puerta mandaba a la app, la app no encontraba sesión guardada, rebotaba de
  vuelta a la puerta, y así para siempre. Ahora la puerta guarda **lo mínimo
  para que `syncReady()` diga que sí** (`enabled` y `entrada`) antes de mandar;
  el resto lo sigue poniendo `adoptarSesion`, y **`sync.dueño` se sigue sin
  tocar allí**, que es lo que le permite a la app darse cuenta de que se entra
  con otra cuenta.
- **Y el fallo estaba escrito en un comentario que decía lo contrario:** «la
  sesión ya está escrita en el dispositivo (la escribió `sbEntrar`)». No era
  verdad, no se comprobó, y era la línea que sostenía todo el reboto.
- **Cortafuegos del rebote.** Esta es la puerta de la app y no puede quedarse
  dando vueltas pase lo que pase: al tercer viaje se deja de rebotar y el
  formulario se pinta dentro de la app, como antes de 0.7.14. Se pierde la
  separación de pantallas, que es un lujo; no se pierde la forma de entrar, que
  no lo es. La cuenta se borra en cuanto se llega a algún sitio.
- Cerrar sesión sí llevaba a `/login/` — probado en el ciclo completo. Lo que
  se vio antes era la pestaña con la versión anterior todavía cargada.

### 0.7.14 · 27 ago 2026
La puerta se muda a su propia dirección.

- **El login vive en `/login/`** y ya no es una capa encima de la app. Antes se
  cargaban los diecisiete archivos y se dibujaban las cinco pantallas para
  poner encima una tapa con dos campos: quien todavía no tenía cuenta pagaba el
  arranque entero de una aplicación que no podía usar. La puerta carga **seis
  archivos**, y se pudo hacer porque ninguno de ellos ejecuta nada al cargarse
  —todos son declaraciones—, así que traerlos no enciende la app por accidente.
- **`portadaEntrada` se partió en dos, y ahí está toda la gracia.** La primera
  mitad —comprobar si la cuenta está pendiente de borrado y guardar la sesión—
  no necesita nada de la app. La segunda —`adoptarSesion`: bajar el progreso,
  apartar lo de otra cuenta con `stashConflict`, pintar— necesita `state`,
  `syncRun` y las vistas. La puerta hace la primera y manda a la raíz; la app
  hace la segunda al recibir la marca. **No se duplicó una sola línea.**
- **La marca del reboto va en `sessionStorage`, no en la dirección.** Por la
  dirección viajaría a la barra, al historial y a lo que se copie al compartir,
  y lo que hay que pasar es «acaba de entrar», que no es asunto de nadie más.
- **`sync.dueño` NO se toca en la puerta**, y esto era una trampa fina: si la
  puerta lo escribiera, la app encontraría el dueño ya puesto y no detectaría
  que se está entrando con otra cuenta — se mezclarían los datos de las dos en
  vez de apartarlos. Lo escribe `adoptarSesion`, que es quien puede hacer algo
  al respecto.
- **`irALaPuerta()`**, un solo sitio que sabe dónde está el login. Lo usan
  cerrar sesión, el botón de Ajustes sin cuenta y la despedida. Ningún botón
  conoce la dirección: el día que se mueva otra vez, se mueve ahí.
- **Los enlaces de los correos ya mandados siguen funcionando.** Apuntan a la
  raíz y van a seguir llegando durante meses: `sbVolverDeEnlace` y el atajo
  `#olvide` se quedan también en el arranque de la app, y el reboto a la puerta
  se frena cuando el que llega viene de un enlace —mandarlo a `/login/`
  perdería por el camino lo que el enlace traía.
- **Dos arreglos que solo se ven desde la puerta.** El logotipo se pedía con
  ruta relativa y desde `/login/` resolvía a `/login/marca/…`: un 404 y el logo
  roto en la primera pantalla que ve alguien. Y «Probar sin cuenta» cerraba la
  portada para destapar una app que allí no existe, dejando el fondo vacío;
  ahora viaja a la raíz.
- **Sin `manifest` en la puerta**, a propósito: el que se instala es la app. Con
  el manifest allí, quien instalara desde el login se llevaría un acceso directo
  que abre el formulario de entrar para siempre, incluso con la sesión puesta.
- Requiere `https://mi.norata.app/login/` en *Redirect URLs* de Supabase.
  Eduardo lo añadió antes de subir esto.

### 0.7.13 · 27 ago 2026
Fundador tiene color propio, y dos pantallas que faltaban.

- **Fundador pasa del amarillo al lila.** El amarillo ya significa «mira esto»
  en toda la app —un plan que se cancela, un recibo que no se pudo cobrar, la
  trastienda del negocio— y usarlo también para el plan bueno obligaba a leer
  el contexto para saber si era premio o problema. El lila no dice nada más en
  Norata, así que puede decir esto. Sale del octavo de la paleta que ya existía
  (`--paleta-4`), así que no es un color nuevo en la casa.
- **El lila se parte en dos como los demás acentos.** De día el lila vivo
  escrito sobre papel da 4,42 —por debajo del 4,5 que pide un texto—, así que
  para escribir se hunde a `#5b32c0` (6,99 sobre la tarjeta clara) y para
  rellenar se aclara a `#9b6bff`, el único que admite la tinta oscura de
  `--sobre-macizo` con holgura (5,18). Con el vivo tal cual, la tinta encima
  daba 3,67 y la pastilla no se leía.
- **La columna de Fundador deja de ir entera en color.** Si todo destaca, no
  destaca nada — y teñía de premio ocho filas que dicen exactamente lo mismo
  que la columna de al lado. El texto vuelve a ser blanco y solo se marcan las
  dos celdas donde Fundador dice algo que ningún otro plan dice.
- **«Es gratis» y «Pago único»**, en vez de «No se paga» y «Una sola vez». La
  primera dice lo que hay y la segunda lo que no pasa; y «Pago único» es como
  se nombra en el sitio, así que había tres formas de decir lo mismo.
- **Las tres piedras, encima de sus columnas.** Es el mismo dibujo que sale en
  la ficha del mini menú y en la cabecera del plan, así que la tabla se
  reconoce sin leer.
- **Dos tarjetas destacadas, diciendo cosas distintas.** «Recomendado» vuelve
  al anual —de los que se renuevan, es el que sale mejor, y esa comparación se
  puede hacer— y Fundador lleva «Tiempo limitado» en lila. No compiten: el
  primero contesta «¿cuál me conviene?» y el segundo «¿hasta cuándo puedo?».
- **«Qué se desbloquea con Pro»**, y el aviso del portal partido en dos
  párrafos: dónde vas es una cosa y dónde acaban tus datos bancarios es otra.

**Y las dos pantallas que faltaban:**

- **Volver de pagar.** Era un aviso de abajo de cuatro segundos —«Gracias. Tu
  plan se está activando»— para el único momento de la app en el que alguien
  acaba de pagar: se lo perdía quien mirara al teléfono medio segundo tarde, y
  no contestaba «¿ya está?, ¿qué tengo ahora?». Ahora es una pantalla que se
  queda hasta que se cierra, con la piedra del plan y **lo que se acaba de
  desbloquear leído de `LIMITES`**. Tiene **dos estados a propósito**: Stripe
  avisa al servidor por un lado y devuelve a la persona por otro, y a veces
  gana ella —llega antes de que el webhook escriba la fila—. Así que abre
  diciendo que confirma, y `planReintentar` la resuelve; si a los 31 segundos
  el aviso no llegó, lo dice sin alarmar, porque el cobro sí se hizo.
- **La despedida al borrar la cuenta**, en lugar del formulario de entrar.
  Ofrecerle iniciar sesión a quien acaba de pedir que le borren la cuenta es
  invitarle a deshacer lo que acaba de hacer, y la fecha del plazo —lo único
  que hay que recordar— iba en un aviso que dura cuatro segundos. Es un modo
  más de la portada (`adios`), saluda por su nombre —cogido ANTES de vaciar el
  perfil, que si no ya no está— y tiene dos salidas: volver a entrar (que es
  además cómo se recupera la cuenta dentro del plazo) y `www.norata.app`.

### 0.7.12.1 · 27 ago 2026
Un solo aviso donde había dos, y el botón que espera lo dice.

- **El pie legal va centrado.** Alineado a la izquierda se leía como un párrafo
  más de la pantalla; centrado bajo las tres tarjetas se lee como lo que es, el
  pie de esa tabla de precios.
- **Con plan vigente salían DOS avisos seguidos y ninguno servía.** El primero
  contaba lo mismo que el botón que tenía encima. El segundo era el pie legal de
  las tarjetas —IVA incluido, pagos por Stripe, cifrado— puesto en una pantalla
  **donde no se exhibe ningún precio**: informaba de las condiciones de una
  compra que no está ocurriendo. Los dos fuera.
- **En su lugar, a dónde lleva el botón.** Es lo único que hacía falta decir
  antes de pulsarlo: sales de Norata y aterrizas en un sitio con otro nombre y
  otro aspecto, y encontrar los datos de tu tarjeta en una página que no
  reconoces asusta con razón. El texto lo pidió Eduardo **formal**, que es una
  excepción deliberada al tono de la app: donde se habla de dinero, la cercanía
  suena a quitarle importancia a algo. Se sigue tuteando. La frase se arma con
  el nombre del botón, así que en Fundador dice «Ver mi recibo» y habla del
  comprobante en vez de la renovación.
- **«Cargando…» con una rueda girando**, en vez de «Abriendo…» a secas. Un botón
  apagado que solo cambia de palabra se puede leer como que se rompió, y esto
  tarda un segundo largo: hay una llamada al servidor y después un cambio de
  página entero. `botonEsperando()` guarda el **HTML** y no el texto, para no
  dejar pelado un botón que lleve algo dentro. Lo usan los dos caminos que van a
  Stripe —el portal y las tres tarjetas de Elegir—, porque son el mismo gesto y
  dos comportamientos distintos para lo mismo se acaban notando.
- La rueda hereda `currentColor`, así que sale menta sobre el botón suave y
  oscura sobre el macizo sin una sola regla de color; y con movimiento reducido
  **se esconde** en vez de quedarse quieta — un aro partido e inmóvil parece un
  icono roto, y la palabra ya dice lo que pasa.

### 0.7.12 · 27 ago 2026
El modo de pruebas se muda a la trastienda, y trae los planes puestos.

- **Ver la app como si tuvieras otro plan.** Ocho estados —Gratuito, Pro
  mensual, Pro anual, Fundador, y los tres que no se pueden provocar a
  voluntad: cancelándose, sin pagar y terminado—. No se pueden tener las tres
  membresías compradas a la vez, y sin esto la única forma de ver esas
  pantallas era esperar a que le pasaran a alguien. **No abre nada:** cambia lo
  que la app DIBUJA, no lo que el servidor cree; las ramas de más siguen sin
  poder crearse contra la base de datos. Vive en `sessionStorage` —aguanta una
  recarga, para poder navegar mirando, y muere al cerrar la pestaña— y **nunca
  toca la copia de `localStorage`**: si llegara ahí, cerrar la pestaña te
  dejaría creyéndote fundador una semana (ver `PLAN_CADUCA`).
- **`PLAN_REAL`**, que es lo que dijo el servidor sin la simulación encima. Sin
  un sitio donde siga estando la verdad no se puede volver a ella sin preguntar
  otra vez. Fuera del modo de pruebas los dos valen lo mismo siempre.
- **El modo de pruebas ahora cuelga de ser administrador**, y su interruptor se
  fue de «Mi perfil» a «Norata por dentro». El botón estaba a la vista de
  cualquiera y era un botón raro: nadie más que Eduardo tiene dos cuentas de
  Norata, así que a todo el mundo le preguntaba algo que no le pasa — y el «sí»
  de ese botón **quita la confirmación de borrar**. Ofrecerle eso a un
  desconocido es ofrecerle la forma más rápida de perderlo todo.
- **Dos cierres para que no se pueda mirar una app que miente sin avisar.**
  Apagar el modo se lleva por delante el plan simulado; y si el servidor
  contesta que esta cuenta ya no es administradora, `revisarAdmin` borra la
  simulación que hubiera guardada. El rótulo de arriba es lo ÚNICO que avisa, y
  cuelga de lo mismo: sin rótulo, no hay simulación.
- **El rótulo dice las dos cosas**: «Cuenta de pruebas · viendo como Fundador».
  Con el plan simulado, «Cuenta de pruebas» a secas se queda corto — lo que
  engaña no es la cuenta, es el plan, y hay que poder leerlo sin abrir Ajustes.
- **`administracion.sql` gana la receta de mudarse de cuenta** (apartado 5). El
  orden importa y equivocarse deja la app sin ningún administrador: el `insert`
  saca el id de `auth.users`, así que si la cuenta nueva todavía no ha entrado
  nunca a Norata añade **cero filas sin dar error**, y el `delete` que va
  después te deja fuera.

### 0.7.11 · 27 ago 2026
Los planes se llaman como se llaman, y por fin se pueden comparar.

- **Gratuito, Pro y Fundador.** Se acabaron el «plan libre» y el «plan
  completo», que eran dos nombres más para lo mismo y no se correspondían con
  nada de lo que se cobra. Mensual y anual son el MISMO Pro —lo que cambia es
  cada cuánto se cobra, no lo que se abre—, así que las tarjetas dicen «Pro
  mensual» y «Pro anual»: con los nombres sueltos parecían dos productos y
  había que leerse las dos enteras para descubrir que traen lo mismo.
- **Los precios llevan MXN escrito.** Un «$69» a secas lo lee cada quien en su
  moneda, y en dólares Norata parece costar mil trescientos pesos.
- **Pie legal en bolitas**: IVA incluido · Pagos procesados por Stripe · Datos
  cifrados de extremo a extremo. En una frase corrida se leía como relleno.
  Sale de una sola función y va en los dos lados de la sección — quien ya paga
  tiene el mismo derecho a acordarse de que el IVA está dentro.
- **«El que sale mejor» → «Recomendado», y pasa a Fundador.** Lo primero sonaba
  a rebaja de tienda; lo segundo señalaba al anual, que sale mejor solo si
  comparas mes contra mes. Fundador gana por otra razón: no es una suscripción,
  no se renueva, no hay nada que cancelar y no puede subirle el precio.
- **Fuera el contador de lugares.** El cupo no se hace público por ahora. La
  tarjeta sigue diciendo que existe, sin la cifra; `lugaresDeFundador()` se
  queda viva porque la landing la usa.
- **«Editar suscripción»** en vez de «Cambiar tarjeta o cancelar». En Fundador
  el botón sigue diciendo «Ver mi recibo», que es lo único que hay que hacer
  ahí: no es una suscripción.
- **La fila de Ajustes dice «Vigente» en vez del precio**, y la fecha solo sale
  cuando hay una fecha que mirar («Pro anual · Termina el 27 de agosto de
  2027», ahora con mayúscula). El precio ya está dentro dos veces y aquí
  competía con el único dato que esa línea tiene que dar.
- **Comparar los planes.** Un botón que despliega la tabla ahí mismo, sin
  ventana: una ventana taparía justo las tarjetas que se están comparando, y
  obligaría a inventar un piso nuevo. **La tabla sale de `LIMITES`**, que es lo
  que la app aplica de verdad — una comparativa escrita aparte es la forma más
  rápida de prometer un tope que el código no respeta. Se desplaza dentro de su
  caja y nunca empuja la página de lado.
- **El distintivo de fundador existe de verdad**, no es una promesa de la
  tabla: anillo dorado alrededor del círculo de la cuenta (`.avatar.es-fundador`)
  y la piedra con corona en vez de la tallada. El anillo se pone en
  `avatarHTML` y no en `avatarPinta`, porque la portada dibuja el círculo de
  quien entró la última vez y ahí todavía no se sabe qué plan tiene nadie.

### 0.7.10.1 · 27 ago 2026
El service worker dejaba pegada la página de error.

- **Una respuesta mala ya no se guarda en la caché.** GitHub Pages tarda un
  minuto largo en publicar, y quien recargue justo en ese hueco puede pedir un
  archivo que todavía no está: el servidor contesta 404 con una página de
  HTML, el navegador la ejecuta como si fuera JavaScript y la app arranca a
  medias — «perkStatus is not defined», que es la primera función que falta al
  pintar el Resumen. Hasta ahí es mala suerte y se arregla recargando. Lo que
  lo hacía grave es que el service worker **guardaba esa página de error igual
  que un archivo bueno**, así que recargar seguía sirviendo el error hasta la
  siguiente versión. Ahora se comprueba el estado: lo que no viene bien ni se
  guarda ni se sirve si hay una copia buena de antes.
- **El service worker deja de meterse en las peticiones de Supabase.** Se
  metía en todas y guardaba en la caché lo que contestara el servidor de
  datos, que es de otra casa: no sirve para nada sin conexión —hace falta la
  sesión— y devolver una copia vieja de una consulta es peor que devolver el
  error. Ahora solo toca lo del propio origen.
- **Sin red y sin copia, un error de verdad.** `caches.match` devuelve
  `undefined` cuando no hay nada guardado, y un `undefined` dentro de
  `respondWith` reventaba con un error de tipo que no decía nada de lo que
  había pasado.

### 0.7.10 · 27 ago 2026
Ajustes vuelve a ser una pantalla, y el plan por fin dice algo.

- **Se retira la ventana emergente de Ajustes.** La sección ya no se abre en
  una caja flotante: el mini menú del engrane lleva a la pantalla de Ajustes,
  con su índice a la izquierda, que es la forma que tenía antes. Esto arregla
  de paso el fallo que lo destapó —minimizar el navegador estando dentro de la
  ventana dejaba los ajustes a medio camino entre los dos tamaños— porque la
  mudanza que se rompía ya no existe: los bloques no viajan a ningún sitio.
  **El mini menú se queda**; lo único que cambia es dónde aterriza.
  Desaparecen `#ajustes-modal`, `#ajustes-host`, las funciones
  `abrirVentanaAjustes` / `cerrarVentanaAjustes` / `prepararVentanaAjustes`
  (ahora es una sola, `abrirAjustes`) y todo el CSS `.am-*`.
- **«Almacenamiento» pasa a «Mi almacenamiento»**, que es como se llaman las
  otras tres.
- **«Los números» pasa a «Norata por dentro»**, con la gráfica en vez del mando
  de videojuego y en luciérnaga en vez de menta. Las cuatro primeras son
  ajustes de quien usa la app; esta es la trastienda del negocio, y con el
  mismo verde y la misma forma parecía una quinta cosa tuya.
- **Los tonos de las filas de Ajustes se nombran `t-oro` y `t-coral`** (antes
  había un solo `riesgo` que ya no usaba nadie). Oro es «mira esto» y coral es
  «esto va mal»; los pintan el índice, el mini menú y la cabecera del plan
  leyendo todos de `planTono()`, para que no puedan discrepar.
- **Tres piedras, una por nivel de plan**: `plan-libre` desnuda, `plan-pro`
  tallada y `plan-fundador` con corona. Comparten silueta a propósito — se ven
  en fila y así se nota que una crece en vez de haber que aprenderse tres
  dibujos. Mensual y anual son la MISMA piedra: lo que cambia es cada cuánto se
  paga, no lo que se abre.
- **La fila «Mi plan» dice qué plan hay.** Decía «Qué tienes abierto y cómo
  cambiarlo», que se lee entera sin enterarse de nada; ahora dice «Anual · $590
  al año», «Fundador · $890, una sola vez» o «Anual · termina el 14 de marzo»,
  y se pone en luciérnaga cuando el plan está contando sus últimos días.
- **La ficha del mini menú lleva el plan debajo del correo**, con su piedra
  pequeña. Era la segunda pregunta que traía a la gente aquí y hasta ahora
  había que abrir una sección para contestarla.
- **La sección Mi plan, entera.** Cabecera con la piedra, el nombre y el
  precio —que no salía por ningún lado una vez pagado, que es justo cuando se
  busca—; los renglones de recibo (qué pagas, siguiente cobro o hasta cuándo);
  y la lista de lo que hay abierto, leída de `LIMITES` y no copiada a mano, así
  que sube sola el día que suba un tope. El plan libre se pinta igual: también
  es un plan, y antes su sección contestaba «qué te vendemos» en vez de «qué
  tienes».
- **El apodo baja de 24 a 20 caracteres** y el tope se escribe en pantalla. No
  vive solo en su campo: sale en el saludo del Resumen, en la ficha del mini
  menú y en los correos, y con 24 ya se salía por el borde de la ficha.

### 0.7.9.1 · 27 ago 2026
La puerta, las negritas y la caja de despedida en su sitio.

- **La puerta se leía como un edificio.** Tenía la hoja estrechándose por
  arriba y por abajo, y ese doble escorzo sobre un rectángulo alto es la
  silueta de una torre. Ahora la hoja es un **paralelogramo** —los dos lados
  verticales miden lo mismo— y el suelo va partido en dos trazos, que es lo
  que remata la lectura.
- **La papelera pasa a `ICON_LIST`**, así que ya se puede elegir para una
  habilidad o un talento. Va al final de la lista a propósito: la asignación
  automática es `ICON_LIST[n % largo]` y meterla en medio le cambia el icono
  por defecto a todo el mundo.
- **En negrita solo lo que cambia de una persona a otra**: su correo, el plazo
  y su fecha. El resto es igual para todos, y resaltarlo también sería no
  resaltar nada. El correo pasa por `escapeHtml` porque ahora el mensaje viaja
  como HTML.
- **La caja del motivo**: pegada a lo de arriba, con tope de 500 caracteres
  **escrito en pantalla** —un tope que solo se descubre cuando el teclado deja
  de responder es un tope roto— y con el contador cambiando de color al
  llenarse. Nuevo texto de ejemplo.
- **`limpiarLibre()`**, que es por dónde pasa lo que se escriba: fuera los
  signos de menor y mayor, fuera los caracteres de control, los enters de más
  recortados y el tope aplicado otra vez. El `maxlength` del campo es del
  navegador y se quita en dos segundos; esto es la segunda barrera, y el día
  que el motivo se mande a algún sitio hará falta **una tercera en el
  servidor**, que es la única que cuenta de verdad.

Y tres fallos de maqueta que se veían y no se sabía por qué:

- **`#modal-msg` tiene `white-space: pre-line`**, que es justo lo que quiere un
  mensaje de texto —sus saltos se ven como párrafos sin escribir HTML— pero en
  modo HTML se vuelve en contra: **los saltos y la sangría del propio archivo
  se dibujaban como huecos de verdad**, y un cuadro con tres campos acababa
  con tres líneas vacías repartidas por dentro. Acotado al modo texto.
- **El contador heredaba los estilos de la pregunta**, porque `> span` los
  cogía a los dos: le ponía su color —de ahí que no cambiara al llenarse— y
  un `display: flex` que anulaba el `text-align: right`. Cada uno con su clase.
- **El bloque del motivo usaba `block`** y los saltos de línea del HTML abrían
  una línea vacía antes de cada elemento. Con `flex`, que ignora el espacio en
  blanco suelto, los huecos son los que dice `gap` y nada más.


### 0.7.9 · 27 ago 2026
Las ventanas de borrar, con icono y con una pregunta al final.

- **Dos iconos nuevos**: `puerta` —entreabierta, con su picaporte— y
  `papelera`. Los dos con el mismo trazo de 1,8 y comprobados dentro del
  lienzo de 24, para que no desentonen con los cuarenta que ya había.
- **«Vaciar la app»** estrena papelera y el título «Vas a vaciar la app.»
- **«Borrar mi cuenta»** estrena la puerta, el título «Estás a punto de borrar
  tu cuenta.» y el texto nuevo, con los 30 días naturales y lo que se pierde
  del plan pagado.
- **Una caja para contar por qué te vas**, opcional y estirable, debajo de la
  frase de confirmación. **Todavía no se manda a ninguna parte**, y está
  escrito así en el código: `guardarMotivoDeBaja()` es el único sitio donde
  habrá que enchufar el envío, el mismo que usará el botón de reportar fallos.

Y dos fallos que salieron de comprobarlo, los dos anteriores a esta tanda:

- **Había un círculo gris vacío** encima del texto en todas las ventanas que
  no piden icono. `hidden` no escondía nada: ese atributo trae `display: none`
  de la hoja del navegador y el `display: flex` del CSS le ganaba por ser de
  autor. Lo raro es que solo se veía donde NO había icono, que es justo lo que
  lo hacía difícil de atribuir.
- **El modal se dibujaba 34 px más abajo de donde debía, siempre.** La
  transición sobre `transform` no llegaba a correr nunca y la tarjeta se
  quedaba con el desplazamiento inicial puesto — medido: quitando la
  transición a mano, `transform` pasa a `none` al instante. En una pantalla de
  480 px de alto eso recortaba los botones por debajo sin que se viera que
  faltaba algo. **Quinta vez que muerde una transición**; el remedio, el de
  siempre. No se pierde ninguna animación, porque la que había no ocurría: la
  entrada la hace el velo del fondo, que sí funciona.


### 0.7.8.2 · 27 ago 2026
El fundador tiene su propio aviso, en luciérnaga.

**Un fundador que borra su cuenta no rompe nada: pierde algo.** Y es el único
caso de toda la app donde «puedes volver a contratarlo» sería mentira — los
lugares son 200 y no se reponen. Así que tiene pantalla propia, con corona, y
le dice que si algún día quisiera volver el plan podría estar agotado. También
le recuerda que «Vaciar la app» le deja la cuenta y su lugar intactos, que casi
siempre es lo que de verdad quería.

**No es un candado**: dos botones, y el peso puesto en quedarse. El coral se
reserva para lo que sí se rompe; el oro es para lo que tiene un coste que no
se ve. Pintar esto de rojo lo convertía en una alarma que no era.

Y dos arreglos que salieron de comprobarlo:

- **El borde del modal llevaba congelado desde siempre.** `.modal-card` tenía
  `transition: 0.22s` sobre *todas* las propiedades, y ahí dentro caía
  `border-color`, cuyo valor sale de una variable — el caso exacto que Chrome
  no detecta. El borde se quedaba en `--line` para siempre, también en las
  alarmas coral; no se notó nunca porque el aro que se ve lo dibuja el
  `box-shadow` de la animación, no el borde. Ahora la transición es solo de
  `transform`. **Es la cuarta vez que muerde lo mismo.**
- **Red de seguridad en pantallas bajas.** A 375×480 el aviso del fundador
  terminaba justo en el borde inferior: cabía por un pelo, y con una letra un
  punto mayor los botones se salían sin que se viera que faltaba algo. Ahora
  la caja se desplaza por dentro y el botón siempre se alcanza.


### 0.7.8.1 · 27 ago 2026
El candado de la cuenta preguntaba lo que no era.

**Preguntaba `esPro()` y tenía que preguntar `renueva`.** Lo cazó Eduardo
mirándolo: quien ya pidió la baja conserva el plan hasta su fecha —así lo
quisimos, y por eso `vence_el` no se mueve al cancelar— pero no tiene ningún
cobro pendiente. Bloquearlo era retenerle la cuenta por algo que ya resolvió.
Al **Fundador** le pasaba lo mismo y era más absurdo: paga una sola vez, no se
renueva nunca, y aun así no podía irse jamás.

Ahora solo se para quien tenga la renovación encendida, que es el único caso
en el que borrar le costaría dinero. A quien sí puede irse pero le queda plan
pagado se le **dice** que ese tiempo se pierde, y se le deja seguir: es su
decisión, no la nuestra.

Y el aviso, reestructurado:

- **Un título**, con la misma escala que las tarjetas del tutorial. El grito
  se lo queda él, que es de una línea.
- **El cuerpo vuelve a ser cuerpo**: blanco, sin negrita y alineado a la
  izquierda. Todo el párrafo en coral y en negrita se leía como una sola voz
  gritando, y entonces no destaca nada — lo contrario de lo que busca un
  aviso.


### 0.7.8 · 27 ago 2026
La zona de peligro, con las dos salidas bien separadas y un candado nuevo.

**Con un plan vigente ya no se puede borrar la cuenta.** El motivo es de
dinero: borrarla se lleva su fila de `suscripciones` por el `on delete
cascade`, pero **no cancela nada en Stripe**, así que quien se fuera así
seguiría pagando una cuenta que ya no existe. Ahora sale un aviso que lo
explica y deja a la persona en «Mi plan» para que cancele primero.

Ese aviso estrena tres cosas del modal, que sirven para cualquier otro:

- **Un icono arriba**, que dice de qué va antes de que el ojo llegue a la
  primera línea.
- **Fijo: el clic fuera no lo cierra.** Hay mensajes que existen para leerse,
  y en esos un clic distraído a dos centímetros no puede valer como
  «entendido».
- **Un solo botón**, sin «Cancelar», porque no es una pregunta.

**Va lo primero de todo, antes del «¿seguro?»**, y lo pidió Eduardo: si de
todas formas no va a poder, hacerle recorrer dos pantallas y escribir una
frase para acabar en un no es tomarle el pelo.

**Y borrar la cuenta ya tiene su última parada**, la misma caja animada que
tenía borrar los datos. Faltaba justo donde más se necesita: vaciar la app se
deshace volviendo a capturar, borrar la cuenta arranca un plazo de 30 días.

De la caja en sí, tres arreglos que se veían:

- **Cada acción lleva su título** («Vaciar la app», «Borrar la cuenta») y una
  línea entre las dos. Son dos cosas distintas y de nombre parecido, una
  encima de otra: leídas de corrido se confundían.
- **Los párrafos ya llenan el ancho.** Se recortaban a 66ch —buena tipografía
  en general— y al lado de un botón que sí ocupa todo dejaban un escalón a la
  derecha que parecía un fallo de maqueta.
- **El texto ya no tira a amarillo.** `--peligro-nota` era un tostado
  (`#c6a89f`) que sobre el fondo coral de la caja se leía sucio; ahora es un
  neutro con el punto justo de calidez.


### 0.7.7.1 · 27 ago 2026
El ciclo del cobro, cerrado y probado de punta a punta con dinero de verdad.

**Cancelar no apagaba el plan en la base.** Se canceló desde el portal de
Stripe, el aviso llegó, la fila se actualizó… y `renueva` seguía en `true`.
Misma causa que la fecha de 0.7.7: `cancel_at_period_end` es el campo de
siempre y en las versiones nuevas de la API de Stripe ya no basta —no da
error, llega vacío—. Ahora se pregunta por cuatro caminos (`cancel_at_period_end`,
`cancel_at`, `canceled_at`, `cancellation_details.reason`) y basta con que uno
diga que sí, porque **equivocarse tiene un precio muy desigual**: decir «se
renueva» de quien ya canceló le promete algo que no va a pasar; decir «no se
renueva» de alguien activo solo enseña una fecha de más.

Queda además una línea de diagnóstico en el registro de `cobro` con esos
cuatro campos —solo los nombres y si vienen o no, nunca datos de nadie—, para
que la próxima vez que Stripe mueva uno se vea en diez segundos.

**Y una palabra:** «Se renueva solo el 27 de agosto» se leía como *solo ese
día* en vez de *sin que hagas nada*. Ahora lo dice entero.

Comprobado contra la base después de pagar de verdad: al cancelar, `renueva`
pasa a `false`, `vence_el` **no se mueve** y el plan sigue encendido hasta esa
fecha. Es la regla que sostiene todo lo demás.


### 0.7.7 · 27 ago 2026
«Mi plan», dentro de Ajustes, y el primer cobro de verdad.

- **La pantalla que faltaba.** Hasta ahora el cobro existía entero por dentro
  pero no había ni un botón: la única puerta era escribir `?comprar=anual` en
  la dirección. Ahora hay una sección en Ajustes que dice qué tienes y, si no
  tienes nada, enseña los tres planes. Seis estados, todos comprobados: sin
  cuenta, libre, activo, cancelado-pero-vigente, fundador e impago.
- **A quien canceló se le dice que sigue teniéndolo**, con la fecha. Es la
  frase que más importa de toda la pantalla y por eso está separada de las
  demás: quien cancela no pierde lo que ya pagó.
- **Un fallo del cobro, encontrado pagando de verdad.** El primer pago guardó
  `vence_el` vacío y el plan no se encendía. Stripe movió `current_period_end`
  de la suscripción a cada uno de sus renglones en las versiones nuevas de su
  API, y el campo viejo no da error: devuelve vacío. `cobro` ahora prueba las
  dos rutas. Se corrigió sin volver a cobrar, reenviando el aviso desde el
  panel de Stripe.
- **Y otro de CORS.** `pagar` y `bienvenida` no permitían la cabecera `apikey`,
  que la app sí manda, así que el navegador cortaba la llamada antes de salir
  y solo se veía un «Failed to fetch». Las dos redesplegadas.

Los límites del plan libre siguen declarados y sin aplicarse en ninguna
pantalla. Ese sigue siendo el paso siguiente.


### 0.7.6.3 · 26 ago 2026
La gráfica del panel salía en negro, y ahora es una constelación.

**Las barras se pintaban de negro** porque el SVG llevaba escrito
`fill="var(--menta)"` y en Norata esa variable se llama `--mint`. Un color que
no resuelve **no avisa de nada**: no hay error en consola, simplemente sale
negro. Por eso ningún color del panel se escribe ya en un atributo del SVG
— todos viven en clases del CSS, donde sí se pueden comprobar.

**Los números del eje salían achatados** por `preserveAspectRatio="none"`, que
estiraba el lienzo para ocupar el ancho y de paso deformaba el texto de
dentro. El comentario del código decía que las fechas se dibujaban fuera de
esa escala y era mentira: estaban dentro. Ahora el viewBox es proporcional.

**Y el dibujo cambia de barras a puntos unidos por un hilo**, que lo pidió
Eduardo y encaja con la casa: el árbol de Talentos ya es una constelación. Un
día sin nadie no deja un hueco — deja un punto apagado, porque un hueco se lee
como «falta el dato» y un punto tenue como «ese día no vino nadie».

**Al añadir color a un SVG dibujado desde JavaScript, comprobar el nombre de
la variable contra `css/estilos.css` antes de darlo por bueno.**

### 0.7.6.2 · 26 ago 2026
El panel de números ya no depende de que el cobro esté desplegado.

`metricas()` leía la tabla `suscripciones` sin comprobar que existiera. Sin
`planes.sql` corrido, la consulta moría con «no existe esa tabla», **PostgREST
traduce ese error a un 404**, y la app lo leía como «falta administracion.sql»
— que estaba puesto y correcto. Un mensaje que acusa al archivo equivocado
cuesta más que el fallo.

Ahora el bloque del cobro se calcula aparte y solo si la tabla existe, con
`to_regclass` y `EXECUTE` (una consulta escrita a pelo contra una tabla que no
existe ni siquiera se puede planificar, aunque un `if` no la deje correr). Sin
cobro desplegado, esa caja lo dice en una línea en vez de enseñar ceros.

Y el mensaje de error se quedó honesto: **un 404 de PostgREST significa tanto
«la función no existe» como «falta algo dentro de ella»**, así que ya no se
acusa a un archivo por su número.

### 0.7.6.1 · 26 ago 2026
El panel de números aparecía en el teléfono y no en la computadora.

La pantalla de Ajustes ya preguntaba por las secciones a `seccionesAjustes()`
—que añade las que solo existen para algunas cuentas— pero el **mini menú** y
la **ventana de escritorio** seguían leyendo la constante `AJUSTES_SECS`. Los
tres sitios listan lo mismo y solo uno se había actualizado.

**Al añadir una sección de Ajustes hay que tocar los tres**, y el que se olvida
siempre es el mini menú, porque en el teléfono no existe y ahí todo se ve bien.

### 0.7.6 · 25 ago 2026
El panel de números, dentro de Ajustes y solo para quien administra. Todavía
no enseña nada: falta correr `supabase/administracion.sql` y darse de alta a
mano como administrador — los dos pasos están en `supabase/LEEME.md`.

La pregunta que lo ordenó todo fue de Eduardo: si el panel vive dentro de la
app, ¿cómo se evita que lo vea cualquiera? La respuesta es que **esconder el
botón no protege nada** —cualquiera puede leer el JavaScript, sacar el nombre
de una función y llamarla desde su consola— y que lo único que protege es que
el servidor compruebe quién pregunta antes de contestar. De ahí el reparto:

- **`supabase/administracion.sql`** — la tabla `administradores`, sin ninguna
  política de RLS, igual que `ajustes_negocio`: no se lee ni se escribe desde
  fuera. Y **no es una marca en los metadatos de la cuenta a propósito**, que
  es el error clásico: en Supabase el propio usuario puede escribir sus
  metadatos, así que un `es_admin` guardado ahí se lo pone cualquiera.
- **`metricas()`** comprueba el permiso en su primera línea, antes de tocar un
  solo dato, y devuelve **totales y nunca filas de nadie**: «23 personas
  activas», jamás «la cuenta X abrió el martes». Eso es lo que permite que el
  aviso de privacidad siga siendo verdad aunque el panel exista.
- **Todo en una sola llamada** y no seis: el panel las quiere juntas y seis
  viajes desde un teléfono se notan.

Lo que se ve dentro: la gente (cuentas, activos, retención a 30 días, cuántos
volvieron, cuántos la instalaron, cuántos usan los dos dispositivos), una gráfica
de los últimos catorce días, el estado del cobro con los lugares de fundador,
qué versión corre cada quien, y lo que se rompe.

- **Los tropiezos son nuevos.** La red de seguridad de `index.html` ya avisaba
  al usuario, pero lo que pasó no lo sabía nadie. Ahora lo apunta, y se agrupa
  por día + versión + sitio + mensaje: un fallo dentro de un bucle escribiría
  miles de filas iguales y se comería el plan gratis en una tarde; aquí el
  quinto mil solo suma uno al contador.
- **Se apunta desde antes de tener sesión**, que es justo lo contrario de lo
  que parece razonable: los errores que más importa cazar son los que impiden
  arrancar, y ésos nadie podría reportarlos desde dentro. Como ese script corre
  antes que toda la app, deja lo que pilla en una lista y `sbVaciarTropiezos()`
  la recoge cuando ya hay con qué mandarla.
- El mensaje se recorta a 300 caracteres por dos motivos distintos: un volcado
  completo arrastra sin querer lo que hubiera en las variables —y ahí puede ir
  el nombre de la misión de alguien—, y un índice único sobre texto sin límite
  revienta pasados unos 2.700 bytes.

El botón para dar los errores por vistos **no los borra**: un error que vuelve
después de darlo por visto es información, y borrarlo la perdería. Se apagan.

### 0.7.5 · 25 ago 2026
Los cimientos del cobro. Todavía no cobra nada: falta correr `planes.sql`,
crear los tres productos en Stripe y desplegar las dos funciones — los pasos
están en `supabase/LEEME.md`. Mientras tanto, todo el mundo sale como «libre»
y los botones de pagar avisan de que el pago aún no está disponible.

Qué queda puesto:

- **`supabase/planes.sql`** — la tabla `suscripciones`, con RLS que deja leer
  solo lo propio y **ninguna regla de escritura para nadie**. La única mano
  que escribe es la función `cobro`, con la llave de servicio, que jamás baja
  al navegador. Más `mi_plan()`, que decide si el plan sigue vigente contra el
  reloj del servidor —mover el del teléfono no revive nada— y
  `lugares_fundador()`, el contador del cupo, que sí puede preguntar
  cualquiera porque es un número.
- **`supabase/functions/pagar/`** — pide a Stripe una página de cobro y
  devuelve su dirección. También abre el portal donde se cancela. Las
  direcciones de vuelta están escritas aquí y no se aceptan del cuerpo de la
  petición: una que llegue de fuera convierte esto en un trampolín con la
  marca de Stripe detrás.
- **`supabase/functions/cobro/`** — el aviso de Stripe. Comprueba la firma
  antes que nada, y en vez de creerse el aviso vuelve a preguntarle a Stripe
  cómo está esa suscripción: así deja de importar que los avisos lleguen tarde
  o desordenados.
- **`js/10d-plan.js`** — la capa de la app: `esPro()`, `cabeUnoMas()`,
  `planPermite()`, los límites en un solo sitio y los textos de cuando alguien
  topa con uno. Empieza explicando que **nada de ese archivo es seguridad**, y
  por qué eso está bien.

Los límites del plan libre quedan declarados (una rama, doce talentos, el año
en curso del ático, el resumen de la semana), pero **todavía no están puestos
en ninguna pantalla**: los cuatro módulos siguen sin tope para todos. Ponerlos
es el paso siguiente, y va aparte a propósito — el cobro tiene que estar
probado antes de que empiece a decirle que no a nadie.

### 0.7.4.1 · 25 ago 2026
El amarillo que quedaba suelto, y la etiqueta de cuenta de pruebas.

- **La barra de «A 45 XP del nivel 2» del Resumen seguía con el tono crudo.**
  No pasaba por ninguno de los ayudantes: su color se ponía a mano en una
  variable (`--c`) que se me escapó en los repasos. Y su carril era un blanco
  al 10% —pensado para carbón—, así que sobre una tarjeta clara no era ningún
  carril. Ahora usa `--carril` y el tono de línea que eligió Eduardo.
- **Con ella, otras tres del mismo tipo**: las áreas de la bienvenida
  (`--oc`), el icono grande del tutorial (`--tc`) y la segunda barra del
  Resumen. Las cuatro se ponían a mano y ninguna cambiaba de cara.
- El borde del cuadro de descanso era un blanco translúcido: invisible sobre
  una tarjeta clara. Pasa a `--borde-suave`.
- **La etiqueta de «cuenta de pruebas» cambia de forma.** Era un recinto
  punteado alrededor de la pantalla entera con la etiqueta colgada de una
  esquina; ahora es una pastilla ámbar colgada del centro de arriba, sin
  marco. Lo eligió Eduardo viendo el rótulo de la prueba de tonos puesto así.
  El marco no decía nada que la pastilla no diga, y competía con todo lo que
  hay dentro.

### 0.7.4 · 25 ago 2026
Los ocho tonos que eligió Eduardo mirándolos, y la etiqueta que se salía.

- **Los ocho tonos de línea salen del veredicto**, no de la cuenta. Eduardo vio
  la app entera con los tonos crudos (la prueba de 0.7.3.1) y decidió uno por
  uno. Van por debajo del 3 sobre 1 que pide una línea, y es a propósito:
  entre el número y el color de la marca, eligió el color.

  | | antes | ahora | qué pidió |
  | --- | --- | --- | --- |
  | menta | `#04905e` | `#039b64` | el de antes, un pelín más claro |
  | amarillo luciérnaga | `#987c16` | `#c69f15` | a medio camino del crudo |
  | coral | `#d85337` | `#ff603d` | el crudo tal cual |
  | lila | `#7d50ea` | `#7d50ea` | el crudo tal cual |
  | celeste | `#1d87b6` | `#2099cf` | el crudo, un pelín más oscuro |
  | verde | `#32902f` | `#3eba37` | el crudo, un pelín más oscuro |
  | rosa | `#e53c79` | `#f03e7e` | el crudo tal cual |
  | acero | `#5e81b0` | `#6287b8` | el crudo tal cual |

- **El TEXTO no se tocó.** Ahí un tono flojo no es un contorno pálido: es una
  cifra que no se puede leer. Sigue hundiéndose a medio camino del carbón, y
  medido en diez pantallas ningún texto se ve peor de día que de noche.
- **La etiqueta de «cuenta de pruebas» se salía por arriba.** Colgaba del borde
  del marco y el marco iba pegado a los cuatro lados, así que quedaba diez
  píxeles por encima de la pantalla: se veía cortada por la mitad. Ahora el
  marco se mete hacia dentro contando el hueco que reserva el dispositivo —la
  muesca, la barra de estado— y la etiqueta cae entera dentro. Medido en
  escritorio y en teléfono.
- Y el aviso de deslizar para actualizar, por lo mismo: arrancaba en el borde
  de arriba y en un teléfono con muesca el primer tramo del tirón no se veía.
- Fuera la prueba de tonos crudos, que ya cumplió. **El patrón se queda
  escrito en `CLAUDE.md`** para la próxima: lo que pueda estropear la
  experiencia se sube apagado, detrás de un parámetro en la dirección.

### 0.7.3.1 · 25 ago 2026
Un rótulo y una prueba para mirar.

- El amarillo pasa a llamarse **amarillo luciérnaga** en todas partes. Con
  «luciérnaga» a secas había que acordarse de que era el amarillo.
- **Modo de prueba «tonos crudos»**, temporal, para que Eduardo juzgue con
  los ojos si los ocho colores aguantan sin moverse ni un punto. Se enciende
  con `?tonos=crudos` y se apaga con `?tonos=normal` o cerrando la pestaña;
  vive en `sessionStorage` para que no se quede pegado como si fuera un
  ajuste, y lleva un rótulo arriba que recuerda que la pestaña está en modo
  prueba. Solo hace algo de día: de noche los ocho ya están crudos.

  Pone a cero TODO lo que mueve un color de día —`--hundir`,
  `--hundir-trazo`, las ocho versiones de línea y los tres acentos de la
  app—. Medido con la prueba encendida: 3.739 sitios con el tono exacto y
  cero tonos derivados, y 160 sitios por debajo de 3 sobre 1. El peor es el
  amarillo luciérnaga, en 1,37.

  **Para quitarlo** cuando haya veredicto: el bloque `html.claro.crudo` y
  `.marca-prueba` en `css/estilos.css`, el trozo que lee el parámetro en
  `index.html`, y su `<div>`.

### 0.7.3 · 25 ago 2026
Repaso general del modo claro, módulo por módulo.

Salió de una pregunta de Eduardo —«¿estás usando los colores que te di?»— y
la respuesta medida era: en los rellenos sí, en las líneas no del todo.

- **La regla que faltaba: cuánta superficie ocupa.** Un cuadrado relleno se ve
  a cualquier tono; una raya de 2 px o un aro de 4, no. Así que el aro de una
  misión, el contorno de un nodo, el arco de un anillo y lo lleno de una barra
  pasan todos por `trazo()`, aunque parezcan rellenos.
- **Y `trazo()` deja de hundir un porcentaje fijo.** Cada color tiene ahora su
  propia versión de línea, la mínima que llega a 3 sobre 1. Con el 35% igual
  para todos, al coral —que necesitaba un 16%— se le aplicaba lo mismo que al
  amarillo —que necesita un 40%— y salía color ladrillo. El lila no se mueve
  nada; el rosa y el acero, un 5%.
- **Arreglado el aro de progreso, que era invisible.** Iba en el tono exacto
  sobre un carril del color de los bordes: para el amarillo eso daba 1,05
  sobre 1, o sea, no se veía cuánto llevabas. Ahora hay un `--carril` aparte
  del tono de los bordes —un borde tiene que apenas notarse y un carril tiene
  que dejar ver por dónde va lo lleno— y el arco va en la versión de línea.
- **Y el aro de una misión pendiente**, que en amarillo daba 1,37.
- Los bordes de día suben un punto. Sobre papel hay menos margen que sobre
  carbón: el borde de un campo de texto daba 1,14 contra la página —o sea, no
  había borde— y de noche ese mismo borde da 1,45.
- Las líneas del motivo ilustrado también pasan por `trazo()`: eran el tono
  exacto sobre un cielo claro.

Medido en 14 pantallas: ningún texto, borde, aro ni barra se ve peor de día
que de noche. De día quedan 30 líneas por debajo de 3 sobre 1 y de noche 48,
y son las mismas: bordes de tarjeta y cosas apagadas a propósito.

### 0.7.2 · 25 ago 2026
El modo claro deja de tener verde pasto, y el árbol deja de verse sucio.

- **El isotipo pasa a `#00cc7f` sobre fondo claro**, que es el verde de la
  marca. Cambia solo en la barra lateral, en la pantalla de carga y en el
  logotipo de la portada; de noche sigue siendo el menta de siempre.
- **Escribir con un acento deja de ser lo mismo que rellenar con él.** De
  noche el mismo tono hace las dos cosas porque es claro; de día no puede,
  así que cada acento se parte en dos mitades sacadas del mismo tono vivo:

  | | rellenar | escribir y trazar |
  | --- | --- | --- |
  | menta | `#00cc7f` | `#007046` |
  | amarillo luciérnaga | `#f5c314` | `#755c05` |
  | coral | `#ff603d` | `#bd2200` |

  El verde de antes (`#136b4e`) tenía el matiz parecido pero la saturación al
  70%, y por eso se leía como verde pasto en vez de como el verde de Norata.
  Los nuevos tienen el matiz y la saturación exactos del vivo: solo cambia la
  luz. El botón de "Nueva rama" es ahora `#00cc7f` con tinta oscura —8,67
  sobre 1— igual que de noche.
- **El árbol de talentos deja de brillar de día.** Cada nodo encendido llevaba
  una copia borrosa de sí mismo por debajo: sobre carbón eso es luz, sobre
  papel es una mancha del mismo color alrededor, y con ocho colores en el
  mismo lienzo el conjunto se ve sucio.
- **Y sus contornos recuperan el color.** Un dibujo pide 3 sobre 1 y no 4,5,
  así que ahora se hunden 35% en vez de 50% y el tono se reconoce: el coral
  pasa de un marrón `#86382a` a `#aa4430`. Las chapas de estado van en el
  tono vivo, con tinta oscura encima.
- **La franja ilustrada de una ficha cambia de luz.** Era un trozo de noche
  pegado encima de una tarjeta clara. Ahora su cielo arranca en el tono
  levantado y baja hasta el color de la tarjeta, así que es el borde de
  arriba de la ficha y no un parche; y lo que era luz —chispas, brasas,
  humo— pasa a ser tinta, porque sobre papel un punto casi blanco no existe.
- Arreglado `marca/generar-marca.py`, que llevaba roto desde el cambio de
  nombre: sacaba de la app solo el atributo `d` de cada trazo, y dos de las
  seis letras llevan un `transform` escrito antes de la `d`. Ni las
  encontraba. Volver a correrlo generaba un logotipo de cuatro letras.

### 0.7.1 · 25 ago 2026
El modo claro estrena la paleta de día que dibujó Eduardo.

- **Los ocho colores que se eligen para una misión, una habilidad o un
  talento tienen ahora dos caras**: la de noche, pastel, y la de día, más
  saturada. Antes de día se hundían todos hacia el carbón desde la versión
  pastel y el resultado era el mismo tono apagado con distinto matiz; ahora
  cada uno tiene su pareja de verdad. El color guardado en los datos no
  cambia: lo que cambia es con cuál de las dos se pinta.

  | | noche | día |
  | --- | --- | --- |
  | menta | `#5fe0b0` | `#00cc7f` |
  | amarillo luciérnaga | `#f5d76e` | `#f5c314` |
  | coral | `#ff8a70` | `#ff603d` |
  | lila | `#b7a2ea` | `#7d50ea` |
  | celeste | `#6fc3e8` | `#23ace8` |
  | verde | `#8fd18a` | `#45d13b` |
  | rosa | `#f0a5c0` | `#f03e7e` |
  | acero | `#9aa7b8` | `#6287b8` |

- Tres ayudantes deciden qué cara usa cada cosa: `pinta()` para rellenar,
  `tinta()` para escribir o trazar, y `velo()` para el fondo tenue de una
  pastilla. Hacía falta separarlos: un relleno se ve a cualquier tono, pero
  un número escrito en amarillo luciérnaga de día da 1,47 sobre 1 y no se lee. Al
  escribir, el tono se hunde a medio camino del carbón, que es lo que deja
  al peor de los ocho en 4,65 sobre una tarjeta.
- **Los tres fondos de día también son los suyos**: la página pasa a lavanda
  `#dcdef0`, la tarjeta a `#f2f0f9` y lo que flota por encima —el mini menú,
  los avisos, la barra lateral— a `#f7f8fa`.
- Con la página más oscura, los grises de antes caían de 5,18 a 4,28. Los dos
  bajan un punto para devolver el contraste que había.
- Y los tonos tenues de los acentos ahora **levantan hacia el blanco** en vez
  de hundir hacia el color: sobre una página teñida, un velo del propio tono
  la oscurece y la pastilla se lee como un hueco en vez de como algo apoyado
  encima.
- La rejilla donde se elige el color enseña la cara que vas a ver.

### 0.7 · 25 ago 2026
Norata también es de día.

- **Modo claro**, con un interruptor de sol y luna en Ajustes: en el teléfono
  arriba de la lista de secciones, y en la computadora al final del mini menú
  del engrane, que es el único sitio donde esa lista se ve. La app sigue
  naciendo oscura: el claro es una elección, no lo que diga el sistema.
- Es preferencia **de este dispositivo**, no de la cuenta. El teléfono se usa en
  la calle y la computadora de noche, así que no viaja con la sincronía ni
  entra en los respaldos.
- Los acentos cambian de tono, no de sitio: la menta de la noche sobre papel
  blanco da 1,7 sobre 1 y desaparece. En claro se usan los tres tonos que ya
  vivían en los correos —menta `#136b4e`, coral `#b1341d`, ámbar `#8a6209`—,
  medidos uno por uno contra el fondo donde se escriben.
- Los ocho colores que se pueden elegir para una misión o una habilidad están
  guardados en los datos y no se pueden cambiar, así que en claro se hunden
  hacia el carbón lo justo para leerse. Rellenar con ellos sigue igual.
- **La escena de la racha y la celebración se quedan de noche** en los dos
  modos: no son interfaz, son un dibujo y un fogonazo de luz.
- Ningún color se escribe ya suelto dentro de una regla: todos salen de las
  variables de `:root`, y eso incluye el árbol de talentos, que se dibuja
  desde JavaScript.
- Arreglado de paso: al cambiar de modo, media app se quedaba con el color
  viejo clavado. Era la trampa de siempre —una transición sobre un valor que
  sale de una variable no se entera del cambio—, y ahora el cambio se hace
  con las transiciones apagadas un instante.

### 0.6.3 · 22 ago 2026
Norata empieza a contar si la gente vuelve.
- Una tabla de pulsos en Supabase: **una fila por persona y día**, con el
  día, la versión, si fue teléfono o computadora y si estaba instalada.
  Cuentas, nunca contenido — ni un título de misión entra ahí.
- Nadie toca esa tabla directamente: la única puerta es una función que solo
  sabe apuntar a quien la llama, así que la fecha la pone el servidor y no
  hay historial que falsificar.
- El latido va lo último del arranque, sin esperarlo y fallando en silencio:
  si falta correr el SQL o no hay red, nadie se entera.
- Quien prueba sin cuenta sigue siendo invisible, a propósito.
- Las seis consultas de lectura quedan escritas en `supabase/medicion.sql`.

### 0.6.2.1 · 20 ago 2026
Retoques sobre la ventana de Ajustes.
- La ventana lleva **cabecera con el nombre de la sección** y la frase con la
  que la elegiste en el mini menú. Sin índice a la izquierda se abría anónima:
  el primer rótulo de dentro nombra el panel, no la sección. La cabecera es
  fija, porque un rótulo que dice dónde estás no sirve si se va con el scroll.
- Más ancha (880 px). Con 680 los campos quedaban apretados. Los párrafos se
  quedan topados a 66 caracteres: un campo agradece la anchura, un renglón de
  prosa no.
- La X pasa a la cabecera, en vez de flotar sobre la esquina del primer panel.
- La numeración gana un cuarto tramo (ver arriba): los retoques se cuentan
  aparte y dejan de inflar la tanda.

### 0.6.2 · 20 ago 2026
Corrección de la tanda anterior.
- Las esquinas casi rectas vuelven a su sitio: la barra lateral recupera sus
  pastillas de siempre y quien se endereza es la **ventana de Ajustes**.
- La ventana pierde el índice de secciones: se llega a ella eligiendo en el
  mini menú, así que repetir las tres opciones al lado preguntaba otra vez lo
  recién contestado. El índice sigue vivo en la pantalla del teléfono, y el
  sistema se queda en el código para cuando cada sección tenga más cosas
  dentro. La ventana se estrecha a la anchura que tenía su columna de
  contenido, para no dejar renglones de novecientos píxeles.
- El mini menú responde al ratón: la fila se aclara y su icono pasa a menta.

### 0.6.1 · 20 ago 2026
Tanda de ajustes de interfaz.
- El menú de la computadora, más alto y con las esquinas casi rectas.
- La zona de peligro se ve peligrosa: caja roja y botones en coral macizo.
- El mini menú de Ajustes sale arriba del botón, y el botón se queda
  encendido mientras está abierto. Renombradas las tres secciones a
  Mi perfil / Mis módulos / Almacenamiento.
- La página ya no se mueve por detrás de una ventana abierta.
- Sistema de pisos para las ventanas. Arreglado que confirmar saliera por
  debajo de quien lo pedía (Ajustes, la caja del ático, la portada) y que el
  tutorial no se viera al llamarlo desde Ajustes.
- Arreglado que el botón de confirmar un borrado saliera **verde** en vez de
  coral.

### 0.6 · hasta el 20 ago 2026
Donde estaba la app cuando empezó esta cuenta. Los cuatro módulos en pie,
cuentas con Supabase, sincronía entre dispositivos, correos, portada de
entrada y el árbol de talentos con su lienzo. El detalle de cómo se llegó
hasta aquí está en el historial de git.
