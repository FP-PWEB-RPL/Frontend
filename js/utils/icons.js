// Ikon garis (gaya Lucide). Tulis <svg data-icon="nama"></svg> di HTML, lalu panggil fillIcons().
const ICONS = {
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
};

// Isi semua <svg data-icon> yang ada di halaman dengan gambar ikonnya
export function fillIcons() {
  document.querySelectorAll("svg[data-icon]").forEach((svg) => {
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("icon");
    svg.innerHTML = ICONS[svg.dataset.icon] || "";
  });
}
