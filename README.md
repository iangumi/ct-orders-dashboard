# Cardtell Orders Dashboard

Pesanan mana yang perlu kamu balas? Berapa omzet toko bulan ini? Cek keduanya langsung di [Cardtell](https://cardtell.id/) lewat satu extension gratis untuk Google Chrome di komputer.

**[Download extension v1.3.0 (ZIP)](https://github.com/iangumi/ct-orders-dashboard/raw/46a388ad40c1c5d23410aa67f98ff4ade19237e8/docs/Cardtell-Orders-Dashboard-v1.3.0.zip)** · [Cara install](#cara-install) · [Buka dashboard](#buka-dashboard) · [Analisis penjualan](#analisis-penjualan)

## Cara install

Download ZIP di atas, lalu extract ke folder yang akan kamu simpan. Buka tab baru di Chrome, ketik `chrome://extensions` di address bar, lalu tekan **Enter**.

![Ilustrasi instalasi di Chrome dari Developer mode sampai extension aktif](docs/install.svg)

1. Aktifkan **Developer mode** di pojok kanan atas.
2. Klik **Load unpacked** di kiri atas.
3. Pilih folder **Cardtell-Orders-Dashboard-v1.3.0** yang berisi `manifest.json`.
4. Pastikan **Cardtell Orders Dashboard** sudah aktif. Login ke [Cardtell](https://cardtell.id/), lalu refresh halaman.

## Buka dashboard

Cari **ikon empat kotak emas** di kanan bawah feed, tepat di atas tombol bendera. Klik ikon itu untuk membuka dashboard. Contoh transaksi dan grafik di panduan ini menggunakan data simulasi.

<img src="docs/button-location.webp" width="330" alt="Panah merah menunjuk tombol dashboard di atas ikon bendera">

- **Angka merah** menunjukkan jumlah pesanan yang menunggu balasan atau punya pesan baru. Klik angkanya untuk langsung melihat pesanan tersebut.
- **Titik biru** berarti masih ada transaksi berjalan dan belum ada pesan atau balasan yang perlu kamu cek.
- **Ikon tanpa tanda** berarti tidak ada transaksi berjalan maupun pesan yang perlu ditanggapi untuk peran yang dipilih.

Kalau tampilan awal berbahasa Inggris, klik **ID** di bagian atas dashboard untuk mengikuti panduan ini.

## Kelola pesanan

![Dashboard pesanan dengan contoh transaksi berjalan, status, dan nilai pesanan](docs/orders.png)

Pilih **Penjual (Toko)** untuk melihat penjualan atau **Pembeli** untuk mengecek pembelian. Angka di bagian atas dan tanda pada tombol dashboard mengikuti peran yang kamu pilih.

Klik kartu ringkasan untuk membuka daftar pesanan yang sesuai. Pencarian akan dikosongkan. Filter awal **Berjalan** tetap menampilkan semua pesanan aktif.

| Ringkasan | Status | Contoh nilai |
| --- | --- | ---: |
| Potensial | Penawaran + Deal, termasuk deal yang belum dibayar | Rp698.000 |
| Terkonfirmasi | Dikirim + Tiba | Rp898.000 |
| Pesanan Berjalan | Potensial + Terkonfirmasi | Rp1.596.000 |

**Tingkat penyelesaian** dihitung dari jumlah pesanan selesai (termasuk `resolved`) dibagi jumlah pesanan selesai, batal, dan kedaluwarsa. Klik kartu ini untuk melihat semua pesanan dengan status akhir. Tanda **—** berarti belum ada pesanan dengan status akhir.

| Kalau kamu ingin… | Caranya |
| --- | --- |
| Membalas pesan pembeli | Buka **Perlu Aksi / Belum Dibaca**, lalu klik **nomor pesanan ↗** untuk membuka percakapan di Cardtell. |
| Mengecek penawaran | Pilih **Penawaran** untuk melihat nilai transaksi dan sisa waktu jika tersedia. |
| Memantau pengiriman | Pilih **Dikirim** atau **Tiba**. |
| Mencari transaksi tertentu | Ketik nama atau nomor pesanan. Pilih **Semua** jika kamu lupa statusnya. |
| Membuat laporan | Atur filter, lalu klik **Ekspor CSV**. Hanya baris yang cocok dengan filter yang masuk ke file. |

Data diperbarui otomatis setiap dua menit. Klik **Muat Ulang** untuk mengecek lebih cepat.

## Analisis penjualan

Klik **Analisis penjualan** di bagian atas dashboard. Bagian ini selalu menampilkan transaksi kamu sebagai penjual.

![Contoh grafik omzet harian dan perbandingan dengan 30 hari sebelumnya](docs/sales-overview.png)

Untuk memperkirakan uang yang masih akan masuk, lihat **Estimasi penerimaan**. Dalam contoh ini, hanya Rp898.000 dari Rp1.596.000 pesanan berjalan yang sudah dikirim atau tiba. Klik **Rincian per status** untuk mengecek jumlah dan nilai tiap status.

**Selesai + estimasi** menjumlahkan semua penjualan selesai yang tersedia dan estimasi penerimaan saat ini. Penawaran dan deal tidak ikut dihitung. Nilainya masih kotor sebelum biaya dan pencairan belum terjamin. Bagian **Ringkasan saat ini** tetap sama saat kamu mengganti periode grafik.

**Contoh membaca laporan** — Dari data simulasi di atas, omzet naik 13,7% dan jumlah pesanan selesai naik 29,3%. Rata-rata nilai pesanan justru turun 12%. Artinya, kenaikan omzet bulan ini berasal dari lebih banyak pesanan dengan nilai rata-rata yang lebih kecil.

Pilih **7 hari terakhir**, **30 hari terakhir**, **Bulan ini**, atau **Rentang khusus** untuk membandingkan hasil dengan periode sebelumnya yang sama panjang. Ubah tampilan grafik ke harian, mingguan, atau bulanan.

> **Perhatikan tanggal yang dipakai.** Secara default, grafik mengikuti **Pesan terakhir**. Kalau pembeli mengirim pesan setelah transaksi selesai, pesanan itu bisa berpindah periode. Untuk laporan berdasarkan tanggal penjualan, isi tanggalnya lewat **Rincian jual**.

### Siapa yang paling banyak belanja? Kartu apa yang paling laku?

![Contoh peringkat pembeli berdasarkan total belanja dan kartu berdasarkan omzet](docs/sales-rankings.png)

**Pembeli teratas** diurutkan berdasarkan total belanja per nama. Untuk **Kartu terlaris**, kamu bisa memilih omzet atau jumlah kartu terjual. Peringkat kartu hanya mencakup pesanan yang sudah kamu rincikan.

<details>
<summary><strong>Cara mengisi tanggal penjualan dan rincian kartu</strong></summary>

1. Pilih periode **Semua data**. Scroll ke **Pesanan penjual selesai** dan klik **Rincian jual** pada pesanan yang sesuai.
2. Isi tanggal penjualan. Kalau hanya ingin memperbaiki tanggal laporan, langsung klik **Simpan**.
3. Untuk memasukkan kartu ke peringkat, klik **+ Kartu**. Isi nama, jumlah, dan total harga per baris. Misalnya, untuk dua kartu seharga Rp50.000 per kartu, isi jumlah **2** dan total **100000**.
4. Pastikan total seluruh baris sama dengan nilai pesanan, lalu klik **Simpan**.
5. Pilih **Tanggal penjualan** di bagian **Dasar tanggal**, lalu pilih periode laporan. Pesanan tanpa tanggal tidak masuk ke grafik atau periode tertentu.

<img src="docs/sale-entry.png" width="570" alt="Form Rincian jual untuk menyimpan tanggal, jumlah kartu, dan nilai per baris">

Untuk menghapus rincian, kosongkan tanggal, hapus semua baris kartu, lalu klik **Simpan**.

</details>

<details>
<summary><strong>Cara menyimpan snapshot penjualan</strong></summary>

Buka **Riwayat tersimpan** lalu klik **Simpan total hari ini**. Snapshot mencatat total kumulatif dari seluruh pesanan penjual yang tersedia, apa pun filter yang sedang aktif. Menyimpan lagi pada hari yang sama akan mengganti snapshot hari itu.

Snapshot mulai v1.3.0 memisahkan estimasi penerimaan dan potensi penjualan. Snapshot lama tetap menampilkan nilai berjalan gabungan.

Snapshot tersimpan di profil Chrome yang kamu gunakan. Jika kamu mengelola beberapa akun Cardtell, gunakan profil Chrome terpisah agar riwayat tiap akun tidak tercampur.

</details>

<details>
<summary><strong>Lihat demo 15 detik dari tombol dashboard sampai grafik penjualan</strong></summary>

![Demo dengan data simulasi untuk membuka dashboard, menyaring pesanan, dan mengganti periode laporan](docs/demo.gif)

</details>

## Pertanyaan umum

<details>
<summary>Tombol dashboard belum muncul atau tabel kosong?</summary>

Cek apakah extension aktif di `chrome://extensions`, pastikan kamu sudah login, lalu refresh Cardtell. Jika tabel masih kosong, pilih **Semua** untuk peran dan status, lalu hapus teks pencarian. Kalau nomor pesanan tidak membuka percakapan, cari nomornya lewat menu **Transaksi** di Cardtell.

</details>

<details>
<summary>Kenapa angkanya berbeda dengan catatan saya?</summary>

Dashboard hanya membaca transaksi yang tersedia dari Cardtell. Riwayat bisa tidak lengkap. Cek juga peran, periode, dan dasar tanggal. Pencarian dan tab status menyaring tabel pesanan saja. Jumlah pembeli unik dihitung berdasarkan nama, jadi dua pembeli dengan nama yang sama dihitung satu kali.

Omzet adalah nilai kotor pesanan selesai sebelum dikurangi modal dan biaya. Nilai transaksi berjalan mencakup penawaran dan selalu mengikuti kondisi terkini, meskipun kamu sedang melihat periode sebelumnya.

</details>

<details>
<summary>Bagaimana cara update tanpa kehilangan rincian lokal?</summary>

Gunakan profil Chrome yang sama. Extract ZIP terbaru, lalu salin file di dalamnya ke folder extension yang lama. Pastikan `manifest.json` tetap di lokasi semula. Buka `chrome://extensions`, klik ikon **Reload** pada extension, lalu refresh Cardtell.

Jangan uninstall extension saat update. Rincian lokal dan snapshot bisa hilang saat extension dihapus. File CSV transaksi tidak mencadangkan rincian kartu atau snapshot.

</details>

<details>
<summary>Bisa dipakai di HP?</summary>

Panduan ini untuk Google Chrome di komputer. Versi ini belum mendukung Chrome di HP.

</details>

## Privasi dan dukungan

Extension ini menggunakan sesi login Cardtell yang sudah aktif untuk membaca transaksi. Data transaksi tidak dikirim ke server pengembang. Tanggal penjualan, rincian kartu, dan snapshot disimpan lokal di profil Chrome.

Proyek komunitas ini independen dari Cardtell. Jika kamu menemukan kendala, sertakan versi extension dan langkah untuk mengulangi masalahnya. Samarkan nama, nomor pesanan, dan informasi pribadi sebelum membagikan screenshot.

[📩 Laporkan masalah atau usulkan fitur](https://github.com/iangumi/ct-orders-dashboard/issues) · [☕ Dukung pengembangan lewat Trakteer](https://trakteer.id/iangumi)

<details>
<summary>Riwayat versi</summary>

- **v1.3.0** — Ringkasan yang bisa diklik, pemisahan pesanan potensial dan terkonfirmasi, estimasi penerimaan, serta rincian per status.
- **v1.2.1** — Memperbaiki tombol nomor pesanan saat tab Jual atau Beli menampilkan notifikasi.
- **v1.2.0** — Klik nomor pesanan untuk membuka percakapan, akses cepat dari angka merah, analisis penjualan, peringkat, dan snapshot lokal.
- **v1.1.0** — Tombol dashboard di atas ikon bendera dengan indikator transaksi.
- **v1.0.0** — Dashboard pesanan, filter transaksi, dan export CSV.

</details>
