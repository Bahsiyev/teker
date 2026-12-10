/* ========== Ümumi köməkçilər ========== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => n.toLocaleString("az-AZ") + " ₼";
const sizeStr = p => `${p.w}/${p.p} R${p.d}`;
const uniq = arr => [...new Set(arr)].sort((a, b) => (a > b ? 1 : -1));

/* ========== Çoxdillilik (AZ / RU / EN) ========== */
const LANG = localStorage.getItem("tireone_lang") || "az";
const I18N = {
  az: {
    addr: "📍 Bakı, Səbail rayonu, Badamdar şossesi 111",
    hours: "🕘 B.e – Ş: 09:00 – 19:00",
    search_ph: "Marka, model və ya ölçü (məs. 205/55 R16)",
    nav_home: "Ana səhifə", nav_shop: "Təkərlər", nav_suv: "SUV təkərləri", nav_winter: "Qış təkərləri", nav_services: "Xidmətlər", nav_contact: "Əlaqə",
    f_about: "Azərbaycanda orijinal təkərlərin rəsmi satışı, quraşdırılması və balansı. Bütün təkərlərə zəmanət.",
    f_cat: "Kataloq", f_summer: "Yay təkərləri", f_winter: "Qış təkərləri", f_all: "Universal təkərlər", f_truck: "Yük təkərləri",
    f_comp: "Şirkət", f_services: "Xidmətlər", f_credit: "Kreditlə alış", f_branches: "Filiallar", f_contact: "Əlaqə", f_contact_h: "Əlaqə",
    copy: "Bütün hüquqlar qorunur.",
    s1_kicker: "🔥 Yay kampaniyası", s1_title: '4 təkər al —<br>quraşdırma <span style="color:#ff4d57">pulsuz!</span>', s1_desc: "Dünya brendlərinin orijinal təkərləri, rəsmi zəmanət və Bakı daxili pulsuz çatdırılma.", s1_btn: "Yay təkərlərinə bax →",
    s2_kicker: "❄️ Qışa hazırlıq", s2_title: "Qış təkərlərində<br>20%-dək endirim", s2_desc: "Buzlu və qarlı yollarda maksimal tutuş. Michelin, Continental, Lassa və daha çoxu.", s2_btn: "Qış təkərləri →",
    s3_kicker: "💳 0% taksit", s3_title: "6 ay faizsiz<br>hissə-hissə ödə", s3_desc: "Bütün bank kartları ilə 0% faizlə taksit. İlkin ödəniş yoxdur.", s3_btn: "Ətraflı →",
    tab_param: "🛞 Parametrə görə", tab_car: "🚗 Avtomobilə görə",
    season_yay: "Yay", season_qis: "Qış", season_all: "4 fəsil", btn_search: "axtarış 🔍",
    size_hint: "💡 Ölçünü təkərin yan hissəsində tapa bilərsiniz: <code>205</code>/<code>55</code> R<code>16</code> = En / Hündürlük / Diametr",
    opt_w: "En", opt_p: "Hündürlük", opt_d: "Diametr", opt_make: "Marka", opt_model: "Model",
    adv_title: "Üstünlüklərimiz",
    adv1_t: "Orijinal məhsullar", adv1_d: "Avtomobilinizin istehsalçısına uyğun orijinal təkər marka və modelləri yalnız bizdə!",
    adv2_t: "Sürətli və Etibarlı Çatdırılma", adv2_d: "Sürətli, təhlükəsiz və zəmanətli xidmətlə vaxtınıza dəyər veririk.",
    adv3_t: "Rəsmi Zəmanət", adv3_d: "Yolda rahat olun — biz keyfiyyətə zəmanət veririk!",
    adv4_t: "Rahat ödəniş üsulu", adv4_d: "Büdcənizə uyğun təkər almaq və 0% taksitlə ödəmək çox asandır!",
    cats_title: "Kateqoriyalar", cat_summer_t: "Yay təkərləri", cat_summer_d: "+7°C-dən yuxarı temperatur üçün",
    cat_winter_t: "Qış təkərləri", cat_winter_d: "Qar və buz üçün xüsusi protektor", cat_all_t: "Universal təkərlər", cat_all_d: "Bütün mövsümlər üçün",
    popular_title: "Endirimli təkərlər", view_all: "Hamısına bax →",
    promo_t: "Təkər seçməkdə çətinlik çəkirsiniz?", promo_d: "Mütəxəssisimiz avtomobilinizə uyğun təkəri pulsuz seçsin.", promo_btn: "💬 WhatsApp ilə yaz",
    brands_title: "Brendlər"
  },
  ru: {
    addr: "📍 Баку, Сабаильский район, Бадамдарское шоссе 111",
    hours: "🕘 Пн – Сб: 09:00 – 19:00",
    search_ph: "Бренд, модель или размер (напр. 205/55 R16)",
    nav_home: "Главная", nav_shop: "Шины", nav_suv: "Шины SUV", nav_winter: "Зимние шины", nav_services: "Услуги", nav_contact: "Контакты",
    f_about: "Официальная продажа, установка и балансировка оригинальных шин в Азербайджане. Гарантия на все шины.",
    f_cat: "Каталог", f_summer: "Летние шины", f_winter: "Зимние шины", f_all: "Всесезонные шины", f_truck: "Грузовые шины",
    f_comp: "Компания", f_services: "Услуги", f_credit: "В рассрочку", f_branches: "Филиалы", f_contact: "Контакты", f_contact_h: "Контакты",
    copy: "Все права защищены.",
    s1_kicker: "🔥 Летняя акция", s1_title: 'Купи 4 шины —<br>установка <span style="color:#ff4d57">бесплатно!</span>', s1_desc: "Оригинальные шины мировых брендов, официальная гарантия и бесплатная доставка по Баку.", s1_btn: "Летние шины →",
    s2_kicker: "❄️ Подготовка к зиме", s2_title: "Скидки до 20%<br>на зимние шины", s2_desc: "Максимальное сцепление на льду и снегу. Michelin, Continental, Lassa и другие.", s2_btn: "Зимние шины →",
    s3_kicker: "💳 0% рассрочка", s3_title: "6 месяцев без процентов<br>в рассрочку", s3_desc: "Рассрочка 0% по всем банковским картам. Без первоначального взноса.", s3_btn: "Подробнее →",
    tab_param: "🛞 По параметрам", tab_car: "🚗 По автомобилю",
    season_yay: "Лето", season_qis: "Зима", season_all: "4 сезона", btn_search: "поиск 🔍",
    size_hint: "💡 Размер указан на боковине шины: <code>205</code>/<code>55</code> R<code>16</code> = Ширина / Профиль / Диаметр",
    opt_w: "Ширина", opt_p: "Профиль", opt_d: "Диаметр", opt_make: "Марка", opt_model: "Модель",
    adv_title: "Наши преимущества",
    adv1_t: "Оригинальные товары", adv1_d: "Оригинальные марки и модели шин, подходящие для вашего автомобиля, только у нас!",
    adv2_t: "Быстрая и надежная доставка", adv2_d: "Мы ценим ваше время благодаря быстрому, безопасному и гарантированному сервису.",
    adv3_t: "Официальная гарантия", adv3_d: "Будьте спокойны в дороге — мы гарантируем качество!",
    adv4_t: "Удобная оплата", adv4_d: "Подобрать шины по бюджету и оформить рассрочку 0% очень просто!",
    cats_title: "Категории", cat_summer_t: "Летние шины", cat_summer_d: "Для температуры выше +7°C",
    cat_winter_t: "Зимние шины", cat_winter_d: "Специальный протектор для снега и льда", cat_all_t: "Всесезонные шины", cat_all_d: "Для любого времени года",
    popular_title: "Шины со скидкой", view_all: "Смотреть все →",
    promo_t: "Затрудняетесь с выбором шин?", promo_d: "Наш специалист бесплатно подберет шины для вашего автомобиля.", promo_btn: "💬 Написать в WhatsApp",
    brands_title: "Бренды"
  },
  en: {
    addr: "📍 Baku, Sabail district, Badamdar highway 111",
    hours: "🕘 Mon – Sat: 09:00 – 19:00",
    search_ph: "Brand, model or size (e.g. 205/55 R16)",
    nav_home: "Home", nav_shop: "Tires", nav_suv: "SUV Tires", nav_winter: "Winter Tires", nav_services: "Services", nav_contact: "Contact",
    f_about: "Official sales, mounting and balancing of original tires in Azerbaijan. Full warranty on all tires.",
    f_cat: "Catalog", f_summer: "Summer tires", f_winter: "Winter tires", f_all: "All-season tires", f_truck: "Light truck tires",
    f_comp: "Company", f_services: "Services", f_credit: "Installments", f_branches: "Branches", f_contact: "Contact", f_contact_h: "Contact",
    copy: "All rights reserved.",
    s1_kicker: "🔥 Summer campaign", s1_title: 'Buy 4 tires —<br>mounting <span style="color:#ff4d57">free!</span>', s1_desc: "Original tires from world brands, official warranty and free delivery across Baku.", s1_btn: "Shop summer tires →",
    s2_kicker: "❄️ Winter ready", s2_title: "Up to 20% off<br>winter tires", s2_desc: "Maximum grip on icy and snowy roads. Michelin, Continental, Lassa and more.", s2_btn: "Winter tires →",
    s3_kicker: "💳 0% installment", s3_title: "6 months interest-free<br>installments", s3_desc: "0% installment with all bank cards. No down payment required.", s3_btn: "Learn more →",
    tab_param: "🛞 By parameters", tab_car: "🚗 By vehicle",
    season_yay: "Summer", season_qis: "Winter", season_all: "All-season", btn_search: "search 🔍",
    size_hint: "💡 Find the size on the tire sidewall: <code>205</code>/<code>55</code> R<code>16</code> = Width / Profile / Diameter",
    opt_w: "Width", opt_p: "Profile", opt_d: "Diameter", opt_make: "Make", opt_model: "Model",
    adv_title: "Our Advantages",
    adv1_t: "Original Products", adv1_d: "Original tire brands and models tailored to your vehicle manufacturer, only with us!",
    adv2_t: "Fast & Reliable Delivery", adv2_d: "We value your time with fast, safe and guaranteed service.",
    adv3_t: "Official Warranty", adv3_d: "Drive with peace of mind — we guarantee quality!",
    adv4_t: "Easy Payment", adv4_d: "Buying tires for your budget with 0% installments is effortless!",
    cats_title: "Categories", cat_summer_t: "Summer tires", cat_summer_d: "For temperatures above +7°C",
    cat_winter_t: "Winter tires", cat_winter_d: "Special tread for snow and ice", cat_all_t: "All-season tires", cat_all_d: "For all seasons",
    popular_title: "Discounted tires", view_all: "View all →",
    promo_t: "Need help choosing tires?", promo_d: "Our specialist will recommend the right tire for your car for free.", promo_btn: "💬 Chat on WhatsApp",
    brands_title: "Brands"
  }
};
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.az[k] || k;
function applyI18n() {
  document.documentElement.lang = LANG;
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
}

