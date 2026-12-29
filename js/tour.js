/* Mini tutorial: sale solo la primera vez, al cerrar la bienvenida. Se reabre con "Cómo se usa". */
(function () {
  const dlg = document.getElementById("tour"), about = document.getElementById("about");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const $ = id => document.getElementById(id), KEY = "gluten-tutorial";
  const STEPS = [
    { el: "stage", t: "Vas a ver el cuerpo por dentro", p: "Es el cuerpo de una persona celíaca. Vas a darle gluten y ver qué le pasa a cada órgano con el tiempo. Arrastrá para girarlo y tocá un órgano para ver cómo está." },
    { el: "grpFood", t: "Elegí qué come", p: "Desde unas migas hasta un plato de fideos. Al tocar una comida, la persona la come." },
    { el: "grpStory", t: "Una vez o todos los días", p: "No es lo mismo un descuido que comer gluten todos los días sin saberlo. Cambiá de historia y compará." },
    { el: "timebar", t: "Avanzá en el tiempo", p: "Tocá el botón amarillo para ir paso a paso, o el play para que avance solo. En la barra podés saltar a cualquier momento." }
  ];
  let i = 0;
  const seen = () => { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  const markSeen = () => { try { localStorage.setItem(KEY, "1"); } catch (e) { /* sin almacenamiento, sale de nuevo */ } };
  function place() {
    if (!dlg.open) return;
    const r = $(STEPS[i].el).getBoundingClientRect(), W = innerWidth, H = innerHeight, m = 6;
    const x = Math.max(m, r.left - m), y = Math.max(m, r.top - m), x2 = Math.min(W - m, r.right + m), y2 = Math.min(H - m, r.bottom + m);
    Object.assign($("tourRing").style, { left: x + "px", top: y + "px", width: x2 - x + "px", height: y2 - y + "px" });
    const c = $("tourCard"), cw = c.offsetWidth, ch = c.offsetHeight;
    const top = y - ch - 14 >= 10 ? y - ch - 14 : y2 + ch + 14 <= H - 10 ? y2 + 14 : Math.max(10, Math.min(H - ch - 10, y2 - ch - 14));
    c.style.top = top + "px"; c.style.left = Math.max(10, Math.min(W - cw - 10, (x + x2) / 2 - cw / 2)) + "px";
  }
  function show(n) {
    i = n; const s = STEPS[i];
    $("tourCount").textContent = (i + 1) + " de " + STEPS.length; $("tourTitle").textContent = s.t; $("tourText").textContent = s.p;
    $("tourBack").hidden = i === 0; $("tourNext").textContent = i === STEPS.length - 1 ? "¡A probar!" : "Siguiente";
    if (matchMedia("(max-width: 900px)").matches) $(s.el).scrollIntoView({ block: i === 0 ? "start" : "center" });
    place(); $("tourNext").focus({ preventScroll: true });
  }
  function open() { if (!dlg.open) dlg.showModal(); show(0); }
  $("tourNext").onclick = () => i < STEPS.length - 1 ? show(i + 1) : dlg.close();
  $("tourBack").onclick = () => show(i - 1);
  $("tourSkip").onclick = () => dlg.close();
  $("tourOpen").onclick = open;
  dlg.addEventListener("close", () => { markSeen(); scrollTo(0, 0); $("nextStep").focus({ preventScroll: true }); });
  addEventListener("resize", place); addEventListener("scroll", place, { passive: true });
  // en el celular los controles quedan debajo del cuerpo: al elegir, volver a mostrarlo
  document.querySelector(".opts").addEventListener("click", e => {
    if (e.target.closest(".food, .pick button, .seg button") && matchMedia("(max-width: 900px)").matches) scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  if (about) about.addEventListener("close", () => { if (!seen()) open(); });
})();
