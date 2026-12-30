/* Fusionar dos versiones del estado sin preguntar */

/* ================= Fusión =================
   Antes, cuando los dos dispositivos habían cambiado, la app enseñaba las dos
   versiones y te hacía elegir una. Elegir significaba tirar la otra: un día
   de trabajo del teléfono a la basura porque la computadora también se tocó.

   Ahora se juntan. La pregunta desaparece no porque se decida en silencio,
   sino porque deja de haber algo que decidir: casi todo lo que guarda Norata
   es acumulativo —movimientos de XP, marcas de misión, historial— y dos
   listas de cosas que pasaron se suman, no compiten.

   Lo que sí compite son los campos sueltos: el nombre de una habilidad, el
   color de una misión, el plazo de una meta. Ahí gana el lado que guardó
   después. Es la única parte donde algo se pierde, y se pierde lo mínimo:
   un nombre reescrito, nunca progreso.

   Tres invariantes que hacen que esto sea seguro de repetir:

   1. Es idempotente. Fusionar dos veces lo mismo da lo mismo, porque todo se
      une por identidad y no por posición ni por conteo.
   2. Da igual el orden. A con B es B con A salvo en los campos sueltos, y
      ahí manda una fecha, no quién llamó primero.
   3. El XP no se suma a mano: se recalcula contando los movimientos. Así una
      fusión no puede inflarlo aunque se repita mil veces. */

/* Une dos listas de cosas que ya pasaron. La clave las identifica; lo que
   aparece en los dos lados se queda una sola vez. */
function unirPorClave(a, b, clave) {
  const m = new Map();
  (a || []).forEach(x => { if (x) m.set(clave(x), x); });
  (b || []).forEach(x => { if (x) m.set(clave(x), x); });
  return [...m.values()];
}

/* Un movimiento de XP se identifica por su instante. Los más viejos no lo
   llevan (nacieron antes de que existiera el campo), así que para ésos se
   compone una clave con lo que sí tienen. */
function claveMovimiento(e) {
  return e.at || ("d" + e.date + "|" + e.xp + "|" + (e.note || ""));
}

function fusionarHabilidad(a, b) {
  const log = unirPorClave(a.log, b.log, claveMovimiento)
    .sort((x, y) => String(y.at || y.date || "").localeCompare(String(x.at || x.date || "")));
  return {
    log,
    // Recalculado, nunca sumado: es lo que impide que fusionar infle el XP
    xp: log.reduce((t, e) => t + (Number(e.xp) || 0), 0),
    lastActivity: [a.lastActivity, b.lastActivity].filter(Boolean).sort().pop() || null,
    lastCheck: [a.lastCheck, b.lastCheck].filter(Boolean).sort().pop() || null
  };
}

/* Las marcas de misión son conjuntos por día: se unen y se cuentan. El tope
   es el objetivo del día — dos dispositivos pueden llegar cada uno al máximo
   y la suma no debería dar "9 de 8". */
function fusionarMarcas(a, b, tope) {
  const dias = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  const out = {};
  const lista = (o, k) => Array.isArray(o && o[k]) ? o[k] : [];
  dias.forEach(k => {
    const juntas = [...new Set([...lista(a, k), ...lista(b, k)])];
    if (juntas.length) out[k] = tope > 0 ? juntas.slice(0, tope) : juntas;
  });
  return out;
}

/* Una etapa hecha en cualquiera de los dos lados queda hecha: nadie deshace
   una etapa por accidente, y desmarcarla es raro comparado con marcarla. */
