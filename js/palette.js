/* Command palette estilo VS Code / Linear. Ctrl+K o Cmd+K. */
(function () {
  const COMMANDS = [
    { id: "whoami", desc: "Sobre Edward", run: () => scrollTo("#contacto") },
    { id: "ls projects", desc: "Lista los proyectos", run: () => scrollTo("#proyectos") },
    { id: "cat vortex", desc: "Vortex Contable Enterprise", run: () => scrollTo("#proyectos") },
    { id: "cat sgi", desc: "SGI 2.0 Inventario Bimoneda", run: () => scrollTo("#proyectos") },
    { id: "cat comex", desc: "Clásico Comex", run: () => scrollTo("#proyectos") },
    { id: "cat cafe", desc: "Café & Garritas", run: () => scrollTo("#proyectos") },
    { id: "stack", desc: "Stack tecnológico", run: () => scrollTo("#servicios") },
    { id: "services", desc: "Servicios", run: () => scrollTo("#servicios") },
    { id: "contact", desc: "Ir al formulario", run: () => scrollTo("#contacto") },
    { id: "hire", desc: "Abrir WhatsApp con mensaje", run: () => openWhatsApp() },
    { id: "email", desc: "Copiar email al portapapeles", run: () => copyEmail() },
    { id: "lang es", desc: "Español", run: () => setLang("es") },
    { id: "lang en", desc: "English", run: () => setLang("en") },
    { id: "theme dark", desc: "Tema oscuro", run: () => setTheme("dark") },
    { id: "theme light", desc: "Tema claro", run: () => setTheme("light") },
    { id: "sudo make-me-happy", desc: "🎉 Easter egg", run: () => confetti() },
    { id: "clear", desc: "Limpiar", run: () => {} }
  ];

  let overlay, input, list, index = 0, filtered = COMMANDS;

  function scrollTo(sel) {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function openWhatsApp() {
    window.open(
      "https://wa.me/5359761281?text=" +
        encodeURIComponent("Hola Edward, vi tu portafolio y me interesa cotizar un proyecto"),
      "_blank", "noopener"
    );
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText("edwarsierra2006@gmail.com"); } catch (_) {}
    toast("Email copiado: edwarsierra2006@gmail.com");
  }
  function setLang(l) {
    const btn = document.getElementById("lang-toggle");
    const cur = document.documentElement.lang;
    if (cur !== l && btn) btn.click();
    toast("Idioma: " + l.toUpperCase());
  }
  function setTheme(t) {
    if (window.__setTheme) window.__setTheme(t, overlay.getBoundingClientRect());
    toast("Tema: " + t);
  }
  function confetti() {
    const colors = ["#60a5fa", "#34d399", "#f59e0b", "#f87171", "#a78bfa"];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement("span");
      p.style.cssText = `position:fixed;left:${50 + (Math.random() - 0.5) * 20}%;top:50%;width:8px;height:8px;border-radius:50%;background:${colors[i % colors.length]};pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:transform 1.2s cubic-bezier(.2,.7,.2,1), opacity 1.2s;`;
      document.body.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(${(Math.random() - 0.5) * 900}px, ${-Math.random() * 600 + 200}px) scale(${Math.random() * 1.5 + 0.5})`;
        p.style.opacity = "0";
      });
      setTimeout(() => p.remove(), 1400);
    }
    toast("🎉 Hecho. Ahora contáctame.");
  }
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("show"));
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2200);
  }

  function render() {
    list.innerHTML = "";
    if (!filtered.length) {
      const li = document.createElement("li");
      li.className = "palette-empty";
      li.textContent = "Sin resultados. Prueba: whoami, hire, theme light";
      list.appendChild(li);
      return;
    }
    filtered.forEach((c, i) => {
      const li = document.createElement("li");
      li.className = "palette-item" + (i === index ? " active" : "");
      li.setAttribute("role", "option");
      li.innerHTML = `<span class="palette-cmd">${c.id}</span><span class="palette-desc">${c.desc}</span>`;
      li.addEventListener("click", () => runCommand(c));
      list.appendChild(li);
    });
    const active = list.querySelector(".palette-item.active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  function runCommand(c) { close(); if (c && typeof c.run === "function") c.run(); }

  function filter(q) {
    const query = q.trim().toLowerCase();
    filtered = !query
      ? COMMANDS
      : COMMANDS.filter((c) => c.id.toLowerCase().includes(query) || c.desc.toLowerCase().includes(query));
    index = 0;
    render();
  }

  function open() {
    overlay.hidden = false;
    document.body.classList.add("palette-open");
    input.value = "";
    filter("");
    input.focus();
  }
  function close() {
    overlay.hidden = true;
    document.body.classList.remove("palette-open");
  }

  function init() {
    overlay = document.getElementById("palette-overlay");
    input = document.getElementById("palette-input");
    list = document.getElementById("palette-list");
    if (!overlay || !input || !list) return;

    const toggle = document.getElementById("palette-toggle");
    if (toggle) toggle.addEventListener("click", open);

    overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });

    document.addEventListener("keydown", (e) => {
      const isCmdK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
      if (isCmdK) { e.preventDefault(); overlay.hidden ? open() : close(); return; }
      if (overlay.hidden) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); index = (index + 1) % Math.max(1, filtered.length); render(); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); index = (index - 1 + filtered.length) % Math.max(1, filtered.length); render(); return; }
      if (e.key === "Enter") { e.preventDefault(); runCommand(filtered[index]); return; }
    });

    input.addEventListener("input", () => filter(input.value));
    input.addEventListener("keydown", (e) => { if (e.key === "Tab") e.preventDefault(); });

    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();