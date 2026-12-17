/* Scroll narrativo del mockup + wheel horizontal en el track de proyectos. */
(function () {
  let manualOverride = 0;

  function activateTab(tabKey) {
    if (Date.now() - manualOverride < 3000) return;
    const btn = document.querySelector(`[data-dash-tab="${tabKey}"]`);
    if (btn && !btn.classList.contains("active")) btn.click();
  }

  function init() {
    // Click manual gana por 3s
    document.querySelectorAll("[data-dash-tab]").forEach((b) => {
      b.addEventListener("click", () => { manualOverride = Date.now(); });
    });

    // Scroll narrative: secciones disparan tabs
    if ("IntersectionObserver" in window) {
      const map = [
        { sel: ".hero", tab: "sgi" },
        { sel: "#proyectos", tab: "vortex" },
        { sel: "#servicios", tab: "sync" }
      ];
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.4) {
              const found = map.find((m) => entry.target.matches(m.sel));
              if (found) activateTab(found.tab);
            }
          });
        },
        { threshold: [0.4, 0.6] }
      );
      map.forEach((m) => {
        const el = document.querySelector(m.sel);
        if (el) io.observe(el);
      });
    }

    // Wheel horizontal en projects-track (solo desktop con hover)
    const track = document.getElementById("projects-track");
    if (track && window.matchMedia("(hover: hover) and (min-width: 769px)").matches) {
      track.addEventListener(
        "wheel",
        (e) => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            e.preventDefault();
            track.scrollLeft += e.deltaY;
          }
        },
        { passive: false }
      );
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();