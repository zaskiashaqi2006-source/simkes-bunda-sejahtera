-- ============================================================
-- SIMKes Poli Kandungan — Skema & Seed Data untuk Supabase (PostgreSQL)
-- Jalankan seluruh file ini di: Supabase Dashboard > SQL Editor > New query > Run
-- ============================================================

drop table if exists antrian;
drop table if exists jadwal_praktik;
drop table if exists pasien;
drop table if exists dokter;

create table dokter (
  nama text primary key,
  spesialisasi text,
  str text,
  pengalaman text,
  jadwal text,
  pasien_hari_ini int,
  inisial text
);

create table pasien (
  rm text primary key,
  nama text not null,
  nik text,
  ttl text,
  usia int,
  gol text,
  agama text,
  status text,
  suami text,
  no_hp_suami text,
  pekerjaan text,
  pekerjaan_suami text,
  alamat text,
  telp text,
  email text,
  obstetri text,
  hpht text,
  hpl text,
  usia_kehamilan int,
  no_bpjs text,
  metode_bayar text,
  tensi text,
  bb text,
  tb text,
  alergi text,
  diagnosa text,
  dokter text references dokter(nama),
  kunjungan text,
  created_at timestamptz default now()
);

create table antrian (
  no text primary key,
  nama text,
  jam text,
  dokter text references dokter(nama),
  status text
);

create table jadwal_praktik (
  id serial primary key,
  hari text not null,
  dokter text references dokter(nama),
  jam_praktik text
);

-- Baris ini membuka akses baca/tulis publik lewat anon key (cukup untuk demo tugas kuliah).
-- Untuk aplikasi produksi sungguhan, baris ini perlu diganti dengan RLS policy yang lebih ketat.
alter table dokter enable row level security;
alter table pasien enable row level security;
alter table antrian enable row level security;
alter table jadwal_praktik enable row level security;

create policy "public read dokter" on dokter for select using (true);
create policy "public read pasien" on pasien for select using (true);
create policy "public write pasien insert" on pasien for insert with check (true);
create policy "public write pasien update" on pasien for update using (true);
create policy "public write pasien delete" on pasien for delete using (true);
create policy "public read antrian" on antrian for select using (true);
create policy "public read jadwal" on jadwal_praktik for select using (true);

-- ============================================================
-- SEED DATA
-- ============================================================

-- Dokter
insert into dokter (nama, spesialisasi, str, pengalaman, jadwal, pasien_hari_ini, inisial) values ('dr. Larasati Wibowo, Sp.OG', 'Dokter Spesialis Obstetri & Ginekologi', 'STR.OG-2014-0331245', '12 tahun', 'Senin–Jumat, 08.00–14.00', 6, 'LW');
insert into dokter (nama, spesialisasi, str, pengalaman, jadwal, pasien_hari_ini, inisial) values ('dr. Bagus Nugroho, Sp.OG', 'Dokter Spesialis Obstetri & Ginekologi', 'STR.OG-2016-0287731', '9 tahun', 'Senin–Sabtu, 14.00–20.00', 5, 'BN');
insert into dokter (nama, spesialisasi, str, pengalaman, jadwal, pasien_hari_ini, inisial) values ('dr. Melati Wijaya, Sp.OG(K)', 'Dokter Konsultan Fetomaternal', 'STR.OG-2010-0114882', '18 tahun', 'Rabu, Jumat, Minggu, 09.00–15.00', 4, 'MW');
insert into dokter (nama, spesialisasi, str, pengalaman, jadwal, pasien_hari_ini, inisial) values ('Ratna Kusumawati, S.Tr.Keb', 'Bidan Pendamping Persalinan', 'SIPB.2019-004512', '7 tahun', 'Senin–Jumat, 08.00–16.00', 9, 'RK');
insert into dokter (nama, spesialisasi, str, pengalaman, jadwal, pasien_hari_ini, inisial) values ('Dewi Anjani, S.Tr.Keb', 'Bidan Pemeriksaan Kehamilan', 'SIPB.2021-007765', '4 tahun', 'Sabtu–Minggu, 08.00–18.00', 7, 'DA');

