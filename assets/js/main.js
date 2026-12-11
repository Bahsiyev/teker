/* ========== Ümumi köməkçilər ========== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => n.toLocaleString("az-AZ") + " ₼";
const sizeStr = p => `${p.w}/${p.p} R${p.d}`;
const uniq = arr => [...new Set(arr)].sort((a, b) => (a > b ? 1 : -1));

/* Loqo təkəri (SVG): protektor, yan divar, legir disk, əyləc.
   Təkər və disk fırlanır; işıq parıltısı və əyləc supportu yerində qalır — real görünüş üçün. */
let tireSvgN = 0;
function tireSVG(accent = "#e30613") {
  const id = "ts" + (++tireSvgN);
  const rot = (n, step, fn) => Array.from({ length: n }, (_, i) => fn(i * step)).join("");
  // Protektor blokları: iki sıra, növbəli (real protektor naxışı kimi)
  const treads = rot(32, 11.25, a => `<path d="M96 4h8l-1 11h-6z" fill="#262626" transform="rotate(${a} 100 100)"/>`)
    + rot(32, 11.25, a => `<path d="M97.5 17h5l-.5 6h-4z" fill="#1f1f1f" transform="rotate(${a + 5.6} 100 100)"/>`);
  // Disk: 5 cüt (10) nazik qol
  const spoke = `<path d="M96.6 84 L93 41 Q95.4 37.6 98.4 38.4 L99.4 84 Z" fill="url(#${id}m)" stroke="#5b6270" stroke-width=".6"/>`
    + `<path d="M103.4 84 L107 41 Q104.6 37.6 101.6 38.4 L100.6 84 Z" fill="url(#${id}m2)" stroke="#5b6270" stroke-width=".6"/>`;
  const spokes = rot(5, 72, a => `<g transform="rotate(${a} 100 100)">${spoke}</g>`);
  const disc = rot(24, 15, a => `<circle cx="100" cy="47" r="1.6" fill="#3a3f47" transform="rotate(${a} 100 100)"/>`);
  const nuts = rot(5, 72, a => `<g transform="rotate(${a + 36} 100 100)"><circle cx="100" cy="88" r="3.4" fill="#cfd5dd" stroke="#6b7280" stroke-width=".8"/><circle cx="100" cy="88" r="1.3" fill="#7b8390"/></g>`);
  return `<svg viewBox="0 0 200 200" class="tire-svg" aria-hidden="true">
    <defs>
      <radialGradient id="${id}r" cx="50%" cy="50%" r="50%"><stop offset="72%" stop-color="#0b0b0b"/><stop offset="86%" stop-color="#2b2b2b"/><stop offset="100%" stop-color="#0d0d0d"/></radialGradient>
      <radialGradient id="${id}sw" cx="50%" cy="50%" r="50%"><stop offset="78%" stop-color="#151515"/><stop offset="92%" stop-color="#2e2e2e"/><stop offset="100%" stop-color="#121212"/></radialGradient>
      <linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".55" stop-color="#b8bec7"/><stop offset="1" stop-color="#8a919c"/></linearGradient>
      <linearGradient id="${id}m2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe3e8"/><stop offset=".6" stop-color="#9aa1ab"/><stop offset="1" stop-color="#737a85"/></linearGradient>
      <radialGradient id="${id}d" cx="50%" cy="50%" r="50%"><stop offset="40%" stop-color="#6b7079"/><stop offset="80%" stop-color="#4a4f57"/><stop offset="100%" stop-color="#2f3339"/></radialGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <g class="wheel">
      <circle cx="100" cy="100" r="98" fill="url(#${id}r)"/>
      ${treads}
      <circle cx="100" cy="100" r="76" fill="url(#${id}sw)"/>
      <circle cx="100" cy="100" r="71" fill="none" stroke="#3a3a3a" stroke-width="1"/>
      <circle cx="100" cy="100" r="66" fill="none" stroke="${accent}" stroke-width="1.6" opacity=".85"/>
      <circle cx="100" cy="100" r="63" fill="#c9ced6"/>
      <circle cx="100" cy="100" r="60" fill="#8d949e"/>
      <circle cx="100" cy="100" r="57.5" fill="#1d2025"/>
      <circle cx="100" cy="100" r="54" fill="url(#${id}d)"/>
      ${disc}
      <circle cx="100" cy="100" r="30" fill="#2a2e34"/>
    </g>
    <path d="M139 62 A54 54 0 0 1 152 92 L141 94 A43 43 0 0 0 131 70 Z" fill="${accent}" stroke="#7f0d14" stroke-width="1.2"/>
    <g class="wheel">
      ${spokes}
      <circle cx="100" cy="100" r="17" fill="#d7dce3" stroke="#6b7280" stroke-width="1"/>
      ${nuts}
      <circle cx="100" cy="100" r="8" fill="#111"/>
      <circle cx="100" cy="100" r="5.5" fill="${accent}"/>
    </g>
    <ellipse cx="88" cy="58" rx="62" ry="40" fill="url(#${id}g)" transform="rotate(-20 100 100)" pointer-events="none"/>
  </svg>`;
}

const seasonIcon = s => s === "yay" ? "☀️" : s === "qış" ? "❄️" : "🌦️";
function tireImg(p, alt = "") {
  const src = p.season === "qış" ? "assets/img/tire-winter.jpg"
    : (p.type === "suv" || p.type === "yuk" || p.season === "universal") ? "assets/img/tire-suv.jpg"
    : "assets/img/tire-summer.jpg";
  return `<img src="${src}" alt="${alt || `${p.brand || ""} ${p.model || ""}`.trim()}" loading="lazy">`;
}

