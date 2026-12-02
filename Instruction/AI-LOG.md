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
<<<<<<< HEAD
- Kondisi sebelum: Seluruh aturan gaya tampilan Roengpi masih menyatu dalam satu file `style.css` dan sebagian menumpuk di `css/pages/index.css`, sementara `css/pages/menu.css` masih kosong dan halaman `404.html` belum memiliki file CSS halaman tersendiri.
- Prompt: “nah dari kode ini, kan langsung jadi 1. pisahin kode css nya berdasarkan file css di file css zip diatas”
- Dipakai: Seluruh aturan dari `style.css` dipisah ke `css/base.css` (token `:root` & reset elemen dasar), `css/components.css` (tombol, chip, form, kartu menu, skeleton, empty state, modal, toast, panel), `css/layout.css` (header publik, footer, header owner, page-head), serta CSS spesifik halaman di `css/pages/index.css`, `css/pages/menu.css`, `css/pages/login.css`, `css/pages/dashboard.css`, `css/pages/kasir.css`, `css/pages/menu-edit.css`, dan file baru `css/pages/404.css`.
- Diubah: Aturan `@media (prefers-reduced-motion: reduce)` untuk `.skeleton__bar` yang semula berada di baris paling bawah `style.css` dipindahkan ke `css/components.css` tepat setelah `@keyframes pulse` agar tetap berada satu konteks dengan komponen skeleton; `css/pages/home.css` dibiarkan kosong karena `index.html` memakai `css/pages/index.css`.
- Hasil: Kode CSS terbagi rapi berdasarkan cakupan (global → layout → komponen → halaman spesifik) tanpa duplikasi aturan antarhalaman.
- Pengujian: Belum dijalankan di browser; perlu menyesuaikan urutan `<link>` di `<head>` tiap file HTML (terutama `index.html`, `menu.html`, dan `404.html`) serta memastikan nama class pada markup `admin/*.html` sesuai dengan CSS hasil pemisahan.
- Bisa dijelaskan: belum — CSS dipisah berdasarkan tingkat cakupannya (`base.css` untuk variabel dan reset, `layout.css` untuk struktur header/footer, `components.css` untuk elemen UI berulang, dan `css/pages/*.css` untuk gaya khusus satu halaman) lalu dimuat berurutan di `<head>` dari umum ke khusus.
=======
- Kondisi sebelum: README.md masih kosong (hanya dibuat saat membuat struktur folder)
- Prompt: “Buatkan README untuk repo GitHub, isi dengan scope, struktur, dan perkiraan output.”
- Dipakai: seluruh isi README.md, disusun dari Instruction/PLAN.md (halaman, struktur folder, kontrak data, aturan akses)
- Diubah: belum ada
- Hasil: README berisi tujuan dan scope, tabel halaman, struktur folder, perkiraan hasil tiap halaman, kontrak data Firestore, cara menjalankan, dan tim
- Pengujian: belum ada (hanya teks, tidak dijalankan); isi dicocokkan dengan PLAN.md, tabel tim masih usulan dari PLAN §12
- Bisa dijelaskan: belum — perlu dibaca dan dikonfirmasi Afrel

## Halaman login (tampilan + checker form)
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 24/11/2026
- Alur: Figma
- Link Figma: https://www.figma.com/design/0HfeQPB6oNGQpqyynybN47/FP-web?node-id=50-5
- Prompt: “Buatkan login page dari desain Figma ini. Backend belum ada, jadi checker cukup memastikan form terisi. Beri komentar di setiap baris JS yang jadi checker atau event listener.”
- Dipakai: admin/login.html, css/base.css, css/components.css, css/pages/login.css, js/pages/login.js; aset login-bg.png, logo.svg, arrow-left.svg, eye.svg, eye-off.svg dari Figma
- Diubah: belum ada
- Hasil AI vs desain: warna, font (Fraunces + Hanken Grotesk), ukuran, dan susunan diambil dari data Figma; belum dibandingkan visual dengan screenshot. Desain hanya ada versi desktop, jadi versi HP (panel gambar disembunyikan di bawah 1024 px) dibuat sendiri oleh AI. Kotak "Akun demo prototipe" dan pesan "Kata sandi minimal 6 karakter." sengaja tidak dibuat
- Dibuat manual: belum ada
- Pengujian: belum dijalankan di browser
- Bisa dijelaskan: belum — submit dicegat, email dan kata sandi dicek tidak kosong, error tampil di bawah input, kalau lolos pindah ke kasir.html

