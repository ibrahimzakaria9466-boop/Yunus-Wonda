# Rancangan CMS — Yunus Wonda

Dokumen ini menjadi spesifikasi dasar sistem pengelolaan konten. Website dirancang sebagai ruang pribadi Yunus Wonda, bukan portal Pemerintah Kabupaten Jayapura.

## Prinsip utama

Semua konten yang tampil di website publik harus bersumber dari sistem CMS. Admin tidak perlu mengubah HTML, CSS, JavaScript, atau mengedit repository untuk menerbitkan materi.

Setiap jenis konten minimal mendukung:
- Buat konten baru.
- Simpan sebagai draf.
- Pratinjau sebelum tayang.
- Terbitkan dan ubah kembali menjadi draf.
- Edit konten yang sudah ada.
- Hapus dengan konfirmasi.
- Atur tanggal publikasi, kategori, gambar sampul, teks alternatif, dan slug.
- Arsipkan atau sembunyikan tanpa harus menghapus permanen.

## Modul konten

| Modul | Data utama | Media |
|---|---|---|
| Profil | biodata, pendidikan, pengalaman, perjalanan karier | potret dan dokumen pendukung |
| Pemikiran | judul, isi, ringkasan, kategori, tanggal | gambar sampul |
| Cerita | judul, isi, lokasi, tanggal/periode | foto dan video |
| Video | judul, deskripsi, URL/embed atau objek video | thumbnail/video |
| Galeri | album, keterangan, tanggal, lokasi | banyak foto |
| Aktivitas | nama kegiatan, tanggal, tempat, deskripsi | foto/video |
| Publikasi | judul, media penerbit, tanggal, ringkasan, URL sumber | gambar opsional |
| Halaman | judul, slug, isi, urutan, status | gambar opsional |
| Navigasi | label, tujuan, urutan, status tampil | — |
| Pengaturan | nama tampilan, deskripsi, logo, tautan sosial, metadata | logo dan aset |

## Model data yang disarankan

### content_items
- id — ID unik.
- type — profile, thought, story, video, gallery, activity, publication, page.
- title, slug, excerpt, body.
- status — draft, published, archived.
- cover_media_id — relasi ke media.
- published_at, created_at, updated_at.
- created_by, updated_by.

### media_assets
- id, storage_key, original_name, mime_type, size_bytes.
- alt_text, caption, width, height, created_at, created_by.
- File asli berada di object storage; database hanya menyimpan metadata dan kunci objek.

### content_media
Relasi banyak-ke-banyak untuk foto/video yang melekat pada cerita, aktivitas, dan album galeri. Menyimpan urutan dan keterangan per media.

### categories
- id, name, slug, description.

### navigation_items
- id, label, target_type, target_id atau url, sort_order, is_visible.

### admin_users
- id, name, email, password_hash, role, is_active, created_at, last_login_at.

### audit_logs
Mencatat aktor, tindakan, jenis objek, ID objek, waktu, dan ringkasan perubahan. Jangan menyimpan kata sandi, token, atau isi rahasia.

## Peran admin

- Owner: kendali penuh termasuk pengguna dan pengaturan.
- Editor: mengelola dan menerbitkan konten.
- Contributor (opsional): membuat draf dan mengirim untuk ditinjau.

Aksi hapus harus meminta konfirmasi. Untuk konten dan media yang sudah pernah terbit, pertimbangkan soft delete atau tempat sampah agar dapat dipulihkan sebelum penghapusan permanen.

## Persyaratan keamanan dan kualitas

- Password di-hash dengan algoritma password hashing yang sesuai; tidak pernah disimpan sebagai teks biasa.
- Semua endpoint admin memerlukan autentikasi dan pemeriksaan izin di server.
- Validasi MIME type, ekstensi, ukuran, dan nama file dilakukan di server.
- Batasi jenis file media; jangan menerima file eksekusi.
- Lindungi endpoint perubahan data dari CSRF bila menggunakan cookie session.
- Gunakan session aman, rate limiting login, dan pencatatan aktivitas admin.
- Terapkan sanitasi HTML untuk mencegah stored XSS.
- Draf tidak boleh dapat diakses oleh publik.
- Sediakan backup database dan kebijakan retensi media.
- Formulir komunikasi publik harus memiliki perlindungan spam dan pemberitahuan privasi.

## Arsitektur yang dituju

1. Website publik membaca konten berstatus published dari API.
2. Admin menggunakan API yang sama dengan autentikasi dan otorisasi.
3. Database menyimpan konten, relasi, pengguna, dan metadata.
4. Object storage menyimpan foto dan berkas video.
5. Perubahan yang diterbitkan muncul di website tanpa mengedit source code.
6. URL dan slug lama ditangani dengan redirect bila konten dipindahkan.

## Status implementasi saat ini

Fondasi tampilan publik sudah disusun ulang menjadi ruang pribadi dengan bagian Tentang, Pemikiran, Cerita, Video, Galeri, Aktivitas, dan Publikasi. Bagian yang belum memiliki materi ditampilkan sebagai keadaan kosong yang jujur, bukan konten rekaan.

**CMS belum terhubung dan belum ada backend/database pada repository ini.** Backend baru dapat diimplementasikan setelah platform hosting, database, dan object storage diputuskan. Jangan menyatakan fitur admin berfungsi sebelum API, autentikasi, penyimpanan, dan alur CRUD benar-benar selesai diuji.
