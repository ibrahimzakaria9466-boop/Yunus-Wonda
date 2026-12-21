# Yunus Wonda — Ruang Pribadi

Website ini dirancang sebagai ruang pribadi Yunus Wonda untuk berbagi identitas, pemikiran, cerita, pengalaman, video, foto, aktivitas, dan publikasi. Website ini bukan portal resmi Pemerintah Kabupaten Jayapura.

## Arah pengalaman

- Personal website dengan pendekatan editorial dan media digital.
- Navbar sticky di desktop dan ponsel, dengan penanda bagian aktif.
- Bagian Tentang, Pemikiran, Cerita, Video, Galeri, Aktivitas, Publikasi, dan komunikasi.
- Tidak menampilkan biodata atau pernyataan yang belum diperiksa sebagai fakta.
- Materi pribadi harus berasal dari atau disetujui oleh pihak yang bersangkutan.
- Desain publik dipisahkan dari sistem admin; seluruh konten nantinya dikelola melalui CMS.

## Struktur repository

- index.html — halaman publik.
- styles.css — desain responsif dan identitas visual.
- script.js — navigasi mobile, penanda bagian aktif, dan tahun footer.
- assets/images/ — folder aset gambar.
- CMS-ARCHITECTURE.md — spesifikasi modul, model data, peran admin, keamanan, dan arsitektur CMS.

## Menjalankan secara lokal

Buka index.html di browser atau jalankan server statis dari folder proyek. Website saat ini merupakan fondasi frontend statis.

## Status fitur

| Fitur | Status |
|---|---|
| Fondasi website publik | Tersedia |
| Tampilan responsif | Tersedia |
| Navbar sticky dan active state | Tersedia |
| Modul visual untuk konten personal | Tersedia sebagai struktur awal |
| Konten dinamis dari database | Belum diimplementasikan |
| Login dan dashboard admin | Belum diimplementasikan |
| CRUD konten dan media | Belum diimplementasikan |
| Upload foto/video | Belum diimplementasikan |
| Formulir komunikasi aktif | Belum diimplementasikan |

## CMS dan deployment

Semua konten publik ditargetkan dapat dibuat, diedit, disimpan sebagai draf, dipratinjau, diterbitkan, diarsipkan, dan dihapus melalui admin. Admin juga perlu mengelola navigasi, kategori, media, dan pengaturan website.

Spesifikasi teknis ada di CMS-ARCHITECTURE.md. Backend, database, object storage, dan deployment belum dipilih atau dikonfigurasi. Jangan mengasumsikan target hosting proyek lain berlaku untuk repository ini.

## Verifikasi dan etika publikasi

Pisahkan tulisan pribadi, informasi jabatan publik, dan pemberitaan pihak ketiga. Cantumkan sumber untuk fakta yang dapat diverifikasi. Gunakan foto dan video yang memiliki izin penggunaan. Jangan mengarang kutipan, pemikiran, pengalaman, atau aktivitas atas nama Yunus Wonda.