## Dashboard, guard login sementara, grafik garis
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 24/11/2026
- Alur: Figma
- Link Figma: https://www.figma.com/design/0HfeQPB6oNGQpqyynybN47/FP-web?node-id=50-3
- Prompt: “Buatkan checker login (belum login diarahkan ke login), dashboard dari desain Figma ini, /admin diarahkan ke dashboard, dan tambah 3 grafik (Pemasukan, QRIS, Tunai) dengan periode hari ini, mingguan, bulanan.” Revisi lanjutan: “Perjelas warna garis grafik dan tambah periode tahunan.”
- Dipakai: admin/dashboard.html, admin/index.html, css/layout.css, css/pages/dashboard.css, js/pages/dashboard.js, js/auth-guard.js, js/utils/format.js, js/data/dummy-transactions.js; perubahan kecil di css/base.css dan js/pages/login.js; ikon dari Figma di assets/icons
- Diubah: belum ada
- Hasil AI vs desain: header, kartu total, QRIS vs Tunai, transaksi terbaru, dan pintasan mengikuti data Figma, belum dibandingkan visual dengan screenshot. Filter "Semua" diganti Hari ini / Mingguan / Bulanan / Tahunan (12 bulan, per bulan), warna garis Tunai digelapkan jadi #a87f1e supaya terlihat, dan tiga grafik garis tidak ada di Figma (ditambah atas permintaan). Versi HP dibuat AI sendiri karena desain hanya desktop
- Dibuat manual: belum ada
- Pengujian: sintaks dashboard.js dan data dummy dicek lewat Node; belum dijalankan di browser
- Bisa dijelaskan: belum — guard cek flag sessionStorage, dashboard memfilter data dummy per periode, mengelompokkannya per jam atau per hari, lalu menggambar tiap grafik sebagai SVG polyline

## Revisi: /admin ke login dan halaman login luber
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 24/11/2026
- Alur: Revisi
- Kondisi sebelum: /admin selalu diarahkan ke dashboard (baru lanjut ke login lewat guard); halaman login lebih tinggi dari layar karena foto latar 1000x1500 menentukan tinggi panel kiri, sehingga muncul scroll dan form terdorong ke bawah (dari screenshot)
- Prompt: “Kalau buka /admin belum login arahkan ke login dulu, dan buat tampilan login pas di layar, jangan luber.”
- Dipakai: admin/index.html (cek isLoggedIn lalu location.replace), css/pages/login.css (foto dibuat position absolute, min-height 100dvh)
- Diubah: belum ada
- Hasil: /admin langsung ke login kalau belum login, ke dashboard kalau sudah; tinggi login mengikuti layar tanpa scroll karena foto tidak lagi memengaruhi tinggi
- Pengujian: belum dijalankan di browser
- Bisa dijelaskan: belum — index.html memanggil isLoggedIn() lalu memilih tujuan; foto di-absolute-kan supaya tinggi baris grid hanya ditentukan panel form

