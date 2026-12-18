# BayarKita

**Aplikasi Web Pembayaran Tagihan Multi-Layanan & Pengisian Pulsa**

Project UAS Pemrograman Web 2 · Frontend Development (View Layer)

| Identitas | Keterangan |
| --- | --- |
| Nama | Muhamad ROpik |
| NIM | 231011403029 |
| Kelas | 07TPLE016 |
| Fokus | Desktop untuk NIM ganjil, responsif untuk tablet dan ponsel |

BayarKita adalah aplikasi simulasi pembayaran berbasis HTML5, CSS3, dan JavaScript ES6+. Aplikasi berjalan di peramban. Seluruh data pelanggan, tagihan, saldo, kode, alamat gerai, dan transaksi bersifat simulasi. **Jangan melakukan transfer uang atau menggunakan data pelanggan asli.**

## Cara menjalankan

1. Ekstrak ZIP ke satu folder. Pertahankan susunan folder `assets`, `css`, dan `js` di sebelah `index.html`.
2. Buka `index.html` di Chrome, Edge, atau Firefox versi modern. Aktifkan JavaScript dan penyimpanan situs.
3. Pilih layanan di Beranda. Klik salah satu contoh nomor di bawah kolom isian, lalu cek tagihan.
4. Periksa rincian dan klik **Lanjutkan Pembayaran**. Pilih metode, lalu **Bayar Sekarang** untuk mengakhiri simulasi.
5. Klik **Cetak Struk** untuk mencetak atau memilih Simpan sebagai PDF pada dialog cetak. Klik satu transaksi di Riwayat untuk membuka struk lagi.

Tidak perlu memasang paket, menjalankan server, mengatur database, atau terhubung ke internet. Fitur salin kode otomatis bergantung pada izin clipboard peramban. Kode juga bisa disalin secara manual.

## Fitur

- **Beranda** menampilkan saldo awal Rp2.450.000, tombol sembunyikan saldo, isi saldo, tiga promo cashback, pintasan, serta lima transaksi terbaru.
- **Bayar Tagihan** mencakup listrik PLN, air PDAM, internet, seminar, BPJS Kesehatan, dan TV kabel. Rincian mencakup pelanggan, alamat atau layanan, periode, jatuh tempo, tagihan pokok, denda, total dan status.
- **Biaya Kuliah** menyediakan pencarian dengan NIM serta kode tagihan. Setiap NIM memiliki enam cicilan. Pilih beberapa cicilan atau seluruh cicilan yang belum lunas. Total berubah otomatis. Kode cicilan di tabel dapat dicari melalui tab Kode Tagihan.
- **Pulsa & Data** mengenali provider dari empat digit awal. Tersedia enam provider, lima nominal pulsa, dan enam paket data. Harga pulsa termasuk biaya simulasi Rp1.000. Pratinjau memuat nomor, provider, produk dan harga.
- **Riwayat** menampilkan total pengeluaran berdasarkan transaksi yang tercatat, filter layanan, pencarian nomor, ID, nama layanan atau metode, cetak ulang struk, serta hapus semua dengan konfirmasi.
- **Pendukung** meliputi mode terang dan gelap, profil mahasiswa, notifikasi, pusat bantuan, validasi saat mengetik dan mengirim form, indikator proses, dialog konfirmasi, serta notifikasi sukses dan kesalahan.
- **Aksesibilitas** mencakup navigasi keyboard dengan Tab dan Enter, label formulir, area pesan ARIA, indikator fokus, tautan lewati navigasi, dukungan pengurangan gerak dan dialog yang dapat ditutup dengan Escape sebelum pemrosesan.

## Data uji

| Layanan | Nomor atau kode contoh |
| --- | --- |
| PLN | `123456789012` (denda Rp5.000), `521001234567`, `521009876543`, `1234567890`, `987654321012` (lunas) |
| PDAM | `12345678`, `1234567890`, `87654321` |
| Internet | `123456789012`, `1234567890`, `9876543210` |
| Seminar | `WEB20261`, `EVENT123`, `SEMINAR01` |
| BPJS Kesehatan | `112233445566` |
| TV Kabel | `12344321` |
| NIM | `231011403029`, `231011403030`, `231011403031` |
| Kode UTS dan UAS semester 20252 | `986248962486438` (belum lunas), `986248962486439` (lunas) |
| Telkomsel dan XL Axiata | `081234567890`, `081712345678` |
| Indosat Ooredoo dan Tri | `085612345678`, `089612345678` |
| Smartfren dan AXIS | `088112345678`, `083812345678` |

ID pelanggan harus berisi 8–12 digit. Referensi seminar menerima 8–12 karakter alfanumerik. NIM berisi 12 digit, kode tagihan kuliah berisi 15 digit. Nomor HP wajib dimulai dengan `08` dan berisi 10–13 digit termasuk angka nol pertama.

## Metode dan saldo