/* Brend loqoları (SVG) */
const BRAND_LOGOS = {
  Bridgestone: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <path d="M12 36L20 12h14c6 0 9 3 8 8-1 3-3 5-6 6 3 1 4 4 3 7-2 5-6 7-13 7H12z" fill="#111"/>
    <path d="M10 12h12l-3 6H8z" fill="#e30613"/>
    <path d="M23 18h6c2 0 3 1 2.5 2.5-.4 1.5-1.6 2.5-3.5 2.5h-6zM20.5 27h6.5c2.2 0 3.2 1 2.7 2.7-.5 1.7-1.8 2.8-3.8 2.8h-6.8z" fill="#fff"/>
    <text x="48" y="30" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-style="italic" font-size="15.5" letter-spacing=".3" fill="#111">BRIDGESTONE</text>
    <rect x="48" y="34" width="154" height="3" rx="1.5" fill="#e30613"/>
  </svg>`,
  Continental: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <circle cx="28" cy="24" r="16" fill="#f59e0b"/>
    <circle cx="28" cy="24" r="12" fill="none" stroke="#111" stroke-width="2.2"/>
    <path d="M24 31c1-4 3-7 6-9-1-2-1-4 1-6 2 1 3 3 2 5 2 1 3 3 2 6-2 1-4 2-6 4z" fill="#111"/>
    <text x="52" y="30" font-family="Segoe UI,Arial,sans-serif" font-weight="800" font-size="21" letter-spacing="-.3" fill="#111">Continental</text>
    <circle cx="174" cy="14" r="2.5" fill="#f59e0b"/>
  </svg>`,
  Goodyear: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <rect x="10" y="10" width="38" height="28" rx="6" fill="#003a8f"/>
    <path d="M16 29c6-1 11-5 15-10l-3 7c5-2 9-5 13-10-1 6-6 12-13 15l3 2H16z" fill="#facc15"/>
    <text x="56" y="31" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-size="19" letter-spacing=".8" fill="#003a8f">GOODYEAR</text>
    <rect x="56" y="34" width="136" height="3" rx="1.5" fill="#facc15"/>
  </svg>`,
  Hankook: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <path d="M12 15h24l-5 6H12z" fill="#f97316"/>
    <path d="M16 23h26l-5 6H16z" fill="#0284c7"/>
    <path d="M12 31h20l-4 5H12z" fill="#111"/>
    <text x="48" y="31" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-style="italic" font-size="21" letter-spacing=".6" fill="#111">HANKOOK</text>
  </svg>`,
  Lassa: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <path d="M20 12h11l-7 15h15l-4 9H13z" fill="#e30613"/>
    <path d="M35 12h8l-5 11h-8z" fill="#111"/>
    <text x="56" y="32" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-style="italic" font-size="24" letter-spacing="1.2" fill="#111">LASSA</text>
    <rect x="56" y="36" width="102" height="2.5" rx="1" fill="#e30613"/>
  </svg>`,
  Michelin: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <rect x="12" y="9" width="32" height="30" rx="8" fill="#004f9f"/>
    <circle cx="28" cy="18" r="5" fill="#fff"/>
    <rect x="20" y="24" width="16" height="4" rx="2" fill="#fff"/>
    <rect x="22" y="29" width="12" height="4" rx="2" fill="#fff"/>
    <text x="52" y="30" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-size="20" letter-spacing=".8" fill="#004f9f">MICHELIN</text>
    <rect x="52" y="34" width="130" height="3" rx="1.5" fill="#ffd100"/>
  </svg>`,
  Pirelli: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <rect x="20" y="8" width="180" height="32" rx="5" fill="#facc15"/>
    <rect x="40" y="13" width="144" height="4.5" rx="1" fill="#e30613"/>
    <text x="110" y="34" text-anchor="middle" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-size="22" letter-spacing="2.2" fill="#e30613">PIRELLI</text>
  </svg>`,
  Yokohama: `<svg viewBox="0 0 220 48" aria-hidden="true">
    <rect x="12" y="10" width="28" height="28" rx="6" fill="#e30613"/>
    <path d="M18 16l8 9 8-9M26 25v8M18 22h16" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <text x="48" y="31" font-family="Arial Black,Segoe UI,sans-serif" font-weight="900" font-size="19.5" letter-spacing=".5" fill="#111">YOKOHAMA</text>
  </svg>`
};
const SEASON_KEY = { "yay": "sl_summer", "qış": "sl_winter", "universal": "sl_all" };
const seasonLabel = s => t(SEASON_KEY[s]);
const typeLabel = x => t("ty_" + x);
const brandLogoSVG = b => BRAND_LOGOS[b] || `<span>${b}</span>`;

/* İstehsalçı ölkə bayraqları (SVG; emoji bayraqlar Windows-da görünmür) */
const FLAGS = {
  "Türkiyə": `<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.25" cy="10" r="4" fill="#E30A17"/><polygon fill="#fff" points="14.4,10 15.89,9.48 15.92,7.91 16.87,9.16 18.38,8.71 17.48,10 18.38,11.29 16.87,10.84 15.92,12.09 15.89,10.52"/>`,
  "Fransa": `<rect width="10" height="20" fill="#0055A4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#EF4135"/>`,
  "İtaliya": `<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/>`,
  "Almaniya": `<rect width="30" height="6.67" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#DD0000"/><rect y="13.33" width="30" height="6.67" fill="#FFCE00"/>`,
  "Yaponiya": `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>`,
  "ABŞ": `<rect width="30" height="20" fill="#fff"/>${[0, 2, 4, 6, 8, 10, 12].map(i => `<rect y="${(i * 20 / 13).toFixed(2)}" width="30" height="1.54" fill="#B22234"/>`).join("")}<rect width="12" height="10.77" fill="#3C3B6E"/>${[2, 6, 10].map(x => [2.2, 5.4, 8.6].map(y => `<circle cx="${x}" cy="${y}" r=".55" fill="#fff"/>`).join("")).join("")}`,
  "Koreya": `<rect width="30" height="20" fill="#fff"/><path d="M10 10a5 5 0 0 1 10 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047A0"/><circle cx="12.5" cy="10" r="2.5" fill="#CD2E3A"/><circle cx="17.5" cy="10" r="2.5" fill="#0047A0"/>${[[6, 4, -56.3], [24, 4, 56.3], [6, 16, 56.3], [24, 16, -56.3]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})" stroke="#000" stroke-width=".7"><path d="M-1.6 -1h3.2M-1.6 0h3.2M-1.6 1h3.2"/></g>`).join("")}`
};
const flagSVG = origin => FLAGS[origin]
  ? `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${FLAGS[origin]}</svg>` : "";
const originHTML = p => `<span class="origin">${flagSVG(p.origin)}${t("origin_" + p.origin)}</span>`;

/* ========== Səbət (localStorage) ========== */
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem("teker_cart")) || []; } catch { return []; } },
  save(c) { localStorage.setItem("teker_cart", JSON.stringify(c)); Cart.updateBadge(); },
  add(id, qty = 1) {
    const c = Cart.get(); const item = c.find(i => i.id === id);
    item ? item.qty += qty : c.push({ id, qty });
    Cart.save(c); toast(t("toast_added"));
  },
  set(id, qty) { let c = Cart.get(); c = qty <= 0 ? c.filter(i => i.id !== id) : c.map(i => i.id === id ? { ...i, qty } : i); Cart.save(c); },
  count() { return Cart.get().reduce((s, i) => s + i.qty, 0); },
  updateBadge() { $$(".cart-count").forEach(b => b.textContent = Cart.count()); }
};

function toast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ========== Header / Footer ========== */
function renderLayout() {
  const page = document.body.dataset.page;
  const nav = [
    ["index.html", t("nav_home"), "home"],
    ["mehsullar.html", t("nav_shop"), "shop"],
    ["mehsullar.html?season=yay", t("nav_summer"), ""],
    ["mehsullar.html?season=qış", t("nav_winter"), ""],
    ["mehsullar.html?type=suv", t("nav_suv"), ""],
    ["xidmetler.html", t("nav_services"), "services"],
    ["elaqe.html", t("nav_contact"), "contact"],
  ];
  const waSVG = `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3.7 29l6.4-1.7c1.9 1 4 1.5 5.9 1.5 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.8 0-3.6-.5-5.2-1.4l-.4-.2-3.8 1 1-3.7-.3-.4c-1.1-1.6-1.7-3.5-1.7-5.5 0-5.7 4.7-10.4 10.4-10.4S26.4 10.5 26.4 16.2 21.7 26.4 16 26.4zm5.7-7.8c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z"/></svg>`;
  $("#header").innerHTML = `
  <div class="topbar">
    <div class="container topbar-in">
      <span>${t("addr")}</span>
      <span id="clock" style="font-variant-numeric:tabular-nums"></span>
      <a href="tel:+994552221772">📞 +994 55 222 17 72</a>
      <div class="lang-switch" role="group" aria-label="Language">
        ${["az", "ru", "en"].map(l => `<button type="button" class="lang-btn ${LANG === l ? "active" : ""}" data-lang="${l}">${l.toUpperCase()}</button>`).join("")}
      </div>
    </div>
  </div>
  <header class="header">
    <div class="container header-in">
      <a href="index.html" class="logo">
        <span class="logo-mark">${tireSVG()}</span>
        <span>TIREONE<b>.AZ</b></span>
      </a>
      <form class="header-search" action="mehsullar.html">
        <input name="q" placeholder="${t("search_ph")}" />
        <button aria-label="${t("aria_search")}">🔍</button>
      </form>
      <div class="header-actions">
        <a href="https://wa.me/994552221772" class="hbtn wa" title="WhatsApp" aria-label="WhatsApp">${waSVG}</a>
        <a href="sebet.html" class="hbtn cart" title="${t("cart_title")}" aria-label="${t("cart_title")}">🛒<span class="cart-count">0</span></a>
        <button class="hbtn burger" aria-label="${t("aria_menu")}">☰</button>
      </div>
    </div>
    <nav class="nav">
      <div class="container nav-in">
        ${nav.map(([h, tx, k]) => `<a href="${h}" class="${k && k === page ? "active" : ""}">${tx}</a>`).join("")}
      </div>
    </nav>
  </header>`;

  $("#footer").innerHTML = `
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        <a href="index.html" class="logo light"><span class="logo-mark">${tireSVG()}</span><span>TIREONE<b>.AZ</b></span></a>
        <p class="muted">${t("f_about")}</p>
      </div>
      <div>
        <h4>${t("f_cat")}</h4>
        <a href="mehsullar.html?season=yay">${t("f_summer")}</a>
        <a href="mehsullar.html?season=qış">${t("f_winter")}</a>
        <a href="mehsullar.html?season=universal">${t("f_all")}</a>
        <a href="mehsullar.html?type=yuk">${t("f_truck")}</a>
      </div>
      <div>
        <h4>${t("f_comp")}</h4>
        <a href="xidmetler.html">${t("f_services")}</a>
        <a href="xidmetler.html#kredit">${t("f_credit")}</a>
        <a href="elaqe.html">${t("f_contact")}</a>
      </div>
      <div>
        <h4>${t("f_contact_h")}</h4>
        <p>📱 +994 55 222 17 72</p>
        <p>📱 +994 70 222 17 72</p>
        <p>📱 +994 50 889 89 00</p>
        <p>✉️ info@tireone.az</p>
        <p>${t("addr")}</p>
      </div>
    </div>
    <div class="copy container">© ${new Date().getFullYear()} Tireone.az — ${t("copy")}</div>
  </footer>`;

  $$(".lang-btn").forEach(b => b.onclick = () => {
    localStorage.setItem("tireone_lang", b.dataset.lang);
    location.reload();
  });
  $(".burger").addEventListener("click", () => $(".nav").classList.toggle("open"));
  Cart.updateBadge();
  startClock();
}

