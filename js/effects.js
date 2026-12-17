/* Cursor con física (lerp) + canvas de fondo vivo (mesh + partículas sutiles). */
(function () {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFine = window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  /* ---------- Cursor ---------- */
  function initCursor() {
    if (!isFine || reduce) return;
    document.documentElement.classList.add("cursor-active");

    const dot = document.createElement("div");
    dot.className = "cursor";
    document.body.appendChild(dot);

    const halo = document.createElement("div");
    halo.className = "cursor-halo";
    document.body.appendChild(halo);

    let mx = -100, my = -100, cx = -100, cy = -100, hx = -100, hy = -100;

    document.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
    document.addEventListener("mouseleave", () => { mx = -100; my = -100; });

    const MAGNETIC_SEL = "a, button, .project-card, .tech-badge, .filter-btn, .dash-nav-item, .icon-btn, .bento-cell";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest && e.target.closest(MAGNETIC_SEL)) {
        dot.classList.add("magnetic");
        halo.classList.add("magnetic");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest && e.target.closest(MAGNETIC_SEL)) {
        dot.classList.remove("magnetic");
        halo.classList.remove("magnetic");
      }
    });

    function tick() {
      cx += (mx - cx) * 0.25;
      cy += (my - cy) * 0.25;
      hx += (mx - hx) * 0.09;
      hy += (my - hy) * 0.09;
      dot.style.left = cx + "px";
      dot.style.top = cy + "px";
      halo.style.left = hx + "px";
      halo.style.top = hy + "px";
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Canvas fondo ---------- */
  function initCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isSmall = () => window.innerWidth <= 768;
    let w = 0, h = 0, lastW = 0, lastFrame = 0, dpr = 1;
    let particles = [];
    let mouse = { x: -9999, y: -9999 };
    let raf = null;
    let running = true;

    function resize() {
      w = window.innerWidth;
      const small = w <= 768;
      dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      // En móvil la barra de URL cambia innerHeight al hacer scroll: usamos la altura mayor
      h = small ? Math.max(window.innerHeight, (window.screen && window.screen.height) || 0) : window.innerHeight;
      lastW = w;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = small ? Math.min(26, Math.floor((w * h) / 26000)) : Math.min(70, Math.floor((w * h) / 22000));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.4 + 0.6
        });
      }
    }

    document.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    document.addEventListener("mouseleave", () => { mouse.x = -9999; mouse.y = -9999; });

    function draw() {
      if (!running) return;
      const now = performance.now();
      // ~30 fps en móvil: menos batería y menos tirones
      if (isSmall() && now - lastFrame < 33) { raf = requestAnimationFrame(draw); return; }
      lastFrame = now;
      ctx.clearRect(0, 0, w, h);

      // Gradient mesh sutil
      const t = performance.now() * 0.0001;
      const g1 = ctx.createRadialGradient(
        w * (0.75 + Math.sin(t) * 0.05),
        h * (0.22 + Math.cos(t) * 0.04),
        0,
        w * 0.75, h * 0.22, Math.max(w, h) * 0.7
      );
      g1.addColorStop(0, "rgba(37, 99, 235, 0.16)");
      g1.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const g2 = ctx.createRadialGradient(
        w * (0.2 + Math.cos(t * 1.3) * 0.05),
        h * (0.1 + Math.sin(t * 1.1) * 0.04),
        0,
        w * 0.2, h * 0.1, Math.max(w, h) * 0.6
      );
      g2.addColorStop(0, "rgba(16, 185, 129, 0.08)");
      g2.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Partículas + líneas
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // Atracción suave al mouse
        const dxm = mouse.x - p.x, dym = mouse.y - p.y;
        const dm2 = dxm * dxm + dym * dym;
        if (dm2 < 30000) {
          p.vx += dxm * 0.00002;
          p.vy += dym * 0.00002;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.995;
        p.vy *= 0.995;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        // Enlaces
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = q.x - p.x, dy = q.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14000) {
            const alpha = (1 - d2 / 14000) * 0.18;
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(147, 197, 253, 0.55)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    function start() {
      if (raf) return;
      running = true;
      raf = requestAnimationFrame(draw);
    }
    function stop() {
      running = false;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    // En Android 'resize' salta al ocultarse la barra de URL; solo reconstruimos si cambia el ANCHO
    window.addEventListener("resize", () => { if (!isSmall() || window.innerWidth !== lastW) resize(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop(); else start();
    });

    resize();
    start();
  }

  function init() {
    initCursor();
    initCanvas();
  }
  document.addEventListener("DOMContentLoaded", init);
})();