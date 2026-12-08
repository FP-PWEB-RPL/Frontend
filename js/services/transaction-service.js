// Transaksi kasir di Firestore (collection "transactions"): hanya owner yang bisa baca dan menulis.
import { db } from "../firebase-config.js";
import {
  collection, addDoc, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const transactions = collection(db, "transactions");

// Simpan satu transaksi. Nama dan harga disalin ke tiap item (snapshot); total dihitung dari item.
export async function saveTransaction({ items, method }) {
  const rows = items.map(({ menuId, name, price, qty }) => ({ menuId, name, price, qty }));
  const total = rows.reduce((sum, r) => sum + r.price * r.qty, 0);
  const ref = await addDoc(transactions, { items: rows, total, method, createdAt: serverTimestamp() });
  return ref.id;
}