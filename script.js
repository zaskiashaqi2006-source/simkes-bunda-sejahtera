// Logic aplikasi SIMKes - Poli Kandungan
document.querySelectorAll(".tab-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("view-"+btn.dataset.view).classList.add("active");
  });
});

// ---------- Helper: nomor rekam medis otomatis ----------
function nextRmCode(){
  let maxNum = 0;
  patients.forEach(p=>{
    const m = String(p.rm).match(/(\d+)$/);
    if(m){ const n = parseInt(m[1],10); if(n > maxNum) maxNum = n; }
  });
  return "RM-24-" + String(maxNum + 1).padStart(4,"0");
}

// ---------- Toast ----------
function showToast(message, type="success"){
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast" + (type === "error" ? " error" : "");
  el.textContent = message;
  container.appendChild(el);
  setTimeout(()=>{
    el.classList.add("fade-out");
    setTimeout(()=> el.remove(), 300);
  }, 2800);
}

function renderDashboard(){
  const total = patients.length;
  const t1 = patients.filter(p=>p.usiaKehamilan<=13).length;
  const t2 = patients.filter(p=>p.usiaKehamilan>13 && p.usiaKehamilan<=27).length;
  const t3 = patients.filter(p=>p.usiaKehamilan>27).length;
  const kunjunganHariIni = queueToday.length;
  const avgAge = Math.round(patients.reduce((a,p)=>a+p.usia,0)/total);

  document.getElementById("statGrid").innerHTML = `
    <div class="stat-card"><div class="s-label">Total Pasien Terdaftar</div><div class="s-value">${total}</div><div class="s-sub">Poli Kandungan &amp; Kebidanan</div></div>
    <div class="stat-card"><div class="s-label">Kunjungan Hari Ini</div><div class="s-value">${kunjunganHariIni}</div><div class="s-sub">Termasuk pasien baru</div></div>
    <div class="stat-card"><div class="s-label">Tenaga Medis Aktif</div><div class="s-value">${doctors.length}</div><div class="s-sub">3 Dokter Sp.OG, 2 Bidan</div></div>
    <div class="stat-card"><div class="s-label">Rata-rata Usia Pasien</div><div class="s-value">${avgAge}</div><div class="s-sub">tahun</div></div>
  `;

  const triData = [
    {label:"Trimester 1",count:t1,color:"linear-gradient(90deg,#C9A66B,#E0C495)"},
    {label:"Trimester 2",count:t2,color:"linear-gradient(90deg,#C97B84,#E3A6AD)"},
    {label:"Trimester 3",count:t3,color:"linear-gradient(90deg,#2D5F5D,#4C8C77)"}
  ];
  document.getElementById("triChart").innerHTML = triData.map(t=>`
    <div class="tri-bar-row">
      <div class="tri-label">${t.label}</div>
      <div class="tri-track"><div class="tri-fill" style="width:${(t.count/total)*100}%;background:${t.color}"></div></div>
      <div class="tri-count">${t.count}</div>
    </div>
  `).join("");

  const recent = [...patients].sort((a,b)=> new Date(b.kunjungan.split(" ").reverse().join("-")) - new Date(a.kunjungan.split(" ").reverse().join("-"))).slice(0,6);
  document.getElementById("recentList").innerHTML = recent.map(p=>`
    <li><span class="m-name">${p.nama}</span><span class="m-meta">${p.kunjungan}</span></li>
  `).join("");
}

let activeIndex = 0;
function initials(name){ return name.split(" ").map(n=>n[0]).slice(0,2).join("").toUpperCase(); }

