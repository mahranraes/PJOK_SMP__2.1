# PJOK Guru SMP – Aplikasi Perangkat Ajar (oleh MHRN_KI) – Versi 2

Aplikasi web (PWA) satu file untuk guru PJOK SMP. Struktur: `www/` berisi aplikasi; `.github/workflows/` berisi deploy dan pembuat APK.

## 1. Pasang di GitHub Pages (paling cepat)
1. Buat repositori baru di github.com, unggah seluruh isi paket ini (termasuk folder `.github`).
2. Settings → Pages → Source: **GitHub Actions**.
3. Setiap push ke `main` akan men-deploy `www/`. Buka alamat `https://USERNAME.github.io/NAMA-REPO/`.
4. Di Chrome Android: menu ⋮ → **Tambahkan ke layar utama** (terpasang seperti aplikasi, bisa offline).

## 2. Buat file APK
Cara A (otomatis, Capacitor): tab **Actions** → **Build APK** → Run workflow. Setelah selesai, unduh `PJOK-Guru-SMP-apk` dari bagian Artifacts (APK debug, aktifkan "pasang dari sumber tidak dikenal" di HP). Alur ini belum diuji dari sisi saya; bila gagal, salin pesan error Actions untuk diperbaiki.
Cara B (tanpa kode): buka pwabuilder.com, masukkan alamat GitHub Pages, pilih Android.

## Catatan
- Data tersimpan di penyimpanan peramban/HP masing-masing (tidak ada server). Lakukan cadangan berkala bila perlu.
- Untuk APK rilis (Play Store) diperlukan penandatanganan kunci sendiri.

## Yang baru di Versi 2
- **Materi master di semua generator**: modul tambahan A–D dan modul inti (termasuk pencak silat dan gulat) kini ada di pilihan materi Modul Ajar, Prota/Prosem, LKPD, dan Jurnal. Daftar materi dikelompokkan per topik, tanpa kode kelas; kelas dan semester dipilih bebas. Untuk materi dari master, Modul Ajar menampilkan modul lengkap dari dokumen master.
- **Referensi Master** (menu baru): bab, rubrik, asesmen, keselamatan, dan lampiran dari dokumen master, dengan pencarian.
- Isi modul ajar dan dokumen kini rata kanan-kiri. Kelas sasaran pada modul master mengikuti kelas yang dipilih.
- **Visual & gambar di setiap modul ajar**: panel di pratinjau menyusun 4 prompt gambar (sampul, infografis, suasana belajar, poster keselamatan) sesuai materi dan gaya pilihan, untuk disalin ke alat AI gambar. Hasil gambar diunggah ke modul (maks. 8, dengan keterangan, urutan, dan jumlah per baris) dan ikut tercetak di bagian Visual Pendukung. Aplikasi tidak membuat gambar sendiri; gambar tidak disimpan permanen, jadi unduh PDF sebelum menutup aplikasi. Untuk topik sensitif dan P3K, prompt otomatis memakai simbol dan melarang gambar eksplisit atau menakutkan.
- **Tombol ← Beranda** di setiap menu; tombol Back perangkat juga kembali ke Beranda.
- **Pratinjau sebelum unduh**: pilih *pakai kop surat* atau tidak, dan *pakai tanda tangan Kepala Sekolah* atau tidak (bila tidak, hanya tanda tangan guru). Ada zoom ➖ ➕, 100%, dan Pas layar. Pilihan diingat untuk dokumen berikutnya. Untuk memperbaiki isi, tekan ← Kembali.
- **Tutup aplikasi**: aplikasi tidak berjalan sendiri dan tidak menutup sendiri; tombol ⏻ menutupnya (di APK keluar dari aplikasi; di peramban, jika tidak tertutup otomatis, tutup tab secara manual).

