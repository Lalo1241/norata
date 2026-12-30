# Norata para Moonbar

Dos cosas: **leer** las misiones y las etapas de los próximos 7 días, y **mandar**
lo que se marca en Moonbar y el tiempo que se mide.

Lo que se manda no cambia Norata al instante. Se queda en una bandeja y la app lo
aplica al abrirse, al volver a ella y cada vez que se sincroniza, siempre que el
modo proyectos esté encendido. Moonbar no puede borrar ni editar nada más.

**Cambió en la 0.7.226:** cada etapa trae `momento`, `minutos` y `hora`. Nada de lo
que ya había cambió.

**Cambió en la 0.7.225:** se agregó mandar, y la respuesta de leer trae un campo
más, `pendientes`. Lo que ya leía no cambia.

No lleva claves reales. Los datos del ejemplo son inventados.

## La clave

Eduardo la crea en **Norata → Ajustes → Conexiones → Crear clave**, y la pega en
Moonbar.

- Tiene esta forma: `norm_` y 64 letras y números. Son 69 caracteres.
- Se ve **una sola vez**, al crearla. Norata guarda su huella, no la clave.
- Hay una por cuenta. **Crear otra deja sin efecto la anterior.**
- Al quitarla, Moonbar deja de leer y de mandar al instante, y se borran el resumen
  y lo que siga en la bandeja.
- Moonbar la guarda cifrada, como las demás, y nunca la escribe en un registro.

## Leer

```
POST https://wifffghnyrqfuwqlatci.supabase.co/rest/v1/rpc/moonbar_resumen
```

| Cabecera | Valor |
| --- | --- |
| `Content-Type` | `application/json` |
| `apikey` | La clave **publicable** de Norata: `SB_KEY`, en `js/10b-supabase.js`. Es pública, viaja en la app, y sola no abre nada |

El cuerpo lleva la clave de Moonbar y **ningún otro campo**:

```json
{ "clave": "norm_AQUI_VA_LA_CLAVE" }
```

La clave va en el cuerpo, **nunca en la dirección**: las direcciones se quedan en
los registros. Tiene que ser `POST`; con `GET` no funciona.

```js
const r = await fetch("https://wifffghnyrqfuwqlatci.supabase.co/rest/v1/rpc/moonbar_resumen", {
  method: "POST",
  headers: { "Content-Type": "application/json", apikey: APIKEY_PUBLICABLE },
  body: JSON.stringify({ clave }),
  signal: AbortSignal.timeout(15000)
});
const datos = await r.json();
```

**Cada cuánto:** 5 minutos es suficiente. Lo que se ve cambia cuando Norata se
sincroniza, que es unos segundos después de cada cambio.

## La respuesta (200)

`dias` trae siempre siete; aquí van dos para que se lea.