function renderList(filter=""){
  const listEl = document.getElementById("patientList");
  listEl.innerHTML = "";
  const filtered = patients.filter(p => !filter || p.nama.toLowerCase().includes(filter) || p.rm.toLowerCase().includes(filter));

  if(filtered.length === 0){
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="es-title">Data tidak ditemukan</div>
        <div class="es-sub">Coba kata kunci lain, atau periksa kembali ejaan nama / no. rekam medis.</div>
      </div>`;
    return;
  }

  filtered.forEach((p)=>{
    const i = patients.indexOf(p);
    const div = document.createElement("div");
    div.className = "patient-item" + (i===activeIndex ? " active" : "");
    div.onclick = ()=>{ activeIndex=i; renderList(document.getElementById("searchInput").value.toLowerCase()); renderDetail(); };
    div.innerHTML = `
      <div class="p-avatar">${initials(p.nama)}</div>
      <div>
        <div class="p-name">${p.nama}</div>
        <div class="p-sub">${p.usia} th &middot; Hamil ${p.usiaKehamilan} minggu</div>
        <div class="p-rm">${p.rm}</div>
      </div>`;
    listEl.appendChild(div);
  });
}

function trimesterLabel(week){ if(week<=13) return "Trimester 1"; if(week<=27) return "Trimester 2"; return "Trimester 3"; }

function renderDetail(){
  if(patients.length === 0){
    document.getElementById("detailPanel").innerHTML = `
      <div class="empty-state">
        <div class="es-title">Belum ada data pasien</div>
        <div class="es-sub">Klik tombol "+ Tambah Pasien" di panel sebelah kiri untuk menambahkan data pasien baru.</div>
      </div>`;
    return;
  }
  if(activeIndex >= patients.length) activeIndex = 0;
  const p = patients[activeIndex];
  const pct = Math.min(100, Math.round((p.usiaKehamilan/40)*100));
  document.getElementById("detailPanel").innerHTML = `
    <div class="detail-top">
      <div><h2>${p.nama}</h2><div class="rm-code">${p.rm} &middot; NIK ${p.nik}</div></div>
      <div class="detail-actions">
        <button class="action-btn edit" id="editPatientBtn" type="button">Edit</button>
        <button class="action-btn delete" id="deletePatientBtn" type="button">Hapus</button>
        <div class="status-pill">Pasien Aktif</div>
      </div>
    </div>
    <div class="gestation-block">
      <div class="g-label">Usia Kehamilan</div>
      <div class="g-row">
        <div class="g-week">${p.usiaKehamilan}<span style="font-size:14px;font-weight:500;"> mgg</span></div>
        <div class="g-bar-wrap">
          <div class="g-bar"><div class="g-bar-fill" style="width:${pct}%"></div></div>
          <div class="g-trimesters"><span>Trimester 1</span><span>Trimester 2</span><span>Trimester 3</span></div>
        </div>
      </div>
      <div class="g-hpl"><strong>${trimesterLabel(p.usiaKehamilan)}</strong> &middot; HPL: ${p.hpl}</div>
    </div>
    <div class="section-label">Data Pribadi</div>
    <div class="field-grid">
      <div class="field"><div class="f-label">Nama Lengkap</div><div class="f-value">${p.nama}</div></div>
      <div class="field"><div class="f-label">NIK</div><div class="f-value mono">${p.nik}</div></div>
      <div class="field"><div class="f-label">Tempat, Tanggal Lahir</div><div class="f-value">${p.ttl}</div></div>
      <div class="field"><div class="f-label">Usia</div><div class="f-value">${p.usia} tahun</div></div>
      <div class="field"><div class="f-label">Golongan Darah</div><div class="f-value">${p.gol}</div></div>
      <div class="field"><div class="f-label">Agama</div><div class="f-value">${p.agama}</div></div>
      <div class="field"><div class="f-label">Status Pernikahan</div><div class="f-value">${p.status}</div></div>
      <div class="field"><div class="f-label">Nama Suami</div><div class="f-value">${p.suami}</div></div>
      <div class="field"><div class="f-label">No. HP Suami</div><div class="f-value mono">${p.noHpSuami}</div></div>
      <div class="field"><div class="f-label">Pekerjaan</div><div class="f-value">${p.pekerjaan}</div></div>
      <div class="field"><div class="f-label">Pekerjaan Suami</div><div class="f-value">${p.pekerjaanSuami}</div></div>
      <div class="field"><div class="f-label">Alamat</div><div class="f-value">${p.alamat}</div></div>
      <div class="field"><div class="f-label">No. Telepon</div><div class="f-value mono">${p.telp}</div></div>
      <div class="field"><div class="f-label">Email</div><div class="f-value mono">${p.email}</div></div>
    </div>
    <div class="section-label">Data Kebidanan</div>
    <div class="field-grid">
      <div class="field"><div class="f-label">Riwayat Obstetri (G P A)</div><div class="f-value">${p.obstetri}</div></div>
      <div class="field"><div class="f-label">HPHT</div><div class="f-value">${p.hpht}</div></div>
      <div class="field"><div class="f-label">HPL</div><div class="f-value">${p.hpl}</div></div>
      <div class="field"><div class="f-label">Usia Kehamilan</div><div class="f-value">${p.usiaKehamilan} minggu</div></div>
    </div>
    <div class="section-label">Data Administrasi</div>
    <div class="field-grid">
      <div class="field"><div class="f-label">No. BPJS / Asuransi</div><div class="f-value mono">${p.noBpjs}</div></div>
      <div class="field"><div class="f-label">Metode Pembayaran</div><div class="f-value">${p.metodeBayar}</div></div>
    </div>
    <div class="section-label">Data Pemeriksaan</div>
    <div class="field-grid">
      <div class="field"><div class="f-label">Tekanan Darah</div><div class="f-value">${p.tensi}</div></div>
      <div class="field"><div class="f-label">Berat Badan</div><div class="f-value">${p.bb}</div></div>
      <div class="field"><div class="f-label">Tinggi Badan</div><div class="f-value">${p.tb}</div></div>
      <div class="field"><div class="f-label">Riwayat Alergi</div><div class="f-value">${p.alergi}</div></div>
      <div class="field"><div class="f-label">Diagnosa / Keluhan</div><div class="f-value">${p.diagnosa}</div></div>
      <div class="field"><div class="f-label">Dokter Penanggung Jawab</div><div class="f-value">${p.dokter}</div></div>
      <div class="field"><div class="f-label">Tanggal Kunjungan Terakhir</div><div class="f-value">${p.kunjungan}</div></div>
    </div>
  `;
  document.getElementById("editPatientBtn").addEventListener("click", ()=> openPatientModal("edit", p.rm));
  document.getElementById("deletePatientBtn").addEventListener("click", ()=> deletePatient(p.rm));
}
function filterList(){ renderList(document.getElementById("searchInput").value.toLowerCase()); }

function renderQueue(){
  document.getElementById("todayChip").textContent = "Hari ini: Selasa, 21 Juli 2026";
  document.getElementById("queueBody").innerHTML = queueToday.map(q=>`
    <tr>
      <td class="no-antrian">${q.no}</td>
      <td>${q.nama}</td>
      <td>${q.jam}</td>
      <td>${q.dokter}</td>
      <td><span class="badge ${q.status}">${q.status==='selesai'?'Selesai':q.status==='diperiksa'?'Sedang Diperiksa':'Menunggu'}</span></td>
    </tr>
  `).join("");

  document.getElementById("scheduleGrid").innerHTML = scheduleWeek.map(d=>`
    <div class="sched-card">
      <div class="sc-day">${d.hari}</div>
      <ul>${d.slot.map(s=>`<li><span>${s[0]}</span><span class="sc-time">${s[1]}</span></li>`).join("")}</ul>
    </div>
  `).join("");
}

function renderDoctors(){
  document.getElementById("doctorGrid").innerHTML = doctors.map(d=>`
    <div class="doctor-card">
      <div class="doc-top">
        <div class="doc-avatar">${d.inisial}</div>
        <div><h3>${d.nama}</h3><div class="doc-spec">${d.spesialisasi}</div></div>
      </div>
      <div class="doc-field"><span>No. STR</span><span>${d.str}</span></div>
      <div class="doc-field"><span>Pengalaman</span><span>${d.pengalaman}</span></div>
      <div class="doc-field"><span>Jam Praktik</span><span>${d.jadwal}</span></div>
      <div class="doc-field"><span>Pasien Ditangani Hari Ini</span><span>${d.pasienHariIni} pasien</span></div>
    </div>
  `).join("");
}

function renderMonthlyChart(){
  const max = Math.max(...monthlyVisits.map(m=>m.jumlah));
  document.getElementById("monthlyChart").innerHTML = monthlyVisits.map(m=>`
    <div class="mc-col">
      <div class="mc-bar-track">
        <div class="mc-bar" style="height:${Math.round((m.jumlah/max)*100)}%">
          <span class="mc-value">${m.jumlah}</span>
        </div>
      </div>
      <div class="mc-label">${m.bulan}</div>
    </div>
  `).join("");
}

function renderProfile(){
  const h = hospitalProfile;
  document.getElementById("profilContent").innerHTML = `
    <div class="profile-hero">
      <img src="assets/logo.png" alt="Logo ${h.namaResmi}">
      <div>
        <h2>${h.namaResmi}</h2>
        <p>Berdiri sejak ${h.berdiri} &middot; ${h.alamat}</p>
      </div>
    </div>
    <div class="profile-grid">
      <div class="profile-block">
        <h3>Kontak &amp; Jam Operasional</h3>
        <p>Telepon: ${h.telepon}<br>Email: ${h.email}<br>${h.jamOperasional}</p>
      </div>
      <div class="profile-block">
        <h3>Visi</h3>
        <p>${h.visi}</p>
      </div>
    </div>
    <div class="profile-block">
      <h3>Misi</h3>
      <ul>${h.misi.map(m=>`<li>${m}</li>`).join("")}</ul>
    </div>
    <div class="profile-block">
      <h3>Layanan Unggulan</h3>
      <div class="service-tags">${h.layanan.map(l=>`<span class="service-tag">${l}</span>`).join("")}</div>
    </div>
  `;
}

// ---------- Memuat semua data dari Supabase ----------
let dataLoaded = false;

async function initAppData(){
  if(dataLoaded) return;

  if(!SUPABASE_URL || SUPABASE_URL.includes("GANTI_DENGAN") || !SUPABASE_ANON_KEY || SUPABASE_ANON_KEY.includes("GANTI_DENGAN")){
    showToast("config.js belum diisi Project URL & anon key Supabase.", "error");
    document.getElementById("statGrid").innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><div class="es-title">Belum terhubung ke database</div><div class="es-sub">Lengkapi SUPABASE_URL dan SUPABASE_ANON_KEY di file config.js, lalu refresh halaman ini.</div></div>`;
    return;
  }

  try{
    const [dokterData, pasienData, antrianData, jadwalData] = await Promise.all([
      dbFetchDokter(), dbFetchPasien(), dbFetchAntrian(), dbFetchJadwal()
    ]);
    doctors = dokterData;
    patients = pasienData;
    queueToday = antrianData;
    scheduleWeek = jadwalData;
    dataLoaded = true;

    renderDashboard();
    renderList();
    renderDetail();
    renderQueue();
    renderDoctors();
    renderMonthlyChart();
    renderProfile();
  }catch(err){
    console.error("Gagal memuat data dari Supabase:", err);
    showToast("Gagal memuat data dari database. Cek koneksi/config.js.", "error");
    document.getElementById("statGrid").innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><div class="es-title">Gagal memuat data</div><div class="es-sub">Pastikan supabase_setup.sql sudah dijalankan dan config.js sudah benar. Detail error ada di console browser (F12).</div></div>`;
  }
}

// ---------- Modal Tambah / Edit Pasien ----------
const patientModalOverlay = document.getElementById("patientModalOverlay");
const patientForm = document.getElementById("patientForm");
let modalMode = "add";
let editingRm = null;

function populateDoctorSelect(){
  document.getElementById("f_dokter").innerHTML = doctors.map(d=>`<option value="${d.nama}">${d.nama}</option>`).join("");
}

function fillFormFromPatient(p){
  const setVal = (id, val) => { document.getElementById(id).value = val ?? ""; };
  setVal("f_nama", p.nama); setVal("f_nik", p.nik); setVal("f_ttl", p.ttl); setVal("f_usia", p.usia);
  setVal("f_gol", p.gol); setVal("f_agama", p.agama); setVal("f_status", p.status);
  setVal("f_suami", p.suami); setVal("f_noHpSuami", p.noHpSuami); setVal("f_pekerjaan", p.pekerjaan);
  setVal("f_pekerjaanSuami", p.pekerjaanSuami); setVal("f_alamat", p.alamat); setVal("f_telp", p.telp);
  setVal("f_email", p.email); setVal("f_obstetri", p.obstetri); setVal("f_hpht", p.hpht);
  setVal("f_hpl", p.hpl); setVal("f_usiaKehamilan", p.usiaKehamilan); setVal("f_noBpjs", p.noBpjs);
  setVal("f_metodeBayar", p.metodeBayar); setVal("f_tensi", p.tensi); setVal("f_bb", p.bb);
  setVal("f_tb", p.tb); setVal("f_alergi", p.alergi); setVal("f_diagnosa", p.diagnosa);
  setVal("f_dokter", p.dokter); setVal("f_kunjungan", p.kunjungan);
}

function openPatientModal(mode, rm=null){
  modalMode = mode;
  editingRm = rm;
  populateDoctorSelect();
  document.getElementById("modalTitle").textContent = mode === "edit" ? "Edit Data Pasien" : "Tambah Pasien Baru";
  document.getElementById("modalSubmitBtn").textContent = mode === "edit" ? "Simpan Perubahan" : "Simpan Pasien";
  if(mode === "edit"){
    const p = patients.find(x=>x.rm === rm);
    if(!p) return;
    fillFormFromPatient(p);
  } else {
    patientForm.reset();
    document.getElementById("f_gol").value = "O";
    document.getElementById("f_status").value = "Menikah";
    document.getElementById("f_metodeBayar").value = "Umum";
  }
  patientModalOverlay.classList.add("show");
}
function closePatientModal(){ patientModalOverlay.classList.remove("show"); }

document.getElementById("addPatientBtn").addEventListener("click", ()=> openPatientModal("add"));
document.getElementById("modalCloseBtn").addEventListener("click", closePatientModal);
document.getElementById("modalCancelBtn").addEventListener("click", closePatientModal);
patientModalOverlay.addEventListener("click", (e)=>{ if(e.target === patientModalOverlay) closePatientModal(); });

patientForm.addEventListener("submit", async (e)=>{
  e.preventDefault();
  const val = (id) => document.getElementById(id).value.trim();
  const data = {
    nama: val("f_nama"), nik: val("f_nik"), ttl: val("f_ttl"), usia: parseInt(val("f_usia"),10),
    gol: val("f_gol"), agama: val("f_agama"), status: val("f_status"),
    suami: val("f_suami") || "-", noHpSuami: val("f_noHpSuami") || "-",
    pekerjaan: val("f_pekerjaan"), pekerjaanSuami: val("f_pekerjaanSuami") || "-",
    alamat: val("f_alamat"), telp: val("f_telp"), email: val("f_email"),
    obstetri: val("f_obstetri"), hpht: val("f_hpht"), hpl: val("f_hpl"),
    usiaKehamilan: parseInt(val("f_usiaKehamilan"),10), noBpjs: val("f_noBpjs") || "-",
    metodeBayar: val("f_metodeBayar"), tensi: val("f_tensi"), bb: val("f_bb"), tb: val("f_tb"),
    alergi: val("f_alergi") || "Tidak ada", diagnosa: val("f_diagnosa"),
    dokter: val("f_dokter"), kunjungan: val("f_kunjungan")
  };

  const submitBtn = document.getElementById("modalSubmitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Menyimpan...";

  try{
    if(modalMode === "edit" && editingRm){
      await dbUpdatePasien(editingRm, { rm: editingRm, ...data });
      const idx = patients.findIndex(p=>p.rm === editingRm);
      if(idx > -1){ patients[idx] = { ...patients[idx], ...data }; activeIndex = idx; }
      showToast("Data pasien berhasil diperbarui.");
    } else {
      const rm = nextRmCode();
      const newPatient = { rm, ...data };
      await dbInsertPasien(newPatient);
      patients.push(newPatient);
      activeIndex = patients.length - 1;
      showToast("Pasien baru berhasil ditambahkan.");
    }
    closePatientModal();
    renderList(document.getElementById("searchInput").value.toLowerCase());
    renderDetail();
    renderDashboard();
  }catch(err){
    console.error("Gagal menyimpan data pasien:", err);
    showToast("Gagal menyimpan ke database. Coba lagi.", "error");
  }finally{
    submitBtn.disabled = false;
    submitBtn.textContent = modalMode === "edit" ? "Simpan Perubahan" : "Simpan Pasien";
  }
});

async function deletePatient(rm){
  const p = patients.find(x=>x.rm === rm);
  if(!p) return;
  const confirmed = confirm(`Hapus data pasien "${p.nama}"? Tindakan ini tidak bisa dibatalkan.`);
  if(!confirmed) return;
  try{
    await dbDeletePasien(rm);
    patients = patients.filter(x=>x.rm !== rm);
    activeIndex = 0;
    renderList(document.getElementById("searchInput").value.toLowerCase());
    renderDetail();
    renderDashboard();
    showToast(`Data pasien "${p.nama}" telah dihapus.`, "error");
  }catch(err){
    console.error("Gagal menghapus data pasien:", err);
    showToast("Gagal menghapus di database. Coba lagi.", "error");
  }
}

async function resetPatients(){
  const confirmed = confirm("Reset data pasien ke 20 data awal? Semua tambahan/perubahan/hapus yang kamu buat di database akan hilang.");
  if(!confirmed) return;
  const btn = document.getElementById("resetPatientsBtn");
  btn.disabled = true;
  btn.textContent = "Mereset...";
  try{
    const { error: delError } = await sb.from("pasien").delete().neq("rm", "___none___");
    if(delError) throw delError;
    const rows = DEFAULT_PATIENTS.map(mapJsPasienToDb);
    const { error: insError } = await sb.from("pasien").insert(rows);
    if(insError) throw insError;
    patients = JSON.parse(JSON.stringify(DEFAULT_PATIENTS));
    activeIndex = 0;
    renderList(document.getElementById("searchInput").value.toLowerCase());
    renderDetail();
    renderDashboard();
    showToast("Data pasien berhasil direset ke 20 data awal.");
  }catch(err){
    console.error("Gagal mereset data pasien:", err);
    showToast("Gagal mereset database. Coba lagi.", "error");
  }finally{
    btn.disabled = false;
    btn.textContent = "Reset";
  }
}
document.getElementById("resetPatientsBtn").addEventListener("click", resetPatients);

// ---------- Auth & Splash ----------
const SPLASH_DURATION = 8000;
const AUTH_KEY = "simkes_auth";
const DEMO_USER = "admin";
const DEMO_PASS = "bunda123";

function showApp(){
  document.getElementById('loginScreen').classList.remove('show');
  document.getElementById('appShell').classList.add('show');
  initAppData();
}
function showLogin(){
  document.getElementById('appShell').classList.remove('show');
  document.getElementById('loginScreen').classList.add('show');
}

// animate the ring percentage counter alongside the CSS ring-fill animation
(function animateRingPercent(){
  const el = document.getElementById('ringPercent');
  const start = performance.now();
  function tick(now){
    const progress = Math.min(1, (now - start) / SPLASH_DURATION);
    el.textContent = Math.round(progress * 100) + '%';
    if(progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('splash').classList.add('hide');
    document.body.classList.remove('pre-auth');
    if(localStorage.getItem(AUTH_KEY) === '1'){
      showApp();
    } else {
      showLogin();
    }
  }, SPLASH_DURATION);
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  const errEl = document.getElementById('loginError');
  const card = document.querySelector('.login-card');

  if(user.toLowerCase() === DEMO_USER && pass === DEMO_PASS){
    localStorage.setItem(AUTH_KEY, '1');
    errEl.textContent = '';
    showApp();
    showToast('Login berhasil, selamat datang!');
  } else {
    errEl.textContent = 'Username atau kata sandi salah. Silakan coba lagi.';
    card.classList.remove('shake');
    void card.offsetWidth; // restart animation
    card.classList.add('shake');
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem(AUTH_KEY);
  document.getElementById('loginForm').reset();
  document.getElementById('loginError').textContent = '';
  showLogin();
  showToast('Anda telah keluar dari sistem.');
});
