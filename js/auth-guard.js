// Guard halaman admin: status login diambil dari Firebase Auth.
import { auth } from "./firebase-config.js";
import { watchAuth, logoutOwner } from "./auth.js";

// Tidak dipakai lagi (status login sekarang dari Firebase). Dibiarkan supaya import lama tidak error.
export function setLoggedIn() {}

// Dipakai login.js versi lama. Catatan: bernilai false sampai Firebase selesai memuat sesi.
export function isLoggedIn() {
  return auth.currentUser !== null;
}

// Dipanggil paling awal di setiap halaman admin: belum login -> ke login, sudah -> tampilkan halaman
export function requireLogin() {
  watchAuth((user) => {
    if (!user) {
      location.replace("login.html");
      return;
    }
    document.body.classList.remove("is-loading");
  });
}

// Dipanggil tombol Keluar: putuskan sesi Firebase lalu ke halaman login
export async function logout() {
  await logoutOwner();
  location.replace("login.html");
}