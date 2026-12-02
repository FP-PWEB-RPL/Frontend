// Kontak: isi header/footer dan detail kontak toko dari config.js.
import { SHOP, whatsappUrl } from "../config.js";
import { renderPublicLayout } from "../public-layout.js";
import { fillIcons } from "../utils/icons.js";

renderPublicLayout("kontak");

document.querySelectorAll("[data-shop]").forEach((el) => {
  el.textContent = SHOP[el.dataset.shop] ?? "";
});
document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  el.href = whatsappUrl();
});
document.querySelectorAll("[data-maps]").forEach((el) => {
  el.href = SHOP.mapsUrl;
});

fillIcons();
