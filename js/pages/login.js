// Halaman login (sementara tanpa backend): cek form terisi, lalu pindah ke dashboard.
import { isLoggedIn, setLoggedIn } from "../auth-guard.js";

// Kalau sudah login, tidak perlu mengisi form lagi: langsung ke dashboard
if (isLoggedIn()) location.replace("dashboard.html");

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

// Saat form dikirim: cek email dan kata sandi terisi, kalau lolos tandai login lalu ke dashboard
form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError(email);
  clearError(password);

  const emailOk = isFilled(email, "Email wajib diisi.");
  const passwordOk = isFilled(password, "Kata sandi wajib diisi.");
  if (!emailOk || !passwordOk) return;

  // TODO backend: ganti dengan signInWithEmailAndPassword dari Firebase Auth
  setLoggedIn();
  location.href = "dashboard.html";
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
