# Cardtell Orders Dashboard

**Berapa total penjualanmu di Cardtell? Berapa nilai transaksi yang masih berjalan?**

Pilih **Penjual (Toko)** untuk melihat jumlah pesanan dan nilai rupiah di kategori **Selesai** dan **Pesanan Berjalan**. Ekstensi Chrome gratis ini juga menandai pesanan yang perlu kamu tanggapi langsung di [Cardtell](https://cardtell.id).

![Dasbor penjual dengan ringkasan nilai penjualan, transaksi berjalan, dan daftar pesanan](docs/dashboard.png)

*Contoh tampilan yang disunting untuk menyamarkan nama pembeli dan nomor pesanan.*

| Ringkasan penjual | Jumlah pesanan | Nilai total |
| --- | ---: | ---: |
| Selesai | 62 | Rp26.143.200 |
| Berjalan | 8 | Rp4.471.100 |

**Selesai** menjumlahkan nilai pesanan berstatus `complete` atau `resolved`. Angka ini menunjukkan nilai penjualan kotor, bukan laba bersih. **Berjalan** mencakup penawaran, deal, pesanan yang dikirim, dan pesanan yang sudah tiba. Nilainya masih bisa berubah.

Ringkasan mengikuti peran yang dipilih dan hanya mencakup data yang dikembalikan Cardtell. Riwayatnya mungkin tidak lengkap. Pencarian dan tab status menyaring tabel tanpa mengubah angka ringkasan.

## Fitur

- Pilih **Perlu Aksi / Belum Dibaca** untuk menemukan pesanan yang menunggu balasan atau punya pesan baru.
- Beralih antara penjual, pembeli, dan semua peran. Cari berdasarkan nama, nomor pesanan, status, atau jenis aktivitas terakhir.
- Periksa gambar kartu, kondisi, jumlah, selisih harga nego, dan waktu tersisa sebelum pesanan kedaluwarsa.
- Ekspor hasil yang sudah disaring ke CSV untuk pembukuan.
- Data diperbarui setiap dua menit. Klik **Muat Ulang** untuk mengecek lebih cepat atau **EN / ID** untuk mengganti bahasa.

## Cara memasang di Chrome

1. [Unduh ZIP](https://github.com/iangumi/ct-orders-dashboard/archive/refs/heads/main.zip) dan ekstrak ke folder yang akan kamu simpan.
2. Buka `chrome://extensions` dan aktifkan **Developer mode**.
3. Klik **Load unpacked** dan pilih folder yang berisi `manifest.json`.
4. Masuk ke [cardtell.id](https://cardtell.id), segarkan halaman, lalu klik ikon empat kotak emas di kanan bawah. Arahkan kursor atau gunakan Tab untuk melihat nama tombol. Angka merah menunjukkan jumlah pesanan yang perlu ditanggapi atau punya pesan baru sesuai peran yang dipilih. Titik biru berarti ada pesanan berjalan tanpa pemberitahuan tersebut.

**Pembaruan** — Ekstrak ZIP terbaru ke folder yang sama, klik ikon **Reload** pada ekstensi di `chrome://extensions`, lalu segarkan halaman Cardtell.

**Tombol tidak muncul?** Pastikan ekstensi aktif dan halaman Cardtell sudah dimuat ulang. Jika tabel kosong, periksa sesi login, pilih **Semua** untuk peran dan status, lalu kosongkan pencarian.

## Privasi dan dukungan

Ekstensi membaca `/api/chat/conversations` di Cardtell menggunakan sesi login aktif dan menyimpan pilihan bahasa di browser. Tidak ada server analitik milik ekstensi. CSV dan tampilan JSON mentah dapat memuat data pribadi. Samarkan informasi tersebut sebelum membagikan contoh atau [melaporkan masalah](https://github.com/iangumi/ct-orders-dashboard/issues).

Proyek komunitas ini tidak berafiliasi dengan Cardtell. Perubahan API Cardtell dapat memengaruhi dasbor.

[Dukung pengembangan lewat Trakteer](https://trakteer.id/iangumi)

## English overview

This free Chrome extension shows completed sales and ongoing trades side by side, with order counts and gross IDR totals for the selected role. Pending offers count toward ongoing trades. Totals cover the records Cardtell returns. Filter orders, check unread messages, and export matching rows to CSV.

[Download the ZIP](https://github.com/iangumi/ct-orders-dashboard/archive/refs/heads/main.zip), extract it, and enable **Developer mode** at `chrome://extensions`. Choose **Load unpacked**, select the folder containing `manifest.json`, then sign in to Cardtell and refresh the page. Click the gold grid near the lower right of the feed. Hover or focus it to reveal the dashboard label. For the selected role, a red count means orders awaiting a reply or with unread messages. A blue dot means ongoing orders only.
