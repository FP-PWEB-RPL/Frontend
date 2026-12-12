// Info toko Roengpi. Semua teks/nomor di bawah ini placeholder, ganti sesuai data asli Roengpi.
// Dipakai di Beranda dan footer halaman publik.
export const SHOP = {
  name: "Roengpi",
  descriptor: "Kedai kopi & roti",
  tagline: "Kopi hangat, roti baru keluar oven.",
  intro: "Mampir untuk kopi susu, roti panggang, dan pastry yang dibuat setiap pagi. Lihat menu terbaru sebelum datang.",
  address: "Jl. Raya Medokan Sawah, Medokan Ayu, Rungkut, Surabaya 60294",
  openDays: "Setiap hari",
  openHours: "07.00 – 21.00",
  // Nomor WhatsApp format internasional tanpa tanda + (62...)
  whatsappNumber: "62821432654650",
  whatsappDisplay: "0821-4326-54650",
  whatsappMessage: "Halo Roengpi, saya mau tanya menu hari ini.",
  mapsUrl: "https://maps.app.goo.gl/cWGAdGTTunDr3oUF6",
};

// Gabungan hari & jam buka, mis. "Setiap hari, 07.00 – 21.00"
SHOP.hours = `${SHOP.openDays}, ${SHOP.openHours}`;

// Link chat WhatsApp dengan pesan pembuka
export const whatsappUrl = (text = SHOP.whatsappMessage) => `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`;
