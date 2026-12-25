# FAVÉRA — Marketplace Preloved Pekanbaru

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** A. Business & Enterprise Digitalization

**Tim:** [FAVERA PRELOVED]

**Perguruan Tinggi:** Universitas Islam Negeri Sultan Syarif Kasim Riau

**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek

Transaksi barang *preloved* secara lokal di Pekanbaru kerap menghadapi kendala keamanan dan privasi, seperti rawannya penipuan, bukti pembayaran yang mudah diakses pihak yang tidak berkepentingan, serta pencatatan transaksi dan komisi yang belum terstruktur. **FAVÉRA** hadir sebagai aplikasi web *marketplace preloved* berbasis lokal untuk membantu pembeli, penjual, dan pengelola platform bertransaksi dengan lebih aman, rapi, dan transparan.

Target pengguna aplikasi ini adalah masyarakat dan mahasiswa di wilayah Pekanbaru yang ingin menjual atau membeli barang *preloved* berkualitas (fashion, sepatu, elektronik, dan perlengkapan rumah tangga). Solusi yang dibangun mencakup katalog terfilter berdasarkan kategori dan kecamatan, alur *checkout* dengan bukti pembayaran **privat** (hanya dapat dilihat oleh pembeli dan penjual terkait), mekanisme laporan sengketa serta pemblokiran akun oleh Administrator, dan perhitungan komisi platform secara otomatis.

## 2. Kategori Studi Kasus

Pilih **satu** kategori yang sesuai:

- **A. Business & Enterprise Digitalization:** digitalisasi proses bisnis, produk, transaksi, dan persediaan.
- **B. Organizational Management & Governance:** pengajuan layanan, persetujuan, dan pemantauan administrasi organisasi.
- **C. Collaborative Digital Enterprise Platform:** manajemen proyek, kolaborasi, pembagian tugas, dan ringkasan aktivitas.

**Kategori terpilih:** **A. Business & Enterprise Digitalization** — karena FAVÉRA mendigitalisasi keseluruhan proses bisnis *marketplace preloved*, mulai dari manajemen persediaan/stok barang (CRUD), katalog dan pencarian produk, alur transaksi dan verifikasi pembayaran, hingga pencatatan pendapatan bersih penjual serta komisi platform secara otomatis.

## 3. Fitur Utama

| No. | Fitur | Peran pengguna | Keterangan |
| --- | --- | --- | --- |
| 1 | Navigasi ke fitur utama | Semua peran | Sidebar dan topbar responsif yang menyesuaikan peran pengguna (Pengunjung, Pembeli, Penjual, dan Administrator). |
| 2 | Pencarian atau penyaringan data | Pengunjung, Pembeli | Pencarian barang berdasarkan nama/kategori serta filter kategori dan 8 kecamatan di Pekanbaru. |
| 3 | CRUD Barang & Manajemen Stok | Penjual, Administrator | Tambah, edit, dan hapus data barang beserta unggah foto produk, kondisi, harga, lokasi, dan stok otomatis berkurang saat *checkout*. |
| 4 | Keranjang, Checkout & Bukti Bayar Privat | Pembeli, Penjual | Pemilihan metode pembayaran (QRIS, Transfer Bank, COD), unggah bukti bayar privat yang hanya bisa dilihat Pembeli & Penjual terkait, serta verifikasi setujui/tolak oleh Penjual. |
| 5 | Pengawasan Anti-Fraud, Sengketa & Komisi | Administrator | Dasbor statistik GMV dan komisi platform (dapat diatur persentasenya), peninjauan bukti hanya saat ada laporan sengketa, serta fitur blokir/aktifkan akun pengguna. |
| 6 | Favorit, Notifikasi & Integrasi WhatsApp | Pembeli, Penjual | Menyimpan produk favorit, notifikasi status pesanan secara *in-app*, dan tombol langsung menghubungi penjual via WhatsApp. |

## 4. Teknologi yang Digunakan

- **Teknologi frontend:** HTML5, CSS3 (desain responsif dengan *CSS custom properties*, *flexbox*, dan *grid*), serta Vanilla JavaScript (ES6+) tanpa *framework* tambahan.
- **Sumber data:** Data simulasi berbasis sisi klien menggunakan **`localStorage`** (`favera_competition_db_v5`) yang menyimpan akun, kategori, produk, keranjang, favorit, pesanan, dan notifikasi secara persisten di *browser*, lengkap dengan fitur **Reset Data Demo**.
- **Hosting:** GitHub Pages.