```json
{
  "v": 1,
  "zona": "America/Mexico_City",
  "hoy": "2027-01-12",
  "actualizado": "2027-01-12T15:04:31.250+00:00",
  "dias": [
    {
      "fecha": "2027-01-12",
      "misiones": [
        {
          "id": "mk3a9x0001ab", "nombre": "Regar las plantas", "color": "#5fe0b0",
          "cadencia": "diaria", "veces": 1, "hechas": 1, "horas": ["08:30"], "habilidad": "Jardín"
        },
        {
          "id": "mk3a9x0002cd", "nombre": "Tomar agua", "color": "#6fc3e8",
          "cadencia": "diaria", "veces": 8, "hechas": 3, "horas": [], "habilidad": ""
        },
        {
          "id": "mk3a9x0003ef", "nombre": "Llevar la bici al taller", "color": null,
          "cadencia": "una_vez", "veces": 1, "hechas": 0, "horas": [], "habilidad": ""
        }
      ]
    },
    {
      "fecha": "2027-01-13",
      "misiones": [
        {
          "id": "mk3a9x0001ab", "nombre": "Regar las plantas", "color": "#5fe0b0",
          "cadencia": "diaria", "veces": 1, "hechas": 0, "horas": ["08:30"], "habilidad": "Jardín"
        }
      ]
    }
  ],
  "proyectos": [
    {
      "id": "mk3a9x0010gh", "nombre": "Libro de recetas", "rama": "Cocina", "color": "#f5d76e",
      "principal": true, "hechas": 2, "total": 5, "limite": "2027-02-28", "nota": null,
      "etapas": [
        { "id": "mk3a9x0011ij", "nombre": "Elegir las 20 recetas", "hecha": "2027-01-12", "momento": null, "minutos": null, "hora": null },
        { "id": "mk3a9x0012kl", "nombre": "Tomar las fotos", "hecha": null, "momento": "Al terminar de comer", "minutos": 25, "hora": "15:00" },
        { "id": "mk3a9x0013mn", "nombre": "Acomodar las páginas", "hecha": null, "momento": null, "minutos": null, "hora": null }
      ]
    },
    {
      "id": "mk3a9x0020op", "nombre": "Curso de cerámica", "rama": "Taller", "color": "#ff8a70",
      "principal": false, "hechas": 4, "total": 4, "limite": null,
      "nota": "Hiciste todas sus etapas. ¿Qué sigue?", "etapas": []
    }
  ],
  "pendientes": [
    {
      "id": "0b9d6f4e-1c55-4a0e-9f0a-2f6a51f0c001", "tipo": "mision", "cuando": "2027-01-12T15:20:00+00:00",
      "dia": "2027-01-12", "mision": "mk3a9x0002cd", "hecha": true
    }
  ]
}
```

### General

| Campo | Qué es |
| --- | --- |
| `v` | Versión de este formato. Si algún día no es `1`, avisar y no dibujar a ciegas |
| `zona` | La zona horaria de Norata. Con ella se decide qué día es hoy |
| `hoy` | El día en que Norata armó el resumen. **No es siempre el día de hoy** |
| `pendientes` | Lo que Moonbar mandó y la app todavía no aplica, en orden, con los campos que mandó. Vacío casi siempre |
| `actualizado` | Cuándo llegó el resumen al servidor, en UTC. `null`: la clave existe y la app no ha subido nada todavía |

### `dias[].misiones[]`

| Campo | Qué es |
| --- | --- |
| `cadencia` | `diaria`, `semanal`, `mensual` o `una_vez` |
| `veces` / `hechas` | Cuántas pide ese día y cuántas lleva. Está cumplida cuando `hechas >= veces` |
| `horas` | Las horas de sus recordatorios, `HH:MM` en `zona`. Puede venir vacío |
| `habilidad` | El nombre de la habilidad que sube, o `""` |
| `color` | `#rrggbb` o `null` |

Vienen en el orden en que las enseña Norata. **Una misión `una_vez` pendiente sale
en los siete días**, porque sigue pendiente hasta que se haga: conviene
enseñarla solo en el de hoy.

### `proyectos[]`

| Campo | Qué es |
| --- | --- |
| `principal` | El que Norata pone arriba. Hay uno como máximo, y viene primero |
| `hechas` / `total` | Cuántas etapas lleva de cuántas, contando todas |
| `limite` | La fecha límite del proyecto, o `null` |
| `etapas` | Las que se hicieron hoy (`hecha` con la fecha) y las siguientes, hasta siete, en orden (`hecha: null`). **La primera con `null` es la que toca** |
| `etapas[].momento` | Cuándo la va a hacer, con sus palabras: «Al terminar de comer». O `null` |
| `etapas[].minutos` | Cuánto le quiere dedicar de una vez, de 1 a 180. O `null` |
| `etapas[].hora` | A qué hora se la recuerda Norata, `"15:00"`, en `zona`. O `null` |
| `nota` | Qué decir cuando no hay ninguna etapa por hacer. Si no, `null` |

