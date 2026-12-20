/* Núcleo: i18n, mockup tabs, filtros, galería, reveal, formulario, SW, status footer */
const translations = {
  es: {
    nav_projects: "Proyectos", nav_services: "Servicios", nav_process: "Metodología", nav_contact: "Cotizar Proyecto",
    hero_badge: "Disponible para proyectos freelance",
    hero_title: 'Software a medida que <span class="h1-accent">ordena tus operaciones y</span> escala tu negocio.',
    hero_subtitle: "Desarrollo sistemas de contabilidad e inventario (offline-first), aplicaciones de escritorio y plataformas web de alto rendimiento diseñadas para eliminar procesos manuales y errores operativos.",
    hero_cta_primary: "Solicitar diagnóstico gratuito", hero_cta_secondary: "Ver casos reales",
    metric_1_title: "Offline-First", metric_2_title: "SQL & Backend", metric_3_title: "100% A Medida",
    chart_1: "Flujo Operativo", chart_2: "Rotación por Centro", tbl_1: "Movimientos Recientes", tbl_2: "Libro Mayor",
    projects_title: "Sistemas y Plataformas Desarrolladas",
    projects_subtitle: "Soluciones reales construidas para resolver problemas de control financiero, logística y presencia comercial.",
    filter_all: "Todos", filter_erp: "ERP & Gestión", filter_web: "Web & Negocios",
    tag_desktop: "Escritorio / ERP", tag_inventory: "Gestión Bimoneda", tag_b2b: "Portal Corporativo B2B", tag_webapp: "Web Comercial & Reservas",
    p1_desc: "Sistema integral de contabilidad de partida doble y control de inventario para Mipymes. Diseñado para operar 100% offline con PostgreSQL local, soporte multimoneda (CUP, USD, MLC, EUR) e importación masiva desde Excel.",
    p1_h1: "Libro Mayor inmutable con trazabilidad y auditoría.", p1_h2: "Control de cuentas por cobrar/pagar, caja y bancos.", p1_h3: "Cero dependencia de conexión continua a internet.",
    p2_desc: "Plataforma de control de existencias y análisis financiero en tiempo real con tasa de cambio global USD/CUP. Optimizada para almacenes con múltiples centros de destino y control estricto de vencimientos.",
    p2_h1: "Kardex inmutable y rotación por lotes FIFO/FEFO.", p2_h2: "Alertas de stock crítico, mermas y créditos a centros.", p2_h3: "Respaldo de base de datos en un clic y control de roles.",
    p3_desc: "Sitio web corporativo orientado a la captación de clientes B2B para operaciones de importación/exportación entre España y Cuba, proyectando confianza institucional y trazabilidad operativa.",
    p3_h1: "Arquitectura enfocada en conversión y evaluación de operaciones.", p3_h2: "Visualización clara de protocolos aduanales y auditoría pre-embarque.", p3_h3: "Carga ultrarrápida optimizada para redes móviles e internacionales.",
    p4_desc: "Plataforma web diseñada para gestionar reservas de mesas, exhibir el menú temático y centralizar procesos de adopción responsable con una experiencia visual cálida y accesible.",
    p4_h1: "Flujo intuitivo de reservas y navegación por secciones.", p4_h2: "Catálogo interactivo de residentes para adopción.", p4_h3: "Diseño responsivo adaptado a dispositivos móviles.",
    services_title: "¿Cómo puedo ayudar a tu negocio?",
        tag_ecommerce: "Ecommerce & Catálogo",
    p5_desc: "Plataforma de comercio electrónico enfocada en la venta y catálogo de ropa, tecnología, belleza y hogar con entrega rápida en La Habana. Incluye filtros dinámicos por categoría, búsqueda instantánea y checkout directo vía WhatsApp.",
    p5_h1: "Catálogo interactivo por categorías y productos destacados.",
    p5_h2: "Flujo de compra ágil con integración directa a WhatsApp.",
    p5_h3: "Diseño responsivo, modo oscuro/claro y carga ultrarrápida.",
    services_subtitle: "Desarrollo práctico orientado a reducir costos operativos y automatizar tareas repetitivas.",
    s1_title: "Sistemas de Gestión & ERP", s1_desc: "Control de inventarios, facturación, contabilidad multimoneda y reportes financieros hechos a la medida de tu flujo real, sin funciones innecesarias.",
    s2_title: "Aplicaciones de Escritorio (Windows)", s2_desc: "Software rápido, seguro y offline-first con bases de datos locales (PostgreSQL/SQLite) y exportación directa a Excel y PDF.",
    s3_title: "Desarrollo Web & Automatización", s3_desc: "Sitios corporativos de alta conversión, paneles administrativos web, extracción de datos y automatización de procesos comerciales.",
    bento_prod: "sistemas producidos y páginas levantadas", bento_offline: "offline-first",
    bento_about_eyebrow: "Sobre mí", bento_about_title: "Optimización e Innovación.",
    bento_about_desc: "Empecé con scripts para automatizar tareas y terminé construyendo ERPs que hoy usan empresas reales. Me obsesiona que el software funcione sin internet, sin excusas y sin errores de conciliación.",
    tech_title: "Stack Tecnológico Principal",
    contact_title: "Hablemos de tu proyecto",
    contact_subtitle: "Cuéntame qué proceso quieres automatizar o qué sistema necesita tu empresa. Te responderé con una propuesta técnica clara y sin compromiso.",
    form_name: "Nombre o Empresa", form_contact: "WhatsApp o Correo Electrónico", form_message: "¿Qué necesitas desarrollar?", form_submit: "Enviar consulta",
    form_sending: "Enviando...", form_sent: "¡Enviado!",
    form_success: "✅ ¡Mensaje enviado! Te responderé pronto.",
    form_error: "❌ No se pudo enviar. Intenta por WhatsApp o correo:",
    form_not_configured: "⚠️ El formulario aún no está configurado. Escríbeme directamente:",
    footer_rights: "Desarrollo de Software a Medida.",
    demo_title: "Demo en vivo — añade un producto", demo_reset: "Reset",
    demo_ph_name: "Producto (ej: Café)", demo_ph_qty: "Cant.", demo_ph_price: "Precio USD",
    demo_th_product: "Producto", demo_th_qty: "Cant.", demo_total: "Total",
    demo_empty: "Sin productos. Añade uno arriba 👆"
  },
  en: {
    nav_projects: "Projects", nav_services: "Services", nav_process: "Methodology", nav_contact: "Get a Quote",
    hero_badge: "Available for freelance projects",
    hero_title: 'Custom software that <span class="h1-accent">streamlines your operations and</span> scales your business.',
    hero_subtitle: "I build offline-first accounting and inventory systems, desktop applications, and high-performance web platforms engineered to eliminate manual workflows and operational errors.",
    hero_cta_primary: "Request a free consultation", hero_cta_secondary: "View case studies",
    metric_1_title: "Offline-First", metric_2_title: "SQL & Backend", metric_3_title: "100% Custom",
    chart_1: "Operational Flow", chart_2: "Branch Turnover", tbl_1: "Recent Movements", tbl_2: "General Ledger",
    projects_title: "Engineered Systems & Platforms",
    projects_subtitle: "Real-world solutions built to solve financial control, logistics, and commercial conversion challenges.",
    filter_all: "All", filter_erp: "ERP & Management", filter_web: "Web & Business",
    tag_desktop: "Desktop / ERP", tag_inventory: "Multi-Currency Inventory", tag_b2b: "B2B Corporate Portal", tag_webapp: "Commercial Web & Booking",
    p1_desc: "Comprehensive double-entry accounting and inventory control system for SMBs. Built to run 100% offline with local PostgreSQL, multi-currency support (CUP, USD, MLC, EUR), and bulk Excel imports.",
    p1_h1: "Immutable General Ledger with full audit traceability.", p1_h2: "Accounts receivable/payable, cash, and bank management.", p1_h3: "Zero reliance on continuous internet connectivity.",
    p2_desc: "Real-time stock control and financial analytics platform featuring global USD/CUP exchange rate tracking. Optimized for multi-branch warehouses and strict expiration control.",
    p2_h1: "Immutable Kardex and FIFO/FEFO batch rotation.", p2_h2: "Critical stock alerts, shrinkage tracking, and branch credits.", p2_h3: "One-click database backups and role-based access control.",
    p3_desc: "B2B corporate website designed to acquire clients for import/export operations between Spain and Cuba, projecting institutional trust and operational traceability.",
    p3_h1: "Conversion-driven architecture for trade operation assessments.", p3_h2: "Clear breakdown of customs protocols and pre-shipment audits.", p3_h3: "Ultra-fast load times optimized for mobile and international networks.",
    p4_desc: "Commercial web platform built to handle table reservations, showcase a themed menu, and streamline pet adoption workflows with a warm, accessible user experience.",
    p4_h1: "Intuitive booking flow and section-based navigation.", p4_h2: "Interactive catalog of resident cats available for adoption.", p4_h3: "Fully responsive layout tailored for mobile devices.",
    services_title: "How can I help your business?",
        tag_ecommerce: "Ecommerce & Catalog",
    p5_desc: "E-commerce platform focused on selling and showcasing fashion, tech, beauty, and home goods with fast local delivery in Havana. Features dynamic category filters, instant search, and direct WhatsApp checkout.",
    p5_h1: "Interactive catalog by category and featured products.",
    p5_h2: "Frictionless buying flow with direct WhatsApp integration.",
    p5_h3: "Responsive design, dark/light mode, and ultra-fast loading.",
    services_subtitle: "Practical engineering focused on cutting operational costs and automating repetitive tasks.",
    s1_title: "Management Systems & Custom ERP", s1_desc: "Inventory tracking, invoicing, multi-currency accounting, and financial reporting tailored to your exact workflow—without bloated features.",
    s2_title: "Desktop Applications (Windows)", s2_desc: "Fast, secure, offline-first software powered by local SQL databases (PostgreSQL/SQLite) with direct Excel and PDF exports.",
    s3_title: "Web Development & Automation", s3_desc: "High-converting corporate websites, custom admin dashboards, data extraction, and commercial workflow automation.",
    bento_prod: "systems shipped and sites launched", bento_offline: "offline-first",
    bento_about_eyebrow: "About me", bento_about_title: "Optimization & Innovation.",
    bento_about_desc: "I started with scripts to automate tasks and ended up building ERPs used by real companies today. I'm obsessed with software that runs without internet, without excuses, and without reconciliation errors.",
    tech_title: "Core Tech Stack",
    contact_title: "Let's discuss your project",
    contact_subtitle: "Tell me which workflow you want to automate or what system your company needs. I will reply with a clear technical proposal.",
    form_name: "Name or Company", form_contact: "WhatsApp or Email Address", form_message: "What do you need to build?", form_submit: "Send inquiry",
    form_sending: "Sending...", form_sent: "Sent!",
    form_success: "✅ Message sent! I will reply soon.",
    form_error: "❌ Could not send. Please try WhatsApp or email:",
    form_not_configured: "⚠️ Form not configured yet. Contact me directly:",
    footer_rights: "Custom Software Development.",
    demo_title: "Live demo — add a product", demo_reset: "Reset",
    demo_ph_name: "Product (e.g. Coffee)", demo_ph_qty: "Qty", demo_ph_price: "Price USD",
    demo_th_product: "Product", demo_th_qty: "Qty", demo_total: "Total",
    demo_empty: "No products. Add one above 👆"
  }
};