-- Pasien
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0187', 'Siti Rahmawati', '3201054503920004', 'Bandung, 05 Maret 1992', 32, 'O', 'Islam', 'Menikah', 'Ahmad Fauzi', '0852-3471-7468', 'Guru SD', 'Wiraswasta', 'Jl. Melati No. 12, Kec. Coblong, Bandung', '0812-3456-7890', 'siti.rahmawati@gmail.com', 'G2P1A0', '12 Desember 2025', '19 September 2026', 28, '0018159083016', 'Umum', '118/76 mmHg', '68 kg', '158 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-3', 'dr. Larasati Wibowo, Sp.OG', '15 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0193', 'Dewi Anggraini', '3273016708950002', 'Jakarta, 27 Agustus 1995', 29, 'AB', 'Kristen Protestan', 'Menikah', 'Rizky Pratama', '0813-4943-2486', 'Wiraswasta', 'Pilot', 'Jl. Anggrek Raya No. 7, Kec. Bandung Wetan, Bandung', '0813-2211-4455', 'dewi.anggraini95@yahoo.com', 'G1P0A0', '02 April 2026', '09 Januari 2027', 14, '0060913909960', 'BPJS Kesehatan', '110/70 mmHg', '58 kg', '162 cm', 'Alergi seafood', 'Kehamilan normal, trimester ke-1', 'dr. Larasati Wibowo, Sp.OG', '20 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0201', 'Ni Made Sartika', '5171044912880003', 'Denpasar, 09 Desember 1988', 37, 'B', 'Hindu', 'Menikah', 'I Wayan Sudira', '0812-3181-5744', 'Pegawai Negeri Sipil', 'Sales', 'Jl. Cendrawasih No. 21, Kec. Sukajadi, Bandung', '0857-9988-1122', 'made.sartika@gmail.com', 'G3P2A0', '20 Oktober 2025', '27 Juli 2026', 36, '0028194821993', 'BPJS Kesehatan', '124/82 mmHg', '71 kg', '155 cm', 'Alergi penisilin', 'Kehamilan aterm, persiapan persalinan', 'dr. Bagus Nugroho, Sp.OG', '21 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0209', 'Putri Handayani', '3204036102990005', 'Bandung, 21 Februari 1999', 27, 'A', 'Islam', 'Menikah', 'Doni Setiawan', '0813-9974-2028', 'Karyawan Swasta', 'Tentara', 'Jl. Sukamiskin No. 5, Kec. Arcamanik, Bandung', '0821-6677-3300', 'putri.handayani99@gmail.com', 'G1P0A0', '25 Mei 2026', '01 Maret 2027', 8, '0009378657975', 'BPJS Kesehatan', '105/68 mmHg', '54 kg', '160 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-1, mual muntah ringan', 'dr. Bagus Nugroho, Sp.OG', '18 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0214', 'Yulia Kartika', '3603125808940001', 'Serang, 18 Agustus 1994', 31, 'O', 'Islam', 'Menikah', 'Andre Wijaya', '0822-3945-4999', 'Apoteker', 'Pegawai Negeri Sipil', 'Jl. Kenanga No. 30, Kec. Regol, Bandung', '0878-4433-2211', 'yulia.kartika@outlook.com', 'G2P0A1', '14 Februari 2026', '21 November 2026', 22, '0094875749118', 'Umum', '115/75 mmHg', '63 kg', '157 cm', 'Alergi debu', 'Kehamilan normal, trimester ke-2, riwayat keguguran 1x', 'dr. Larasati Wibowo, Sp.OG', '17 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0221', 'Rina Marlina', '3273098709910006', 'Jakarta, 07 September 1991', 34, 'A', 'Islam', 'Menikah', 'Bayu Aditya', '0821-6604-3490', 'Akuntan', 'Arsitek', 'Jl. Cihampelas No. 88, Kec. Coblong, Bandung', '0812-9900-1234', 'rina.marlina@gmail.com', 'G2P1A0', '05 Desember 2025', '12 September 2026', 31, '0060189555979', 'Umum', '120/80 mmHg', '70 kg', '160 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-3', 'dr. Bagus Nugroho, Sp.OG', '19 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0228', 'Fitriani Ramadhani', '3204057503970007', 'Bandung, 15 Maret 1997', 29, 'B', 'Islam', 'Menikah', 'Iqbal Maulana', '0813-2533-5422', 'Karyawan Bank', 'Arsitek', 'Jl. Pasteur No. 44, Kec. Sukajadi, Bandung', '0821-1122-3344', 'fitriani.ramadhani@gmail.com', 'G1P0A0', '18 Juni 2026', '25 Maret 2027', 5, '0010497465075', 'BPJS Kesehatan', '108/70 mmHg', '52 kg', '159 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-1', 'dr. Larasati Wibowo, Sp.OG', '16 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0235', 'Ayu Lestari', '3603118409890008', 'Serang, 18 September 1989', 36, 'O', 'Islam', 'Menikah', 'Hendra Gunawan', '0813-9088-1965', 'Dosen', 'Pegawai Bank', 'Jl. Setiabudi No. 15, Kec. Sukasari, Bandung', '0857-6677-8899', 'ayu.lestari89@gmail.com', 'G3P1A1', '07 Maret 2026', '12 Desember 2026', 19, '0042366712768', 'BPJS Kesehatan', '122/78 mmHg', '66 kg', '156 cm', 'Alergi udang', 'Kehamilan normal, trimester ke-2, riwayat keguguran 1x', 'dr. Bagus Nugroho, Sp.OG', '14 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0242', 'Wulan Sari', '3271034206960009', 'Depok, 02 Juni 1996', 30, 'AB', 'Islam', 'Menikah', 'Fajar Ramadhan', '0821-8053-5561', 'Perawat', 'Sales', 'Jl. Ir. H. Juanda No. 60, Kec. Coblong, Bandung', '0813-4455-6677', 'wulan.sari96@gmail.com', 'G2P1A0', '01 Oktober 2025', '08 Juli 2026', 38, '0056321223307', 'Asuransi Swasta (Prudential)', '128/84 mmHg', '74 kg', '161 cm', 'Tidak ada', 'Kehamilan aterm, persiapan persalinan', 'dr. Larasati Wibowo, Sp.OG', '21 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0249', 'Indah Permatasari', '3204069107930010', 'Bandung, 21 Juli 1993', 33, 'A', 'Kristen Katolik', 'Menikah', 'Teguh Santoso', '0821-5304-5619', 'Desainer Grafis', 'Karyawan Swasta', 'Jl. Dago No. 102, Kec. Coblong, Bandung', '0878-2233-4455', 'indah.permatasari@yahoo.com', 'G1P0A0', '27 April 2026', '01 Februari 2027', 12, '0026859952890', 'Umum', '112/72 mmHg', '57 kg', '163 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-1', 'dr. Bagus Nugroho, Sp.OG', '18 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0256', 'Nur Aisyah', '3273017805920011', 'Jakarta, 18 Mei 1992', 34, 'B', 'Islam', 'Menikah', 'Arief Budiman', '0878-7428-7521', 'Ibu Rumah Tangga', 'Pengusaha', 'Jl. Riau No. 25, Kec. Cibeunying Kaler, Bandung', '0812-6677-8899', 'nur.aisyah92@gmail.com', 'G2P1A0', '22 Januari 2026', '29 Oktober 2026', 26, '0061760313721', 'BPJS Kesehatan', '116/74 mmHg', '64 kg', '155 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-2', 'dr. Larasati Wibowo, Sp.OG', '20 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0263', 'Melati Putri', '3204058609940012', 'Bandung, 06 September 1994', 31, 'O', 'Islam', 'Menikah', 'Dimas Prakoso', '0812-2677-1003', 'Bidan', 'Tentara', 'Jl. Buah Batu No. 77, Kec. Bandung Kidul, Bandung', '0821-8899-0011', 'melati.putri94@gmail.com', 'G1P0A0', '20 Mei 2026', '25 Februari 2027', 9, '0028159013962', 'Asuransi Swasta (Allianz)', '106/68 mmHg', '53 kg', '158 cm', 'Alergi telur', 'Kehamilan normal, trimester ke-1, mual muntah ringan', 'dr. Bagus Nugroho, Sp.OG', '17 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0270', 'Sri Wahyuni', '3603127101880013', 'Serang, 11 Januari 1988', 38, 'A', 'Islam', 'Menikah', 'Joko Purnomo', '0823-6691-6966', 'Wiraswasta', 'Arsitek', 'Jl. Ahmad Yani No. 150, Kec. Kiaracondong, Bandung', '0857-1122-3344', 'sri.wahyuni88@gmail.com', 'G4P2A1', '09 November 2025', '16 Agustus 2026', 34, '0011777741215', 'Asuransi Swasta (Allianz)', '130/86 mmHg', '73 kg', '154 cm', 'Alergi penisilin', 'Kehamilan trimester ke-3, riwayat hipertensi ringan', 'dr. Larasati Wibowo, Sp.OG', '20 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0277', 'Ratna Juwita', '3204042505990014', 'Bandung, 25 Mei 1999', 27, 'B', 'Islam', 'Belum Menikah', '-', '-', 'Karyawan Swasta', '-', 'Jl. Soekarno-Hatta No. 210, Kec. Buahbatu, Bandung', '0813-5566-7788', 'ratna.juwita99@gmail.com', 'G1P0A0', '27 Maret 2026', '01 Januari 2027', 16, '0047280385280', 'Asuransi Swasta (Prudential)', '110/72 mmHg', '55 kg', '160 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-2', 'dr. Bagus Nugroho, Sp.OG', '15 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0284', 'Anisa Fitriyani', '3271055012950015', 'Depok, 10 Desember 1995', 30, 'AB', 'Islam', 'Menikah', 'Reza Firmansyah', '0823-2491-5278', 'Guru SMA', 'Notaris', 'Jl. Gegerkalong No. 33, Kec. Sukasari, Bandung', '0878-3344-5566', 'anisa.fitriyani@gmail.com', 'G2P0A1', '03 Februari 2026', '10 November 2026', 24, '0052538885393', 'BPJS Kesehatan', '114/76 mmHg', '61 kg', '157 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-2, riwayat keguguran 1x', 'dr. Larasati Wibowo, Sp.OG', '19 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0291', 'Dian Novita', '3204076307910016', 'Bandung, 23 Juli 1991', 35, 'O', 'Islam', 'Menikah', 'Yusuf Effendi', '0853-4714-4275', 'Pegawai Negeri Sipil', 'Notaris', 'Jl. Kopo No. 190, Kec. Bojongloa Kaler, Bandung', '0812-7788-9900', 'dian.novita91@gmail.com', 'G3P2A0', '22 September 2025', '29 Juni 2026', 40, '0075004743957', 'Asuransi Swasta (Allianz)', '126/80 mmHg', '75 kg', '159 cm', 'Tidak ada', 'Kehamilan aterm, persiapan persalinan segera', 'dr. Bagus Nugroho, Sp.OG', '21 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0298', 'Lestari Ningsih', '3603123009930017', 'Serang, 30 September 1993', 32, 'A', 'Islam', 'Menikah', 'Agus Salim', '0852-6974-2319', 'Bidan', 'Kontraktor', 'Jl. Pagarsih No. 40, Kec. Astanaanyar, Bandung', '0857-4455-6677', 'lestari.ningsih@gmail.com', 'G2P1A0', '03 Juni 2026', '10 Maret 2027', 7, '0013735379907', 'Asuransi Swasta (Allianz)', '109/70 mmHg', '56 kg', '161 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-1', 'dr. Larasati Wibowo, Sp.OG', '16 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0305', 'Yeni Kusuma', '3204083112860018', 'Bandung, 31 Desember 1986', 39, 'B', 'Kristen Protestan', 'Menikah', 'Wahyu Hidayat', '0852-2389-2964', 'Manajer HRD', 'Pengusaha', 'Jl. Ciumbuleuit No. 68, Kec. Cidadap, Bandung', '0821-9900-1122', 'yeni.kusuma86@gmail.com', 'G2P0A1', '29 November 2025', '05 September 2026', 29, '0037265167612', 'BPJS Kesehatan', '132/88 mmHg', '72 kg', '156 cm', 'Alergi debu', 'Kehamilan trimester ke-3, riwayat hipertensi, perlu pemantauan ketat', 'dr. Bagus Nugroho, Sp.OG', '20 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0312', 'Rosa Amelia', '3273029704980019', 'Jakarta, 04 Juli 1998', 28, 'O', 'Islam', 'Menikah', 'Bima Sakti', '0821-1451-3476', 'Karyawan Swasta', 'Tentara', 'Jl. Terusan Jakarta No. 55, Kec. Antapani, Bandung', '0813-6677-8899', 'rosa.amelia98@gmail.com', 'G1P0A0', '10 Desember 2025', '17 September 2026', 33, '0072997528820', 'BPJS Kesehatan', '117/76 mmHg', '65 kg', '160 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-3', 'dr. Larasati Wibowo, Sp.OG', '18 Juli 2026');
insert into pasien (rm, nama, nik, ttl, usia, gol, agama, status, suami, no_hp_suami, pekerjaan, pekerjaan_suami, alamat, telp, email, obstetri, hpht, hpl, usia_kehamilan, no_bpjs, metode_bayar, tensi, bb, tb, alergi, diagnosa, dokter, kunjungan) values ('RM-24-0319', 'Kartini Dewi', '3204042104920020', 'Bandung, 21 April 1992', 34, 'AB', 'Islam', 'Menikah', 'Eko Prasetyo', '0813-9627-3281', 'Wirausaha', 'Sales', 'Jl. Ranca Bentang No. 18, Kec. Cimahi Selatan, Bandung', '0878-5566-7788', 'kartini.dewi92@gmail.com', 'G2P1A0', '20 Februari 2026', '27 November 2026', 20, '0033043483954', 'Asuransi Swasta (Prudential)', '119/78 mmHg', '62 kg', '162 cm', 'Tidak ada', 'Kehamilan normal, trimester ke-2', 'dr. Bagus Nugroho, Sp.OG', '19 Juli 2026');

