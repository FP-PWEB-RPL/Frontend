// Menu di Firestore (collection "menus"): dibaca publik, ditulis owner (lihat firestore.rules).
import { db } from "../firebase-config.js";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const menus = collection(db, "menus");

// Baca semua menu: [{ menuId, name, price, category }]
export async function getMenus() {
  const snap = await getDocs(menus);
  return snap.docs.map((d) => ({ menuId: d.id, ...d.data() }));
}

// Tambah menu baru, kembalikan id dokumennya
export async function addMenu({ name, price, category }) {
  const ref = await addDoc(menus, { name, price, category, createdAt: serverTimestamp() });
  return ref.id;
}

// Ubah menu yang sudah ada
export async function updateMenu(menuId, { name, price, category }) {
  await updateDoc(doc(db, "menus", menuId), { name, price, category });
}

// Hapus menu
export async function deleteMenu(menuId) {
  await deleteDoc(doc(db, "menus", menuId));
}