**Los tres campos del momento llegaron en la 0.7.226** y cada uno puede venir solo.
Un resumen de antes no los trae: léelos como `null`. Sugerencia para enseñarlos:
«Al terminar de comer, 25 minutos: Tomar las fotos».

**Las etapas no tienen día.** Van en orden, no repartidas en la semana: el momento
es de cualquier día, hasta que la etapa se haga. Norata solo recuerda la que toca.

Los `id` no cambian aunque se cambie el nombre. Con ellos se marca desde Moonbar.

## Qué día enseñar

Se calcula hoy en `zona` y se busca esa fecha en `dias`:

```js
const hoy = new Intl.DateTimeFormat("en-CA", { timeZone: datos.zona }).format(new Date());
const dia = datos.dias.find(d => d.fecha === hoy);
```

- Con siete días guardados, Moonbar cambia de día a medianoche sin que nadie abra
  Norata.
- **Si `dia` no aparece**, Norata lleva una semana sin abrirse. Texto sugerido:
  «Abre Norata para ver tu semana».
- `hechas` de un proyecto y `etapas[].hecha` son del día en que se armó. Una etapa
  hecha se enseña palomeada solo si su fecha es la de hoy.

## Mandar

```
POST https://wifffghnyrqfuwqlatci.supabase.co/rest/v1/rpc/moonbar_enviar
```

Con las mismas dos cabeceras. El cuerpo lleva la clave y una lista de 1 a 100
marcas:

```json
{
  "clave": "norm_AQUI_VA_LA_CLAVE",
  "marcas": [
    {
      "id": "0b9d6f4e-1c55-4a0e-9f0a-2f6a51f0c001", "tipo": "mision",
      "mision": "mk3a9x0002cd", "hecha": true, "dia": "2027-01-12", "cuando": "2027-01-12T09:20:00-06:00"
    },
    {
      "id": "0b9d6f4e-1c55-4a0e-9f0a-2f6a51f0c002", "tipo": "etapa",
      "proyecto": "mk3a9x0010gh", "etapa": "mk3a9x0012kl", "hecha": true, "dia": "2027-01-12", "cuando": "2027-01-12T11:05:00-06:00"
    },
    {
      "id": "0b9d6f4e-1c55-4a0e-9f0a-2f6a51f0c003", "tipo": "tiempo",
      "proyecto": "mk3a9x0010gh", "min": 35, "cuando": "2027-01-12T11:05:00-06:00"
    },
    {
      "id": "0b9d6f4e-1c55-4a0e-9f0a-2f6a51f0c004", "tipo": "tiempo",
      "nombre": "Cotización de letreros", "min": 50, "cuando": "2027-01-12T12:30:00-06:00"
    }
  ]
}
```

| Campo | Qué es |
| --- | --- |
| `id` | Lo pone Moonbar, uno distinto por marca: de 8 a 64 letras, números, `-` o `_`. `crypto.randomUUID()` sirve. **Al reintentar va el mismo** |
| `tipo` | `mision`, `etapa` o `tiempo` |
| `cuando` | El momento en que pasó, con su zona: `Z` o `-06:00`. En un tiempo, cuando terminó. Hasta 60 días atrás |
| `dia` | A qué día cuenta, en la `zona` de Norata. En `mision`, el `fecha` del día en que se tocó. Si falta, es el día de `cuando` |
| `mision` | El `id` de la misión |
| `proyecto`, `etapa` | Los `id` del proyecto y de su etapa. Una etapa necesita los dos |
| `hecha` | `true` al marcar, `false` al desmarcar |
| `min` | Minutos enteros, de 1 a 720 |
| `nombre` | Solo en `tiempo`, y solo si no es de una misión ni de un proyecto: qué se estaba haciendo |

**La respuesta (200):**

```json
{ "recibidas": 3, "rechazadas": [{ "id": "0b9d6f4e-1c55-4a0e-9f0a-2f6a51f0c003", "motivo": "min" }] }
```

