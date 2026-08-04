// Data SIMKes - Poli Kandungan Bunda Sejahtera Women's & Children's Hospital
//
// PERUBAHAN PENTING: mulai versi ini, data pasien, dokter, antrian, dan jadwal
// praktik TIDAK lagi disimpan di file ini — semuanya diambil langsung dari
// database Supabase (lihat config.js dan db.js). File ini hanya menyimpan data
// statis yang bersifat tampilan/presentasi saja.

let patients = [];   // diisi otomatis dari Supabase saat aplikasi dimuat (lihat db.js)
let doctors = [];    // diisi otomatis dari Supabase saat aplikasi dimuat (lihat db.js)
let queueToday = []; // diisi otomatis dari Supabase saat aplikasi dimuat (lihat db.js)
let scheduleWeek = []; // diisi otomatis dari Supabase saat aplikasi dimuat (lihat db.js)

// Data dummy kunjungan pasien per bulan (untuk grafik dashboard)
const monthlyVisits = [
  {bulan:"Feb",jumlah:126},
  {bulan:"Mar",jumlah:141},
  {bulan:"Apr",jumlah:149},
  {bulan:"Mei",jumlah:155},
  {bulan:"Jun",jumlah:163},
  {bulan:"Jul",jumlah:178}
];

// Data profil rumah sakit (untuk halaman Profil RS)
const hospitalProfile = {
  namaResmi:"Bunda Sejahtera Women's & Children's Hospital",
  namaSingkat:"RS Bunda Sejahtera",
  berdiri:"2011",
  alamat:"Jl. Ir. H. Juanda No. 88, Kec. Coblong, Kota Bandung, Jawa Barat 40135",
  telepon:"(022) 8765-4321",
  email:"info@bundasejahtera-hospital.co.id",
  jamOperasional:"Poli Kandungan & Kebidanan: Senin–Minggu, 08.00–20.00 · IGD: 24 Jam",
  visi:"Menjadi rumah sakit ibu dan anak pilihan utama yang unggul dalam pelayanan kesehatan perempuan dan anak, dengan sentuhan kasih dan dukungan teknologi modern.",
  misi:[
    "Memberikan pelayanan kesehatan ibu dan anak yang aman, akurat, dan manusiawi.",
    "Mengembangkan kompetensi tenaga medis secara berkelanjutan.",
    "Menghadirkan fasilitas dan teknologi kesehatan yang modern dan terpercaya.",
    "Membangun kemitraan dengan pasien melalui edukasi dan komunikasi yang terbuka."
  ],
  layanan:["Poli Kandungan & Kebidanan","USG 4 Dimensi","Ruang Bersalin (VK)","Perinatologi & NICU","Laktasi & Edukasi Ibu Menyusui","Imunisasi Anak"]
};