-- Antrian hari ini
insert into antrian (no, nama, jam, dokter, status) values ('A-01', 'Ni Made Sartika', '08:15', 'dr. Bagus Nugroho, Sp.OG', 'selesai');
insert into antrian (no, nama, jam, dokter, status) values ('A-02', 'Wulan Sari', '08:45', 'dr. Larasati Wibowo, Sp.OG', 'selesai');
insert into antrian (no, nama, jam, dokter, status) values ('A-03', 'Dian Novita', '09:20', 'dr. Bagus Nugroho, Sp.OG', 'selesai');
insert into antrian (no, nama, jam, dokter, status) values ('A-04', 'Siti Rahmawati', '09:45', 'Ratna Kusumawati, S.Tr.Keb', 'selesai');
insert into antrian (no, nama, jam, dokter, status) values ('A-05', 'Reni Kusnadi (pasien baru)', '10:00', 'Ratna Kusumawati, S.Tr.Keb', 'diperiksa');
insert into antrian (no, nama, jam, dokter, status) values ('A-06', 'Yuni Astuti (pasien baru)', '10:30', 'dr. Larasati Wibowo, Sp.OG', 'menunggu');
insert into antrian (no, nama, jam, dokter, status) values ('A-07', 'Rina Marlina', '11:00', 'Ratna Kusumawati, S.Tr.Keb', 'menunggu');
insert into antrian (no, nama, jam, dokter, status) values ('A-08', 'Fitriani Ramadhani', '11:30', 'dr. Larasati Wibowo, Sp.OG', 'menunggu');
insert into antrian (no, nama, jam, dokter, status) values ('A-09', 'Sari Handoko (pasien baru)', '14:15', 'dr. Bagus Nugroho, Sp.OG', 'menunggu');
insert into antrian (no, nama, jam, dokter, status) values ('A-10', 'Ayu Lestari', '14:45', 'dr. Bagus Nugroho, Sp.OG', 'menunggu');

