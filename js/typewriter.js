/* Snippet animado tipo typewriter en el Hero. 3 snippets rotando.
   - Líneas cortas (<= ~40 caracteres) para que quepan en móviles de 320-360px.
   - El alto del <pre> se fija vía --lines (snippet más largo): nunca cambia mientras se escribe.
   - Se pausa cuando no está visible o la pestaña está oculta (ahorra batería). */
(function () {
  const SNIPPETS = [
    {
      file: "ledger.py",
      lang: "python",
      code:
`from decimal import Decimal

def post_entry(entry):
    # Partida doble: D == C
    if entry.debits != entry.credits:
        raise ValueError("Descuadre")
    with db.transaction():
        db.insert(entry.as_row())
        kardex.append(entry.moves())
    return True`
    },
    {
      file: "kardex.sql",
      lang: "sql",
      code:
`SELECT lote, entrada, salida,
       SUM(entrada - salida) OVER (
         ORDER BY fecha
       ) AS stock
FROM kardex
WHERE producto_id = $1
  AND fecha <= CURRENT_DATE
ORDER BY fecha;`
    },
    {
      file: "sw.js",
      lang: "javascript",
      code:
`self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then(hit =>
      hit || fetch(req).then(res => {
        const copy = res.clone();
        caches.open("v1")
          .then(c => c.put(req, copy));
        return res;
      })
    )
  );
});`
    }
  ];

  let idx = 0;
  let pos = 0;
  let timer = null;
  let visible = true;
  let textNode = null;
  let fileEl, codeEl, preEl;

  function prepare(i) {
    const s = SNIPPETS[i];
    fileEl.textContent = s.file;
    codeEl.className = "language-" + s.lang;
    codeEl.textContent = "";
    textNode = document.createTextNode("");
    codeEl.appendChild(textNode);
    pos = 0;
  }

  function highlight() {
    if (window.Prism && Prism.highlightElement) Prism.highlightElement(codeEl);
  }

  function tick() {
    timer = null;
    if (!visible || document.hidden) return;
    const code = SNIPPETS[idx].code;

    if (pos < code.length) {
      const next = Math.min(pos + 2, code.length);
      textNode.data += code.slice(pos, next);
      pos = next;
      timer = setTimeout(tick, 14);
    } else {
      highlight();
      timer = setTimeout(() => {
        idx = (idx + 1) % SNIPPETS.length;
        prepare(idx);
        tick();
      }, 2600);
    }
  }

  function resume() {
    if (!timer) tick();
  }

  function init() {
    fileEl = document.getElementById("snippet-file");
    codeEl = document.getElementById("snippet-code");
    if (!fileEl || !codeEl) return;
    preEl = codeEl.parentElement;

    // Alto fijo = snippet con más líneas
    const maxLines = Math.max.apply(null, SNIPPETS.map((s) => s.code.split("\n").length));
    if (preEl) preEl.style.setProperty("--lines", String(maxLines));

    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      fileEl.textContent = SNIPPETS[0].file;
      codeEl.textContent = SNIPPETS[0].code;
      codeEl.className = "language-" + SNIPPETS[0].lang;
      highlight();
      return;
    }

    prepare(0);

    const box = document.querySelector(".hero-snippet");
    if (box && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting;
        if (visible) resume();
      }, { threshold: 0.05 }).observe(box);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden) resume(); });

    tick();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
