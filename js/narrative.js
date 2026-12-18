/* Scroll narrativo del mockup (solo desktop). Sin carrusel horizontal. */
(function () {
  let manualOverride = 0;

  function activateTab(tabKey) {
    if (Date.now() - manualOverride < 3000) return;
    const btn = document.querySelector(`[data-dash-tab="${tabKey}"]`);
    if (btn && !btn.classList.contains("active")) btn.click();
  }

  function init() {
    document.querySelectorAll("[data-dash-tab]").forEach((b) => {
      b.addEventListener("click", () => { manualOverride = Date.now(); });
    });

    if ("IntersectionObserver" in window && !window.matchMedia("(max-width: 980px)").matches) {
      const map = [
        { sel: ".hero", tab: "sgi" },
        { sel: "#proyectos", tab: "vortex" },
        { sel: "#servicios", tab: "sync" }
      ];
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const found = map.find((m) => entry.target.matches(m.sel));
              if (found) activateTab(found.tab);
            }
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      map.forEach((m) => {
        const el = document.querySelector(m.sel);
        if (el) io.observe(el);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();