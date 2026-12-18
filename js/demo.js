/* Mini-demo jugable del Hero: inventario con conversión USD/CUP en vivo. */
(function () {
  const STORAGE_KEY = "edwar_demo_state_v1";
  const DEFAULTS = {
    rate: 320,
    items: [
      { id: 1, name: "Café molido 250g", qty: 24, price: 3.5 },
      { id: 2, name: "Leche condensada", qty: 12, price: 1.8 },
      { id: 3, name: "Azúcar rubia 1kg", qty: 8, price: 2.2 }
    ]
  };

  let state = load();
  let nextId = state.items.reduce((m, i) => Math.max(m, i.id), 0) + 1;

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.items)) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {} }
  function fmtUSD(n) { return "$" + Number(n).toFixed(2); }
  function fmtCUP(n) { return Math.round(n).toLocaleString("es-CU") + " CUP"; }
  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function render() {
    const tbody = document.getElementById("demo-tbody");
    const rateEl = document.getElementById("demo-rate");
    const rateVal = document.getElementById("demo-rate-val");
    const totUsd = document.getElementById("demo-total-usd");
    const totCup = document.getElementById("demo-total-cup");
    if (!tbody) return;

    if (rateEl) rateEl.value = state.rate;
    if (rateVal) rateVal.textContent = String(state.rate);

    tbody.innerHTML = "";
    let totalUSD = 0;
    if (!state.items.length) {
      const tr = document.createElement("tr");
      const emptyMsg = (typeof window.__t === "function") ? window.__t("demo_empty") : "Sin productos. Añade uno arriba 👆";
      tr.innerHTML = `<td colspan="5" class="demo-empty">${emptyMsg}</td>`;
      tbody.appendChild(tr);
    } else {
      state.items.forEach((it) => {
        const sub = it.qty * it.price;
        totalUSD += sub;
        const tr = document.createElement("tr");
        tr.innerHTML =
          `<td>${escapeHTML(it.name)}</td>` +
          `<td>${it.qty}</td>` +
          `<td>${fmtUSD(sub)}</td>` +
          `<td>${fmtCUP(sub * state.rate)}</td>` +
          `<td><button type="button" class="demo-del" data-del="${it.id}" aria-label="Eliminar">×</button></td>`;
        tbody.appendChild(tr);
      });
    }
    if (totUsd) totUsd.textContent = fmtUSD(totalUSD);
    if (totCup) totCup.textContent = fmtCUP(totalUSD * state.rate);
  }

  function addItem() {
    const nameEl = document.getElementById("demo-name");
    const qtyEl = document.getElementById("demo-qty");
    const priceEl = document.getElementById("demo-price");
    const name = (nameEl.value || "").trim();
    const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
    const price = Math.max(0, parseFloat(priceEl.value) || 0);
    if (!name) { nameEl.focus(); return; }
    state.items.push({ id: nextId++, name: name.slice(0, 24), qty, price });
    nameEl.value = "";
    qtyEl.value = "1";
    priceEl.value = "1.5";
    save(); render();
    nameEl.focus();
  }

  function init() {
    const addBtn = document.getElementById("demo-add");
    const resetBtn = document.getElementById("demo-reset");
    const rateEl = document.getElementById("demo-rate");
    const tbody = document.getElementById("demo-tbody");
    const nameEl = document.getElementById("demo-name");
    if (!addBtn || !tbody) return;

    addBtn.addEventListener("click", addItem);
    if (nameEl) nameEl.addEventListener("keydown", (e) => { if (e.key === "Enter") addItem(); });

    if (rateEl) {
      rateEl.addEventListener("input", () => {
        state.rate = parseInt(rateEl.value, 10) || 320;
        save(); render();
      });
    }

    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-del]");
      if (!btn) return;
      const id = parseInt(btn.getAttribute("data-del"), 10);
      state.items = state.items.filter((i) => i.id !== id);
      save(); render();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state = JSON.parse(JSON.stringify(DEFAULTS));
        save(); render();
      });
    }
    render();
  }

  document.addEventListener("DOMContentLoaded", init);
})();