## Halaman kasir (menu, keranjang, metode bayar, dialog tersimpan)
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 27/11/2026
- Alur: Figma
- Link Figma: https://www.figma.com/design/0HfeQPB6oNGQpqyynybN47/FP-web?node-id=58-2
- Prompt: “Buatkan halaman kasir dari desain Figma ini (section Kasir: keranjang kosong, keranjang berisi, dialog Transaksi tersimpan).” Jawaban untuk pertanyaan AI: (1) daftar menu memakai `MENUS` di js/data/dummy-transactions.js, bukan 12 menu Figma, jadi harga mengikuti data dummy dashboard; (2) tombol Simpan Transaksi hanya menampilkan dialog, transaksi belum disimpan ke mana pun; (3) kategori chip: Kopi = Kopi Susu Roengpi, Es Kopi Gula Aren, Cafe Latte, Cappuccino, Es Americano; Non-Kopi = Es Teh Susu (Es Cokelat tidak ada di data dummy); Roti & Kue = Croissant Mentega, Roti Panggang Mentega (Roti Cokelat dan Pastry Pilihan tidak ada di data dummy).
- Dipakai: admin/kasir.html, css/pages/kasir.css, js/pages/kasir.js; `export` ditambahkan pada `MENUS` di js/data/dummy-transactions.js; ikon dari Figma di assets/icons (kasir-plus, kasir-plus-sm, kasir-minus, kasir-cart-empty, kasir-pay-qris, kasir-pay-cash, kasir-pay-check, kasir-success); header memakai ulang css/layout.css dan auth-guard.js
- Diubah: ikon QRIS dan Tunai di metode bayar tidak muncul (dari screenshot Afrel) karena path `url()` di variabel CSS dibaca dari css/pages, bukan dari HTML; path ditaruh langsung di kasir.css lewat kelas `pay-icon--qris` dan `pay-icon--tunai`
- Hasil AI vs desain: header, judul, chip kategori, kartu menu, panel Pesanan (keranjang kosong, total, metode bayar, tombol simpan), dan dialog mengikuti data Figma, belum dibandingkan visual dengan screenshot. Menu di Figma ada 12 dan harganya beda, di kode hanya 8 menu dummy. Versi HP dibuat AI sendiri (satu kolom, panel Pesanan di bawah menu) karena desain hanya desktop. Garis pemisah antar item keranjang, scroll daftar keranjang, pesan error "Pilih metode bayar dulu.", dan tombol Kosongkan yang hanya muncul saat keranjang berisi tidak ada di Figma atau diambil dari state-nya, jadi ditambah AI
- Dibuat manual: belum ada
- Pengujian: sintaks kasir.js dicek lewat Node; dibuka Afrel di browser, keranjang dan pilihan QRIS tampil benar tapi ikon metode bayar hilang, sudah diperbaiki dan perlu dicek ulang
- Bisa dijelaskan: belum — keranjang disimpan sebagai objek menuId → jumlah, setiap perubahan menggambar ulang daftar menu dan panel pesanan; Simpan mengecek keranjang dan metode bayar lalu membuka dialog dan mengosongkan pesanan

## Ngurusin conflict
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 27/11/2026
- Alur: Revisi
- Kondisi sebelum: `git pull` konflik di js/pages/dashboard.js dan js/pages/login.js; beranda dan 404 hasil merge memanggil file yang tidak ada (css/style.css, js/store.js, js/ui.js, js/pages/beranda.js) sehingga halaman rusak
- Prompt: “Fix conflict ini. Logic dan variabel commit temanku disamakan dengan punyaku supaya tidak crash.”
- Dipakai: js/pages/dashboard.js dan js/pages/login.js memakai versi sendiri; beranda dan 404 disambungkan ke css/pages/index.css dan js/pages/homepage.js (jadi ES module); js/config.js jadi export; js/public-layout.js dan js/utils/icons.js baru untuk header, footer, dan ikon; `category` ditambahkan di MENUS (js/data/dummy-transactions.js) dan dipakai kasir.js; gaya 404 ditambah di css/pages/index.css; dashboard.html di root dihapus karena kembar admin/dashboard.html
- Diubah: DEMO_ACCOUNT di js/config.js dibuang karena login sendiri tidak mengecek akun
- Hasil: file yang dipanggil index.html dan 404.html semua ada; "Yang sering dipesan" dihitung dari data dummy (top 3 terjual)
- Pengujian: sintaks semua file JS dicek lewat Node dan perhitungan top 3 dicoba; belum dijalankan di browser
- Bisa dijelaskan: belum — homepage.js mengisi teks toko dari SHOP, menghitung jumlah terjual per menu dari data dummy, lalu menampilkan 3 teratas

