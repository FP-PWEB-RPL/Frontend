// Menu pembeli: daftar menu terbaru dari menu-store.js, bisa difilter per kategori.
import { whatsappUrl } from "../config.js";
import { renderPublicLayout } from "../public-layout.js";
import { iconSvg } from "../utils/icons.js";
import { formatRupiah } from "../utils/format.js";
import { getMenus } from "../services/menu-service.js";

const CATEGORIES = ["kopi", "nonkopi", "roti"];
const CATEGORY_LABEL = { kopi: "Kopi", nonkopi: "Non-Kopi", roti: "Roti & Kue" };

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

renderPublicLayout("menu");

// ?state=loading atau ?state=empty untuk meninjau tampilan memuat / kosong.
const demo = new URLSearchParams(location.search).get("state");
const filters = document.getElementById("menu-filters");
const results = document.getElementById("menu-results");
let category = "semua";
let loading = true;
let allMenus = []; // diisi dari Firestore di bagian paling bawah

function skeletonCards(count) {
  const bar = '<div class="skeleton__bar"></div>';
  return `<div class="skeleton" aria-hidden="true">${bar.repeat(4)}</div>`.repeat(count);
}

function menuCard(item) {
  const catLabel = CATEGORY_LABEL[item.category] || item.category;
  return `<article class="menu-card">
    <p class="menu-card__cat">${esc(catLabel)}</p>
    <h3 class="menu-card__name">${esc(item.name)}</h3>
    <p class="menu-card__price">${formatRupiah(item.price)}</p>
  </article>`;
}

function renderFilters(cats, active) {
  const activeKey = document.activeElement && filters.contains(document.activeElement)
    ? document.activeElement.dataset.chip
    : null;

  const chips = [
    { key: "semua", label: "Semua" },
    ...cats.map((c) => ({ key: c, label: CATEGORY_LABEL[c] || c })),
  ];

  filters.innerHTML = chips
    .map(
      ({ key, label }) =>
        `<button type="button" class="chip" aria-pressed="${key === active}" data-chip="${esc(key)}">${esc(label)}</button>`,
    )
    .join("");

  if (activeKey) {
    filters.querySelector(`[data-chip="${CSS.escape(activeKey)}"]`)?.focus();
  }
}

function render() {
  const items = demo === "empty" ? [] : allMenus;
  const cats = CATEGORIES.filter((c) => items.some((m) => m.category === c));
  const active = category === "semua" || cats.includes(category) ? category : "semua";
  const shown = active === "semua" ? items : items.filter((m) => m.category === active);
  const isLoading = loading || demo === "loading";

  filters.hidden = isLoading || cats.length === 0;
  renderFilters(cats, active);
  results.setAttribute("aria-busy", String(isLoading));

  if (isLoading) {
    results.innerHTML = `<div class="menu-grid">${skeletonCards(8)}</div>
      <span class="sr-only" role="status">Memuat menu…</span>`;
  } else if (shown.length === 0) {
    results.innerHTML = `<div class="empty">
      <span class="empty__icon">${iconSvg("utensils-crossed")}</span>
      <h2 class="empty__title">Menu belum tersedia</h2>
      <p class="empty__text">Kami sedang menyiapkan menu terbaru. Cek lagi sebentar lagi, atau tanya langsung lewat WhatsApp.</p>
      <div class="empty__action">
        <a class="btn btn-primary" href="${esc(whatsappUrl())}" target="_blank" rel="noreferrer">
          ${iconSvg("message-circle")}Tanya via WhatsApp
        </a>
      </div>
    </div>`;
  } else {
    results.innerHTML = `<ul class="menu-grid">
      ${shown.map((item) => `<li>${menuCard(item)}</li>`).join("")}
    </ul>`;
  }
}

filters.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-chip]");
  if (!chip) return;
  category = chip.dataset.chip;
  render();
});

render();
try {
  allMenus = await getMenus();
} catch (err) {
  console.error(err);
}
loading = false;
render();
