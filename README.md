# Yunus Wonda — Ruang Pribadi (Demo Proposal)

Repository ini berisi demo interaktif website personal Yunus Wonda untuk kebutuhan presentasi dan proposal penawaran. Ini bukan portal resmi Pemerintah Kabupaten Jayapura dan bukan sistem produksi.

## Bagian publik
- Halaman editorial responsif dengan navbar sticky dan active state.
- Bagian Tentang, Pemikiran, Cerita, Video, Galeri, Aktivitas, Publikasi, dan Komunikasi.
- Formulir komunikasi demo.
- Konten berstatus Terbit yang dibuat melalui admin demo dapat ditampilkan pada browser yang sama.

## Ruang admin demo
Buka `admin.html`. Layar masuk adalah simulasi; isian demo dapat digunakan untuk masuk. Dashboard menyediakan:
- Ringkasan dan daftar konten.
- Editor konten dengan kategori, tanggal, ringkasan, isi, tautan media, pratinjau, simpan draf, dan terbitkan.
- Ubah status, edit, dan hapus konten dengan konfirmasi.
- Simulasi pesan masuk dari formulir publik.
- Simulasi pengaturan navigasi dan identitas website.

## Batasan demo
- Seluruh data disimpan pada `localStorage` browser. Data tidak tersinkron antarperangkat atau browser.
- Bukan autentikasi sungguhan. Tidak ada akun, API, database, atau penyimpanan media server.
- Upload file asli belum tersedia; editor hanya menerima tautan media contoh.
- Formulir tidak mengirim pesan ke email atau server.
- Hapus data browser dapat menghapus data simulasi.
- Gunakan konten dan media contoh yang diberi izin. Jangan mengarang pernyataan, pengalaman, atau kutipan atas nama Yunus Wonda.

## Menjalankan
Buka `index.html` untuk demo publik dan `admin.html` untuk demo admin. Gunakan browser dan origin yang sama agar perubahan demo dari admin terbaca pada halaman publik.

## File utama
- `index.html`, `styles.css`, `script.js` — website publik.
- `admin.html`, `admin.css`, `admin.js` — ruang admin demo.
- `assets/images/` — direktori aset visual.
- `CMS-ARCHITECTURE.md` — rancangan pengembangan CMS produksi di masa depan.
