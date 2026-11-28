/* Menu pembeli: daftar menu terbaru dari localStorage, bisa difilter per kategori. */
(function () {
  // ?state=loading atau ?state=empty untuk meninjau tampilan memuat / kosong.
  const demo = new URLSearchParams(location.search).get("state");
  const filters = document.getElementById("menu-filters");
  const results = document.getElementById("menu-results");
  let category = "Semua";
  let loading = true;

  function render() {
    const items = demo === "empty" ? [] : Store.getMenu();
    const cats = Store.CATEGORIES.filter((c) => items.some((m) => m.category === c));
    const active = category === "Semua" || cats.includes(category) ? category : "Semua";
    const shown = active === "Semua" ? items : items.filter((m) => m.category === active);
    const isLoading = loading || demo === "loading";

    filters.hidden = isLoading || cats.length === 0;
    UI.render(filters, UI.chips(["Semua", ...cats], active));
    results.setAttribute("aria-busy", String(isLoading));

    if (isLoading) {
      results.innerHTML = `<div class="menu-grid">${UI.skeletonCards(8)}</div>
        <span class="sr-only" role="status">Memuat menu…</span>`;
    } else if (shown.length === 0) {
      results.innerHTML = UI.emptyState({
        icon: "utensils-crossed",
        title: "Menu belum tersedia",
        text: "Kami sedang menyiapkan menu terbaru. Cek lagi sebentar lagi, atau tanya langsung lewat WhatsApp.",
        action: `<a class="btn btn-primary" href="${UI.esc(whatsappUrl())}" target="_blank" rel="noreferrer">
            ${UI.icon("message-circle")}Tanya via WhatsApp
          </a>`,
      });
    } else {
      results.innerHTML = `<ul class="menu-grid">
        ${shown.map((item) => `<li>${UI.menuCard(item)}</li>`).join("")}
      </ul>`;
    }
  }

  filters.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-chip]");
    if (!chip) return;
    category = chip.dataset.chip;
    render();
  });

  render();
  setTimeout(() => {
    loading = false;
    render();
  }, 800);
  Store.subscribe(render);
})();