/* Topbar-da canlı tarix və saat (Bakı vaxtı ilə, seçilmiş dildə) */
function startClock() {
  const el = $("#clock");
  if (!el) return;
  // Ay və gün adları əl ilə verilir: bəzi brauzerlərdə az-AZ lokalı yoxdur ("M12" kimi çıxır)
  const NAMES = {
    az: { m: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"],
          d: ["Bazar", "Bazar ertəsi", "Çərşənbə axşamı", "Çərşənbə", "Cümə axşamı", "Cümə", "Şənbə"] },
    ru: { m: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
          d: ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"] },
    en: { m: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
          d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] }
  };
  const N = NAMES[LANG] || NAMES.az;
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Baku", year: "numeric", month: "numeric", day: "numeric", weekday: "short",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  });
  const WD = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const tick = () => {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
    el.textContent = `🕘 ${N.d[WD[p.weekday]]}, ${+p.day} ${N.m[p.month - 1]} ${p.year} · ${p.hour}:${p.minute}:${p.second}`;
  };
  tick();
  setInterval(tick, 1000);
}

/* ========== Məhsul kartı ========== */
function productCard(p) {
  const disc = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  return `
  <article class="card card-${p.season === "qış" ? "winter" : p.season === "yay" ? "summer" : "all"}">
    <div class="card-badges">
      ${disc ? `<span class="badge red">-${disc}%</span>` : ""}
      <span class="badge season-${p.season === "qış" ? "winter" : p.season === "yay" ? "summer" : "all"}">${seasonIcon(p.season)} ${seasonLabel(p.season)}</span>
    </div>
    <a href="mehsul.html?id=${p.id}" class="card-img">${tireImg(p)}</a>
    <div class="card-body">
      <div class="card-brand">${p.brand}</div>
      <a href="mehsul.html?id=${p.id}" class="card-title">${p.model}</a>
      <div class="card-size">${sizeStr(p)} <small>${p.li}</small></div>
      <div class="card-origin" title="${t("sp_origin")}">${originHTML(p)}</div>
      <div class="card-meta">
        <span>${typeLabel(p.type)}</span>
        <span class="${p.stock ? "in" : "out"}">${p.stock ? t("in_stock") : t("on_order")}</span>
      </div>
      <div class="card-foot">
        <div class="price${p.old ? " has-old" : ""}">${p.old ? `<s>${money(p.old)}</s>` : ""}<b>${money(p.price)}</b><small>${t("per_pc")}</small>${p.old ? `<em class="save">${t("save_amt", { n: money(p.old - p.price) })}</em>` : ""}</div>
        <button class="btn btn-sm" onclick="Cart.add(${p.id})" title="${t("add_to_cart_t")}">${t("add_to_cart_btn")}</button>
      </div>
    </div>
  </article>`;
}