let currentLang = localStorage.getItem("portfolio_lang") || "es";

function t(key) {
  const l = translations[currentLang] ? currentLang : "es";
  return (translations[l] && translations[l][key]) || (translations.es && translations.es[key]) || key;
}
window.__t = t;

const dashTabs = {
  sgi: {
    title: "SGI 2.0",
    sub: { es: "Control de existencias y libro mayor offline-first", en: "Offline-first inventory and ledger control" },
    pill: { es: "Sync Local OK", en: "Local Sync OK" },
    cards: [
      { label: { es: "Stock Activo", en: "Active Stock" }, val: "98.4%", cls: "" },
      { label: { es: "FIFO / FEFO", en: "FIFO / FEFO" }, val: { es: "Auditado", en: "Audited" }, cls: "ok" },
      { label: { es: "Bimoneda", en: "Dual Currency" }, val: "USD / CUP", cls: "" },
      { label: { es: "Respaldo SQL", en: "SQL Backup" }, val: { es: "Activo", en: "Active" }, cls: "info" }
    ],
    bars: [45, 70, 55, 85, 62, 92, 78, 88],
    line: "M8 62 C45 58, 65 32, 102 38 C138 44, 162 22, 212 16",
    rows1: [["ALM-01","FIFO","+12.4%","pos"],["ALM-02","FEFO","+8.1%","pos"],["CAJA-M","SQL","100%","neu"]],
    rows2: [["AS-1042",{es:"Partida 2x",en:"2x Entry"},{es:"Cuadrado",en:"Balanced"},"pos"],["AS-1043","Kardex",{es:"Cuadrado",en:"Balanced"},"pos"],["AS-1044","Backup","Local","info"]]
  },
  vortex: {
    title: "Vortex ERP",
    sub: { es: "Contabilidad de partida doble · PostgreSQL local", en: "Double-entry accounting · Local PostgreSQL" },
    pill: { es: "Ledger OK", en: "Ledger OK" },
    cards: [
      { label: { es: "Asientos", en: "Journal Entries" }, val: "1,284", cls: "" },
      { label: { es: "Cuadrado", en: "Balanced" }, val: "100%", cls: "ok" },
      { label: { es: "Monedas", en: "Currencies" }, val: "CUP · USD · MLC", cls: "" },
      { label: { es: "Backup", en: "Backup" }, val: { es: "Hace 2 min", en: "2 min ago" }, cls: "info" }
    ],
    bars: [30, 55, 72, 48, 90, 66, 80, 58],
    line: "M8 68 C40 60, 70 50, 105 42 C140 34, 170 28, 212 20",
    rows1: [[{es:"AS-1042",en:"JE-1042"},{es:"Ingresos",en:"Income"},"+2,450","pos"],[{es:"AS-1043",en:"JE-1043"},{es:"Egresos",en:"Expense"},"-1,120","neu"],[{es:"AS-1044",en:"JE-1044"},{es:"Ajuste",en:"Adjustment"},"+85","pos"]],
    rows2: [["CxC",{es:"Pendiente",en:"Pending"},"12","neu"],["CxP",{es:"Al día",en:"Current"},"100%","pos"],["Caja",{es:"Conciliada",en:"Reconciled"},"OK","info"]]
  },
  sync: {
    title: "Offline Sync",
    sub: { es: "Cola local · Sincronización diferida", en: "Local queue · Deferred sync" },
    pill: { es: "En línea", en: "Online" },
    cards: [
      { label: { es: "Cola local", en: "Local Queue" }, val: "0", cls: "ok" },
      { label: { es: "Última sync", en: "Last Sync" }, val: { es: "Hace 5 min", en: "5 min ago" }, cls: "info" },
      { label: { es: "Pendientes", en: "Pending" }, val: "3", cls: "" },
      { label: { es: "Conflictos", en: "Conflicts" }, val: "0", cls: "ok" }
    ],
    bars: [88, 75, 60, 70, 55, 65, 80, 92],
    line: "M8 55 C45 48, 80 52, 110 45 C150 36, 185 30, 212 25",
    rows1: [[{es:"Cola",en:"Queue"},{es:"Subir",en:"Upload"},"3","neu"],[{es:"Cola",en:"Queue"},{es:"Bajar",en:"Download"},"0","pos"],["Retry","Auto","OK","info"]],
    rows2: [["Node-01",{es:"En línea",en:"Online"},"OK","pos"],["Node-02",{es:"En línea",en:"Online"},"OK","pos"],["Node-03",{es:"Sin red",en:"Offline"},"0","neu"]]
  }
};