## 5. Alur Pengguna

1. **Pengunjung:** Membuka halaman Beranda, menjelajahi katalog, menggunakan pencarian/filter kategori dan kecamatan, serta melihat detail barang dan kontak WhatsApp penjual.
2. **Pembeli:** Masuk ke akun → menambah barang ke keranjang → mengisi lokasi *meetup* dan metode bayar saat *checkout* → mengunggah bukti pembayaran di menu **Pesanan Saya** → menunggu verifikasi penjual → mengonfirmasi barang diterima atau menekan **Laporkan Masalah** jika terjadi sengketa.
3. **Penjual:** Masuk ke akun → mengelola produk di menu **Kelola Barang Saya** (CRUD) → membuka **Pesanan Masuk** → memeriksa bukti pembayaran privat pembeli → menyetujui atau menolak bukti → memantau rincian potongan komisi dan pendapatan bersih.
4. **Administrator:** Masuk ke panel Admin → memantau grafik distribusi produk, GMV, dan total komisi di **Dasbor & Komisi** → mengatur persentase komisi platform → memantau transaksi dan meninjau bukti sengketa di menu **Transaksi** → memblokir atau mengaktifkan akun di menu **Kelola & Awasi Akun**.

## 6. Menjalankan Karya

### Akses Online (Direkomendasikan)
Buka langsung tautan website yang sudah di-deploy:
`https://tifaaaa-0204.github.io/favera-preloved/`

### Menjalankan Secara Lokal
Proyek ini tidak memerlukan instalasi *package*, server backend, maupun basis data eksternal.
1. *Clone* atau unduh repositori ini.
2. Buka berkas `index.html` langsung di *browser* modern (Chrome, Edge, Firefox, atau Safari), atau jalankan menggunakan ekstensi **Live Server** di Visual Studio Code.

## 7. Pengujian Fungsional

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- |
| Buka menu utama | Halaman tujuan tampil | Seluruh menu sidebar dan topbar memuat halaman terkait tanpa *error* | Lulus |
| Coba fitur utama | Hasil sesuai tugas pengguna | Filter, CRUD barang, keranjang, *checkout*, unggah & verifikasi bukti privat, serta komisi admin berjalan sesuai alur | Lulus |
| Navigasi papan ketik | Fokus dapat diikuti | Input, tombol, dan tautan dapat diakses menggunakan tombol `Tab` dan `Enter` | Lulus |
| Tampilan mobile | Antarmuka responsif | Tata letak *grid*, *sidebar*, dan *topbar* menyesuaikan secara otomatis pada layar di bawah `960px` | Lulus |

## 8. Tautan Karya

- **Website yang sudah di-deploy:** https://tifaaaa-0204.github.io/favera-preloved/
- **Repository source code:** https://github.com/tifaaaa-0204/favera-preloved
- **Video demo (maksimal 3 menit):** [Tempel link YouTube / Google Drive di sini]
- **Dokumen ringkasan PDF (3 sampai 5 halaman):** [Tautan atau nama file PDF di folder docs/]

Pastikan seluruh tautan dapat diakses oleh dewan juri selama penjurian.

## 9. Akun Demonstrasi untuk Juri

Jika aplikasi memerlukan login, sediakan akun demonstrasi. **Kirimkan kredensial melalui kanal pengumpulan resmi atau jalur privat panitia, bukan di README publik.**

Akun demonstrasi untuk peran **Pembeli**, **Penjual**, dan **Administrator** telah disediakan dan dikirimkan melalui formulir pengumpulan resmi AXIS 2026.

## 10. Tim Pengembang

- [Nurhatifah]
- [Fatmafanesa]

## 11. Lisensi dan Atribusi

- **Kode sumber aplikasi FAVÉRA:** Dibuat khusus untuk kompetisi AXIS 2026 (GALAKSI 2026).
- **Tipografi:** Google Fonts (*Cormorant Garamond* dan *Plus Jakarta Sans*).
- **Ikon:** Ikon SVG *inline* kustom bergaya garis (*outline*).
- **Aset gambar produk:** Dokumentasi dan ilustrasi contoh barang *preloved* untuk keperluan demonstrasi katalog.

---

**AXIS 2026**  
*Where Innovation Meets Web Technology.*