`motivo` es el campo que venía mal, `fecha` si alguna no existe en el calendario,
o `llena` si hay 2,000 marcas esperando. Una rechazada no detiene a las demás.

### Cómo mandarlo sin perder nada

1. Guardar la marca en el equipo con su `id` **antes** de mandarla.
2. Mandarla en ese momento.
3. Con un 200, quitarla de la lista: también las rechazadas, porque repetirlas no
   las arregla. La excepción es `llena`, que se vuelve a intentar.
4. Sin respuesta, o con otro error, dejarla y volver a mandarla en la siguiente
   vuelta, tal cual. **Mandarla dos veces no la cuenta dos veces.**

Una marca enviada ya no se corrige. Si se marcó por error, va otra con
`hecha: false` y su propio `id`. Por eso el tiempo se manda al cerrar la sesión, no
mientras corre.

### Qué hace Norata con cada una

- **`mision`**: cada `true` suma una vez, hasta las que pide el día. Para «Tomar
  agua», un toque es un vaso. Si ya estaba cumplida, no cambia nada.
- **`etapa`**: la deja hecha o sin hacer.
- **`tiempo` con `proyecto`**: suma los minutos al proyecto y a la habilidad que
  sube, como un tramo de enfoque.
- **`tiempo` con `mision`**: apunta los minutos. No la da por cumplida: eso lo dice
  una marca `mision`.
- **`tiempo` sin ninguno**: queda en su registro de enfoque con ese `nombre`.
- Desmarcar algo que se volvió a marcar después en Norata no lo quita.
- Si la misión o la etapa ya no existe, no pasa nada y deja de estar pendiente.

### Qué enseñar mientras tanto

Entre que se manda y Norata se abre, `hechas` todavía no lo cuenta. Está en
`pendientes`, así que lo que se enseña de una misión es:

```js
const suyas = datos.pendientes.filter(p => p.tipo === "mision" && p.mision === m.id && p.dia === dia.fecha);
const hechas = Math.max(0, Math.min(m.veces, m.hechas + suyas.reduce((n, p) => n + (p.hecha ? 1 : -1), 0)));
```

Para una etapa manda la última de las suyas en `pendientes`. Cuando Norata las
aplica, salen de ahí y entran en `hechas` a la vez: nunca se cuentan dos veces ni
desaparecen un momento.

## Los errores

Los mismos para leer y para mandar.

| Estado | Cómo se reconoce | Qué pasó | Qué hacer |
| --- | --- | --- | --- |
| `401` | `message` es `"clave"` | La clave no existe, se quitó o se cambió por otra | Dejar de preguntar y pedir una nueva: «Crea otra clave en Norata, Ajustes, Conexiones» |
| `400` | `message` es `"marcas"` | Al mandar: `marcas` no es una lista, trae más de 100 o pesa más de 100 KB | Partirla y mandarla en varias |
| `401` | `message` es otra cosa | Falta la cabecera `apikey` o está mal copiada | Es un error de Moonbar, no de la clave de Eduardo |
| `404` | — | El cuerpo lleva un campo de más o de menos, o falta poner `moonbar.sql` en Supabase | Revisar el cuerpo |
| `429`, `5xx` | — | El servidor está ocupado | Dejar en pantalla lo último, guardar lo que no se pudo mandar y volver a intentar en la siguiente vuelta |
| Sin respuesta | `fetch` falla | No hay internet | Lo mismo |

El primero llega así:

```json
{ "code": "PT401", "message": "clave", "details": null, "hint": "La clave no existe o se quitó. Crea otra en Norata, Ajustes, Conexiones." }
```

Y dos que no son errores:

- **`actualizado: null` con `dias` vacío**: clave recién creada y todavía sin
  resumen. «Abre Norata una vez para que mande tu semana.»
- **`actualizado` de hace muchas horas**: Norata no se ha abierto. Lo que hay sirve;
  basta con decir de cuándo es.
