// Edit Menu owner: tambah, ubah, dan hapus menu. Daftar disimpan di Firestore lewat menu-service.js.
import { requireLogin, logout } from "../auth-guard.js";
import { getMenus, addMenu, updateMenu, deleteMenu } from "../services/menu-service.js"; // DIUBAH
import { formatRupiah } from "../utils/format.js";

// Belum login -> dilempar ke halaman login, sudah -> halaman ditampilkan
requireLogin();

const CATEGORY_LABEL = { kopi: "Kopi", nonkopi: "Non-Kopi", roti: "Roti & Kue" };

let menus = []; // DIUBAH: diisi dari Firestore di baris paling bawah
let category = "semua";
let editingId = null; // null = sedang tambah menu baru, selain itu = id menu yang diubah
let deletingId = null;

const $ = (id) => document.getElementById(id);
// Cegah teks dari data (mis. nama menu) dibaca sebagai HTML
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const menuById = (id) => menus.find((m) => m.menuId === id);

// Daftar kartu menu sesuai kategori terpilih
function render() {
  const list = menus.filter((m) => category === "semua" || m.category === category);
  $("menu-count").textContent = `${menus.length} menu · perubahan langsung tampil di halaman pembeli.`;
  $("menu-empty").hidden = list.length > 0;
  $("menu-grid").innerHTML = list
    .map(
      (m) => `<li class="menu-card">
        <p class="menu-card__kicker">${CATEGORY_LABEL[m.category]}</p>
        <h2>${esc(m.name)}</h2>
        <p class="menu-card__price">${formatRupiah(m.price)}</p>
        <div class="menu-card__actions">
          <button type="button" data-act="edit" data-id="${m.menuId}" aria-label="Edit ${esc(m.name)}"><img src="../assets/icons/menu-edit.svg" alt="" width="16" height="16" />Edit</button>
          <button class="is-danger" type="button" data-act="delete" data-id="${m.menuId}" aria-label="Hapus ${esc(m.name)}"><img src="../assets/icons/menu-delete.svg" alt="" width="16" height="16" />Hapus</button>
        </div>
      </li>`
    )
    .join("");
}

// Cek isi form; hasilnya objek pesan error per field (kosong = lolos)
function validate(name, priceText) {
  const errors = {};
  if (!name) errors.name = "Nama menu wajib diisi.";
  else if (name.length < 2) errors.name = "Nama menu minimal 2 karakter.";
  else if (menus.some((m) => m.menuId !== editingId && m.name.toLowerCase() === name.toLowerCase())) errors.name = "Nama menu sudah ada.";

  if (!priceText) errors.price = "Harga wajib diisi.";
  else if (!/^\d+$/.test(priceText) || Number(priceText) < 1000) errors.price = "Harga harus angka bulat, minimal Rp 1.000.";
  return errors;
}

function showError(field, message) {
  $(`${field}-error`).textContent = message || "";
  $(`${field}-error`).hidden = !message;
  $(`menu-${field}`).classList.toggle("is-invalid", Boolean(message));
}

// Buka form: kosong untuk tambah, terisi untuk ubah
function openForm(menu) {
  editingId = menu ? menu.menuId : null;
  $("form-title").textContent = menu ? "Ubah menu" : "Tambah menu";
  $("menu-name").value = menu ? menu.name : "";
  $("menu-price").value = menu ? menu.price : "";
  document.querySelector(`input[name="category"][value="${menu ? menu.category : "kopi"}"]`).checked = true;
  showError("name", "");
  showError("price", "");
  $("form-dialog").showModal();
  $("menu-name").focus();
}

$("add-btn").addEventListener("click", () => openForm(null));

// DIUBAH: async, simpan ke Firestore dulu baru perbarui tampilan
$("menu-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = $("menu-name").value.trim();
  const priceText = $("menu-price").value.replace(/\./g, "").trim(); // "12.000" -> "12000"
  const errors = validate(name, priceText);
  showError("name", errors.name);
  showError("price", errors.price);
  if (errors.name || errors.price) return;

  const data = { name, price: Number(priceText), category: document.querySelector('input[name="category"]:checked').value };
  try {
    if (editingId) {
      await updateMenu(editingId, data);
      Object.assign(menuById(editingId), data);
    } else {
      const menuId = await addMenu(data);
      menus.push({ menuId, ...data });
    }
  } catch (err) {
    console.error(err);
    showError("name", "Gagal menyimpan. Pastikan kamu login, lalu coba lagi.");
    return;
  }
  $("form-dialog").close();
  render();
});

// Tombol Edit / Hapus di tiap kartu
$("menu-grid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const menu = menuById(btn.dataset.id);
  if (btn.dataset.act === "edit") {
    openForm(menu);
  } else {
    deletingId = menu.menuId;
    $("delete-name").textContent = `${menu.name} (${formatRupiah(menu.price)})`;
    $("delete-dialog").showModal();
  }
});

// DIUBAH: async, hapus di Firestore dulu baru dari tampilan
$("delete-confirm").addEventListener("click", async () => {
  try {
    await deleteMenu(deletingId);
    menus = menus.filter((m) => m.menuId !== deletingId);
  } catch (err) {
    console.error(err);
    $("menu-count").textContent = "Gagal menghapus menu. Coba lagi.";
  }
  $("delete-dialog").close();
  render();
});

// Semua tombol Batal / Tutup menutup dialog tempatnya berada
document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", () => btn.closest("dialog").close()));

// Chip kategori
$("chips").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-cat]");
  if (!chip) return;
  category = chip.dataset.cat;
  for (const b of $("chips").children) b.setAttribute("aria-pressed", String(b === chip));
  render();
});

$("logout-btn").addEventListener("click", logout);

// DIUBAH: ambil menu dari Firestore, baru tampilkan
try {
  menus = await getMenus();
} catch (err) {
  console.error(err);
  $("menu-count").textContent = "Gagal memuat menu.";
}
render();