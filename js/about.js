(function () {
  const dlg = document.getElementById("about");
  if (!dlg || typeof dlg.showModal !== "function") return;
  let opener = null;
  const open = () => { opener = document.activeElement; showContact(false); if (!dlg.open) dlg.showModal(); document.getElementById("aboutGo").focus(); };
  const close = () => { if (dlg.open) dlg.close(); };
  dlg.addEventListener("close", () => { if (opener && opener.focus && opener !== document.body) opener.focus(); });
  document.getElementById("aboutX").onclick = close;
  document.getElementById("aboutGo").onclick = close;
  document.getElementById("aboutOpen").onclick = open;
  // keep Tab inside the dialog
  dlg.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const f = [...dlg.querySelectorAll("button, a[href], input:not([type=hidden]), select, textarea")].filter(el => !el.disabled && el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // contacto: lo recibe Netlify Forms, sin publicar el mail
  const view = document.getElementById("aboutView"), form = document.getElementById("contactForm");
  const status = document.getElementById("contactStatus"), send = document.getElementById("contactSend");
  function showContact(on) {
    view.hidden = on; form.hidden = !on;
    dlg.setAttribute("aria-labelledby", on ? "contactTitle" : "aboutTitle");
    status.textContent = "";
  }
  document.getElementById("contactOpen").onclick = () => { showContact(true); document.getElementById("contactType").focus(); };
  document.getElementById("contactBack").onclick = () => { showContact(false); document.getElementById("contactOpen").focus(); };
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const scenario = document.querySelector("#scB[aria-pressed=true]") ? "Todos los días" : "Un descuido";
    document.getElementById("contactContext").value = scenario + ", " + document.getElementById("nTime").textContent;
    send.disabled = true; status.textContent = "Enviando…";
    try {
      const r = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      status.textContent = "¡Gracias! Me llegó tu mensaje. Si hace falta, te respondo al mail que dejaste.";
    } catch (err) {
      status.textContent = "No se pudo enviar. Probá de nuevo en un rato.";
    }
    send.disabled = false;
  });
  open();
})();