/* Ölçü seçicilərini doldur */
function fillSizeSelects(form, params = new URLSearchParams()) {
  const opts = (key, label) => `<option value="">${label}</option>` +
    uniq(PRODUCTS.map(p => p[key])).map(v => `<option ${params.get(key) == v ? "selected" : ""}>${v}</option>`).join("");
  $("[name=w]", form).innerHTML = opts("w", t("opt_w"));
  $("[name=p]", form).innerHTML = opts("p", t("opt_p"));
  $("[name=d]", form).innerHTML = opts("d", t("opt_d"));
}

/* ========== Ana səhifə ========== */
function initHome() {
  // Slayder
  const slides = $$(".slide"); const dots = $(".dots"); let cur = 0;
  dots.innerHTML = slides.map((_, i) => `<button data-i="${i}"></button>`).join("");
  const go = i => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === cur));
    $$("button", dots).forEach((b, k) => b.classList.toggle("active", k === cur));
  };
  dots.addEventListener("click", e => e.target.dataset.i && go(+e.target.dataset.i));
  $(".sl-prev").onclick = () => go(cur - 1);
  $(".sl-next").onclick = () => go(cur + 1);
  go(0); setInterval(() => go(cur + 1), 6000);
  $$(".slide .hero-tire").forEach((el, i) => el.innerHTML = `<img src="assets/img/hero-${i + 1}.jpg" alt="" width="800" height="800" loading="${i ? "lazy" : "eager"}">`);

  // Axtarış tabları
  $$(".tab").forEach(t => t.onclick = () => {
    $$(".tab").forEach(x => x.classList.remove("active")); t.classList.add("active");
    $$(".tab-pane").forEach(p => p.classList.toggle("active", p.id === t.dataset.tab));
  });
  fillSizeSelects($("#bySize"));
  $$(".sp-btn").forEach(btn => btn.onclick = () => {
    const active = btn.classList.toggle("active");
    $$(".sp-btn").forEach(b => { if (b !== btn) b.classList.remove("active"); });
    $("#finderSeason").value = active ? btn.dataset.season : "";
  });

  // Avtomobilə görə
  const cars = {
    "Audi": { "A4": [225, 50, 17], "A6": [245, 45, 18], "Q5": [235, 60, 18], "Q7": [265, 50, 19] },
    "BMW": { "3 Series": [225, 45, 17], "5 Series": [245, 40, 19], "X3": [235, 55, 18], "X5": [265, 50, 19] },
    "BYD": { "Destroyer 05": [215, 55, 17], "Han": [245, 45, 19], "Song Plus": [235, 55, 18] },
    "Changan": { "CS35 Plus": [215, 60, 16], "CS55 Plus": [225, 55, 18], "UNI-K": [255, 50, 19] },
    "Chevrolet": { "Cobalt": [195, 65, 15], "Cruze": [205, 55, 16], "Malibu": [225, 50, 17], "Captiva": [235, 60, 18] },
    "Ford": { "Focus": [205, 55, 16], "Fusion": [225, 50, 17], "Escape": [235, 55, 18], "Explorer": [255, 55, 19] },
    "Geely": { "Coolray": [215, 55, 18], "Atlas Pro": [225, 60, 18], "Monjaro": [245, 45, 20] },
    "Haval": { "Jolion": [215, 60, 17], "H6": [225, 60, 18], "Dargo": [235, 65, 18] },
    "Honda": { "Civic": [205, 55, 16], "Accord": [225, 50, 17], "CR-V": [235, 60, 18] },
    "Hyundai": { "Accent": [195, 65, 15], "Elantra": [205, 55, 16], "Sonata": [215, 55, 17], "Tucson": [235, 55, 18], "Santa Fe": [235, 60, 18] },
    "Kia": { "Rio": [195, 65, 15], "Cerato": [205, 55, 16], "K5": [215, 55, 17], "Sportage": [235, 55, 18], "Sorento": [235, 60, 18] },
    "Lada (VAZ)": { "Granta": [185, 65, 15], "Vesta": [195, 65, 15], "Niva": [215, 65, 16] },
    "Land Rover": { "Discovery Sport": [235, 60, 18], "Range Rover Velar": [255, 50, 19], "Range Rover": [275, 45, 21] },
    "Lexus": { "ES": [215, 55, 17], "RX": [235, 55, 19], "LX": [265, 60, 18] },
    "Mazda": { "Mazda 3": [205, 55, 16], "Mazda 6": [225, 45, 17], "CX-5": [225, 65, 17] },
    "Mercedes-Benz": { "C-Class": [225, 45, 17], "E-Class": [245, 40, 19], "GLC": [235, 60, 18], "GLE": [265, 60, 18] },
    "Mitsubishi": { "Lancer": [205, 55, 16], "Outlander": [225, 55, 18], "Pajero": [265, 65, 17] },
    "Nissan": { "Sunny": [195, 65, 15], "Altima": [215, 55, 17], "Qashqai": [215, 60, 17], "X-Trail": [225, 65, 17] },
    "Opel": { "Astra": [205, 55, 16], "Insignia": [225, 50, 17], "Mokka": [215, 60, 17] },
    "Porsche": { "Macan": [235, 60, 18], "Cayenne": [255, 55, 19], "Panamera": [265, 45, 19] },
    "Renault": { "Logan": [195, 65, 15], "Megane": [205, 55, 16], "Duster": [215, 65, 16] },
    "Skoda": { "Octavia": [205, 55, 16], "Superb": [215, 55, 17], "Kodiaq": [235, 55, 18] },
    "Subaru": { "Impreza": [205, 55, 16], "Forester": [225, 60, 17], "Outback": [225, 60, 18] },
    "Toyota": { "Corolla": [205, 55, 16], "Camry": [215, 55, 17], "RAV4": [235, 55, 18], "Land Cruiser Prado": [265, 65, 17], "Land Cruiser 300": [265, 60, 18] },
    "Volkswagen": { "Polo": [195, 65, 15], "Jetta": [205, 55, 16], "Passat": [215, 55, 17], "Tiguan": [235, 55, 18], "Touareg": [255, 55, 19] }
  };
  const mk = $("#carMake"), md = $("#carModel");
  mk.innerHTML = `<option value="">${t("opt_make")}</option>` + Object.keys(cars).map(m => `<option>${m}</option>`).join("");
  mk.onchange = () => {
    md.innerHTML = `<option value="">${t("opt_model")}</option>` + (mk.value ? Object.keys(cars[mk.value]).map(m => `<option>${m}</option>`).join("") : "");
  };
  $("#byCar").onsubmit = e => {
    e.preventDefault();
    if (!mk.value || !md.value) return toast(t("toast_pick_car"));
    const [w, p, d] = cars[mk.value][md.value];
    location.href = `mehsullar.html?w=${w}&p=${p}&d=${d}`;
  };

  // Markalar — oxlu və öz-özünə sürüşən slayder
  initBrandSlider();

  // Məhsullar (2 sıra, hər birində sola və sağa ox)
  const disc = PRODUCTS.filter(p => p.old);
  const rows = [disc.filter((_, i) => i % 2 === 0), disc.filter((_, i) => i % 2 === 1)];
  const pop = $("#popular");
  pop.innerHTML = rows.map((_, r) => `
    <div class="pop-row">
      <button type="button" class="pop-prev" data-r="${r}" data-d="-1" aria-label="${t("aria_prev")}">‹</button>
      <div class="grid" id="popGrid${r}"></div>
      <button type="button" class="pop-next" data-r="${r}" data-d="1" aria-label="${t("aria_next")}">›</button>
    </div>`).join("");
  const offs = [0, 0];
  const drawRow = r => {
    const list = rows[r];
    const items = Array.from({ length: Math.min(4, list.length) }, (_, k) => list[(offs[r] + k) % list.length]);
    $(`#popGrid${r}`).innerHTML = items.map(productCard).join("");
  };
  rows.forEach((_, r) => drawRow(r));
  $$(".pop-prev, .pop-next", pop).forEach(btn => btn.onclick = () => {
    const r = +btn.dataset.r, n = rows[r].length;
    offs[r] = (offs[r] + +btn.dataset.d + n) % n;
    drawRow(r);
  });
}