const dashState = { tab: "sgi" };

function trVal(v, lang) {
  if (v && typeof v === "object") return v[lang] || v.es || "";
  return v == null ? "" : String(v);
}

function renderDashTab(tabKey, lang) {
  const data = dashTabs[tabKey];
  if (!data) return;
  const titleEl = document.getElementById("dash-title");
  const subEl = document.getElementById("dash-sub");
  const pillEl = document.getElementById("dash-pill");
  if (titleEl) titleEl.textContent = data.title;
  if (subEl) subEl.textContent = trVal(data.sub, lang);
  if (pillEl) pillEl.textContent = trVal(data.pill, lang);

  document.querySelectorAll("[data-dash-card]").forEach((card) => {
    const i = parseInt(card.getAttribute("data-dash-card"), 10);
    const c = data.cards[i];
    if (!c) return;
    const lbl = card.querySelector(".mc-label");
    const val = card.querySelector(".mc-val");
    if (lbl) lbl.textContent = trVal(c.label, lang);
    if (val) { val.textContent = trVal(c.val, lang); val.className = "mc-val" + (c.cls ? " " + c.cls : ""); }
  });

  const barsBox = document.querySelector("[data-dash-bars]");
  if (barsBox) {
    const spans = barsBox.querySelectorAll("span");
    data.bars.forEach((h, i) => { if (spans[i]) spans[i].style.height = h + "%"; });
  }

  const lineEl = document.querySelector("[data-dash-line]");
  const fillEl = document.querySelector("[data-dash-line-fill]");
  if (lineEl) lineEl.setAttribute("d", data.line);
  if (fillEl) fillEl.setAttribute("d", data.line + " L212 78 L8 78 Z");

  [1, 2].forEach((tableIdx) => {
    const rows = tableIdx === 1 ? data.rows1 : data.rows2;
    rows.forEach((row, i) => {
      const rowEl = document.querySelector(`[data-dash-row="${tableIdx}-${i}"]`);
      if (!rowEl) return;
      const spans = rowEl.querySelectorAll("span");
      for (let j = 0; j < 3 && j < spans.length; j++) spans[j].textContent = trVal(row[j], lang);
      if (spans[2]) spans[2].className = row[3];
    });
  });
}