## Halaman edit menu (tambah, ubah, hapus)
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 27/11/2026
- Alur: Figma
- Link Figma: https://www.figma.com/design/0HfeQPB6oNGQpqyynybN47/FP-web?node-id=61-3
- Prompt: “Buatkan halaman edit menu dari desain Figma ini (daftar menu, dialog Tambah menu, dialog Hapus menu?).”
- Dipakai: admin/menu-edit.html, css/pages/menu-edit.css, js/pages/menu-edit.js, js/data/menu-store.js (baru, menyimpan daftar menu di localStorage); kasir.js dan homepage.js sekarang membaca menu dari menu-store.js; css `.chips` dipindah dari kasir.css ke components.css; ikon dari Figma di assets/icons (menu-add, menu-edit, menu-delete, menu-close)
- Diubah: belum ada
- Hasil AI vs desain: header, judul, chip kategori, kartu menu (kategori, nama, harga, Edit, Hapus), dialog Tambah menu, dan dialog Hapus mengikuti data Figma, belum dibandingkan visual dengan screenshot. Daftar awal 8 menu dummy (Figma 11 menu), jadi subjudul "8 menu" dan angkanya ikut berubah saat menu ditambah/dihapus. Tombol Edit memakai dialog yang sama dengan Tambah (judul "Ubah menu"), karena Figma hanya punya dialog Tambah. Aturan form (nama 2–40 karakter dan tidak boleh kembar, harga bilangan bulat minimal Rp 1.000) dan versi HP (kartu 1–4 kolom) dibuat AI sendiri, tidak ada di Figma
- Dibuat manual: belum ada
- Pengujian: sintaks semua file JS dicek lewat Node; menu-store dicoba dengan localStorage tiruan (awal 8 menu, simpan jadi 9, data rusak kembali ke 8); belum dijalankan di browser
- Bisa dijelaskan: belum — halaman membaca daftar menu dari menu-store, menggambar kartu per kategori; Simpan memvalidasi form lalu menambah atau mengubah menu dan menyimpannya; Hapus meminta konfirmasi dulu, lalu Kasir dan Beranda membaca daftar yang sama

## Sembunyikan login owner + proteksi bot di halaman login
- Penulis: Afrel Z.M.
- Tools AI: Claude Code (Sonnet 5.5)
- Tanggal: 27/11/2026
- Alur: Revisi
- Kondisi sebelum: link "Login Owner" tampil di footer semua halaman publik; form login tidak punya proteksi bot. Situs rencananya dijadikan PWA di HP, jadi shortcut keyboard tidak bisa dipakai
- Prompt: “Cara menyembunyikan login page admin yang bagus? Niatnya dijadikan PWA mobile. Tambahkan juga proteksi bot.”
- Dipakai: js/public-layout.js (link login dihapus, diganti ketuk tulisan © 5x dalam 1,5 detik untuk ke admin/login.html); admin/login.html (kolom honeypot tersembunyi); js/pages/login.js (cek honeypot, cek waktu isi minimal 1 detik, kunci 60 detik setelah 5x gagal lewat localStorage, kunci dihapus saat berhasil)
- Diubah: belum ada
- Hasil: tidak ada link login yang terlihat di halaman publik; login hanya bisa dibuka lewat ketukan rahasia atau mengetik URL. Form menolak submit yang mengisi honeypot, terlalu cepat, atau setelah 5 kali ditolak. Kelas CSS .footer__login di css/pages/index.css sekarang tidak terpakai (belum dihapus)
- Pengujian: sintaks login.js dan public-layout.js dicek lewat Node; belum dijalankan di browser
- Bisa dijelaskan: belum — footer menghitung ketukan di tulisan © lalu pindah ke login; login.js menolak submit mencurigakan dan menyimpan jumlah gagal + waktu kunci di localStorage. Semua ini sisi klien dan bisa dilewati lewat devtools, jadi proteksi sungguhan menunggu Firebase App Check / Auth
>>>>>>> 69755ee61ef4825e7fd2248f5c34489802e533a4
