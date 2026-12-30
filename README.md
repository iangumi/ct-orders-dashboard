# Cardtell Orders Dashboard

Pantau omzet, bandingkan penjualan antarperiode, dan lihat kartu terlaris langsung di [Cardtell](https://cardtell.id). Gratis untuk Chrome.

*Track gross sales, compare periods, and see your best-selling cards on Cardtell. Free for Chrome.*

[**Unduh ZIP · Download ZIP**](https://github.com/iangumi/ct-orders-dashboard/archive/refs/heads/main.zip)

## Tren penjualan · Sales trends

**Contoh dengan data simulasi · Sample data**

Bandingkan omzet, jumlah pesanan selesai, dan rata-rata nilai pesanan dengan periode sebelumnya. Grafik ini memakai tanggal penjualan yang diisi manual.

*Compare gross sales, completed orders, and average order value with the previous period. This daily chart uses manually recorded sale dates.*

![Grafik omzet harian dan perbandingan dua periode 30 hari · Daily sales and two 30-day periods compared](docs/sales-overview.png)

## Pembeli teratas dan kartu terlaris · Top buyers and cards

Pembeli diurutkan berdasarkan total belanja. Setelah kamu mengisi rincian kartu, urutkan kartu berdasarkan omzet atau jumlah terjual.

*Buyers are ranked by total spend. Enter card details to rank cards by revenue or units sold.*

![Contoh peringkat pembeli dan kartu berdasarkan omzet · Sample buyer and card rankings by revenue](docs/sales-rankings.png)

## Kelola pesanan · Manage orders

![Dasbor penjual dengan total penjualan dan daftar pesanan · Seller dashboard with sales totals and orders](docs/dashboard.png)

## Pasang di Chrome · Install in Chrome

| | Bahasa Indonesia | English |
|---|---|---|
| 1 | Ekstrak ZIP ke folder yang akan kamu simpan. | Unzip the download into a folder you’ll keep. |
| 2 | Buka `chrome://extensions` dan aktifkan **Mode developer**. | Open `chrome://extensions` and turn on **Developer mode**. |
| 3 | Klik **Muat yang belum dipaketkan** dan pilih folder yang berisi `manifest.json`. | Click **Load unpacked** and select the folder containing `manifest.json`. |
| 4 | Masuk ke [Cardtell](https://cardtell.id), lalu segarkan halaman. | Sign in to [Cardtell](https://cardtell.id) and refresh the page. |

## Buka dasbor · Open the dashboard

Klik **ikon empat kotak emas** di kanan bawah, tepat di atas tombol bendera. Gunakan **EN / ID** untuk mengganti bahasa.

*Click the **gold grid** just above the flag at the bottom right of the feed. Use **EN / ID** to switch languages.*

<img src="docs/button-location.webp" width="340" alt="Panah merah menunjuk ikon dasbor di atas bendera · Red arrow pointing to the dashboard button above the flag">

| Indikator · Indicator | Bahasa Indonesia | English |
|---|---|---|
| 🔴 | Angka merah menunjukkan jumlah pesanan yang menunggu balasan atau punya pesan baru. Pilih **Perlu Aksi / Belum Dibaca** untuk melihat daftarnya. | The red number counts orders awaiting a reply or with unread messages. Select **Action / Unread** to see them. |
| 🔵 | Ada pesanan berjalan tanpa pesan baru atau balasan yang tertunda. | Orders are ongoing with no unread messages or replies due. |

## Pintasan · Shortcuts

| Bahasa Indonesia | English |
|---|---|
| Klik angka merah untuk langsung melihat **Perlu Aksi / Belum Dibaca**. Pencarian sebelumnya akan dikosongkan. | Click the red count to open **Action / Unread** and clear the previous search. |
| Klik nomor pesanan **↗** untuk membuka percakapan di **Transaksi**. Jika tampilan Cardtell berubah, cari nomor tersebut secara manual. | Click an order number **↗** to open its conversation in **Transactions**. If Cardtell changes its controls, look up the number manually. |

## Analisis penjualan · Sales analytics

| Bahasa Indonesia | English |
|---|---|
| Buka **Analisis penjualan** untuk melihat omzet, jumlah pesanan selesai, rata-rata nilai pesanan, dan pembeli teratas. Analisis selalu memakai peran penjual. | Open **Sales analytics** to check gross sales, completed orders, average order value and top buyers. Analytics always uses seller orders. |
| Pilih periode untuk membandingkan dengan rentang sebelumnya yang sama panjang. Nilai berjalan termasuk tawaran dan selalu menunjukkan kondisi terkini. | Select a period to compare with the preceding equal number of days. Open value includes offers and always reflects the current total. |
| **Pesan terakhir** menunjukkan aktivitas percakapan. Untuk grafik berdasarkan tanggal penjualan, pilih **Semua data → Rincian jual**, isi tanggal, lalu pilih **Tanggal penjualan**. | **Last message** tracks conversation activity. For sale-date charts, choose **All available → Sale details**, enter dates, then select **Sale date**. |
| Isi nama, jumlah, dan total per baris untuk peringkat kartu. Jumlah nilai semua baris harus sama dengan nilai pesanan. | Enter card names, quantities and line totals for card rankings. The lines must add up to the order value. |
| **Riwayat tersimpan** menyimpan total kumulatif tanpa filter secara manual, satu per hari per profil Chrome. Menyimpan ulang pada hari yang sama mengganti angka sebelumnya. | **Saved snapshots** manually records cumulative unfiltered totals once per day per Chrome profile. Saving again that day replaces the previous snapshot. |

Tanggal dan rincian kartu disimpan lokal. Kosongkan tanggal dan hapus semua baris lalu simpan untuk menghapus rincian. Riwayat tersimpan berlaku untuk semua akun di profil Chrome yang sama.  
*Dates and card details stay local. Clear the date and remove all lines, then save to delete an entry. Snapshots are shared across logins in the same Chrome profile.*

## Cek penjualan · Review sales

| Bahasa Indonesia | English |
|---|---|
| Pilih **Penjual (Toko)**. **Selesai** menunjukkan nilai penjualan kotor. **Pesanan Berjalan** mencakup penawaran yang masih bisa berubah. | Choose **Seller (Store)**. **Completed** shows gross sales. **Ongoing Orders** includes offers that may still change. |
| Cari nama atau nomor pesanan, lalu pilih **Ekspor CSV** untuk menyimpan hasil pencarian. | Search by name or order number, then choose **Export CSV** to save the matching rows. |
| Ringkasan dan indikator mengikuti peran yang dipilih. Pencarian dan tab status hanya menyaring tabel. Riwayat dari Cardtell bisa saja tidak lengkap. | Totals and indicators follow the selected role. Search and status tabs filter only the table. Cardtell may return a partial history. |

**Pembaruan · Updates**  
Ekstrak ZIP terbaru ke folder yang sama, klik **Reload** di `chrome://extensions`, lalu segarkan Cardtell.  
*Extract the latest ZIP into the same folder, click **Reload** in `chrome://extensions`, then refresh Cardtell.*

Ekstensi komunitas independen ini menggunakan sesi login Cardtell kamu. Samarkan data pribadi sebelum membagikan CSV atau tangkapan layar.  
*This independent community extension uses your Cardtell session. Hide personal details before sharing CSV files or screenshots.*

[Laporkan masalah · Report an issue](https://github.com/iangumi/ct-orders-dashboard/issues) · [Dukung pengembangan · Support on Trakteer](https://trakteer.id/iangumi)