function applyLanguage(lang) {
  const safeLang = translations[lang] ? lang : "es";
  currentLang = safeLang;
  document.documentElement.lang = safeLang;

  // data-i18n: solo texto (seguro, no rompe SVGs ni spans internos)
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = translations[safeLang][key];
    if (val) el.textContent = val;
  });

  // data-i18n-html: permite innerHTML controlado (hero_title con span)
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const val = translations[safeLang][key];
    if (val) el.innerHTML = val;
  });

  // Extras del panel demo (sin tocar index.html)
  const phMap = { "demo-name": "demo_ph_name", "demo-qty": "demo_ph_qty", "demo-price": "demo_ph_price" };
  Object.keys(phMap).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("placeholder", translations[safeLang][phMap[id]] || el.placeholder);
  });
  const demoThs = document.querySelectorAll(".demo-table thead th");
  if (demoThs.length >= 2) {
    demoThs[0].textContent = translations[safeLang].demo_th_product || demoThs[0].textContent;
    demoThs[1].textContent = translations[safeLang].demo_th_qty || demoThs[1].textContent;
  }
  const demoTot = document.querySelector(".demo-total > span");
  if (demoTot) demoTot.textContent = translations[safeLang].demo_total || demoTot.textContent;
  document.querySelectorAll(".demo-empty").forEach((el) => {
    el.textContent = translations[safeLang].demo_empty || el.textContent;
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = safeLang === "es" ? "EN" : "ES";
  try { localStorage.setItem("portfolio_lang", safeLang); } catch (_) {}
  renderDashTab(dashState.tab, safeLang);
}

/* Listener del botón EN/ES (faltaba: causa raíz de que el inglés no funcionara) */
function initLanguage() {
  const langToggle = document.getElementById("lang-toggle");
  if (!langToggle) return;
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    applyLanguage(currentLang);
  });
}

