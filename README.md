# SIMKes - Poli Kandungan Bunda Sejahtera Women's & Children's Hospital
### (Versi Database Sungguhan — Supabase / PostgreSQL)

Sistem Informasi Manajemen Kesehatan untuk Poli Kandungan & Kebidanan.

Dibuat oleh: **Zaskia Shaqi** — NIM 15124021

Versi ini berbeda dari versi sebelumnya: data pasien, dokter, antrian, dan jadwal
praktik **tidak lagi disimpan di browser (localStorage)**, melainkan di database
**PostgreSQL sungguhan** yang dihosting oleh **Supabase** (gratis).

---

## 🔧 Cara Setup (WAJIB dilakukan sebelum aplikasi bisa jalan)

### 1. Buat akun & project Supabase
1. Buka https://supabase.com, daftar/login (bisa pakai akun GitHub/Google)
2. Klik **"New Project"**
3. Isi nama project (bebas, misal `simkes-poli-kandungan`), buat password database (simpan baik-baik), pilih region terdekat (misal Singapore)
4. Tunggu beberapa menit sampai project selesai dibuat

### 2. Jalankan skema & data awal
1. Di dashboard project Supabase, klik menu **"SQL Editor"** di sidebar kiri
2. Klik **"New query"**
3. Buka file **`supabase_setup.sql`** (ada di folder ini), copy semua isinya
4. Paste ke SQL Editor, klik **"Run"**
5. Kalau berhasil, akan muncul pesan sukses — cek juga di menu **"Table Editor"**, harus muncul 4 tabel: `pasien`, `dokter`, `antrian`, `jadwal_praktik` dengan data yang sudah terisi

### 3. Ambil kunci koneksi (API key)
1. Di dashboard project, klik **"Project Settings"** (ikon gerigi) → **"Data API"**
2. Copy nilai **"Project URL"**
3. Copy nilai **"anon public"** key (di bagian "Project API keys")

### 4. Isi ke `config.js`
Buka file `config.js` di folder ini, ganti dua baris ini dengan nilai yang tadi di-copy:
```js
const SUPABASE_URL = "GANTI_DENGAN_PROJECT_URL_KAMU";
const SUPABASE_ANON_KEY = "GANTI_DENGAN_ANON_KEY_KAMU";
```
Simpan filenya.

### 5. Jalankan aplikasi seperti biasa
Buka `index.html` lewat Live Server / XAMPP / atau deploy ke Netlify seperti sebelumnya.
Kalau `config.js` sudah benar, dashboard akan otomatis terisi data dari Supabase.

---

## Login

- **Username:** `admin`
- **Kata sandi:** `bunda123`

(Login ini masih sederhana/hardcode di sisi tampilan — belum terhubung ke sistem Auth Supabase. Data pasien-lah yang sudah tersambung ke database sungguhan.)

## Fitur

- **Dashboard** — statistik ringkas, distribusi trimester, grafik kunjungan per bulan, aktivitas terbaru
- **Data Pasien** — cari, lihat detail, **tambah**, **edit**, **hapus** data pasien — semua tersimpan permanen di database PostgreSQL (Supabase), bukan cuma di browser
- **Reset** — mengembalikan tabel pasien di database ke 20 data awal
- **Jadwal & Antrian**, **Data Dokter**, **Profil RS** — data dokter, antrian, dan jadwal juga diambil dari database

## Struktur File

```
simkes-supabase/
├── index.html          -> halaman utama
├── style.css            -> semua styling/desain
├── config.js             -> WAJIB DIISI: URL & kunci Supabase kamu
├── db.js                 -> fungsi komunikasi ke database Supabase
├── defaults.js            -> salinan 20 data pasien awal (untuk fitur Reset)
├── data.js                 -> data statis (grafik bulanan, profil RS)
├── script.js                -> logic aplikasi
├── supabase_setup.sql        -> skema tabel + data awal, dijalankan di Supabase SQL Editor
├── assets/logo.png
└── README.md
```

## Struktur Database (ERD)

4 tabel utama: `dokter`, `pasien`, `antrian`, `jadwal_praktik`.
Satu dokter dapat menangani banyak pasien, banyak antrian, dan memiliki banyak
slot jadwal praktik (relasi one-to-many). Detail struktur kolom ada di
`supabase_setup.sql`.

## Troubleshooting

- **Dashboard kosong / muncul pesan "Belum terhubung ke database"** → cek lagi `config.js`, pastikan URL dan anon key sudah benar (tidak ada spasi/tanda kutip yang salah).
- **Muncul error di console browser (F12) soal RLS/policy** → pastikan seluruh isi `supabase_setup.sql` sudah dijalankan (termasuk bagian `create policy`).
- **Data tidak muncul sama sekali** → cek di Supabase Table Editor apakah tabel `pasien` sudah ada isinya. Kalau kosong, jalankan ulang `supabase_setup.sql`.
