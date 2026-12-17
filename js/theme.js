/* Dark/Light con View Transitions. Light = tema cálido/sepia. */
(function () {
  const KEY = "edwar_theme_v1";
  const root = document.documentElement;

  function apply(theme, origin) {
    const isLight = theme === "light";
    const run = () => {
      root.setAttribute("data-theme", isLight ? "light" : "dark");
      try { localStorage.setItem(KEY, isLight ? "light" : "dark"); } catch (_) {}
    };

    if (document.startViewTransition && origin) {
      const x = origin.left + origin.width / 2;
      const y = origin.top + origin.height / 2;
      const maxR = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = document.startViewTransition(run);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxR}px at ${x}px ${y}px)`
              ]
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.2,0.7,0.2,1)",
              pseudoElement: "::view-transition-new(root)"
            }
          );
        })
        .catch(() => {});
    } else {
      run();
    }
  }

  function init() {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (_) {}
    const prefersLight =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const initial = saved || (prefersLight ? "light" : "dark");
    root.setAttribute("data-theme", initial);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
        apply(current === "light" ? "dark" : "light", btn.getBoundingClientRect());
      });
    }

    window.__setTheme = (t, origin) =>
      apply(t === "light" ? "light" : "dark", origin || (btn && btn.getBoundingClientRect()));
    window.__getTheme = () => root.getAttribute("data-theme") || "dark";
  }

  document.addEventListener("DOMContentLoaded", init);
})();