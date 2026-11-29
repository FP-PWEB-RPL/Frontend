// Beranda: isi teks toko dari config.js dan daftar "Yang sering dipesan".
import { SHOP, whatsappUrl } from "../config.js";
import { renderPublicLayout } from "../public-layout.js";
import { fillIcons } from "../utils/icons.js";
import { formatRupiah } from "../utils/format.js";
import { getTransactions } from "../data/dummy-transactions.js";
import { getMenus } from "../data/menu-store.js";

const CATEGORY_LABEL = { kopi: "Kopi", nonkopi: "Non-Kopi", roti: "Roti & Kue" };

// Cegah teks dari data (mis. nama menu) dibaca sebagai HTML
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

renderPublicLayout("beranda");

// Isi semua elemen bertanda data-shop / data-whatsapp / data-maps
document.querySelectorAll("[data-shop]").forEach((el) => (el.textContent = SHOP[el.dataset.shop]));
document.querySelectorAll("[data-whatsapp]").forEach((el) => (el.href = whatsappUrl()));
document.querySelectorAll("[data-maps]").forEach((el) => (el.href = SHOP.mapsUrl));

// 3 menu paling banyak terjual
// TODO backend: halaman publik tidak boleh membaca koleksi transactions; ambil dari data ringkasan menu terlaris
const sold = {};
for (const tx of getTransactions()) for (const it of tx.items) sold[it.menuId] = (sold[it.menuId] || 0) + it.qty;
const top = getMenus().sort((a, b) => (sold[b.menuId] || 0) - (sold[a.menuId] || 0)).slice(0, 3);

document.getElementById("top-menu-list").innerHTML = top
  .map(
    (m, i) => `<li>
      <a class="top-item" href="./menu.html">
        <span class="top-item__rank">${i + 1}</span>
        <span class="top-item__body">
          <span class="kicker">${CATEGORY_LABEL[m.category]}</span>
          <span class="top-item__name">${esc(m.name)}</span>
          <span class="top-item__price">${formatRupiah(m.price)}</span>
        </span>
      </a>
    </li>`
  )
  .join("");
document.getElementById("top-menu").hidden = false;

fillIcons();