/* Təkər şəkli (SVG) — real şəkil əvəzinə */
function tireSVG(accent = "#e30613") {
  let treads = "";
  for (let i = 0; i < 36; i++) {
    treads += `<rect x="97" y="6" width="6" height="16" rx="2" fill="#2a2a2a" transform="rotate(${i * 10} 100 100)"/>`;
  }
  let spokes = "";
  for (let i = 0; i < 5; i++) {
    spokes += `<path d="M100 100 L92 52 Q100 46 108 52 Z" fill="#9ca3af" transform="rotate(${i * 72} 100 100)"/>`;
  }
  return `<svg viewBox="0 0 200 200" class="tire-svg" aria-hidden="true">
    <circle cx="100" cy="100" r="96" fill="#111"/>
    ${treads}
    <circle cx="100" cy="100" r="74" fill="#1c1c1c"/>
    <circle cx="100" cy="100" r="70" fill="none" stroke="${accent}" stroke-width="2" opacity=".8"/>
    <circle cx="100" cy="100" r="56" fill="#d1d5db"/>
    <circle cx="100" cy="100" r="50" fill="#6b7280"/>
    ${spokes}
    <circle cx="100" cy="100" r="14" fill="#374151"/>
    <circle cx="100" cy="100" r="6" fill="${accent}"/>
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
const brandLogoSVG = b => BRAND_LOGOS[b] || `<span>${b}</span>`;

/* ========== Səbət (localStorage) ========== */
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem("teker_cart")) || []; } catch { return []; } },
  save(c) { localStorage.setItem("teker_cart", JSON.stringify(c)); Cart.updateBadge(); },
  add(id, qty = 1) {
    const c = Cart.get(); const item = c.find(i => i.id === id);
    item ? item.qty += qty : c.push({ id, qty });
    Cart.save(c); toast("Səbətə əlavə olundu ✓");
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
    ["mehsullar.html?type=suv", t("nav_suv"), ""],
    ["mehsullar.html?season=qış", t("nav_winter"), ""],
    ["xidmetler.html", t("nav_services"), "services"],
    ["elaqe.html", t("nav_contact"), "contact"],
  ];
  const waSVG = `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3.7 29l6.4-1.7c1.9 1 4 1.5 5.9 1.5 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-1.8 0-3.6-.5-5.2-1.4l-.4-.2-3.8 1 1-3.7-.3-.4c-1.1-1.6-1.7-3.5-1.7-5.5 0-5.7 4.7-10.4 10.4-10.4S26.4 10.5 26.4 16.2 21.7 26.4 16 26.4zm5.7-7.8c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1.1 2.8 1.2 3c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z"/></svg>`;
  $("#header").innerHTML = `
  <div class="topbar">
    <div class="container topbar-in">
      <span>${t("addr")}</span>
      <span>${t("hours")}</span>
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
        <button aria-label="Axtar">🔍</button>
      </form>
      <div class="header-actions">
        <a href="https://wa.me/994552221772" class="hbtn wa" title="WhatsApp" aria-label="WhatsApp">${waSVG}</a>
        <a href="sebet.html" class="hbtn cart" title="Səbət">🛒<span class="cart-count">0</span></a>
        <button class="hbtn burger" aria-label="Menyu">☰</button>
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
        <div class="socials"><a href="#">f</a><a href="#">in</a><a href="#">ig</a><a href="#">yt</a></div>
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
        <a href="elaqe.html">${t("f_branches")}</a>
        <a href="elaqe.html">${t("f_contact")}</a>
      </div>
      <div>
        <h4>${t("f_contact_h")}</h4>
        <p>📱 +994 55 222 17 72</p>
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
}

/* ========== Məhsul kartı ========== */
function productCard(p) {
  const disc = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  return `
  <article class="card">
    <div class="card-badges">
      ${disc ? `<span class="badge red">-${disc}%</span>` : ""}
      <span class="badge season-${p.season === "qış" ? "winter" : p.season === "yay" ? "summer" : "all"}">${seasonIcon(p.season)} ${SEASON_LABEL[p.season]}</span>
    </div>
    <a href="mehsul.html?id=${p.id}" class="card-img">${tireImg(p)}</a>
    <div class="card-body">
      <div class="card-brand">${p.brand}</div>
      <a href="mehsul.html?id=${p.id}" class="card-title">${p.model}</a>
      <div class="card-size">${sizeStr(p)} <small>${p.li}</small></div>
      <div class="card-meta">
        <span>${TYPE_LABEL[p.type]}</span>
        <span class="${p.stock ? "in" : "out"}">${p.stock ? "● Stokda var" : "● Sifarişlə"}</span>
      </div>
      <div class="card-foot">
        <div class="price">${p.old ? `<s>${money(p.old)}</s>` : ""}<b>${money(p.price)}</b><small>/ əd.</small></div>
        <button class="btn btn-sm" onclick="Cart.add(${p.id})" title="Səbətə əlavə et">🛒 Səbətə</button>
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
  $$(".slide .hero-tire").forEach((el, i) => el.innerHTML = `<img src="assets/img/hero-${i + 1}.jpg" alt="Tireone.az">`);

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
    if (!mk.value || !md.value) return toast("Marka və model seçin");
    const [w, p, d] = cars[mk.value][md.value];
    location.href = `mehsullar.html?w=${w}&p=${p}&d=${d}`;
  };

  // Markalar
  $("#brands").innerHTML = uniq(PRODUCTS.map(p => p.brand))
    .map(b => `<a href="mehsullar.html?brand=${encodeURIComponent(b)}" class="brand-chip" title="${b}" aria-label="${b}">${brandLogoSVG(b)}</a>`).join("");

  // Məhsullar (2 sıra, hər birində sağa ox)
  const disc = PRODUCTS.filter(p => p.old);
  const rows = [disc.filter((_, i) => i % 2 === 0), disc.filter((_, i) => i % 2 === 1)];
  const pop = $("#popular");
  pop.innerHTML = rows.map((_, r) => `
    <div class="pop-row">
      <div class="grid" id="popGrid${r}"></div>
      <button type="button" class="pop-next" data-r="${r}" aria-label="Növbəti">›</button>
    </div>`).join("");
  const offs = [0, 0];
  const drawRow = r => {
    const list = rows[r];
    const items = Array.from({ length: Math.min(4, list.length) }, (_, k) => list[(offs[r] + k) % list.length]);
    $(`#popGrid${r}`).innerHTML = items.map(productCard).join("");
  };
  rows.forEach((_, r) => drawRow(r));
  $$(".pop-next", pop).forEach(btn => btn.onclick = () => {
    const r = +btn.dataset.r;
    offs[r] = (offs[r] + 1) % rows[r].length;
    drawRow(r);
  });
}

