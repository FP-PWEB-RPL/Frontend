# AI-LOG

Catatan penggunaan AI selama hackathon UAS Pemrograman Web (Personal Money Management, persona mahasiswa kos).
Entri ditambahkan di akhir file, satu entri per tugas yang menghasilkan atau mengubah kode.
Kalau tidak memakai AI sama sekali, ganti isi file ini dengan "tidak memakai AI".

**Aturan untuk AI:** sebelum menulis entri pertama di sebuah chat/sesi baru, tanya dulu "Kamu siapa? (nama)". Pakai jawabannya untuk baris `Penulis` di semua entri berikutnya di chat yang sama, jangan tanya lagi. Chat baru = tanya lagi.

Format entri:

```md
## <nama fitur / tugas singkat>
- Prompt: “<ringkasan prompt yang dikirim>”
- Dipakai: <fungsi/bagian kode yang dipakai> di <file>
- Diubah: <apa yang diubah/diperbaiki dari hasil AI>
```

---

## Ringkasan tools & alur kerja

- **Tools AI:** bebas (tidak harus Claude Code), dicatat per entri di baris `Tools AI`
- **Alur utama:** (A) kirim link Figma → AI membuat/menyesuaikan UI; (B) revisi langsung pada kode yang sudah ada
- **Stack:** HTML, CSS, JavaScript (tanpa framework)
- **Aturan kami:** setiap kode dari AI dibaca dulu, dijalankan di browser, dan baru dicatat di sini setelah bisa dijelaskan sendiri

## Daftar entri

## Daftar entri

| No | Tugas | Alur | File utama | Tanggal |
|----|-------|------|------------|---------|
| 1 | UI_Menu-Homapage-Login | Figma / Revisi | | 25/11/2026 |
| 2 | Pemisahan `style.css` ke arsitektur CSS modular | Revisi | `css/base.css`, `css/components.css`, `css/layout.css`, `css/pages/*.css` | 30/11/2026 |

---

## Template entri

Salin salah satu template di bawah ke bagian **Entri**, isi, lalu hapus bagian yang tidak relevan.
Tiga baris pertama (Prompt, Dipakai, Diubah) tetap ada karena itu format wajib.

### Template A — Alur Figma

```md
## <nama fitur / tugas singkat>
- Penulis: <nama, ditanyakan ke user di awal chat>
- Tools AI: <nama tool + model>
- Tanggal: <DD/MM/YYYY>
- Alur: Figma
- Link Figma: <URL frame/section yang dikirim>
- Prompt: “<ringkasan prompt yang dikirim>”
- Dipakai: <fungsi/bagian kode yang dipakai> di <file>
- Diubah: <apa yang diubah/diperbaiki dari hasil AI>
- Hasil AI vs desain: <bagian yang sudah sesuai Figma / bagian yang meleset (warna, spacing, font, responsif)>
- Dibuat manual: <bagian yang tidak dari AI, mis. logika, validasi, localStorage>
- Pengujian: <dicek di browser apa, ukuran layar, skenario yang dicoba>
- Bisa dijelaskan: <ya/belum> — <satu kalimat cara kerja kode ini>
```

### Template B — Alur Revisi langsung

```md
## <nama fitur / tugas singkat>
- Penulis: <nama, ditanyakan ke user di awal chat>
- Tools AI: <nama tool + model>
- Tanggal: <DD/MM/YYYY>
- Alur: Revisi
- Kondisi sebelum: <masalah/bug/kekurangan yang ditemukan>
- Prompt: “<ringkasan prompt revisi yang dikirim>”
- Dipakai: <fungsi/bagian kode yang dipakai> di <file>
- Diubah: <apa yang diubah/diperbaiki dari hasil AI>
- Hasil: <perilaku setelah revisi, dibanding sebelumnya>
- Pengujian: <skenario yang dicoba, termasuk kasus tepi seperti input kosong atau nominal negatif>
- Bisa dijelaskan: <ya/belum> — <satu kalimat cara kerja perubahan ini>
```

AI-LOG AHMAD BALYA MALKAN

md
## Pemisahan style.css ke arsitektur CSS modular
- Penulis: Ahmad Balya Malkan
- Tools AI: Gemini
- Tanggal: 30/11/2026
- Alur: Revisi
- Kondisi sebelum: Seluruh aturan gaya tampilan Roengpi masih menyatu dalam satu file `style.css` dan sebagian menumpuk di `css/pages/index.css`, sementara `css/pages/menu.css` masih kosong dan halaman `404.html` belum memiliki file CSS halaman tersendiri.
- Prompt: “nah dari kode ini, kan langsung jadi 1. pisahin kode css nya berdasarkan file css di file css zip diatas”
- Dipakai: Seluruh aturan dari `style.css` dipisah ke `css/base.css` (token `:root` & reset elemen dasar), `css/components.css` (tombol, chip, form, kartu menu, skeleton, empty state, modal, toast, panel), `css/layout.css` (header publik, footer, header owner, page-head), serta CSS spesifik halaman di `css/pages/index.css`, `css/pages/menu.css`, `css/pages/login.css`, `css/pages/dashboard.css`, `css/pages/kasir.css`, `css/pages/menu-edit.css`, dan file baru `css/pages/404.css`.
- Diubah: Aturan `@media (prefers-reduced-motion: reduce)` untuk `.skeleton__bar` yang semula berada di baris paling bawah `style.css` dipindahkan ke `css/components.css` tepat setelah `@keyframes pulse` agar tetap berada satu konteks dengan komponen skeleton; `css/pages/home.css` dibiarkan kosong karena `index.html` memakai `css/pages/index.css`.
- Hasil: Kode CSS terbagi rapi berdasarkan cakupan (global → layout → komponen → halaman spesifik) tanpa duplikasi aturan antarhalaman.
- Pengujian: Belum dijalankan di browser; perlu menyesuaikan urutan `<link>` di `<head>` tiap file HTML (terutama `index.html`, `menu.html`, dan `404.html`) serta memastikan nama class pada markup `admin/*.html` sesuai dengan CSS hasil pemisahan.
- Bisa dijelaskan: belum — CSS dipisah berdasarkan tingkat cakupannya (`base.css` untuk variabel dan reset, `layout.css` untuk struktur header/footer, `components.css` untuk elemen UI berulang, dan `css/pages/*.css` untuk gaya khusus satu halaman) lalu dimuat berurutan di `<head>` dari umum ke khusus.
