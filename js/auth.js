import { auth } from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

export const loginOwner = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const logoutOwner = () => signOut(auth);

export const watchAuth = (callback) => onAuthStateChanged(auth, callback);

export function pesanError(code) {
  if (code === "auth/invalid-credential") return "Email atau password salah.";
  if (code === "auth/too-many-requests") return "Terlalu banyak percobaan, coba lagi nanti.";
  if (code === "auth/network-request-failed") return "Koneksi bermasalah.";
  return "Gagal login: " + code;
}