function fusionarEtapas(a, b, historia) {
  const porId = new Map();
  (a || []).concat(b || []).forEach(s => {
    if (!s || !s.id) return;
    const prev = porId.get(s.id);
    if (!prev) { porId.set(s.id, Object.assign({}, s)); return; }
    prev.done = prev.done || s.done;
    prev.at = prev.at || s.at;
    /* Lo que la etapa le dio a su habilidad va con ella, o desmarcarla no lo
       devolvería. shortcut: marcada en los dos lados antes de juntarse suma
       dos veces y devuelve una; si llega a pasar, hay que casarlas por `at`. */
    if (!prev.dio && s.dio) prev.dio = s.dio;
    if (s.name) prev.name = s.name;
    if (((s.momento || {}).t || 0) > ((prev.momento || {}).t || 0)) prev.momento = s.momento;   // js/05e-proyectos.js
  });
  /* …salvo que lo último que se apuntó de ella sea que se reabrió: volvía
     marcada, y desmarcarla otra vez le quitaba a la habilidad XP que ya había
     devuelto. */
  porId.forEach(s => {
    const suyos = (historia || []).filter(e => e && e.at && /^Etapa (hecha|reabierta): /.test(e.event || "") && e.event.replace(/^Etapa \w+: /, "") === s.name);
    const ultimo = suyos.sort((x, y) => String(x.at).localeCompare(String(y.at))).pop();
    if (s.done && ultimo && /^Etapa reabierta/.test(ultimo.event)) { s.done = false; s.at = null; delete s.dio; }
  });
  // El orden lo pone quien tenga más etapas: es quien las editó por último
  const guia = (b || []).length >= (a || []).length ? b : a;
  const vistos = new Set();
  const out = [];
  (guia || []).forEach(s => { if (s && porId.has(s.id)) { out.push(porId.get(s.id)); vistos.add(s.id); } });
  porId.forEach((s, id) => { if (!vistos.has(id)) out.push(s); });
  return out;
}

/* `nuevo` es el lado que guardó después: manda en los campos sueltos. */
function fusionarItem(col, viejo, nuevo) {
  const r = Object.assign({}, viejo, nuevo);
  if (col === "skills") Object.assign(r, fusionarHabilidad(viejo, nuevo));
  else if (col === "missions") r.log = fusionarMarcas(viejo.log, nuevo.log, missionTarget(r));
  else if (col === "perks" || col === "projects") {
    r.history = unirPorClave(viejo.history, nuevo.history,
      e => (e.at || "") + "|" + (e.date || "") + "|" + (e.event || ""));
    r.steps = fusionarEtapas(viejo.steps, nuevo.steps, r.history);
  }
  return r;
}

/* Junta dos estados completos. `bEsMasNuevo` decide quién manda en lo que no
   se puede unir; todo lo demás se une venga de donde venga. */