/* ========== Kataloq ========== */
function initShop() {
  const params = new URLSearchParams(location.search);
  const form = $("#filters");
  fillSizeSelects(form, params);

  const checks = (name, values, labels = null) => values.map(v =>
    `<label class="chk"><input type="checkbox" name="${name}" value="${v}" ${params.getAll(name).includes(String(v)) ? "checked" : ""}> ${labels ? labels[v] : v}
      <small>${PRODUCTS.filter(p => p[name === "brand" ? "brand" : name] == v).length}</small></label>`).join("");
  $("#fBrand").innerHTML = checks("brand", uniq(PRODUCTS.map(p => p.brand)));
  $("#fSeason").innerHTML = checks("season", ["yay", "qış", "universal"], SEASON_LABEL);
  $("#fType").innerHTML = checks("type", ["minik", "suv", "yuk"], TYPE_LABEL);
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
      : `<div class="empty">😕 Seçilmiş parametrlərə uyğun təkər tapılmadı.<br><button class="btn" onclick="resetFilters()">Filtrləri sıfırla</button></div>`;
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
        <span class="badge">${seasonIcon(p.season)} ${SEASON_LABEL[p.season]}</span>
        <span class="badge">🚗 ${TYPE_LABEL[p.type]}</span>
        <span class="badge ${p.stock ? "green" : ""}">${p.stock ? `Stokda: ${p.stock} əd.` : "Sifarişlə (3-5 gün)"}</span>
      </div>
      <div class="pd-price">${p.old ? `<s>${money(p.old)}</s>` : ""}<b>${money(p.price)}</b> <small>/ 1 ədəd</small></div>
      <div class="pd-total">1 ədəd: <b id="tot">${money(p.price)}</b></div>
      <div class="pd-buy">
        <div class="qty"><button data-d="-1">−</button><input id="qty" value="1" inputmode="numeric"><button data-d="1">+</button></div>
        <button class="btn" id="addBtn">🛒 Səbətə at</button>
        <a class="btn btn-outline" href="https://wa.me/994552221772?text=${encodeURIComponent(`Salam, ${p.brand} ${p.model} ${sizeStr(p)} haqqında məlumat istəyirəm`)}">💬 WhatsApp sifariş</a>
      </div>
      <ul class="pd-perks">
        <li>✅ Pulsuz quraşdırma və balans (4 ədəd alışda)</li>
        <li>🚚 Bakı daxili pulsuz çatdırılma</li>
        <li>💳 0% faizlə 6 ay taksit</li>
        <li>🛡️ İstehsalçı zəmanəti</li>
      </ul>
    </div>`;
  $("#specs").innerHTML = [
    ["Marka", p.brand], ["Model", p.model], ["Eni", p.w + " mm"], ["Profil", p.p + "%"], ["Diametr", "R" + p.d],
    ["Yük / sürət indeksi", p.li], ["Mövsüm", SEASON_LABEL[p.season]], ["Növ", TYPE_LABEL[p.type]], ["İstehsal ölkəsi", p.origin],
  ].map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");

  const qty = $("#qty");
  const upd = () => { let v = Math.max(1, parseInt(qty.value) || 1); qty.value = v; $("#tot").textContent = money(v * p.price); $(".pd-total").firstChild.textContent = `${v} ədəd: `; };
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
      $("#cartWrap").innerHTML = `<div class="empty">🛒 Səbətiniz boşdur.<br><a href="mehsullar.html" class="btn">Təkərlərə bax</a></div>`;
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
          <div class="cr-info"><div class="card-brand">${p.brand}</div><b>${p.model}</b><div class="muted">${sizeStr(p)} · ${SEASON_LABEL[p.season]}</div></div>
          <div class="qty"><button onclick="Cart.set(${p.id},${qty - 1});initCartRender()">−</button><input value="${qty}" readonly><button onclick="Cart.set(${p.id},${qty + 1});initCartRender()">+</button></div>
          <div class="cr-price">${money(p.price * qty)}</div>
          <button class="cr-del" title="Sil" onclick="Cart.set(${p.id},0);initCartRender()">✕</button>
        </div>`).join("")}
      </div>
      <aside class="cart-sum">
        <h3>Sifariş</h3>
        <div class="sum-row"><span>Məhsullar</span><span>${money(sum)}</span></div>
        <div class="sum-row"><span>Çatdırılma</span><span>${delivery ? money(delivery) : "Pulsuz"}</span></div>
        <div class="sum-row total"><span>Cəmi</span><span>${money(sum + delivery)}</span></div>
        <form id="orderForm">
          <input required placeholder="Ad, soyad">
          <input required placeholder="Telefon (+994 __ ___ __ __)" type="tel">
          <input placeholder="Ünvan">
          <select><option>Nağd ödəniş</option><option>Kartla ödəniş</option><option>Taksitlə (0%)</option></select>
          <button class="btn btn-block">Sifarişi təsdiqlə</button>
        </form>
      </aside>
    </div>`;
    $("#orderForm").onsubmit = e => {
      e.preventDefault(); Cart.save([]);
      $("#cartWrap").innerHTML = `<div class="empty">🎉 Sifarişiniz qəbul olundu!<br>Operatorumuz qısa zamanda sizinlə əlaqə saxlayacaq.<br><a href="index.html" class="btn">Ana səhifə</a></div>`;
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
    title.textContent = `${card.dataset.name} — ${card.dataset.addr}`;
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
  $$("form.demo-form").forEach(f => f.onsubmit = e => { e.preventDefault(); f.reset(); toast("Müraciətiniz göndərildi ✓"); });
}

/* ========== Başlat ========== */
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  applyI18n();
  initForms();
  ({ home: initHome, shop: initShop, product: initProduct, cart: initCart, contact: initContact }[document.body.dataset.page] || (() => {}))();
});
