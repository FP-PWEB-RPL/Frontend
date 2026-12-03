// Halaman login owner: validasi form, lalu login lewat Firebase Auth.
import { loginOwner, watchAuth, pesanError } from "../auth.js"; // DIUBAH: import dari Firebase
import { setLoggedIn } from "../auth-guard.js"; // sementara, sampai auth-guard dimigrasi

// DIUBAH: kalau sesi Firebase masih aktif, langsung ke dashboard
watchAuth((user) => {
  if (user) {
    setLoggedIn();
    location.replace("dashboard.html");
  }
});

const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const toggleBtn = document.getElementById("toggle-password");
const toggleIcon = document.getElementById("toggle-icon");

// Tampilkan pesan error di bawah input dan tandai input merah
function showError(input, message) {
  const error = document.getElementById(`${input.id}-error`);
  error.textContent = message;
  error.hidden = false;
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");
}

// Hapus pesan error dan tanda merah dari input
function clearError(input) {
  const error = document.getElementById(`${input.id}-error`);
  error.textContent = "";
  error.hidden = true;
  input.classList.remove("is-invalid");
  input.removeAttribute("aria-invalid");
}

// Checker: input dianggap terisi kalau tidak kosong setelah spasi dibuang
function isFilled(input, message) {
  if (input.value.trim() === "") {
    showError(input, message);
    return false;
  }
  return true;
}

// Proteksi bot sisi klien: jebakan honeypot, waktu isi minimal, dan kunci sementara setelah 5x gagal.
// Ini hanya pagar kecil (bisa dilewati lewat devtools). Pengaman sebenarnya ada di Firebase Auth.
const MAX_FAILS = 5;
const LOCK_MS = 60_000;
const MIN_FILL_MS = 1000;
const LOCK_KEY = "loginLock";
const openedAt = Date.now();

// Ambil status gagal {fails, until} dari localStorage; data rusak dianggap kosong
function readLock() {
  try {
    return JSON.parse(localStorage.getItem(LOCK_KEY)) ?? { fails: 0, until: 0 };
  } catch {
    return { fails: 0, until: 0 };
  }
}

// Catat satu percobaan gagal; setelah MAX_FAILS kali, kunci form selama LOCK_MS
function recordFail() {
  const lock = readLock();
  lock.fails++;
  if (lock.fails >= MAX_FAILS) {
    lock.until = Date.now() + LOCK_MS;
    lock.fails = 0;
  }
  localStorage.setItem(LOCK_KEY, JSON.stringify(lock));
}

// DIUBAH: handler jadi async karena menunggu Firebase
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  clearError(email);
  clearError(password);

  const wait = readLock().until - Date.now();
  if (wait > 0) {
    showError(password, `Terlalu banyak percobaan. Coba lagi ${Math.ceil(wait / 1000)} detik lagi.`);
    return;
  }

  // Honeypot terisi atau form dikirim terlalu cepat = kemungkinan bot
  if (form.website.value !== "" || Date.now() - openedAt < MIN_FILL_MS) {
    recordFail();
    showError(password, "Permintaan ditolak. Muat ulang halaman lalu coba lagi.");
    return;
  }

  const emailOk = isFilled(email, "Email wajib diisi.");
  const passwordOk = isFilled(password, "Kata sandi wajib diisi.");
  if (!emailOk || !passwordOk) {
    recordFail();
    return;
  }

  // DIUBAH: login sungguhan lewat Firebase, bukan langsung lolos
  try {
    await loginOwner(email.value.trim(), password.value);
    localStorage.removeItem(LOCK_KEY);
    setLoggedIn(); // sementara, supaya dashboard lama tetap jalan
    location.href = "dashboard.html";
  } catch (err) {
    recordFail();
    showError(password, pesanError(err.code));
  }
});

// Saat user mengetik di email: hilangkan error supaya tidak menempel setelah diperbaiki
email.addEventListener("input", () => clearError(email));

// Saat user mengetik di kata sandi: hilangkan error supaya tidak menempel setelah diperbaiki
password.addEventListener("input", () => clearError(password));

// Saat tombol mata diklik: tampilkan atau sembunyikan kata sandi dan ganti ikonnya
toggleBtn.addEventListener("click", () => {
  const hidden = password.type === "password";
  password.type = hidden ? "text" : "password";
  toggleIcon.src = `../assets/icons/${hidden ? "eye-off" : "eye"}.svg`;
  toggleBtn.setAttribute("aria-label", hidden ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
});