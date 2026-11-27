// Contoh hasil: formatRupiah(65000) -> "Rp 65.000"
export const formatRupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

// Contoh hasil: formatJam(date) -> "22.17"
export const formatJam = (date) =>
  new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit" }).format(date);
