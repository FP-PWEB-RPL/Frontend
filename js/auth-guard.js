// Guard sementara (belum ada backend): status login disimpan di sessionStorage.
// TODO backend: ganti isi tiga fungsi ini dengan Firebase Auth (onAuthStateChanged, signOut).
const KEY = "loggedIn";

// Dipanggil login.js setelah form lolos: tandai user sudah login
export function setLoggedIn() {
  sessionStorage.setItem(KEY, "1");
}

// Dipanggil login.js untuk tahu apakah user sudah login (lalu langsung ke dashboard)
export function isLoggedIn() {
  return sessionStorage.getItem(KEY) === "1";
}

// Dipanggil paling awal di setiap halaman admin: belum login -> ke login, sudah -> tampilkan halaman
export function requireLogin() {
  if (!isLoggedIn()) {
    location.replace("login.html");
    return;
  }
  document.body.classList.remove("is-loading");
}

// Dipanggil tombol Keluar: hapus tanda login lalu ke halaman login
export function logout() {
  sessionStorage.removeItem(KEY);
  location.replace("login.html");
}
