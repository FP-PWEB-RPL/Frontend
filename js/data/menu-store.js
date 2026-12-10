// Daftar menu sementara (belum ada backend): disimpan di localStorage, awalnya dari MENUS dummy.
// Dipakai Edit Menu (ubah), Kasir, dan Beranda (baca).
// TODO backend: ganti isi dua fungsi ini dengan js/services/menu-service.js (Firestore).
import { getMenus } from "../services/menu-service.js";
let MENUS = [];

export function getMenus() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    // localStorage kosong/rusak/diblokir: pakai data awal
  }
  return MENUS.map((m) => ({ ...m }));
}

export function saveMenus(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}
