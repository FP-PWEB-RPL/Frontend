// Header dan footer halaman publik, supaya sama di semua halaman.
// Pakai: <header data-layout="public-header"></header> dan <footer data-layout="footer"></footer>
// lalu panggil renderPublicLayout("beranda" | "menu" | "kontak").
import { SHOP, whatsappUrl } from "./config.js";
import { fillIcons, iconSvg } from "./utils/icons.js";

const NAV = [
  { page: "beranda", label: "Beranda", href: "./index.html" },
  { page: "menu", label: "Menu", href: "./menu.html" },
];

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

const logo = (extra = "") =>
  `<a class="logo ${extra}" href="./index.html"><img src="./assets/icons/logo.svg" alt="" width="30" height="30" /><span class="logo__text">${esc(SHOP.name)}</span></a>`;

export function renderPublicLayout(activePage) {
  const header = document.querySelector('[data-layout="public-header"]');
  const footer = document.querySelector('[data-layout="footer"]');

  if (header) {
    header.innerHTML = `<div class="container site-header__inner">
      ${logo()}
      <nav class="site-nav" aria-label="Navigasi utama">
        ${NAV.map((n) => `<a href="${n.href}"${n.page === activePage ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
      </nav>
    </div>`;
  }

  if (footer) {
    footer.innerHTML = `<div class="container footer__grid">
        <div class="footer__brand">
          ${logo("logo--light")}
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
            <li><a href="${esc(whatsappUrl())}" target="_blank" rel="noreferrer">${iconSvg("message-circle", "i-4")}WhatsApp</a></li>
            <li><a href="${esc(SHOP.mapsUrl)}" target="_blank" rel="noreferrer">${iconSvg("map-pin", "i-4")}Lihat di peta</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <div class="container footer__bottom-inner">
          <p class="footer__copy" style="user-select:none;-webkit-tap-highlight-color:transparent">© ${new Date().getFullYear()} ${esc(SHOP.name)}</p>
        </div>
      </div>`;

    // Pintu rahasia owner: ketuk tulisan © 5x dalam 1,5 detik (jalan di HP/PWA, tanpa link login yang terlihat)
    let taps = 0;
    let timer;
    footer.querySelector(".footer__copy").addEventListener("click", () => {
      taps++;
      clearTimeout(timer);
      timer = setTimeout(() => (taps = 0), 1500);
      if (taps >= 5) location.href = "./admin/login.html";
    });

    fillIcons(footer);
  }
}
