// Info toko Roengpi. Semua teks/nomor di bawah ini placeholder, ganti sesuai data asli Roengpi.
// Dipakai di Beranda dan footer halaman publik.
export const SHOP = {
  name: "Roengpi",
  descriptor: "Minuman & gorengan",
  tagline: "Minuman dingin, gorengan hangat.",
  intro: "Mampir untuk minuman dingin dan gorengan. Lihat menu terbaru sebelum datang.",
  address: "Jl. Raya Medokan Sawah, Medokan Ayu, Rungkut, Surabaya 60295",
  openDays: "Setiap hari",
  openHours: "07.00 – 21.00",
  // Nomor WhatsApp format internasional tanpa tanda + (62...)
  whatsappNumber: "6282143265465",
  whatsappDisplay: "0821-4326-5465",
  whatsappMessage: "Halo Roengpi, saya mau tanya menu hari ini.",
  mapsUrl: "https://maps.app.goo.gl/cWGAdGTTunDr3oUF6",
};

// Gabungan hari & jam buka, mis. "Setiap hari, 07.00 – 21.00"
SHOP.hours = `${SHOP.openDays}, ${SHOP.openHours}`;

// Link chat WhatsApp dengan pesan pembuka
export const whatsappUrl = (text = SHOP.whatsappMessage) => `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(text)}`;
