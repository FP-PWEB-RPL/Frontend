// Kasir owner: pilih menu, atur jumlah, pilih metode bayar, simpan transaksi.
// Sementara memakai menu dummy dan transaksi belum dikirim ke mana-mana.
import { requireLogin, logout } from "../auth-guard.js";
import { getMenus } from "../services/menu-service.js";
import { formatRupiah } from "../utils/format.js";
import { saveTransaction } from "../services/transaction-service.js";

// Belum login -> dilempar ke halaman login, sudah -> halaman ditampilkan
requireLogin();

const METHOD_LABEL = { qris: "QRIS", tunai: "Tunai" };

let MENUS = []; // diisi dari Firestore di bagian paling bawah
const cart = {}; // menuId -> jumlah
let category = "semua";

const $ = (id) => document.getElementById(id);
// Cegah teks dari data (mis. nama menu) dibaca sebagai HTML
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const menuById = (id) => MENUS.find((m) => m.menuId === id);
const cartRows = () => Object.entries(cart).map(([id, qty]) => ({ menu: menuById(id), qty }));
const cartTotal = () => cartRows().reduce((sum, r) => sum + r.menu.price * r.qty, 0);
const cartCount = () => cartRows().reduce((sum, r) => sum + r.qty, 0);

// Tombol - qty + (di daftar menu dan di keranjang)
function stepperHtml(m, qty) {
  return `<div class="stepper">
    <button type="button" data-act="minus" data-id="${m.menuId}" aria-label="Kurangi ${esc(m.name)}"><img src="../assets/icons/kasir-minus.svg" alt="" width="20" height="20" /></button>
    <output>${qty}</output>
    <button type="button" data-act="plus" data-id="${m.menuId}" aria-label="Tambah ${esc(m.name)}"><img src="../assets/icons/kasir-plus-sm.svg" alt="" width="20" height="20" /></button>
  </div>`;
}

// Daftar menu sesuai kategori terpilih; menu yang sudah di keranjang memakai stepper, sisanya tombol +
function renderMenu() {
  const list = MENUS.filter((m) => category === "semua" || m.category === category);
  $("menu-list").innerHTML = list
    .map((m) => {
      const qty = cart[m.menuId] || 0;
      const right = qty
        ? stepperHtml(m, qty)
        : `<button class="plus-btn" type="button" data-act="plus" data-id="${m.menuId}" aria-label="Tambah ${esc(m.name)}"><img src="../assets/icons/kasir-plus.svg" alt="" width="24" height="24" /></button>`;
      return `<li class="menu-item${qty ? " is-in-cart" : ""}">
        <button class="menu-add" type="button" data-act="add" data-id="${m.menuId}" aria-label="Tambah ${esc(m.name)}, ${formatRupiah(m.price)}">
          ${esc(m.name)}<span class="menu-price">${formatRupiah(m.price)}</span>
        </button>${right}
      </li>`;
    })
    .join("");
}

// Panel pesanan: keranjang kosong / daftar item, total, dan tombol simpan
function renderCart() {
  const rows = cartRows();
  $("cart-empty").hidden = rows.length > 0;
  $("cart-list").hidden = rows.length === 0;
  $("clear-btn").hidden = rows.length === 0;
  $("save-btn").disabled = rows.length === 0;
  $("cart-total").textContent = formatRupiah(cartTotal());
  $("cart-list").innerHTML = rows
    .map(
      ({ menu, qty }) => `<li class="cart-item">
        <div class="cart-item__text">
          <p class="cart-item__name">${esc(menu.name)}</p>
          <p class="cart-item__sub">${formatRupiah(menu.price)} · <strong>${formatRupiah(menu.price * qty)}</strong></p>
        </div>
        ${stepperHtml(menu, qty)}
      </li>`
    )
    .join("");
}

// Gambar ulang lalu kembalikan fokus keyboard ke tombol yang tadi ditekan
function render() {
  const { act, id } = document.activeElement.dataset || {};
  renderMenu();
  renderCart();
  if (id) (document.querySelector(`[data-act="${act}"][data-id="${id}"]`) || document.querySelector(`[data-act="add"][data-id="${id}"]`))?.focus();
}

// Tambah / kurangi jumlah; jumlah 0 berarti item dihapus dari keranjang
function change(id, delta) {
  const qty = (cart[id] || 0) + delta;
  if (qty > 0) cart[id] = qty;
  else delete cart[id];
  render();
}

function resetOrder() {
  for (const id in cart) delete cart[id];
  document.querySelectorAll('input[name="metode"]').forEach((r) => (r.checked = false));
  $("kasir-error").hidden = true;
  render();
}

// Satu pendengar untuk semua tombol tambah/kurang (data-act menentukan aksinya)
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  change(btn.dataset.id, btn.dataset.act === "minus" ? -1 : 1);
});

// Chip kategori
$("chips").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-cat]");
  if (!chip) return;
  category = chip.dataset.cat;
  for (const b of $("chips").children) b.setAttribute("aria-pressed", String(b === chip));
  renderMenu();
});

$("clear-btn").addEventListener("click", resetOrder);

// Pilih metode bayar menghapus pesan error
document.querySelectorAll('input[name="metode"]').forEach((r) => r.addEventListener("change", () => ($("kasir-error").hidden = true)));

// Simpan: cek keranjang dan metode bayar, lalu tampilkan dialog dan kosongkan pesanan
// Simpan: cek keranjang dan metode bayar, kirim ke Firestore, lalu tampilkan dialog dan kosongkan pesanan
$("save-btn").addEventListener("click", async () => {
  const method = document.querySelector('input[name="metode"]:checked');
  if (!cartCount()) return;
  if (!method) {
    $("kasir-error").textContent = "Pilih metode bayar dulu.";
    $("kasir-error").hidden = false;
    return;
  }

  // Ambil ringkasan sekarang, karena keranjang dikosongkan setelah tersimpan
  const items = cartRows().map(({ menu, qty }) => ({ menuId: menu.menuId, name: menu.name, price: menu.price, qty }));
  const total = cartTotal();
  const count = cartCount();

  $("save-btn").disabled = true; // cegah klik ganda selagi menyimpan
  try {
    await saveTransaction({ items, method: method.value });
  } catch (err) {
    console.error(err);
    $("kasir-error").textContent = "Gagal menyimpan transaksi. Periksa koneksi dan login, lalu coba lagi.";
    $("kasir-error").hidden = false;
    $("save-btn").disabled = false;
    return;
  }

  $("done-total").textContent = formatRupiah(total);
  $("done-meta").innerHTML = `${count} item · dibayar <strong>${METHOD_LABEL[method.value]}</strong>`;
  $("done").showModal();
  resetOrder();
});

$("logout-btn").addEventListener("click", logout);

try {
  MENUS = await getMenus();
} catch (err) {
  console.error(err);
}
render();
if (MENUS.length === 0) {
  $("menu-list").innerHTML = '<li class="menu-item">Belum ada menu. Tambahkan lewat Edit Menu.</li>';
}