| Metode | Simulasi |
| --- | --- |
| Virtual Account | Pilih BCA, BNI, atau Mandiri. Aplikasi membuat VA 16 digit dan menampilkan instruksi transfer. |
| QRIS | QR lokal berisi teks simulasi dan nominal, berlaku 5 menit. Buat QR baru jika kedaluwarsa. |
| Teller / Kasir | Aplikasi membuat kode dan menunjukkan dua alamat gerai fiktif. |
| Saldo BayarKita | Saldo berkurang sesuai total jika mencukupi. Isi saldo dapat dilakukan melalui tiga metode di atas. |

Tiga metode eksternal tidak mengurangi saldo BayarKita. Cashback masuk otomatis pada transaksi baru pertama per layanan untuk PLN, pulsa, dan paket data sesuai batas di banner. Lima transaksi awal hanya contoh riwayat dan tidak menghabiskan promo. Semua pembayaran diselesaikan secara lokal dengan tombol **Bayar Sekarang**.

## Simulasi presentasi dan hasil yang diharapkan

1. Buka Biaya Kuliah, masukkan `000000000000`, dan cek. Pesan NIM tidak terdaftar muncul.
2. Gunakan `231011403029`. Cicilan 1 dan 2 sudah lunas. Pilih cicilan 3 dan 4. Totalnya Rp900.000.
3. Klik Bayar Cicilan lalu Bayar Sekarang sebelum memilih metode. Aplikasi meminta metode pembayaran. Pilih QRIS dan konfirmasi. Dua cicilan masuk ke satu struk.
4. Muat ulang halaman. Cari NIM yang sama atau kode `786248962486438`. Cicilan yang dibayar sudah lunas dan tidak dapat dibayar ulang.
5. Coba nomor HP `07123` lalu `081234567890`. Nomor kedua dikenali sebagai Telkomsel. Pilih produk, tinjau harga, dan selesaikan pembayaran.
6. Filter Riwayat menurut layanan, buka struk, dan cetak. Penghapusan riwayat memerlukan konfirmasi dan menghapus semua struk tanpa mengubah saldo, status lunas, atau promo yang telah dipakai.

## Penyimpanan dan struktur

Data tersimpan dengan kunci `bayarkita-v1` pada `localStorage` di peramban yang dipakai. Peramban dapat membedakan penyimpanan untuk lokasi file atau alamat situs yang berbeda. Bila penyimpanan dinonaktifkan, data hanya tersedia selama sesi berjalan. Untuk pengujian dari awal, gunakan jendela privat baru atau hapus hanya kunci `bayarkita-v1` melalui alat pengembang peramban. Langkah tersebut menghapus data simulasi beserta status lunas dan mengembalikan data awal.

| Berkas | Tanggung jawab |
| --- | --- |
| `index.html` | Struktur semantik, navigasi, dialog dan area notifikasi |
| `css/style.css` | Tata letak Grid dan Flexbox, tema, breakpoint dan gaya cetak |
| `js/data.js` | Data simulasi, jadwal cicilan, provider, produk, promo |
| `js/utils.js` | Penyimpanan, format nilai, notifikasi, komponen bersama |
| `js/icons.js` | Ikon navigasi dan ilustrasi layanan |
| `js/views.js` | Tampilan dinamis untuk lima halaman |
| `js/app.js` | Navigasi SPA, validasi, peristiwa, pencarian dan pemilihan cicilan |
| `js/payment.js` | Metode, konfirmasi, waktu QR, pencatatan pembayaran dan struk |
| `js/qrcode.js` | Pembuatan QR lokal |
| `assets/` | Logo, ilustrasi, font dan lisensi |
| `docs/` | Screenshot, teks tutorial dan informasi presentasi |

## Dokumentasi visual

### Desktop

![Beranda BayarKita pada desktop](docs/desktop.png)

### Ponsel

<img src="docs/mobile.png" alt="Beranda pada ponsel dengan navigasi bawah" width="360">

### Cicilan dan QRIS

![Pilihan dua cicilan dengan total otomatis](docs/spp.png)

![Pratinjau dan QRIS simulasi](docs/qris.png)

### Video tutorial

[Video tutorial 2 menit 32 detik](Tutorial-BayarKita.mp4) disertakan dalam paket proyek. Lihat [daftar waktu dan catatan presentasi](docs/Presentasi.md). Petunjuk bahasa Indonesia muncul di dalam video. Teks terpisah tersedia dalam [format SRT](docs/Tutorial.srt).

## Kredit

- [Plus Jakarta Sans](https://github.com/tokotype/PlusJakartaSans) melalui Fontsource, SIL Open Font License. Lihat `assets/font-license.txt`.
- [Lucide](https://lucide.dev/), lisensi di `assets/lucide-license.txt`.
- [QR Code Generator](https://github.com/kazuhikoarase/qrcode-generator) oleh Kazuhiko Arase, lisensi MIT.
- Ikon tangan [Twemoji](https://github.com/twitter/twemoji) oleh Twitter dan kontributor, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Ilustrasi dompet promo dibuat dengan bantuan AI. Nama provider dan bank dipakai untuk contoh pembelajaran.
