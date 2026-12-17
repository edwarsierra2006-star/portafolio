/* Snippet animado tipo typewriter en el Hero. 3 snippets rotando. */
(function () {
  const SNIPPETS = [
    {
      file: "ledger.py",
      lang: "python",
      code:
`from decimal import Decimal

def post_entry(entry: Entry) -> bool:
    # Partida doble: débitos == créditos
    if entry.debits != entry.credits:
        raise ValueError("Asiento descuadrado")
    with db.transaction():
        db.insert(entry.as_row())
        kardex.append(entry.movements())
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
`self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then((hit) =>
      hit || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open("v1").then((c) => c.put(req, copy));
        return res;
      })
    )
  );
});`
    }
  ];

  let idx = 0;
  let timer = null;

  function type(text, el, done) {
    let i = 0;
    el.textContent = "";
    const step = () => {
      if (i >= text.length) { done(); return; }
      const chunk = text.slice(i, i + 2);
      el.textContent += chunk;
      i += chunk.length;
      timer = setTimeout(step, 12);
    };
    step();
  }

  function cycle() {
    const fileEl = document.getElementById("snippet-file");
    const codeEl = document.getElementById("snippet-code");
    if (!fileEl || !codeEl) return;
    const s = SNIPPETS[idx];
    fileEl.textContent = s.file;
    codeEl.className = "language-" + s.lang;

    const finish = () => {
      if (window.Prism && Prism.highlightElement) Prism.highlightElement(codeEl);
      timer = setTimeout(() => {
        idx = (idx + 1) % SNIPPETS.length;
        cycle();
      }, 2600);
    };

    type(s.code, codeEl, finish);
  }

  function init() {
    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const fileEl = document.getElementById("snippet-file");
      const codeEl = document.getElementById("snippet-code");
      if (fileEl && codeEl) {
        fileEl.textContent = SNIPPETS[0].file;
        codeEl.textContent = SNIPPETS[0].code;
        codeEl.className = "language-" + SNIPPETS[0].lang;
        if (window.Prism) Prism.highlightElement(codeEl);
      }
      return;
    }
    cycle();
  }

  document.addEventListener("DOMContentLoaded", init);
})();