// Data transaksi palsu selama backend belum ada. Bentuknya sama dengan koleksi `transactions` di PLAN §4.
// TODO backend: hapus file ini, ambil data dari js/services/transaction-service.js.
export const MENUS = [
  { menuId: "m1", name: "Kopi Susu Roengpi", price: 18000, category: "kopi" },
  { menuId: "m2", name: "Cafe Latte", price: 22000, category: "kopi" },
  { menuId: "m3", name: "Cappuccino", price: 24000, category: "kopi" },
  { menuId: "m4", name: "Es Kopi Gula Aren", price: 24000, category: "kopi" },
  { menuId: "m5", name: "Es Americano", price: 20000, category: "kopi" },
  { menuId: "m6", name: "Es Teh Susu", price: 17000, category: "nonkopi" },
  { menuId: "m7", name: "Croissant Mentega", price: 29000, category: "roti" },
  { menuId: "m8", name: "Roti Panggang Mentega", price: 19000, category: "roti" },
];
const DAYS = 365;
const OPEN_HOUR = 10;
const CLOSE_HOUR = 22;

// Pengacak dengan seed tetap supaya data sama setiap halaman dibuka
function makeRandom(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

// Buat transaksi 365 hari terakhir, urut dari yang terbaru
export function getTransactions() {
  const rand = makeRandom(2026);
  const now = new Date();
  const list = [];

  for (let ago = DAYS - 1; ago >= 0; ago--) {
    const count = 4 + Math.floor(rand() * 6);
    // Hari ini jam transaksi dibatasi sampai jam sekarang supaya tidak ada transaksi "masa depan"
    const lastHour = ago === 0 ? Math.max(OPEN_HOUR, Math.min(CLOSE_HOUR, now.getHours())) : CLOSE_HOUR;

    for (let n = 0; n < count; n++) {
      const hour = OPEN_HOUR + Math.floor(rand() * (lastHour - OPEN_HOUR + 1));
      const createdAt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ago, hour, Math.floor(rand() * 60));

      // 1-3 menu berbeda, jumlah 1-2; nama dan harga disalin ke transaksi
      const items = [];
      const picked = new Set();
      const kinds = 1 + Math.floor(rand() * 3);
      while (picked.size < kinds) picked.add(Math.floor(rand() * MENUS.length));
      picked.forEach((i) => {
        const qty = 1 + Math.floor(rand() * 2);
        items.push({ ...MENUS[i], qty, subtotal: MENUS[i].price * qty });
      });

      list.push({
        items,
        total: items.reduce((sum, it) => sum + it.subtotal, 0),
        paymentMethod: rand() < 0.5 ? "qris" : "tunai",
        createdAt,
      });
    }
  }

  return list.sort((a, b) => b.createdAt - a.createdAt);
}