/* Brend slayderi: sonsuz dövr, oxlar, avtomatik sürüşmə (üzərinə gələndə dayanır) */
function initBrandSlider() {
  const track = $("#brands"), slider = $(".brand-slider");
  if (!track || !slider) return;
  const brands = uniq(PRODUCTS.map(p => p.brand));
  const n = brands.length;
  const chip = (b, clone) => `<a href="mehsullar.html?brand=${encodeURIComponent(b)}" class="brand-chip" title="${b}" aria-label="${b}"${clone ? ' tabindex="-1" aria-hidden="true"' : ""}>${brandLogoSVG(b)}</a>`;
  // Əvvəl və sonda bir dəst surət: sonsuz dövr üçün
  track.innerHTML = [...brands.map(b => chip(b, true)), ...brands.map(b => chip(b, false)), ...brands.map(b => chip(b, true))].join("");

  let idx = n, busy = false;
  const stepW = () => {
    const first = track.children[0];
    return first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
  };
  const place = (animate) => {
    track.style.transition = animate ? "transform .55s cubic-bezier(.2,.7,.2,1)" : "none";
    track.style.transform = `translateX(${-idx * stepW()}px)`;
  };
  // Animasiya bitəndə surətdən əsl dəstə səssizcə qayıdırıq.
  // transitionend gəlməsə (səhifə arxa fondadırsa və s.) ehtiyat taymer işə düşür.
  let settleTimer = null;
  const settle = () => {
    clearTimeout(settleTimer);
    if (!busy) return;
    if (idx >= 2 * n) idx -= n;
    if (idx < n) idx += n;
    place(false);
    busy = false;
  };
  const go = dir => {
    if (busy) settle();
    busy = true; idx += dir; place(true);
    settleTimer = setTimeout(settle, 650);
  };
  track.addEventListener("transitionend", e => { if (e.target === track) settle(); });
  $(".bs-prev", slider).onclick = () => { go(-1); restart(); };
  $(".bs-next", slider).onclick = () => { go(1); restart(); };
  addEventListener("resize", () => { settle(); place(false); });
  place(false);

  // Avtomatik sürüşmə
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null, paused = false;
  const start = () => { if (!calm) timer = setInterval(() => { if (!paused && !document.hidden) go(1); }, 2800); };
  const restart = () => { clearInterval(timer); start(); };
  slider.addEventListener("mouseenter", () => { paused = true; });
  slider.addEventListener("mouseleave", () => { paused = false; });
  slider.addEventListener("focusin", () => { paused = true; });
  slider.addEventListener("focusout", () => { paused = false; });
  start();
}