- **Skenario pembelajaran bervariasi**: 10 model (permainan, stasiun, kooperatif/turnamen mini, inkuiri, tutor sebaya, tantangan bertingkat, proyek mini, musim mini, pilih jalur, analisis gerak). Tiap pertemuan memakai skenario berbeda secara otomatis, atau dipilih sendiri; tombol "Acak ulang skenario" tersedia. Isi tiap skenario disesuaikan dengan topik (bola besar, bola kecil/raket, tradisional, atletik, senam, bela diri, kebugaran, kesehatan, gizi, P3K, luar ruang, inklusi) dan dengan tingkat kelas. Modul dari master juga mendapat skenario alternatif.
- **Materi Kasti** ditambahkan (kelas VII, VIII, IX) lengkap dengan rubrik dan contoh soal.
- **Edit manual** di semua pratinjau dokumen: ubah teks, tabel (tambah/hapus baris), daftar, dan format langsung, lalu unduh PDF/Excel. **Simpan draf** menyimpan hasil edit di menu **Dokumen Tersimpan** untuk dibuka dan diedit lagi.
- **Visual dan gambar** di pratinjau modul: prompt gambar siap salin untuk alat AI gambar (5 jenis, 5 gaya, bahasa Indonesia atau Inggris) dan unggah gambar ke dokumen dengan keterangan, pindah, ubah ukuran, dan hapus.
- Perbaikan: soal pilihan ganda sebelumnya tidak punya opsi C-D dan kunci jawaban; kini lengkap.

## Memperbarui dari Versi 1
Unggah ulang seluruh isi paket ke repositori yang sama (timpa file lama; file baru: `www/master-data.js`). Data lama di perangkat tetap aman. Bila tampilan lama masih muncul, tutup dan buka aplikasi sekali lagi.

## Ikon aplikasi (vektor olahraga)
Sumber vektor ada di `resources/icon.svg` dan `resources/icon-foreground.svg`. Semua ukuran PNG (Android + PWA) dibuat oleh `resources/make_icons.py` (butuh Pillow: `pip install pillow`, lalu `python3 resources/make_icons.py`). Workflow **Build APK** menyalin `resources/android-res/` ke proyek Android setelah `cap add android`, jadi ikon peluncur ikut terpasang di APK.

## Pustaka Olahraga (Beranda)
Ebook singkat kini 13 cabang: Sepak bola, Bola voli, Bola basket, Bulu tangkis, Atletik, Tenis meja, lalu **Kasti, Futsal, Sepak takraw, Senam lantai, Pencak silat, Renang, Kebugaran jasmani**. Untuk menambah ebook lagi, tambahkan entri di blok `Object.assign(EB, ...)`, `Object.assign(COV, ...)`, dan `FLD2` pada `www/index.html`.

## Versi 2.1 – Unduh dokumen diperbaiki
- **3 pilihan unduh, semua A4**: PDF, Word (.docx), Excel (.xlsx). Dibuat langsung di perangkat oleh `www/ekspor.js` (tanpa pustaka CDN, jalan offline). PDF otomatis dipotong per halaman A4 dengan nomor halaman; Word memakai margin 15 mm; Excel diatur kertas A4 muat satu lebar halaman.
- **Di APK**: file disimpan lewat plugin Filesystem lalu muncul jendela Bagikan/Simpan (pilih File, Drive, WhatsApp, WPS Office, dll). Bila Android mengizinkan, salinan juga tersimpan di `Dokumen/PJOK-Guru/`. Plugin `@capacitor/filesystem` dan `@capacitor/share` ditambahkan di `package.json`; jalankan ulang workflow **Build APK** agar ikut terpasang.
- **Dokumen Tersimpan** dikelompokkan per jenis (Modul Ajar, LKPD, Prota & Prosem, Soal & Rubrik, Presensi, Daftar Nilai, Jurnal, MGMP, Peran Tambahan, Ebook, Lainnya), ada kolom cari. Draf lama otomatis masuk kelompok sesuai judulnya.
