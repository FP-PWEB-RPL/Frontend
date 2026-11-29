// Info toko Roengpi. Semua teks/nomor di bawah ini placeholder, ganti sesuai data asli Roengpi.
// Dipakai di Beranda dan footer halaman publik.
export const SHOP = {
  name: "Roengpi",
  descriptor: "Kedai kopi & roti",
  tagline: "Kopi hangat, roti baru keluar oven.",
  intro: "Mampir untuk kopi susu, roti panggang, dan pastry yang dibuat setiap pagi. Lihat menu terbaru sebelum datang.",
  address: "Jl. Contoh Raya No. 12, Kelurahan Sukamaju, Kota Anda",
  openDays: "Setiap hari",
  openHours: "07.00 – 21.00",
  // Nomor WhatsApp format internasional tanpa tanda + (62...)
  whatsappNumber: "6281234567890",
  whatsappDisplay: "0812-3456-7890",
  whatsappMessage: "Halo Roengpi, saya mau tanya menu hari ini.",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Roengpi",
};

// Gabungan hari & jam buka, mis. "Setiap hari, 07.00 – 21.00"
SHOP.hours = `${SHOP.openDays}, ${SHOP.openHours}`;

// Link chat WhatsApp dengan pesan pembuka
export const whatsappUrl = (text = SHOP.whatsappMessage) => `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`;
