# Orders Dashboard for Cardtell.id

Ekstensi Chrome gratis & open-source untuk menampilkan transaksi `cardtell.id` dalam tampilan dasbor layar penuh yang lebih rapi, lengkap dengan filter status, pemisahan peran **Penjual vs Pembeli**, pencarian cepat, ekspor CSV, dan dukungan **Bahasa Indonesia / English**.

> *Free, open-source Chrome extension that adds a full-screen transactions & orders dashboard overlay to `cardtell.id`—with status tabs, Seller/Buyer role filtering, card thumbnails, CSV export, and EN/ID toggle.*

---

## Fitur Utama / Features
- **Tampilan layar penuh** yang mudah dibaca (tidak lagi menyempit di widget pojok kanan bawah).
- **Filter status lengkap:** Berjalan, Perlu Aksi / Belum Dibaca, Penawaran (`offer`), Deal, Dikirim (`shipped`), Tiba (`arrived`), Selesai (`complete`/`resolved`), Batal/Kedaluwarsa (`canceled`/`expired`).
- **Pemisahan peran:** `Penjual (Toko)` vs `Pembeli` vs `Semua`.
- **Thumbnail kartu & kondisi:** Menampilkan preview kartu (`NM`, `LP`, `MP`, `PSA 9/10`, dll) + jumlah ekstra.
- **Total & selisih harga nego (`total_delta`)** serta hitung mundur masa kedaluwarsa (`order_expires_at`).
- **Pencarian cepat** berdasarkan nama pembeli, slug pesanan (`MP-...`), atau aktivitas terakhir.
- **Export CSV** untuk pembukuan.
- **Bahasa Indonesia & English** (klik tombol `ID / EN` di kanan atas).

---

## Cara Pasang / Installation (Gratis, Tanpa Chrome Web Store)

1. **Download repo ini:**
   - Klik tombol hijau **`<> Code`** → **`Download ZIP`**, lalu **extract** folder zip-nya ke lokasi yang mudah diingat (misal: `Documents/cardtell-orders-dashboard`).
2. **Buka halaman ekstensi Chrome:**
   - Ketik `chrome://extensions` di address bar Chrome dan tekan Enter.
3. **Aktifkan Developer Mode:**
   - Nyalakan toggle **Developer mode** di pojok kanan atas.
4. **Load ekstensi:**
   - Klik **`Load unpacked`**, lalu pilih folder hasil extract tadi (folder yang berisi `manifest.json`).
5. **Selesai!**
   - Buka atau refresh **`https://cardtell.id`**. Akan muncul tombol melayang **Dasbor Pesanan / Orders Dashboard** di pojok kanan bawah.

### Cara Update
Jika ada pembaruan di masa depan, download & extract versi terbaru, timpa file di folder yang sama, lalu klik ikon **reload** pada kartu ekstensi di `chrome://extensions` dan refresh `cardtell.id`.

---

## Keamanan & Privasi / Security & Privacy
- **100% lokal di browser:** Ekstensi ini hanya membaca endpoint `https://cardtell.id/api/chat/conversations` menggunakan sesi login aktif kamu sendiri.
- **Tidak mengirim data ke server luar:** Tidak ada analitik, pelacak, iklan, atau backend pihak ketiga.
- **Open-source:** Seluruh kode (`manifest.json`, `content.js`, `styles.css`) terbuka dan bisa langsung diperiksa di repositori ini.

---

## Disclaimer
Proyek ini adalah alat komunitas independen dan **tidak berafiliasi secara resmi** dengan `cardtell.id`.

## Dukung Pengembangan / Support
Jika ekstensi ini membantu menghemat waktu pantau transaksi, kamu bisa traktir es kopi / booster pack lewat [Trakteer](https://trakteer.id/iangumi).