/* ========== Kataloq ========== */
function initShop() {
  const params = new URLSearchParams(location.search);
  const form = $("#filters");
  fillSizeSelects(form, params);

  const checks = (name, values, label = v => v) => values.map(v =>
    `<label class="chk"><input type="checkbox" name="${name}" value="${v}" ${params.getAll(name).includes(String(v)) ? "checked" : ""}> ${label(v)}
      <small>${PRODUCTS.filter(p => p[name === "brand" ? "brand" : name] == v).length}</small></label>`).join("");
  $("#fBrand").innerHTML = checks("brand", uniq(PRODUCTS.map(p => p.brand)));
  $("#fSeason").innerHTML = checks("season", ["yay", "qış", "universal"], seasonLabel);
  $("#fType").innerHTML = checks("type", ["minik", "suv", "yuk"], typeLabel);
  const maxP = Math.max(...PRODUCTS.map(p => p.price));
  const range = $("[name=max]", form);
  range.max = maxP; range.value = params.get("max") || maxP;
  $("#maxOut").textContent = money(+range.value);
  range.oninput = () => { $("#maxOut").textContent = money(+range.value); apply(); };
  if (params.get("q")) $("[name=q]", form).value = params.get("q");

  function apply() {
    const fd = new FormData(form);
    const brands = fd.getAll("brand"), seasons = fd.getAll("season"), types = fd.getAll("type");
    const w = fd.get("w"), pr = fd.get("p"), d = fd.get("d"), max = +fd.get("max");
    const q = (fd.get("q") || "").toLowerCase().trim();
    const stock = fd.get("stock");
    let list = PRODUCTS.filter(p =>
      (!brands.length || brands.includes(p.brand)) &&
      (!seasons.length || seasons.includes(p.season)) &&
      (!types.length || types.includes(p.type)) &&
      (!w || p.w == w) && (!pr || p.p == pr) && (!d || p.d == d) &&
      p.price <= max && (!stock || p.stock > 0) &&
      (!q || `${p.brand} ${p.model} ${sizeStr(p)} ${p.w}/${p.p}r${p.d}`.toLowerCase().includes(q))
    );
    const sort = $("#sort").value;
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    if (sort === "desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => (a.brand + a.model).localeCompare(b.brand + b.model));
    $("#count").textContent = list.length;
    $("#grid").innerHTML = list.length ? list.map(productCard).join("")
      : `<div class="empty">${t("shop_empty")}<br><button class="btn" onclick="resetFilters()">${t("f_reset")}</button></div>`;
  }
  window.resetFilters = () => { form.reset(); range.value = maxP; $("#maxOut").textContent = money(maxP); apply(); };
  form.addEventListener("change", apply);
  $("[name=q]", form).addEventListener("input", apply);
  form.addEventListener("submit", e => { e.preventDefault(); apply(); });
  $("#sort").onchange = apply;
  $("#filterToggle").onclick = () => $(".sidebar").classList.toggle("open");
  apply();
}

/* ========== Məhsul səhifəsi ========== */
function initProduct() {
  const id = +new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  document.title = `${p.brand} ${p.model} ${sizeStr(p)} — Tireone.az`;
  $("#crumb").textContent = `${p.brand} ${p.model}`;
  const disc = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  $("#product").innerHTML = `
    <div class="pd-gallery">${disc ? `<span class="badge red big">-${disc}%</span>` : ""}${tireImg(p)}</div>
    <div class="pd-info">
      <div class="card-brand">${p.brand}</div>
      <h1>${p.model}</h1>
      <div class="pd-size">${sizeStr(p)} · ${p.li}</div>
      <div class="pd-tags">
        <span class="badge">${seasonIcon(p.season)} ${seasonLabel(p.season)}</span>
        <span class="badge">🚗 ${typeLabel(p.type)}</span>
        <span class="badge ${p.stock ? "green" : ""}">${p.stock ? t("pd_stock", { n: p.stock }) : t("pd_order")}</span>
      </div>
      <div class="pd-price">${p.old ? `<s>${money(p.old)}</s>` : ""}<b>${money(p.price)}</b> <small>${t("pd_per_one")}</small></div>
      <div class="pd-total">${t("pd_qty", { n: 1 })}<b id="tot">${money(p.price)}</b></div>
      <div class="pd-buy">
        <div class="qty"><button data-d="-1">−</button><input id="qty" value="1" inputmode="numeric"><button data-d="1">+</button></div>
        <button class="btn" id="addBtn">${t("pd_add")}</button>
        <a class="btn btn-outline" href="https://wa.me/994552221772?text=${encodeURIComponent(t("pd_wa_msg", { name: `${p.brand} ${p.model} ${sizeStr(p)}` }))}">${t("pd_wa")}</a>
      </div>
      <ul class="pd-perks">
        ${["perk1", "perk2", "perk3", "perk4"].map(k => `<li>${t(k)}</li>`).join("")}
      </ul>
    </div>`;
  $("#specs").innerHTML = [
    [t("sp_brand"), p.brand], [t("sp_model"), p.model], [t("sp_w"), p.w + " mm"], [t("sp_p"), p.p + "%"], [t("sp_d"), "R" + p.d],
    [t("sp_li"), p.li], [t("sp_season"), seasonLabel(p.season)], [t("sp_type"), typeLabel(p.type)], [t("sp_origin"), originHTML(p)],
  ].map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");

  const qty = $("#qty");
  const upd = () => { let v = Math.max(1, parseInt(qty.value) || 1); qty.value = v; $("#tot").textContent = money(v * p.price); $(".pd-total").firstChild.textContent = t("pd_qty", { n: v }); };
  $$(".qty button").forEach(b => b.onclick = () => { qty.value = (+qty.value || 1) + +b.dataset.d; upd(); });
  qty.oninput = upd;
  $("#addBtn").onclick = () => Cart.add(p.id, +qty.value);

  const similar = PRODUCTS.filter(x => x.id !== p.id && (x.d === p.d || x.brand === p.brand)).slice(0, 4);
  $("#similar").innerHTML = similar.map(productCard).join("");
}

/* ========== Səbət ========== */
function initCart() {
  function render() {
    const items = Cart.get().map(i => ({ ...i, p: PRODUCTS.find(p => p.id === i.id) })).filter(i => i.p);
    if (!items.length) {
      $("#cartWrap").innerHTML = `<div class="empty">${t("cart_empty")}<br><a href="mehsullar.html" class="btn">${t("cart_browse")}</a></div>`;
      return;
    }
    const sum = items.reduce((s, i) => s + i.qty * i.p.price, 0);
    const delivery = sum >= 300 ? 0 : 10;
    $("#cartWrap").innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">
        ${items.map(({ p, qty }) => `
        <div class="cart-row">
          <a href="mehsul.html?id=${p.id}" class="cr-img">${tireImg(p)}</a>
          <div class="cr-info"><div class="card-brand">${p.brand}</div><b>${p.model}</b><div class="muted">${sizeStr(p)} · ${seasonLabel(p.season)}</div></div>
          <div class="qty"><button onclick="Cart.set(${p.id},${qty - 1});initCartRender()">−</button><input value="${qty}" readonly><button onclick="Cart.set(${p.id},${qty + 1});initCartRender()">+</button></div>
          <div class="cr-price">${money(p.price * qty)}</div>
          <button class="cr-del" title="${t("cart_del")}" aria-label="${t("cart_del")}" onclick="Cart.set(${p.id},0);initCartRender()">✕</button>
        </div>`).join("")}
      </div>
      <aside class="cart-sum">
        <h3>${t("cart_order")}</h3>
        <div class="sum-row"><span>${t("cart_items")}</span><span>${money(sum)}</span></div>
        <div class="sum-row"><span>${t("cart_delivery")}</span><span>${delivery ? money(delivery) : t("cart_free")}</span></div>
        <div class="sum-row total"><span>${t("cart_total")}</span><span>${money(sum + delivery)}</span></div>
        <form id="orderForm">
          <input required placeholder="${t("cart_name_ph")}" aria-label="${t("cart_name_ph")}">
          <input required placeholder="${t("cart_phone_ph")}" aria-label="${t("phone")}" type="tel">
          <input placeholder="${t("cart_addr_ph")}" aria-label="${t("cart_addr_ph")}">
          <select aria-label="${t("cart_order")}"><option>${t("pay_cash")}</option><option>${t("pay_card")}</option><option>${t("pay_inst")}</option></select>
          <button class="btn btn-block">${t("cart_submit")}</button>
        </form>
      </aside>
    </div>`;
    $("#orderForm").onsubmit = e => {
      e.preventDefault(); Cart.save([]);
      $("#cartWrap").innerHTML = `<div class="empty">${t("order_ok")}<br><a href="index.html" class="btn">${t("nav_home")}</a></div>`;
    };
  }
  window.initCartRender = render;
  render();
}

/* ========== Əlaqə səhifəsi ========== */
function initContact() {
  const cards = $$("#branchList .branch-card");
  const title = $("#mapTitle"), link = $("#mapLink"), frame = $("#branchMap");
  if (!cards.length || !frame) return;

  const select = card => {
    cards.forEach(c => c.classList.toggle("active", c === card));
    const q = card.dataset.map || card.dataset.addr;
    title.textContent = `${$("b", card).textContent} — ${$(".bc-addr span", card).textContent}`;
    link.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
    frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  };

  cards.forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      select(card);
    });
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(card); }
    });
  });
}

/* ========== Forma (əlaqə, xidmət) ========== */
function initForms() {
  $$("form.demo-form").forEach(f => f.onsubmit = e => { e.preventDefault(); f.reset(); toast(t("toast_sent")); });
}

/* ========== Yeni il əhval-ruhiyyəsi ========== */
// Yalnız 1 dekabr – 15 yanvar arasında görünür, sonra özü sönür
function isNewYearSeason(d = new Date()) {
  const m = d.getMonth(), day = d.getDate();
  return m === 11 || (m === 0 && day <= 15);
}

function initNewYear() {
  if (!isNewYearSeason()) return;
  document.body.classList.add("ny");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Təbrik zolağı (həmişə görünür, bağlanmır)
  const header = $("#header");
  if (header) {
    const bar = document.createElement("div");
    bar.className = "ny-bar";
    bar.innerHTML = `<div class="container ny-bar-in"><span>${t("ny_greet")}</span></div>`;
    header.prepend(bar);
  }

  // Header-in altından asılan işıqlı gərlənd
  const hdr = $(".header");
  if (hdr) {
    const g = document.createElement("div");
    g.className = "ny-garland"; g.setAttribute("aria-hidden", "true");
    hdr.appendChild(g);
  }

  // Hero və səhifə başlığında yüngül qar
  if (calm) return;
  $$(".hero, .page-head").forEach(host => {
    const c = document.createElement("canvas");
    c.className = "ny-snow"; c.setAttribute("aria-hidden", "true");
    host.appendChild(c);
    const ctx = c.getContext("2d");
    let w = 0, h = 0, flakes = [];
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, w / 14));
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.2,
        s: .3 + Math.random() * .8, drift: Math.random() * Math.PI * 2, o: .35 + Math.random() * .5
      }));
    };
    resize();
    addEventListener("resize", resize);
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
    const step = () => {
      if (visible && !document.hidden) {
        ctx.clearRect(0, 0, w, h);
        for (const f of flakes) {
          f.y += f.s; f.drift += .01; f.x += Math.sin(f.drift) * .35;
          if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${f.o})`; ctx.fill();
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ========== Başlat ========== */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  applyI18n();
  initForms();
  ({ home: initHome, shop: initShop, product: initProduct, cart: initCart, contact: initContact }[document.body.dataset.page] || (() => {}))();
  initNewYear();
});