function fusionarEstados(a, b, bEsMasNuevo) {
  /* Los dos lados, en el formato de esta versión ANTES de juntarlos. Un
     dispositivo sin actualizar todavía trae encargos en `projects`; sin mudar
     primero, la fusión los metería tal cual y marcaría el resultado como
     formato nuevo, con lo que la mudanza ya no volvería a correr sobre ellos. */
  a = migrar(JSON.parse(JSON.stringify(a || {})));
  b = migrar(JSON.parse(JSON.stringify(b || {})));
  const base = bEsMasNuevo ? b : a;
  const otro = bEsMasNuevo ? a : b;
  const out = JSON.parse(JSON.stringify(base));

  // Las muertes de los dos lados valen: basta que uno lo haya borrado
  out.borrados = Object.assign({}, otro.borrados || {}, base.borrados || {});

  /* ---- Las listas de ramas también se unen ----
     `out` sale de clonar el lado que guardó después, así que TODO `ui` venía
     del más nuevo y lo del otro lado se tiraba entero. Con las ramas eso era
     pérdida de trabajo de verdad: crear una rama en el teléfono, no meterle
     nada todavía, abrir la computadora — y la rama ya no está. En silencio.

     Solo se notaba con las VACÍAS, y por eso tardó en verse: en cuanto una
     rama tiene un talento dentro, `ramasDe()` la vuelve a apuntar al
     dibujarla. La que se perdía era justo la recién creada, que es la que
     más duele.

     El precio de unir es que una rama vacía borrada en un dispositivo puede
     reaparecer al sincronizar con otro que aún no se había enterado. Se
     acepta a sabiendas, y en esta dirección y no en la otra: resucitar una
     rama vacía cuesta un clic, perder una recién creada cuesta trabajo y
     confianza. Los talentos que llevaba dentro NO vuelven — ésos sí tienen
     lápida en `borrados`, y esto no los toca. */
  const unirRamas = (clave) => {
    const a = (base.ui && base.ui[clave]) || [];
    const b = (otro.ui && otro.ui[clave]) || [];
    if (!a.length && !b.length) return;
    out.ui = out.ui || {};
    // El orden lo pone el lado más nuevo; lo del otro se añade detrás
    out.ui[clave] = [...a, ...b.filter(x => !a.includes(x))];
  };
  unirRamas("ramasTalentos");
  unirRamas("ramasProyectos");
  /* La clase y la vista de cada rama se unen igual: una rama de proyecto
     creada en el teléfono no puede volverse de talento al abrir la PC. Gana el
     lado más nuevo si los dos dicen algo distinto de la misma rama. */
  ["ramaClase", "ramaVista"].forEach(k => {
    const x = (otro.ui && otro.ui[k]) || {}, y = (base.ui && base.ui[k]) || {};
    if (Object.keys(x).length || Object.keys(y).length) {
      out.ui = out.ui || {};
      out.ui[k] = Object.assign({}, x, y);
    }
  });

  /* Los candados rotos a golpes (js/04-misiones.js) también se unen, y por una
     razón más fuerte que las ramas: romper uno es para siempre. `settings`
     viene entero del lado más nuevo, así que un dispositivo que guardó después
     sin enterarse le volvía a poner el candado a quien ya lo había roto. */
  /* Las luciérnagas atrapadas (js/05-resumen.js): gana el MAYOR. Es una
     cuenta que solo sube, y con `settings` entero del más nuevo, atrapar una
     en la computadora y luego abrir un teléfono que guardó después la
     borraba. */
  /* El aniversario (js/05b-aniversario.js). El inicio se queda con el MÁS
     VIEJO: dos dispositivos que lo sembraron por su cuenta pueden no
     coincidir, y el de verdad es el primero. Los aniversarios vistos se unen
     —verlo en uno es haberlo visto—, y la foto del nivel de cada año se
     conserva de donde la haya. */
  const bs = base.settings || {}, os = otro.settings || {};
  if (bs.inicio || os.inicio) {
    out.settings = out.settings || {};
    out.settings.inicio = [bs.inicio, os.inicio].filter(Boolean).sort()[0];
  }
  if ((bs.aniversarios || []).length || (os.aniversarios || []).length) {
    out.settings = out.settings || {};
    out.settings.aniversarios = [...new Set([...(bs.aniversarios || []), ...(os.aniversarios || [])])];
  }
  if (bs.nivelesAniv || os.nivelesAniv) {
    out.settings = out.settings || {};
    out.settings.nivelesAniv = Object.assign({}, os.nivelesAniv || {}, bs.nivelesAniv || {});
  }
  if (bs.guinoSeisMeses || os.guinoSeisMeses) {
    out.settings = out.settings || {};
    out.settings.guinoSeisMeses = true;
  }

  const luciA = Number(base.settings && base.settings.luciernagas) || 0;
  const luciB = Number(otro.settings && otro.settings.luciernagas) || 0;
  if (luciA || luciB) {
    out.settings = out.settings || {};
    out.settings.luciernagas = Math.max(luciA, luciB);
  }

  const rotosA = (base.settings && base.settings.rotos) || [];
  const rotosB = (otro.settings && otro.settings.rotos) || [];
  if (rotosA.length || rotosB.length) {
    out.settings = out.settings || {};
    out.settings.rotos = [...rotosA, ...rotosB.filter(x => !rotosA.includes(x))];
  }
  /* El aspecto de cada dispositivo (js/10i-apariencia.js, 0.7.160). Es un mapa
     `dispositivo -> lo que lleva`, y cada dispositivo escribe SOLO su entrada:
     con `settings` entero del lado más nuevo, el teléfono que guardó después
     borraba la de la computadora, y la próxima vez que se entrara ahí desde
     cero la cuenta ya no sabría qué poner. Se unen, y de una misma entrada
     gana la más reciente. */
  {
    const aspA = (base.settings && base.settings.aspectos) || {};
    const aspB = (otro.settings && otro.settings.aspectos) || {};
    const ids = [...new Set([...Object.keys(aspA), ...Object.keys(aspB)])];
    if (ids.length) {
      const junto = {};
      ids.forEach(k => {
        const x = aspA[k], y = aspB[k];
        junto[k] = (x && y) ? ((y.t || 0) > (x.t || 0) ? y : x) : (x || y);
      });
      out.settings = out.settings || {};
      out.settings.aspectos = junto;
    }
  }

  /* El modo proyectos (js/05e-proyectos.js): gana quien lo tocó más tarde, no
     quien guardó más tarde. */
  if (bs.modoProyectos || os.modoProyectos) {
    const x = bs.modoProyectos || {}, y = os.modoProyectos || {};
    out.settings = out.settings || {};
    out.settings.modoProyectos = (y.t || 0) > (x.t || 0) ? y : x;
  }

  /* La bitácora (js/05e-proyectos.js): cada día por su lado, y de un mismo día
     gana la nota escrita más tarde. */
  if (base.bitacora || otro.bitacora) {
    const x = otro.bitacora || {}, y = base.bitacora || {};
    out.bitacora = Object.assign({}, x, y);
    Object.keys(x).forEach(d => { if (y[d] && ((x[d] || {}).t || 0) > (y[d].t || 0)) out.bitacora[d] = x[d]; });
  }

  /* Lo que ya se VIO, también: una tarjeta vista en un dispositivo está vista
     en todos. `ui` y `settings` salen enteros del lado más nuevo, así que la
     marca de «ya me presentaron las ramas de proyecto» puesta en el teléfono
     se perdía en cuanto mandaba una computadora que aún no la había visto: el
     teléfono bajaba el resultado y volvía a enseñar la tarjeta. Eduardo lo
     mandó en una captura. Son marcas que solo crecen, y por eso se unen (las
     listas), gana el sí (los interruptores) o gana el mayor (el nivel ya
     celebrado, la última vuelta saludada). El nivel de más se corrige solo:
     `revisarNivel` lo baja sin fiesta si resulta mayor que el de verdad. */
  {
    const bu = base.ui || {}, ou = otro.ui || {};
    const unir = (a, b) => [...new Set([...(a || []), ...(b || [])])];
    const poner = (donde, k, v) => { out[donde] = out[donde] || {}; out[donde][k] = v; };
    if ((bu.modulosPresentados || []).length || (ou.modulosPresentados || []).length) {
      poner("ui", "modulosPresentados", unir(bu.modulosPresentados, ou.modulosPresentados));
    }
    if (bu.tutorialVisto || ou.tutorialVisto) poner("ui", "tutorialVisto", true);
    if (typeof bu.expNivelVisto === "number" && typeof ou.expNivelVisto === "number") {
      poner("ui", "expNivelVisto", Math.max(bu.expNivelVisto, ou.expNivelVisto));
    }
    if (bu.vueltaVista || ou.vueltaVista) {
      poner("ui", "vueltaVista", [bu.vueltaVista, ou.vueltaVista].filter(Boolean).sort().pop());
    }
    // Lo de Moonbar que ya se aplicó (js/13g-moonbar.js), o entraría dos veces
    if ((bu.moonbarVistas || []).length || (ou.moonbarVistas || []).length) {
      poner("ui", "moonbarVistas", unir(bu.moonbarVistas, ou.moonbarVistas));
    }
    if ((bs.hitosVistos || []).length || (os.hitosVistos || []).length) {
      poner("settings", "hitosVistos", unir(bs.hitosVistos, os.hitosVistos));
    }
  }

  /* Los secretos encontrados (Arcade, 0.7.131), igual: lo encontrado nunca se
     vuelve a cerrar, lo haya encontrado el teléfono o la PC. */
  const secA = (base.settings && base.settings.secretos) || [];
  const secB = (otro.settings && otro.settings.secretos) || [];
  if (secA.length || secB.length) {
    out.settings = out.settings || {};
    out.settings.secretos = [...secA, ...secB.filter(x => !secA.includes(x))];
  }

  /* Qué rama vino de qué camino. Es un mapa `rama -> id`, así que se unen las
     dos caras y gana la del lado más nuevo cuando la misma rama aparece en
     ambos — pero eso casi no pasa, porque una rama la crea un solo dispositivo.

     Se une por la misma razón que las ramas de arriba: sin esto, poner un
     camino en el teléfono y abrir el cajón en la computadora enseñaría ese
     camino como si no lo tuvieras.

     Nunca se BORRA una entrada al fusionar: una rama renombrada deja su
     apunte viejo colgando, y eso es preferible a que un dispositivo desactualizado
     le quite el sello a una rama que sí vino de un camino. */
  if ((base.ui && base.ui.caminos) || (otro.ui && otro.ui.caminos)) {
    out.ui = out.ui || {};
    out.ui.caminos = Object.assign({}, (otro.ui || {}).caminos, (base.ui || {}).caminos);
  }

  /* Y el registro de tiempo. `jornada` salía entera del lado más nuevo, y con
     ella se iban los minutos apuntados en el otro. Lo demás del Pomodoro —la
     rutina, el reloj— sigue siendo de quien guardó después. Se reconocen por
     cuándo y qué, no por `id`: un tramo que terminó con la app abierta en dos
     dispositivos lo apuntan los dos, cada uno con el suyo. */
  const regB = (base.jornada || {}).registro || [], regO = (otro.jornada || {}).registro || [];
  if (regO.length) {
    out.jornada = Object.assign({}, out.jornada || otro.jornada);
    out.jornada.registro = unirPorClave(regB, regO, r => [r.tipo, r.fecha, r.hora || r.inicio, r.min, r.nombre].join("|"))
      .sort((x, y) => (y.fecha + (y.hora || "")).localeCompare(x.fecha + (x.hora || ""))).slice(0, J_REG_MAX);
  }

  COLECCIONES.forEach(col => {
    const porId = new Map();
    (otro[col] || []).forEach(x => { if (x && x.id) porId.set(x.id, x); });
    (base[col] || []).forEach(x => {
      if (!x || !x.id) return;
      const previo = porId.get(x.id);
      porId.set(x.id, previo ? fusionarItem(col, previo, x) : x);
    });
    /* Lo borrado no vuelve. Y si algo se creó DESPUÉS de haberse borrado su
       id —imposible en la práctica, los ids llevan la hora dentro— seguiría
       fuera; se prefiere eso a resucitar cosas. */
    out[col] = [...porId.values()].filter(x => !out.borrados[x.id]);
  });

  /* Con el modo proyectos nada baja, pero un dispositivo que aún no se había
     enterado sí cobró el desgaste. Esos renglones son los únicos que nacen sin
     `at`: los de después de encenderlo se quitan. */
  const modo = (out.settings || {}).modoProyectos;
  if (modo && modo.on) {
    const desde = todayKey(new Date(modo.t));
    (out.skills || []).forEach(s => {
      const log = (s.log || []).filter(e => e.at || !(e.xp < 0) || !(e.date > desde));
      if (log.length === (s.log || []).length) return;
      s.log = log;
      s.xp = log.reduce((t, e) => t + (Number(e.xp) || 0), 0);
    });
  }

  out.schemaVersion = SCHEMA;
  return out;
}