-- Jadwal praktik mingguan (dinormalisasi per slot)
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Senin', 'dr. Larasati Wibowo, Sp.OG', '08.00–14.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Senin', 'Ratna Kusumawati, S.Tr.Keb', '08.00–16.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Senin', 'dr. Bagus Nugroho, Sp.OG', '14.00–20.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Selasa', 'dr. Larasati Wibowo, Sp.OG', '08.00–14.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Selasa', 'Ratna Kusumawati, S.Tr.Keb', '08.00–16.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Selasa', 'dr. Bagus Nugroho, Sp.OG', '14.00–20.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Rabu', 'dr. Larasati Wibowo, Sp.OG', '08.00–14.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Rabu', 'Ratna Kusumawati, S.Tr.Keb', '08.00–16.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Rabu', 'dr. Melati Wijaya, Sp.OG(K)', '09.00–15.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Rabu', 'dr. Bagus Nugroho, Sp.OG', '14.00–20.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Kamis', 'dr. Larasati Wibowo, Sp.OG', '08.00–14.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Kamis', 'Ratna Kusumawati, S.Tr.Keb', '08.00–16.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Kamis', 'dr. Bagus Nugroho, Sp.OG', '14.00–20.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Jumat', 'dr. Larasati Wibowo, Sp.OG', '08.00–14.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Jumat', 'Ratna Kusumawati, S.Tr.Keb', '08.00–16.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Jumat', 'dr. Melati Wijaya, Sp.OG(K)', '09.00–15.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Jumat', 'dr. Bagus Nugroho, Sp.OG', '14.00–20.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Sabtu', 'Dewi Anjani, S.Tr.Keb', '08.00–18.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Sabtu', 'dr. Bagus Nugroho, Sp.OG', '14.00–20.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Minggu', 'Dewi Anjani, S.Tr.Keb', '08.00–18.00');
insert into jadwal_praktik (hari, dokter, jam_praktik) values ('Minggu', 'dr. Melati Wijaya, Sp.OG(K)', '09.00–15.00');
