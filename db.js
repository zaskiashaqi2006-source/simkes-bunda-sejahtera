// ============================================================
// db.js — lapisan komunikasi ke database Supabase (PostgreSQL)
// Semua fungsi di sini mengembalikan Promise (harus dipanggil dengan await).
// ============================================================

function mapDbPasienToJs(row) {
  return {
    rm: row.rm, nama: row.nama, nik: row.nik, ttl: row.ttl, usia: row.usia, gol: row.gol,
    agama: row.agama, status: row.status, suami: row.suami, noHpSuami: row.no_hp_suami,
    pekerjaan: row.pekerjaan, pekerjaanSuami: row.pekerjaan_suami, alamat: row.alamat,
    telp: row.telp, email: row.email, obstetri: row.obstetri, hpht: row.hpht, hpl: row.hpl,
    usiaKehamilan: row.usia_kehamilan, noBpjs: row.no_bpjs, metodeBayar: row.metode_bayar,
    tensi: row.tensi, bb: row.bb, tb: row.tb, alergi: row.alergi, diagnosa: row.diagnosa,
    dokter: row.dokter, kunjungan: row.kunjungan,
  };
}

function mapJsPasienToDb(p) {
  return {
    rm: p.rm, nama: p.nama, nik: p.nik, ttl: p.ttl, usia: p.usia, gol: p.gol,
    agama: p.agama, status: p.status, suami: p.suami, no_hp_suami: p.noHpSuami,
    pekerjaan: p.pekerjaan, pekerjaan_suami: p.pekerjaanSuami, alamat: p.alamat,
    telp: p.telp, email: p.email, obstetri: p.obstetri, hpht: p.hpht, hpl: p.hpl,
    usia_kehamilan: p.usiaKehamilan, no_bpjs: p.noBpjs, metode_bayar: p.metodeBayar,
    tensi: p.tensi, bb: p.bb, tb: p.tb, alergi: p.alergi, diagnosa: p.diagnosa,
    dokter: p.dokter, kunjungan: p.kunjungan,
  };
}

function mapDbDokterToJs(row) {
  return {
    nama: row.nama, spesialisasi: row.spesialisasi, str: row.str,
    pengalaman: row.pengalaman, jadwal: row.jadwal,
    pasienHariIni: row.pasien_hari_ini, inisial: row.inisial,
  };
}

// ---------- READ ----------

async function dbFetchPasien() {
  const { data, error } = await sb.from("pasien").select("*").order("rm", { ascending: true });
  if (error) throw error;
  return data.map(mapDbPasienToJs);
}

async function dbFetchDokter() {
  const { data, error } = await sb.from("dokter").select("*").order("nama", { ascending: true });
  if (error) throw error;
  return data.map(mapDbDokterToJs);
}

async function dbFetchAntrian() {
  const { data, error } = await sb.from("antrian").select("*").order("no", { ascending: true });
  if (error) throw error;
  return data.map((row) => ({ no: row.no, nama: row.nama, jam: row.jam, dokter: row.dokter, status: row.status }));
}

async function dbFetchJadwal() {
  const { data, error } = await sb.from("jadwal_praktik").select("*").order("id", { ascending: true });
  if (error) throw error;
  // kelompokkan baris flat (hari, dokter, jamPraktik) menjadi { hari, slot: [[dokter, jam], ...] }
  const order = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  const grouped = {};
  for (const row of data) {
    if (!grouped[row.hari]) grouped[row.hari] = [];
    grouped[row.hari].push([row.dokter, row.jam_praktik]);
  }
  return order.filter((h) => grouped[h]).map((h) => ({ hari: h, slot: grouped[h] }));
}

// ---------- WRITE (khusus tabel pasien — modul Data Pasien) ----------

async function dbInsertPasien(p) {
  const { error } = await sb.from("pasien").insert([mapJsPasienToDb(p)]);
  if (error) throw error;
}

async function dbUpdatePasien(rm, p) {
  const { error } = await sb.from("pasien").update(mapJsPasienToDb(p)).eq("rm", rm);
  if (error) throw error;
}

async function dbDeletePasien(rm) {
  const { error } = await sb.from("pasien").delete().eq("rm", rm);
  if (error) throw error;
}

async function dbNextRmCode(currentPatients) {
  let maxNum = 0;
  currentPatients.forEach((p) => {
    const m = String(p.rm).match(/(\d+)$/);
    if (m) { const n = parseInt(m[1], 10); if (n > maxNum) maxNum = n; }
  });
  return "RM-24-" + String(maxNum + 1).padStart(4, "0");
}
