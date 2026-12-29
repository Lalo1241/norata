/* ================= La Cápsula (0.7.221, en prueba) =================
   El menú de la computadora despegado del borde, en una cápsula de iconos. La
   forma vive entera en css/capsula.css; aquí van las tres piezas que cuelgan
   del menú de siempre: la luz que viaja al módulo que abres, el número de
   misiones pendientes y el globo que dice cómo va cada módulo.

   Se enciende con `?capsula=si` (script de arriba de index.html). Sin la clase
   se sale en la primera línea y no existe `capsulaPintar`: el menú es el de
   hoy. En el teléfono las piezas no se ven y la barra no cambia. */
(function () {
  if (!document.documentElement.classList.contains("menu-capsula")) return;
  const circulos = document.querySelector(".thumb-cluster .nav-circles");
  const navs = [...circulos.querySelectorAll(".c-nav")];

  const pieza = (donde, clase) => {
    const el = document.createElement("span");
    el.className = clase;
    el.setAttribute("aria-hidden", "true");
    donde.append(el);
    return el;
  };
  const num = pieza(document.getElementById("nav-missions"), "cap-num");
  const luz = pieza(circulos, "cap-luz");
  navs.forEach(b => { pieza(b, "cap-globo").innerHTML = "<b></b><span></span>"; });

  /* Las de hoy y las que faltan, contando como cuenta Misiones. */
  function misionesDeHoy() {
    const hoy = todayKey();
    const tocan = state.missions.filter(m => missionDueToday(m) || missionCount(m, hoy) > 0);
    return { tocan: tocan.length, faltan: tocan.filter(m => !missionDone(m, hoy)).length };
  }

  const DICE = {
    "nav-summary": () => {
      const f = keyToDate(todayKey()).toLocaleDateString(localeActual(), { weekday: "long", day: "numeric", month: "long" });
      return f[0].toUpperCase() + f.slice(1);
    },
    "nav-missions": () => {
      const { tocan, faltan } = misionesDeHoy();
      if (!tocan) return tx("Hoy no tienes misiones");
      return !faltan ? tx("Todo cumplido") : faltan === 1 ? tx("1 pendiente") : T`${faltan} pendientes`;
    },
    "nav-home": () => {
      const vivas = state.skills.filter(s => s.xp > 0), hoy = vivas.filter(s => diasSinGanar(s) === 0).length;
      if (!vivas.length) return "";
      return hoy === 1 ? tx("1 practicada hoy") : hoy ? T`${hoy} practicadas hoy` : T`${vivas.length} en práctica`;
    },
    "nav-tree": () => {
      const p = proyectoDeArriba(proyectosDeHoy()), etapa = p && etapaDeHoy(p);
      return etapa ? T`Sigue: ${etapa.name}` : p ? p.name : tx("Tus proyectos y talentos");
    },
    "nav-jornada": () => {
      const j = state.jornada || {}, run = j.run;
      if (run && run.dur && run.fase !== "cierre") return T`Quedan ${jCuenta(run.dur - jTrans(run))}`;
      return T`${(j.cfg && j.cfg.foco) || 25} min de enfoque`;
    }
  };

  /* Los globos se escriben al mirarlos y no en cada guardado: solo se ven con
     el ratón o el foco encima, y así la hora del Pomodoro nunca es vieja. */
  function escribirGlobos() {
    navs.forEach(b => {
      const g = b.querySelector(".cap-globo"), m = MODULOS.find(x => x.nav === b.id);
      g.firstChild.textContent = b.querySelector(".nav-label").textContent;
      g.lastChild.textContent = m && !moduloAbierto(m.id)
        ? T`Se abre en el nivel ${MODULO_NIVEL[m.id]}` : DICE[b.id]();
    });
  }
  circulos.addEventListener("pointerover", escribirGlobos);
  circulos.addEventListener("focusin", escribirGlobos);
  setInterval(() => { if (circulos.matches(":hover")) escribirGlobos(); }, 1000);

  /* La luz se estira hacia donde va, llega y se asienta: el mismo gesto de los
     interruptores. Con «menos movimiento» solo cambia de sitio. */
  let antes = null;
  function moverLuz() {
    const b = navs.find(x => x.classList.contains("active") && x.offsetParent);
    luz.hidden = !b;
    if (!b) { antes = null; return; }
    const y = b.offsetTop, h = b.offsetHeight, px = n => n + "px";
    luz.style.top = px(y); luz.style.height = px(h);
    if (antes !== null && antes !== y && !matchMedia("(prefers-reduced-motion: reduce)").matches) luz.animate([
      { top: px(antes), height: px(h), easing: "cubic-bezier(.5,0,.8,.6)" },
      { top: px(Math.min(antes, y)), height: px(Math.abs(y - antes) + h), offset: 0.38, easing: "cubic-bezier(.2,.6,.3,1)" },
      { top: px(y > antes ? y + h * 0.2 : y), height: px(h * 0.8), offset: 0.72, easing: "ease-in-out" },
      { top: px(y), height: px(h) }], { duration: 460 });
    antes = y;
  }

  /* La llaman `save()` (cambió una misión) y `aplicarModulos()` (cambió la
     pantalla, un módulo o un candado). */
  window.capsulaPintar = function () {
    num.textContent = moduloUsable("missions") ? misionesDeHoy().faltan || "" : "";
    moverLuz();
  };
  // Plegar el menú o esconder un módulo mueve los botones sin pasar por ahí.
  new ResizeObserver(capsulaPintar).observe(circulos);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) capsulaPintar(); });
  capsulaPintar();
})();
