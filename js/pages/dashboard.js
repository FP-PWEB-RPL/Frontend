// Dashboard owner: ringkasan, 3 grafik garis (Pemasukan, QRIS, Tunai), dan transaksi terbaru.
// Data diambil dari Firestore lewat transaction-service; semua hitungan dilakukan di browser.
import { requireLogin, logout } from "../auth-guard.js";
import { getTransactions } from "../services/transaction-service.js";
import { formatRupiah, formatJam } from "../utils/format.js";

const PERIODS = {
  hari: { label: "Hari ini", days: 1 },
  minggu: { label: "7 hari terakhir", days: 7 },
  bulan: { label: "30 hari terakhir", days: 30 },
  tahun: { label: "12 bulan terakhir" },
};
// shortcut: jam buka tetap 10-22, sesuaikan kalau jam buka asli sudah dikonfirmasi owner
const OPEN_HOUR = 10;
const CLOSE_HOUR = 22;
const METHOD_LABEL = { qris: "QRIS", tunai: "Tunai" };

let allTx = [];
let period = "hari";

const $ = (id) => document.getElementById(id);
const compact = new Intl.NumberFormat("id-ID", { notation: "compact" });

// Cegah teks dari data (mis. nama menu) dibaca sebagai HTML
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sum = (list) => list.reduce((total, t) => total + t.total, 0);

// Ambil transaksi yang masuk periode terpilih (hari ini 1 hari, mingguan 7 hari, bulanan 30 hari, tahunan 12 bulan)
function txInPeriod(p) {
  const now = new Date();
  let start;
  if (p === "tahun") {
    start = new Date(now.getFullYear(), now.getMonth() - 11, 1); // tanggal 1, 11 bulan lalu
  } else {
    start = startOfDay(now);
    start.setDate(start.getDate() - (PERIODS[p].days - 1));
  }
  return allTx.filter((t) => t.createdAt >= start);
}

// Bagi transaksi ke "kotak" untuk sumbu X grafik: per jam (hari ini) atau per hari (mingguan/bulanan)
function buildBuckets(p, list) {
  const buckets = [];
  let keyOf;

  if (p === "hari") {
    for (let h = OPEN_HOUR; h <= CLOSE_HOUR; h++) buckets.push({ key: h, label: String(h), tip: `${h}.00` });
    keyOf = (date) => date.getHours();
  } else if (p === "tahun") {
    const now = new Date();
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      buckets.push({
        key: `${d.getFullYear()}-${d.getMonth()}`,
        label: d.toLocaleDateString("id-ID", { month: "short" }),
        tip: d.toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
      });
    }
    keyOf = (date) => `${date.getFullYear()}-${date.getMonth()}`;
  } else {
    for (let i = PERIODS[p].days - 1; i >= 0; i--) {
      const d = startOfDay(new Date());
      d.setDate(d.getDate() - i);
      buckets.push({
        key: d.toDateString(),
        label: p === "minggu" ? d.toLocaleDateString("id-ID", { weekday: "short" }) : String(d.getDate()),
        tip: d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
      });
    }
    keyOf = (date) => date.toDateString();
  }

  buckets.forEach((b) => Object.assign(b, { total: 0, qris: 0, tunai: 0 }));
  list.forEach((t) => {
    const b = buckets.find((x) => x.key === keyOf(t.createdAt));
    if (!b) return; // transaksi di luar jam buka tidak digambar
    b.total += t.total;
    b[t.paymentMethod] += t.total;
  });
  return buckets;
}

// Bulatkan nilai maksimum ke angka "bagus" (1, 2, 5 x 10^n) supaya garis bantu rapi
function niceMax(v) {
  if (v <= 0) return 10000;
  const p = 10 ** Math.floor(Math.log10(v));
  const m = v / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}