function initDashTabs() {
  const buttons = document.querySelectorAll("[data-dash-tab]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-dash-tab");
      if (!dashTabs[tab]) return;
      dashState.tab = tab;
      buttons.forEach((b) => { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const main = document.getElementById("dash-main");
      if (main) { main.classList.remove("switching"); void main.offsetWidth; main.classList.add("switching"); }
      renderDashTab(tab, currentLang);
    });
  });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("visible")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  els.forEach((el) => io.observe(el));
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const statusEl = document.getElementById("form-status");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!submitBtn) return;
    const tr = translations[currentLang] || translations.es;
    const keyInput = form.querySelector('[name="access_key"]');
    const accessKey = (keyInput ? keyInput.value : "").trim();
    const configured = accessKey && !accessKey.includes("TU_") && accessKey !== "YOUR_WEB3FORMS_ACCESS_KEY";

    const showFallback = (msg) => {
      if (!statusEl) return;
      statusEl.className = "form-status error";
      statusEl.innerHTML = msg + ' <a href="https://wa.me/5359761281" target="_blank" rel="noopener">WhatsApp</a> · <a href="mailto:edwarsierra2006@gmail.com">edwarsierra2006@gmail.com</a>';
    };
    if (!configured) { showFallback(tr.form_not_configured); return; }

    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = tr.form_sending;
    if (statusEl) { statusEl.textContent = ""; statusEl.className = "form-status"; }

    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== false) {
        form.reset();
        if (statusEl) { statusEl.className = "form-status success"; statusEl.textContent = tr.form_success; }
        submitBtn.textContent = tr.form_sent;
        setTimeout(() => { submitBtn.textContent = tr.form_submit; submitBtn.disabled = false; }, 2500);
      } else { throw new Error(data.message || "Submit failed"); }
    } catch (_) {
      showFallback(tr.form_error);
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
}

function initServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

/* Status footer: latencia real al propio sitio + GitHub API */
const GITHUB_USERNAME = "edwarsierra2006-star";

async function initStatus() {
  const siteEl = document.getElementById("status-site");
  const ghEl = document.getElementById("status-gh");

  if (siteEl) {
    const t0 = performance.now();
    try {
      const res = await fetch("./?t=" + Date.now(), { cache: "no-store" });
      const ms = Math.round(performance.now() - t0);
      siteEl.classList.add(res.ok ? "ok" : "warn");
      siteEl.querySelector(".status-text").textContent = res.ok ? `operativo · ${ms} ms` : "degradado";
    } catch (_) {
      siteEl.classList.add("warn");
      siteEl.querySelector(".status-text").textContent = "sin conexión";
    }
  }

  if (ghEl) {
    if (!GITHUB_USERNAME) {
      ghEl.classList.add("ok");
      ghEl.querySelector(".status-text").textContent = "GitHub: OK";
      return;
    }
    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
      if (res.ok) {
        const data = await res.json();
        ghEl.classList.add("ok");
        ghEl.querySelector(".status-text").textContent = `${data.public_repos} repos · GitHub`;
      } else {
        ghEl.classList.add("warn");
        ghEl.querySelector(".status-text").textContent = "GitHub offline";
      }
    } catch (_) {
      ghEl.classList.add("warn");
      ghEl.querySelector(".status-text").textContent = "GitHub no accesible";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLanguage(currentLang);
  initLanguage();
  initDashTabs();

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter") || "all";
      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) card.classList.remove("hidden");
        else card.classList.add("hidden");
      });
    });
  });

  document.querySelectorAll(".gallery-container").forEach((container) => {
    const rawImages = container.getAttribute("data-images");
    const imgEl = container.querySelector("img");
    const nextBtn = container.querySelector(".gallery-next");
    if (!rawImages || !imgEl || !nextBtn) return;
    let images = [];
    try { const parsed = JSON.parse(rawImages); if (Array.isArray(parsed)) images = parsed; } catch (_) { return; }
    let idx = 0;
    if (images.length > 1) {
      nextBtn.addEventListener("click", () => { idx = (idx + 1) % images.length; imgEl.src = images[idx]; });
    }
  });

  initReveal();
  initContactForm();
  initServiceWorker();
  initStatus();
});