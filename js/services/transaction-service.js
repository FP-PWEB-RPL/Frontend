// Transaksi kasir di Firestore (collection "transactions"): hanya owner yang bisa baca dan menulis.
import { db } from "../firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  Timestamp,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const transactions = collection(db, "transactions");

// Simpan satu transaksi. Nama dan harga disalin ke tiap item (snapshot); total dihitung dari item.
export async function saveTransaction({ items, method }) {
  const rows = items.map(({ menuId, name, price, qty }) => ({ menuId, name, price, qty }));
  const total = rows.reduce((sum, r) => sum + r.price * r.qty, 0);
  const ref = await addDoc(transactions, { items: rows, total, method, createdAt: serverTimestamp() });
  return ref.id;
}

// Ambil transaksi dari Firestore untuk dashboard owner (default 365 hari terakhir).
export async function getTransactions(daysBack = 365) {
  const start = new Date();
  start.setDate(start.getDate() - daysBack);

  const q = query(
    transactions,
    where("createdAt", ">=", Timestamp.fromDate(start)),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      items: Array.isArray(data.items) ? data.items : [],
      total: Number(data.total) || 0,
      // Petakan field `method` di Firestore menjadi `paymentMethod` sesuai harapan dashboard.js
      paymentMethod: (data.paymentMethod || data.method || "tunai").toLowerCase(),
      // Ubah Firestore Timestamp menjadi objek Date JavaScript
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
    };
  });
}