// Gambar grafik garis sebagai SVG. width = lebar kotak grafik di layar supaya teks tidak ikut mengecil
function lineChart(buckets, key, title, width) {
  const W = Math.max(width, 260);
  const H = 200;
  const pad = { l: 46, r: 12, t: 12, b: 28 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;
  const max = niceMax(Math.max(...buckets.map((b) => b[key])));
  const x = (i) => pad.l + (buckets.length === 1 ? plotW / 2 : (i * plotW) / (buckets.length - 1));
  const y = (v) => pad.t + plotH - (v / max) * plotH;
  const step = Math.ceil(buckets.length / 7); // tampilkan maksimal ~7 label sumbu X

  let grid = "";
  for (let k = 0; k <= 4; k++) {
    const v = (max * k) / 4;
    grid += `<line class="grid" x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}"/>`;
    grid += `<text class="tick" x="${pad.l - 8}" y="${y(v) + 4}" text-anchor="end">${compact.format(v)}</text>`;
  }
  const labels = buckets.map((b, i) => (i % step === 0 ? `<text class="tick" x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(b.label)}</text>` : "")).join("");
  const points = buckets.map((b, i) => `${x(i)},${y(b[key])}`).join(" ");
  const dots = buckets.map((b, i) => `<circle cx="${x(i)}" cy="${y(b[key])}" r="3.5"><title>${esc(b.tip)}: ${formatRupiah(b[key])}</title></circle>`).join("");

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis ${title}">${grid}${labels}<polyline class="line" points="${points}"/>${dots}</svg>`;
}

// Gambar ulang ketiga grafik sesuai periode terpilih dan lebar kotaknya saat ini
function renderCharts() {
  const list = txInPeriod(period);
  const buckets = buildBuckets(period, list);
  [
    ["total", "Pemasukan"],
    ["qris", "QRIS"],
    ["tunai", "Tunai"],
  ].forEach(([key, title]) => {
    const box = $(`chart-${key}`);
    const total = buckets.reduce((s, b) => s + b[key], 0);
    $(`sum-${key}`).textContent = formatRupiah(total);
    box.innerHTML = total === 0 ? `<p class="chart-empty">Belum ada data.</p>` : lineChart(buckets, key, title, box.clientWidth || 320);
  });
}

// Satu baris transaksi: ikon metode bayar, nama menu, waktu, dan total
function txItem(t) {
  const isToday = startOfDay(t.createdAt).getTime() === startOfDay(new Date()).getTime();
  const day = isToday ? "Hari ini" : t.createdAt.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  const names = t.items.map((i) => (i.qty > 1 ? `${i.name} ×${i.qty}` : i.name)).join(", ");
  const icon = t.paymentMethod === "qris" ? "tx-qris" : "tx-cash";
  return `<li class="tx">
    <span class="tx-icon"><img src="../assets/icons/${icon}.svg" alt="" width="20" height="20" /></span>
    <div class="tx-body"><p class="tx-name">${esc(names)}</p><p class="muted">${day}, ${formatJam(t.createdAt)} · ${METHOD_LABEL[t.paymentMethod]}</p></div>
    <p class="tx-price">${formatRupiah(t.total)}</p>
  </li>`;
}

// Isi kartu ringkasan, bar QRIS vs Tunai, dan daftar transaksi, lalu gambar grafik
function render() {
  const list = txInPeriod(period);
  const qrisList = list.filter((t) => t.paymentMethod === "qris");
  const tunaiList = list.filter((t) => t.paymentMethod === "tunai");
  const total = sum(list);
  const qrisPct = list.length ? Math.round((qrisList.length / list.length) * 100) : 0;
  const tunaiPct = list.length ? 100 - qrisPct : 0;

  $("total-label").textContent = `Total dana masuk · ${PERIODS[period].label}`;
  $("total-value").textContent = formatRupiah(total);
  $("total-count").textContent = `${list.length} transaksi tercatat`;

  // Lebar bar dihitung dari persentase jumlah uang, bukan jumlah transaksi
  const qrisShare = total ? (sum(qrisList) / total) * 100 : 0;
  $("seg-qris").style.width = `${qrisShare}%`;
  $("seg-tunai").style.width = total ? `${100 - qrisShare}%` : "0";
  $("qris-amount").textContent = formatRupiah(sum(qrisList));
  $("qris-meta").textContent = `${qrisList.length} transaksi · ${qrisPct}%`;
  $("tunai-amount").textContent = formatRupiah(sum(tunaiList));
  $("tunai-meta").textContent = `${tunaiList.length} transaksi · ${tunaiPct}%`;

  $("tx-list").innerHTML = list.length ? list.slice(0, 6).map(txItem).join("") : `<li class="tx-empty">Belum ada transaksi.</li>`;
  renderCharts();
}

// Saat tombol periode diklik (delegasi ke wadahnya): ganti periode, tandai tombol aktif, hitung ulang
$("period").addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-period]");
  if (!btn) return;
  period = btn.dataset.period;
  $("period").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  render();
});

// Saat tombol Keluar diklik: hapus tanda login dan kembali ke halaman login
$("logout-btn").addEventListener("click", logout);

// Saat ukuran layar berubah: gambar ulang grafik supaya pas dengan lebar kotaknya
window.addEventListener("resize", renderCharts);

$("today").textContent = new Intl.DateTimeFormat("id-ID", { dateStyle: "full" }).format(new Date());

// Belum login -> dilempar ke halaman login, sudah -> tarik data transaksi Firestore dan tampilkan
async function init() {
  await requireLogin();
  render();
  try {
    allTx = await getTransactions();
    render();
  } catch (err) {
    console.error("Gagal memuat transaksi dari Firestore:", err);
    $("tx-list").innerHTML = `<li class="tx-empty">Gagal memuat data transaksi.</li>`;
  }
}

init();