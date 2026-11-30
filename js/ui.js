/*
 * Tampilan bersama semua halaman Roengpi: format rupiah & tanggal, ikon,
 * header/footer/navigasi owner, kartu menu, modal, dan toast.
 *
 * Saat dimuat, file ini otomatis:
 * - mengisi <header data-layout="public-header">, <header data-layout="owner-header">,
 *   dan <footer data-layout="footer"> (navigasi & tombol Keluar sama di semua halaman)
 * - mengisi teks [data-shop="..."] dan [data-demo="..."] dari js/config.js
 * - memasang link [data-whatsapp] dan [data-maps]
 * - mengganti <svg data-icon="nama"> dengan ikon
 *
 * Dimuat setelah js/config.js dan js/store.js, sebelum skrip halaman.
 */
const UI = (function () {
  /* ---------- format ---------- */

  const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");

  const formatTime = (ts) =>
    new Date(ts)
      .toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      .replace(":", ".");

  const isToday = (ts) => new Date(ts).toDateString() === new Date().toDateString();

  function isYesterday(ts) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return new Date(ts).toDateString() === yesterday.toDateString();
  }

  function dayLabel(ts) {
    if (isToday(ts)) return "Hari ini";
    if (isYesterday(ts)) return "Kemarin";
    return new Date(ts).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  }

  const todayLong = () =>
    new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  /** Amankan teks (mis. nama menu dari owner) sebelum dimasukkan ke HTML. */
  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

  /* ---------- ikon (bentuk dari Lucide, lisensi ISC) ---------- */

  const ICONS = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "map-pin":
      '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    "message-circle":
      '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    "utensils-crossed":
      '<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="m2.1 21.8 6.4-6.3"/><path d="m19 5-7 7"/>',
    alert:
      '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    "eye-off":
      '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    calculator:
      '<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>',
    "layout-dashboard":
      '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    "log-out":
      '<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
    "pencil-line":
      '<path d="M13 21h8"/><path d="m15 5 4 4"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
    pencil:
      '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    banknote:
      '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    "qr-code":
      '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    receipt:
      '<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    "shopping-bag":
      '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
    trash:
      '<path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  };

  /** HTML ikon, mis. UI.icon("plus", "i-6"). */
  function icon(name, className = "") {
    const classes = ("icon " + className).trim();
    return `<svg class="${classes}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  /** Isi semua <svg data-icon="nama"> di dalam `root`. */
  function renderIcons(root = document) {
    root.querySelectorAll("svg[data-icon]").forEach((svg) => {
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      svg.classList.add("icon");
      svg.innerHTML = ICONS[svg.dataset.icon] || "";
      svg.removeAttribute("data-icon");
    });
  }

  /* ---------- logo & layout ---------- */

  function logo(tone = "dark") {
    const bg = tone === "dark" ? "#3b2417" : "#f4ebda";
    const fg = tone === "dark" ? "#f4ebda" : "#3b2417";
    return `<span class="logo logo--${tone}">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="${bg}" />
        <ellipse cx="16" cy="16" rx="7" ry="9.5" transform="rotate(32 16 16)" fill="${fg}" />
        <path d="M12.2 22.2c4.8-4.4 2.4-6.6 7.4-12.2" stroke="${bg}" stroke-width="1.9" fill="none" stroke-linecap="round" />
      </svg>
      <span class="logo__text">${esc(SHOP.name)}</span>
    </span>`;
  }

  const PUBLIC_NAV = [
    { page: "beranda", href: "index.html", label: "Beranda" },
    { page: "menu", href: "menu.html", label: "Menu" },
  ];

  const OWNER_NAV = [
    { page: "dashboard", href: "dashboard.html", label: "Dashboard", icon: "layout-dashboard" },
    { page: "kasir", href: "kasir.html", label: "Kasir", icon: "calculator" },
    { page: "edit-menu", href: "edit-menu.html", label: "Edit Menu", icon: "pencil-line" },
  ];

  // Halaman aktif diambil dari <body data-page="...">.
  const ariaCurrent = (page) => (page === document.body.dataset.page ? ' aria-current="page"' : "");

  function publicHeader() {
    const links = PUBLIC_NAV.map(
      (link) => `<a href="${link.href}"${ariaCurrent(link.page)}>${link.label}</a>`,
    ).join("");
    return `<div class="container site-header__inner">
      <a href="index.html" aria-label="${esc(SHOP.name)}, ke Beranda">${logo()}</a>
      <nav class="site-nav" aria-label="Navigasi utama">${links}</nav>
    </div>`;
  }

  function ownerHeader() {
    const tabs = OWNER_NAV.map(
      (link) =>
        `<a class="owner-tab" href="${link.href}"${ariaCurrent(link.page)}>${icon(link.icon, "i-18")}${link.label}</a>`,
    ).join("");
    return `<div class="container owner-header__inner">
      <a class="owner-brand" href="dashboard.html" aria-label="${esc(SHOP.name)}, ke Dashboard">
        ${logo()}<span class="owner-badge">Owner</span>
      </a>
      <nav class="owner-nav" aria-label="Navigasi owner">${tabs}</nav>
      <button type="button" class="logout-btn" data-logout>${icon("log-out", "i-18")}Keluar</button>
    </div>`;
  }

  function footer() {
    return `<div class="container footer__grid">
      <div class="footer__brand">
        ${logo("light")}
        <p class="footer__tagline">${esc(SHOP.tagline)}</p>
      </div>
      <div class="footer__visit">
        <h2 class="footer__heading">Kunjungi</h2>
        <p class="footer__address">${esc(SHOP.address)}</p>
        <p class="footer__hours">${esc(SHOP.hours)}</p>
      </div>
      <div class="footer__contact">
        <h2 class="footer__heading">Hubungi</h2>
        <ul class="footer__links">
          <li>
            <a href="${esc(whatsappUrl())}" target="_blank" rel="noreferrer">${icon("message-circle", "i-4")}WhatsApp</a>
          </li>
          <li>
            <a href="${esc(SHOP.mapsUrl)}" target="_blank" rel="noreferrer">${icon("map-pin", "i-4")}Lihat di peta</a>
          </li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© ${new Date().getFullYear()} ${esc(SHOP.name)}</p>
        <a class="footer__login" href="login.html">Login Owner</a>
      </div>
    </div>`;
  }

  /* ---------- potongan tampilan ---------- */

  /** Tombol filter kategori (chip). */
  function chips(values, active) {
    return values
      .map(
        (value) =>
          `<button type="button" class="chip" aria-pressed="${value === active}" data-chip="${esc(value)}" data-focus="chip:${esc(value)}">${esc(value)}</button>`,
      )
      .join("");
  }

  function emptyState({ icon: iconName, title, text, action = "", className = "" }) {
    return `<div class="${("empty " + className).trim()}">
      <span class="empty__icon">${icon(iconName)}</span>
      <h3 class="empty__title">${esc(title)}</h3>
      <p class="empty__text">${esc(text)}</p>
      ${action ? `<div class="empty__action">${action}</div>` : ""}
    </div>`;
  }

  /** Kartu menu teks saja (tanpa foto). `actions` = HTML tambahan, mis. tombol Edit/Hapus. */
  function menuCard(item, actions = "") {
    return `<article class="menu-card">
      <p class="menu-card__cat">${esc(item.category)}</p>
      <h3 class="menu-card__name">${esc(item.name)}</h3>
      <p class="menu-card__price">${rupiah(item.price)}</p>
      ${actions}
    </article>`;
  }

  function skeletonCards(count) {
    const bar = '<div class="skeleton__bar"></div>';
    return `<div class="skeleton" aria-hidden="true">${bar.repeat(4)}</div>`.repeat(count);
  }

  /** Isi tombol saat proses berjalan: spinner + teks. */
  function busyLabel(text) {
    return icon("loader", "i-4 spin") + esc(text);
  }

  /* ---------- gambar ulang tanpa kehilangan fokus ---------- */

  function focusByKey(key, root = document) {
    const value = CSS.escape(key);
    const target =
      root.querySelector(`[data-focus="${value}"]`) ||
      root.querySelector(`[data-focus-alt~="${value}"]`);
    if (target) target.focus();
    return Boolean(target);
  }

  /**
   * Ganti isi `el` dengan `html`. Kalau tombol di dalamnya sedang difokus (keyboard),
   * fokus dipindah ke tombol baru dengan atribut data-focus yang sama.
   */
  function render(el, html) {
    const active = document.activeElement;
    const key = active && el.contains(active) ? active.getAttribute("data-focus") : null;
    el.innerHTML = html;
    if (key) focusByKey(key, el);
  }

  /* ---------- modal ---------- */

  let openModals = 0;
  let modalCount = 0;

  /**
   * Buka dialog: bottom sheet di HP, kartu di tengah di layar lebar.
   * - `body`: HTML (string) atau elemen.
   * - Tombol [data-modal-close] menutup dialog; [data-autofocus] mendapat fokus pertama.
   * Mengembalikan { body, close }.
   */
  function openModal({ title, body = "", size = "md", hideClose = false, onClose } = {}) {
    const dialog = document.createElement("dialog");
    const titleId = "modal-title-" + ++modalCount;
    dialog.className = size === "lg" ? "modal modal--lg" : "modal";
    dialog.setAttribute("aria-labelledby", titleId);
    dialog.innerHTML = `<div class="modal__panel" tabindex="-1">
      <div class="modal__head">
        <h2 class="modal__title" id="${titleId}">${esc(title)}</h2>
        ${hideClose ? "" : `<button type="button" class="icon-btn" aria-label="Tutup" data-modal-close>${icon("x")}</button>`}
      </div>
      <div class="modal__body"></div>
    </div>`;
    const content = dialog.querySelector(".modal__body");
    if (typeof body === "string") content.innerHTML = body;
    else content.append(body);
    renderIcons(content);

    const returnFocus = document.activeElement;
    const returnKey = returnFocus?.getAttribute?.("data-focus");
    let closed = false;

    function close() {
      if (closed) return;
      closed = true;
      if (dialog.open) dialog.close();
      dialog.remove();
      openModals -= 1;
      if (openModals === 0) document.body.style.overflow = "";
      // Fokus kembali ke tombol pembuka (atau penggantinya kalau daftar sudah digambar ulang).
      if (returnFocus?.isConnected) returnFocus.focus();
      else if (returnKey) focusByKey(returnKey);
      if (onClose) onClose();
    }

    // Tombol Esc
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    });
    dialog.addEventListener("close", close);
    // Klik di luar panel menutup dialog (tidak ikut tertutup saat menyeret teks keluar panel).
    let pressedBackdrop = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedBackdrop = event.target === dialog;
    });
    dialog.addEventListener("click", (event) => {
      const onBackdrop = event.target === dialog && pressedBackdrop;
      if (onBackdrop || event.target.closest("[data-modal-close]")) close();
    });

    document.body.append(dialog);
    openModals += 1;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    const first = dialog.querySelector("[data-autofocus]") || dialog.querySelector(".modal__panel");
    first.focus();
    return { body: content, close };
  }

  /* ---------- toast ---------- */

  let toastTimer = 0;

  function toastRegion() {
    let region = document.getElementById("toast-region");
    if (!region) {
      region = document.createElement("div");
      region.id = "toast-region";
      region.className = "toast-region";
      region.setAttribute("role", "status");
      region.setAttribute("aria-live", "polite");
      document.body.append(region);
    }
    return region;
  }

  /** Notifikasi singkat di atas layar, hilang sendiri setelah 3,6 detik. */
  function toast(message) {
    const region = toastRegion();
    region.innerHTML = `<div class="toast">${icon("check-circle")}<span>${esc(message)}</span></div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      region.innerHTML = "";
    }, 3600);
  }

  /* ---------- isi otomatis saat halaman dimuat ---------- */

  function init() {
    const layouts = { "public-header": publicHeader, "owner-header": ownerHeader, footer };
    document.querySelectorAll("[data-layout]").forEach((el) => {
      const build = layouts[el.dataset.layout];
      if (build) el.innerHTML = build();
    });
    document.querySelectorAll("[data-logo]").forEach((el) => {
      el.outerHTML = logo(el.dataset.logo || "dark");
    });
    document.querySelectorAll("[data-shop]").forEach((el) => {
      el.textContent = SHOP[el.dataset.shop] ?? "";
    });
    document.querySelectorAll("[data-demo]").forEach((el) => {
      el.textContent = DEMO_ACCOUNT[el.dataset.demo] ?? "";
    });
    document.querySelectorAll("a[data-whatsapp]").forEach((link) => {
      link.href = whatsappUrl();
    });
    document.querySelectorAll("a[data-maps]").forEach((link) => {
      link.href = SHOP.mapsUrl;
    });
    renderIcons();
    toastRegion();

    // Tombol Keluar di header owner.
    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-logout]")) return;
      Store.logout();
      location.replace("index.html");
    });
  }

  init();

  return {
    rupiah,
    formatTime,
    isToday,
    dayLabel,
    todayLong,
    esc,
    icon,
    renderIcons,
    chips,
    emptyState,
    menuCard,
    skeletonCards,
    busyLabel,
    render,
    focusByKey,
    openModal,
    toast,
  };
})();
