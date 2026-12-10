// Menu di Firestore (collection "menus"): semua orang bisa baca, hanya owner yang bisa tambah/ubah/hapus.
import { db } from "../firebase-config.js";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const menus = collection(db, "menus");

// Ambil semua menu dari Firestore, urut abjad nama menu.
export async function getMenus() {
  const snapshot = await getDocs(query(menus, orderBy("name", "asc")));
  return snapshot.docs.map((d) => {
    const data = d.data();
    return {
      menuId: data.menuId || d.id,
      docId: d.id,
      name: data.name || "",
      price: Number(data.price) || 0,
      category: data.category || "kopi",
    };
  });
}

// Tambah menu baru ke Firestore.
export async function addMenu({ name, price, category }) {
  const ref = await addDoc(menus, {
    name,
    price: Number(price),
    category,
  });
  return ref.id;
}

// Ubah data menu berdasarkan document ID.
export async function updateMenu(id, { name, price, category }) {
  await updateDoc(doc(db, "menus", id), {
    name,
    price: Number(price),
    category,
  });
}

// Hapus menu berdasarkan document ID.
export async function deleteMenu(id) {
  await deleteDoc(doc(db, "menus", id));
}