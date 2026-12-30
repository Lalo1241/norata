# Norata para Moonbar

Cómo lee Moonbar las misiones y las etapas de los próximos 7 días. Es de **solo
lectura**: con esta clave no se puede cambiar nada en Norata.

No lleva claves reales. Los datos del ejemplo son inventados.

## La clave

Eduardo la crea en **Norata → Ajustes → Conexiones → Crear clave**, y la pega en
Moonbar.

- Tiene esta forma: `norm_` y 64 letras y números. Son 69 caracteres.
- Se ve **una sola vez**, al crearla. Norata guarda su huella, no la clave.
- Hay una por cuenta. **Crear otra deja sin efecto la anterior.**
- Al quitarla, Moonbar deja de leer al instante y se borra el resumen guardado.
- Moonbar la guarda cifrada, como las demás, y nunca la escribe en un registro.

## La petición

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
        { "id": "mk3a9x0011ij", "nombre": "Elegir las 20 recetas", "hecha": "2027-01-12" },
        { "id": "mk3a9x0012kl", "nombre": "Tomar las fotos", "hecha": null },
        { "id": "mk3a9x0013mn", "nombre": "Acomodar las páginas", "hecha": null }
      ]
    },
    {
      "id": "mk3a9x0020op", "nombre": "Curso de cerámica", "rama": "Taller", "color": "#ff8a70",
      "principal": false, "hechas": 4, "total": 4, "limite": null,
      "nota": "Hiciste todas sus etapas. ¿Qué sigue?", "etapas": []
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
| `nota` | Qué decir cuando no hay ninguna etapa por hacer. Si no, `null` |

**Las etapas todavía no tienen día.** Van en orden, no repartidas en la semana. Si
más adelante lo tienen, llegará como un campo nuevo y lo de aquí no cambia.

Los `id` no cambian aunque se cambie el nombre. Hay que guardarlos: con ellos se
podrá palomear desde Moonbar cuando exista esa parte.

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

## Los errores

| Estado | Cómo se reconoce | Qué pasó | Qué hacer |
| --- | --- | --- | --- |
| `401` | `message` es `"clave"` | La clave no existe, se quitó o se cambió por otra | Dejar de preguntar y pedir una nueva: «Crea otra clave en Norata, Ajustes, Conexiones» |
| `401` | `message` es otra cosa | Falta la cabecera `apikey` o está mal copiada | Es un error de Moonbar, no de la clave de Eduardo |
| `404` | — | El cuerpo lleva un campo de más o de menos, o falta poner `moonbar.sql` en Supabase | Revisar el cuerpo |
| `429`, `5xx` | — | El servidor está ocupado | Dejar en pantalla lo último y volver a intentar en la siguiente vuelta |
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
