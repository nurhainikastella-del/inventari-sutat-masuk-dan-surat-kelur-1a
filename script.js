/* ============================================================
    DATA & STATE GLOBAL
   ============================================================
   Data disimpan di localStorage supaya tetap ada walau pindah
   halaman (karena sekarang tiap menu = file HTML terpisah,
   bukan lagi single-page app).
*/
let editId = null;
let currentType = 'masuk';
let tujuanList = [];
let uploadedPdfBase64 = ""; // Menampung sementara file PDF hasil upload form

const SEED_DATA = {
  masuk: [
    {
      id: 'SM001', nomor: '001/IN/VI/2026', perihal: 'Undangan Rapat Koordinasi',
      pengirim: 'Dinas Pendidikan Kota', tgl: '2026-06-01',
      penerima: 'Kepala Bagian Umum', sifat: 'Penting', klasifikasi: 'Resmi',
      status: 'selesai', catatan: 'Telah ditindaklanjuti', pdfData: '',
      fisik: { jenis: 'Surat Resmi', lembar: 2, lampiran: 'Agenda Rapat', kondisi: 'Baik', lokasi: 'Rak A-01' },
      tujuan: [{ nama: 'Kabag Umum', jabatan: 'Kepala Bagian Umum', tgl: '2026-06-02', via: 'Langsung' }],
      riwayat: [
        { tgl: '2026-06-01', aksi: 'Surat diterima dan dicatat' },
        { tgl: '2026-06-02', aksi: 'Diteruskan ke Kabag Umum' },
        { tgl: '2026-06-03', aksi: 'Disposisi selesai' }
      ]
    },
    {
      id: 'SM002', nomor: '002/IN/VI/2026', perihal: 'Permintaan Data Pegawai',
      pengirim: 'BKD Provinsi', tgl: '2026-06-05',
      penerima: 'Kepala Bagian Kepegawaian', sifat: 'Biasa', klasifikasi: 'Resmi',
      status: 'proses', catatan: 'Sedang diproses bagian kepegawaian', pdfData: '',
      fisik: { jenis: 'Surat Dinas', lembar: 1, lampiran: '-', kondisi: 'Baik', lokasi: 'Rak A-02' },
      tujuan: [{ nama: 'Kabag Kepegawaian', jabatan: 'Kepala Bagian Kepegawaian', tgl: '2026-06-06', via: 'Email Internal' }],
      riwayat: [
        { tgl: '2026-06-05', aksi: 'Surat diterima' },
        { tgl: '2026-06-06', aksi: 'Diteruskan ke Kabag Kepegawaian' }
      ]
    }
  ],
  keluar: [
    {
      id: 'SK001', nomor: '001/OUT/VI/2026', perihal: 'Surat Balasan Undangan Rapat',
      tujuanUtama: 'Dinas Pendidikan Kota', tgl: '2026-06-03',
      penandatangan: 'Kepala Badan', sifat: 'Biasa', klasifikasi: 'Resmi',
      asalInstansi: 'BADAN KESATUAN BANGSA DAN POLITIK', statusPengiriman: 'dibalas',
      penerimaNama: 'Siti Rahma', penerimaTgl: '2026-06-04', penerimaJam: '09:30',
      dibukaTgl: '2026-06-04', dibukaJam: '10:15',
      statusPersetujuan: 'disetujui', alasanTolak: '',
      status: 'selesai', catatan: 'Telah dikirim via ekspedisi', pdfData: '',
      fisik: { jenis: 'Surat Dinas', lembar: 1, lampiran: '-', kondisi: 'Baik', lokasi: 'Outbox-01' },
      tujuan: [{ nama: 'Kepala Dinas Pendidikan', jabatan: 'Kepala Dinas', tgl: '2026-06-03', via: 'Ekspedisi' }],
      riwayat: [
        { tgl: '2026-06-03', aksi: 'Surat ditandatangani' },
        { tgl: '2026-06-03', aksi: 'Dikirim via ekspedisi' }
      ]
    },
    {
      id: 'SK002', nomor: '002/OUT/VI/2026', perihal: 'Permohonan Data Kependudukan',
      tujuanUtama: 'Dinas Kependudukan dan Catatan Sipil', tgl: '2026-06-08',
      penandatangan: 'Kepala Badan', sifat: 'Biasa', klasifikasi: 'Resmi',
      asalInstansi: 'BADAN KESATUAN BANGSA DAN POLITIK', statusPengiriman: 'diterima',
      penerimaNama: 'Budi Santoso', penerimaTgl: '2026-06-09', penerimaJam: '08:45',
      dibukaTgl: '2026-06-09', dibukaJam: '09:00',
      statusPersetujuan: 'disetujui', alasanTolak: '',
      status: 'selesai', catatan: 'Diterima dan disetujui pihak penerima', pdfData: '',
      fisik: { jenis: 'Surat Dinas', lembar: 1, lampiran: '-', kondisi: 'Baik', lokasi: 'Outbox-02' },
      tujuan: [{ nama: 'Kepala Dinas Dukcapil', jabatan: 'Kepala Dinas', tgl: '2026-06-08', via: 'Ekspedisi' }],
      riwayat: [
        { tgl: '2026-06-08', aksi: 'Surat ditandatangani' },
        { tgl: '2026-06-08', aksi: 'Dikirim via ekspedisi' },
        { tgl: '2026-06-09', aksi: 'Diterima oleh penerima' }
      ]
    },
    {
      id: 'SK003', nomor: '003/OUT/VI/2026', perihal: 'Undangan Sosialisasi Kebijakan',
      tujuanUtama: 'Kecamatan Panakkukang', tgl: '2026-06-10',
      penandatangan: 'Kepala Badan', sifat: 'Penting', klasifikasi: 'Resmi',
      asalInstansi: 'BADAN KESATUAN BANGSA DAN POLITIK', statusPengiriman: 'ddl',
      penerimaNama: '', penerimaTgl: '', penerimaJam: '',
      dibukaTgl: '', dibukaJam: '',
      statusPersetujuan: 'menunggu', alasanTolak: '',
      status: 'proses', catatan: 'Belum ada respon hingga melewati batas waktu', pdfData: '',
      fisik: { jenis: 'Surat Dinas', lembar: 1, lampiran: '-', kondisi: 'Baik', lokasi: 'Outbox-03' },
      tujuan: [{ nama: 'Camat Panakkukang', jabatan: 'Camat', tgl: '2026-06-10', via: 'Ekspedisi' }],
      riwayat: [
        { tgl: '2026-06-10', aksi: 'Surat ditandatangani' },
        { tgl: '2026-06-10', aksi: 'Dikirim via ekspedisi' },
        { tgl: '2026-06-17', aksi: 'Melewati batas waktu tanpa respon' }
      ]
    }
  ]
};

// Ambil data dari localStorage kalau ada, kalau belum pernah pakai data awal (SEED_DATA)
function loadData() {
  try {
    const saved = localStorage.getItem('inventarisSuratData');
    if (saved) return JSON.parse(saved);
  } catch (e) { /* localStorage tidak tersedia / data rusak, pakai data awal */ }
  return JSON.parse(JSON.stringify(SEED_DATA));
}

// Simpan data terbaru ke localStorage, dipanggil tiap ada tambah/edit/hapus surat
function saveData() {
  try {
    localStorage.setItem('inventarisSuratData', JSON.stringify(data));
  } catch (e) { /* abaikan kalau localStorage penuh/tidak tersedia */ }
}

let data = loadData();

/* ============================================================
    AUTH
   ============================================================
   Status login disimpan di sessionStorage supaya user tidak
   perlu login ulang tiap refresh, tapi otomatis logout lagi
   kalau tab browser ditutup.
*/
// Setiap akun sekarang terikat pada satu instansi asal. Field "Asal Instansi"
// pada form Kirim Surat / Buat Surat akan mengikuti otomatis sesuai akun yang
// sedang login di sini -- tidak perlu diketik manual lagi.
const USERS = {
  admin:   { pass: '1234',     instansi: 'BADAN KESATUAN BANGSA DAN POLITIK' },
  staff:   { pass: 'abcd',     instansi: 'BADAN KESATUAN BANGSA DAN POLITIK' },
  kominfo: { pass: 'kominfo123', instansi: 'DINAS KOMUNIKASI DAN INFORMATIKA' }
};

// Menjaga akses: dipanggil di setiap halaman aplikasi (bukan login.html).
// Kalau belum login, langsung dilempar ke login.html.
function requireAuth() {
  const u = sessionStorage.getItem('inventarisCurrentUser');
  if (!u) {
    window.location.href = 'login.html';
    return null;
  }
  const lbl = document.getElementById('userLabel');
  const badge = document.getElementById('userBadge');
  const instansiLbl = document.getElementById('userInstansiLabel');
  if (lbl) lbl.textContent = u;
  if (badge) badge.textContent = u.substring(0, 2).toUpperCase();
  if (instansiLbl) instansiLbl.textContent = getCurrentInstansi();
  return u;
}

// Mengambil nama instansi asal dari akun yang sedang login.
function getCurrentInstansi() {
  const u = sessionStorage.getItem('inventarisCurrentUser');
  return (u && USERS[u]) ? USERS[u].instansi : 'Internal';
}

// Label & keterangan yang enak dibaca untuk tiap status pengiriman surat
const STATUS_KIRIM_LABEL = {
  belum_dibaca: 'Belum Dibaca',
  dibaca: 'Sudah Dibaca',
  dibalas: 'Sudah Dibalas',
  diterima: 'Diterima',
  ditolak: 'Ditolak',
  ddl: 'Lewat Batas Waktu'
};
function labelStatusKirim(v) {
  return STATUS_KIRIM_LABEL[v] || STATUS_KIRIM_LABEL.belum_dibaca;
}

// Dipanggil dari tombol "Masuk" di login.html
function doLogin() {
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  if (USERS[u] && USERS[u].pass === p) {
    sessionStorage.setItem('inventarisCurrentUser', u);
    window.location.href = 'dashboard.html';
  } else {
    document.getElementById('loginErr').classList.remove('hidden');
  }
}

// Dipanggil dari tombol "Keluar" di topbar tiap halaman
function doLogout() {
  sessionStorage.removeItem('inventarisCurrentUser');
  window.location.href = 'login.html';
}

// Enter di kolom password langsung submit login (hanya ada di login.html)
document.addEventListener('DOMContentLoaded', function () {
  const passInput = document.getElementById('loginPass');
  if (passInput) passInput.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
});

/* ============================================================
    INISIALISASI TIAP HALAMAN
   ============================================================
   Setiap file .html (dashboard.html, surat-masuk.html, dst)
   memanggil salah satu fungsi init di bawah ini setelah halaman
   dimuat, supaya kontennya digambar ke dalam #mainContent.
*/
function initDashboardPage() {
  if (!requireAuth()) return;
  document.getElementById('mainContent').innerHTML = renderDashboard();
}

function initSuratMasukPage() {
  if (!requireAuth()) return;
  currentType = 'masuk';
  document.getElementById('mainContent').innerHTML = renderSuratList('masuk');
}

function initSuratKeluarPage() {
  if (!requireAuth()) return;
  currentType = 'keluar';
  document.getElementById('mainContent').innerHTML = renderSuratList('keluar');
}

function initBuatSuratPage() {
  if (!requireAuth()) return;
  document.getElementById('mainContent').innerHTML = renderBuatSurat();
  initBuatSuratPreview();
}

function initPengirimanPage() {
  if (!requireAuth()) return;
  document.getElementById('mainContent').innerHTML = renderPengiriman();
}

/* ============================================================
    HALAMAN: DASHBOARD
   ============================================================ */
function renderDashboard() {
  const sm = data.masuk.length, sk = data.keluar.length;
  const smp = data.masuk.filter(s => s.status === 'pending').length;
  const skp = data.keluar.filter(s => s.status === 'proses').length;
  return `
  <div class="page-header">
    <div><div class="page-title">Dashboard</div><div class="page-sub">Ringkasan aktivitas surat</div></div>
  </div>
  <div class="stats-row">
    <div class="stat-card blue">
      <div class="s-label">Surat Masuk</div><div class="s-val">${sm}</div>
      <i class="ti ti-mail-down s-icon"></i>
    </div>
    <div class="stat-card green">
      <div class="s-label">Surat Keluar</div><div class="s-val">${sk}</div>
      <i class="ti ti-mail-up s-icon"></i>
    </div>
    <div class="stat-card amber">
      <div class="s-label">Pending Masuk</div><div class="s-val">${smp}</div>
      <i class="ti ti-clock s-icon"></i>
    </div>
    <div class="stat-card red">
      <div class="s-label">Proses Keluar</div><div class="s-val">${skp}</div>
      <i class="ti ti-loader s-icon"></i>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
    <div class="table-wrap">
      <div style="padding:.875rem 1rem;border-bottom:0.5px solid var(--border);display:flex;justify-content:space-between;align-items:center">
        <span style="font-weight:600;font-size:14px">Surat Masuk Terbaru</span>
        <span style="font-size:12.5px;color:var(--text-accent);cursor:pointer" onclick="window.location.href='surat-masuk.html'">Lihat semua →</span>
      </div>
      <table><thead><tr><th>No. Surat</th><th>Perihal</th><th>Status</th></tr></thead>
      <tbody>${data.masuk.slice(-3).reverse().map(s => `
        <tr><td style="font-size:12px;color:var(--text-muted)">${s.nomor}</td><td>${s.perihal}</td>
        <td><span class="badge ${s.status}">${s.status}</span></td></tr>`).join('')}
      </tbody></table>
    </div>
    <div class="table-wrap">
      <div style="padding:.875rem 1rem;border-bottom:0.5px solid var(--border);display:flex;justify-content:space-between;align-items:center">
        <span style="font-weight:600;font-size:14px">Surat Keluar Terbaru</span>
        <span style="font-size:12.5px;color:var(--text-accent);cursor:pointer" onclick="window.location.href='surat-keluar.html'">Lihat semua →</span>
      </div>
      <table><thead><tr><th>No. Surat</th><th>Perihal</th><th>Status</th></tr></thead>
      <tbody>${data.keluar.slice(-3).reverse().map(s => `
        <tr><td style="font-size:12px;color:var(--text-muted)">${s.nomor}</td><td>${s.perihal}</td>
        <td><span class="badge ${s.status}">${s.status}</span></td></tr>`).join('')}
      </tbody></table>
    </div>
  </div>`;
}

/* ============================================================
    HALAMAN: DAFTAR SURAT MASUK / SURAT KELUAR
   ============================================================ */
function renderSuratList(type) {
  const list = data[type];
  const label = type === 'masuk' ? 'Surat Masuk' : 'Surat Keluar';
  const rows = list.map(s => {
    const pihak = type === 'masuk' ? s.pengirim : s.tujuanUtama;
    return `<tr>
      <td style="font-size:12px;color:var(--text-muted);white-space:nowrap">${s.nomor}</td>
      <td>
        <div style="font-size:13.5px;font-weight:500">${s.perihal}</div>
        <div style="font-size:11.5px;color:var(--text-muted)">${pihak}</div>
      </td>
      <td style="white-space:nowrap">${s.tgl}</td>
      <td><span class="badge ${type}">${type === 'masuk' ? 'Masuk' : 'Keluar'}</span></td>
      <td><span class="badge ${s.sifat === 'Rahasia' || s.sifat === 'Sangat Rahasia' ? 'rahasia' : 'masuk'}">${s.sifat}</span></td>
      <td><span class="badge ${s.status}">${s.status}</span></td>
      ${type === 'keluar' ? `<td><button class="badge badge-click ${s.statusPengiriman || 'belum_dibaca'}" onclick="showPengirimanStatus('${s.id}')">${labelStatusKirim(s.statusPengiriman)}</button></td>` : ''}
      <td>
        <div class="row-actions">
          <button class="btn-icon info" title="Lihat detail & Tampilan PDF" onclick="showDetail('${type}','${s.id}')">
            <i class="ti ti-eye"></i>
          </button>
          <button class="btn-icon" title="Edit" onclick="openEdit('${type}','${s.id}')">
            <i class="ti ti-edit"></i>
          </button>
          <button class="btn-icon danger" title="Hapus" onclick="deleteSurat('${type}','${s.id}')">
            <i class="ti ti-trash"></i>
          </button>
        </div>
      </td>
    </tr>`;
  }).join('');

  return `
  <div class="page-header">
    <div>
      <div class="page-title">${label}</div>
      <div class="page-sub">${list.length} surat tercatat</div>
    </div>
    <button class="btn-add" onclick="openAdd('${type}')">
      <i class="ti ti-plus"></i> Tambah ${label}
    </button>
  </div>
  <div class="filter-bar">
    <input type="text" placeholder="Cari nomor surat, perihal, pengirim..." id="searchInput" oninput="filterTable()">
    <select id="filterStatus" onchange="filterTable()">
      <option value="">Semua status</option>
      <option value="pending">Pending</option>
      <option value="proses">Proses</option>
      <option value="selesai">Selesai</option>
    </select>
    <select id="filterSifat" onchange="filterTable()">
      <option value="">Semua sifat</option>
      <option value="Biasa">Biasa</option>
      <option value="Penting">Penting</option>
      <option value="Rahasia">Rahasia</option>
      <option value="Sangat Rahasia">Sangat Rahasia</option>
    </select>
  </div>
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Nomor Surat</th>
          <th>${type === 'masuk' ? 'Perihal / Pengirim' : 'Perihal / Tujuan'}</th>
          <th>Tanggal</th>
          <th>Jenis</th>
          <th>Sifat</th>
          <th>Status</th>
          ${type === 'keluar' ? '<th>Status Pengiriman</th>' : ''}
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody id="suratTbody">
        ${rows || `<tr><td colspan="${type === 'keluar' ? 8 : 7}"><div class="no-data"><i class="ti ti-inbox"></i>Belum ada data surat</div></td></tr>`}
      </tbody>
    </table>
  </div>`;
}

function filterTable() {
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const st = document.getElementById('filterStatus')?.value || '';
  const sf = document.getElementById('filterSifat')?.value || '';
  document.querySelectorAll('#suratTbody tr').forEach(r => {
    const txt = r.textContent.toLowerCase();
    r.style.display = ((!q || txt.includes(q)) && (!st || txt.includes(st)) && (!sf || txt.includes(sf))) ? '' : 'none';
  });
}

/* ============================================================
    FORM MODAL & FILE HANDLING (TAMBAH / EDIT SURAT)
   ============================================================ */
function openAdd(type) {
  editId = null; currentType = type; tujuanList = []; uploadedPdfBase64 = "";
  document.getElementById('modalTitle').textContent = 'Tambah ' + (type === 'masuk' ? 'Surat Masuk' : 'Surat Keluar');
  document.getElementById('modalBody').innerHTML = renderForm(type, null);
  document.getElementById('modalForm').classList.remove('hidden');
}

function openEdit(type, id) {
  editId = id; currentType = type;
  const s = data[type].find(x => x.id === id);
  tujuanList = s.tujuan ? [...s.tujuan.map(t => ({ ...t }))] : [];
  uploadedPdfBase64 = s.pdfData || "";
  document.getElementById('modalTitle').textContent = 'Edit Surat — ' + s.nomor;
  document.getElementById('modalBody').innerHTML = renderForm(type, s);
  document.getElementById('modalForm').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modalForm').classList.add('hidden');
}

// Handler untuk merubah file PDF menjadi Base64 string agar tersimpan sementara di Array Local
function handlePdfUpload(input) {
  const file = input.files[0];
  if (file && file.type === "application/pdf") {
    const reader = new FileReader();
    reader.onload = function(e) {
      uploadedPdfBase64 = e.target.result;
      document.getElementById('pdfStatusText').innerHTML = `<i class="ti ti-circle-check" style="color:var(--text-success); font-size:18px; display:inline; vertical-align:middle;"></i> Berhasil memuat: <b>${file.name}</b>`;
    };
    reader.readAsDataURL(file);
  } else {
    alert("Mohon pilih file berkas dengan format PDF valid.");
    input.value = "";
  }
}

function renderForm(type, s) {
  return `
  <div class="form-grid">
    <div class="form-field">
      <label>Nomor Surat</label>
      <input type="text" id="f_nomor" value="${s ? s.nomor : ''}" placeholder="Contoh: 001/IN/VI/2026">
    </div>
    <div class="form-field">
      <label>Tanggal Surat</label>
      <input type="date" id="f_tgl" value="${s ? s.tgl : ''}">
    </div>
    <div class="form-field" style="grid-column: 1/-1">
      <label>Perihal</label>
      <input type="text" id="f_perihal" value="${s ? s.perihal : ''}">
    </div>
    <div class="form-field">
      <label>${type === 'masuk' ? 'Pengirim' : 'Tujuan Utama'}</label>
      <input type="text" id="f_pihak" value="${s ? (type === 'masuk' ? s.pengirim : s.tujuanUtama) : ''}">
    </div>
    <div class="form-field">
      <label>${type === 'masuk' ? 'Penerima / Disposisi' : 'Penandatangan'}</label>
      <input type="text" id="f_internal" value="${s ? (type === 'masuk' ? s.penerima : s.penandatangan) : ''}">
    </div>
    ${type === 'keluar' ? `
    <div class="form-field">
      <label>Asal Instansi (Pengirim)</label>
      <input type="text" id="f_asal_instansi" value="${s && s.asalInstansi ? s.asalInstansi : getCurrentInstansi()}" readonly>
      <div class="field-hint"><i class="ti ti-lock"></i> Otomatis sesuai akun login, tidak perlu diisi manual</div>
    </div>
    <div class="form-field">
      <label>Status Pengiriman Surat</label>
      <select id="f_status_kirim">
        <option value="belum_dibaca" ${!s || !s.statusPengiriman || s.statusPengiriman==='belum_dibaca'?'selected':''}>Belum Dibaca</option>
        <option value="dibaca" ${s && s.statusPengiriman==='dibaca'?'selected':''}>Sudah Dibaca</option>
        <option value="dibalas" ${s && s.statusPengiriman==='dibalas'?'selected':''}>Sudah Dibalas</option>
        <option value="diterima" ${s && s.statusPengiriman==='diterima'?'selected':''}>Diterima</option>
        <option value="ditolak" ${s && s.statusPengiriman==='ditolak'?'selected':''}>Ditolak</option>
        <option value="ddl" ${s && s.statusPengiriman==='ddl'?'selected':''}>Lewat Batas Waktu</option>
      </select>
    </div>
    ` : ''}
    <div class="form-field">
      <label>Sifat Surat</label>
      <select id="f_sifat">
        <option value="Biasa" ${s && s.sifat==='Biasa'?'selected':''}>Biasa</option>
        <option value="Penting" ${s && s.sifat==='Penting'?'selected':''}>Penting</option>
        <option value="Rahasia" ${s && s.sifat==='Rahasia'?'selected':''}>Rahasia</option>
      </select>
    </div>
    <div class="form-field">
      <label>Status</label>
      <select id="f_status">
        <option value="pending" ${s && s.status==='pending'?'selected':''}>Pending</option>
        <option value="proses" ${s && s.status==='proses'?'selected':''}>Proses</option>
        <option value="selesai" ${s && s.status==='selesai'?'selected':''}>Selesai</option>
      </select>
    </div>
    ${type === 'keluar' ? `
    <div class="form-section" style="grid-column:1/-1">Detail Penerimaan Surat</div>
    <div class="form-field">
      <label>Nama Penerima</label>
      <input type="text" id="f_penerima_nama" value="${s && s.penerimaNama ? s.penerimaNama : ''}" placeholder="Nama orang yang menerima surat">
    </div>
    <div class="form-field">
      <label>Tanggal Diterima</label>
      <input type="date" id="f_penerima_tgl" value="${s && s.penerimaTgl ? s.penerimaTgl : ''}">
    </div>
    <div class="form-field">
      <label>Jam Diterima</label>
      <input type="time" id="f_penerima_jam" value="${s && s.penerimaJam ? s.penerimaJam : ''}">
    </div>
    <div class="form-field">
      <label>Tanggal Dibuka / Dibaca</label>
      <input type="date" id="f_dibuka_tgl" value="${s && s.dibukaTgl ? s.dibukaTgl : ''}">
    </div>
    <div class="form-field">
      <label>Jam Dibuka / Dibaca</label>
      <input type="time" id="f_dibuka_jam" value="${s && s.dibukaJam ? s.dibukaJam : ''}">
    </div>
    <div class="form-field">
      <label>Status Persetujuan</label>
      <select id="f_status_setuju">
        <option value="menunggu" ${s && s.statusPersetujuan==='menunggu'?'selected':''}>Menunggu Persetujuan</option>
        <option value="disetujui" ${s && s.statusPersetujuan==='disetujui'?'selected':''}>Disetujui</option>
        <option value="ditolak" ${s && s.statusPersetujuan==='ditolak'?'selected':''}>Ditolak</option>
      </select>
    </div>
    <div class="form-field" style="grid-column:1/-1">
      <label>Alasan Penolakan (jika status ditolak)</label>
      <input type="text" id="f_alasan_tolak" value="${s && s.alasanTolak ? s.alasanTolak : ''}" placeholder="Isi jika surat/status ditolak">
    </div>
    ` : ''}

    <div class="form-field" style="grid-column: 1/-1">
      <label>Unggah Berkas PDF (Untuk Tampilan Tinjauan)</label>
      <div class="upload-area" onclick="document.getElementById('pdfFileInput').click()">
        <i class="ti ti-file-type-pdf"></i>
        <p id="pdfStatusText">${s && s.pdfData ? 'Sudah ada berkas PDF terlampir. Klik untuk mengganti.' : 'Klik untuk memilih berkas PDF surat'}</p>
        <small>Maksimal 5MB (Format PDF)</small>
      </div>
      <input type="file" id="pdfFileInput" class="hidden" accept="application/pdf" onchange="handlePdfUpload(this)">
    </div>
  </div>`;
}

function saveSurat() {
  const nomor = document.getElementById('f_nomor').value.trim();
  const tgl = document.getElementById('f_tgl').value;
  const perihal = document.getElementById('f_perihal').value.trim();
  const pihak = document.getElementById('f_pihak').value.trim();

  if(!nomor || !perihal) return alert('Nomor dan Perihal surat wajib diisi.');

  if(editId) {
    let s = data[currentType].find(x => x.id === editId);
    s.nomor = nomor; s.tgl = tgl; s.perihal = perihal;
    if(currentType === 'masuk') { s.pengirim = pihak; s.penerima = document.getElementById('f_internal').value; }
    else { s.tujuanUtama = pihak; s.penandatangan = document.getElementById('f_internal').value; }
    s.sifat = document.getElementById('f_sifat').value;
    s.status = document.getElementById('f_status').value;
    s.pdfData = uploadedPdfBase64;
    if(currentType === 'keluar') {
      s.asalInstansi = getCurrentInstansi();
      s.statusPengiriman = document.getElementById('f_status_kirim').value;
      s.penerimaNama = document.getElementById('f_penerima_nama').value.trim();
      s.penerimaTgl = document.getElementById('f_penerima_tgl').value;
      s.penerimaJam = document.getElementById('f_penerima_jam').value;
      s.dibukaTgl = document.getElementById('f_dibuka_tgl').value;
      s.dibukaJam = document.getElementById('f_dibuka_jam').value;
      s.statusPersetujuan = document.getElementById('f_status_setuju').value;
      s.alasanTolak = document.getElementById('f_alasan_tolak').value.trim();
    }
  } else {
    const newId = (currentType==='masuk'?'SM':'SK') + String(data[currentType].length + 1).padStart(3, '0');
    let newSurat = {
      id: newId, nomor: nomor, tgl: tgl, perihal: perihal,
      sifat: document.getElementById('f_sifat').value,
      status: document.getElementById('f_status').value,
      pdfData: uploadedPdfBase64, riwayat: [{ tgl: tgl, aksi: 'Surat ditambahkan ke sistem' }]
    };
    if(currentType==='masuk') { newSurat.pengirim = pihak; newSurat.penerima = document.getElementById('f_internal').value; }
    else {
      newSurat.tujuanUtama = pihak; newSurat.penandatangan = document.getElementById('f_internal').value;
      // Asal instansi TIDAK diisi manual -- otomatis ambil dari akun pengirim yang login
      newSurat.asalInstansi = getCurrentInstansi();
      newSurat.statusPengiriman = document.getElementById('f_status_kirim').value;
      newSurat.penerimaNama = document.getElementById('f_penerima_nama').value.trim();
      newSurat.penerimaTgl = document.getElementById('f_penerima_tgl').value;
      newSurat.penerimaJam = document.getElementById('f_penerima_jam').value;
      newSurat.dibukaTgl = document.getElementById('f_dibuka_tgl').value;
      newSurat.dibukaJam = document.getElementById('f_dibuka_jam').value;
      newSurat.statusPersetujuan = document.getElementById('f_status_setuju').value;
      newSurat.alasanTolak = document.getElementById('f_alasan_tolak').value.trim();
    }
    data[currentType].push(newSurat);
  }
  saveData();
  closeModal();
  document.getElementById('mainContent').innerHTML = renderSuratList(currentType);
}

function deleteSurat(type, id) {
  if(confirm('Hapus data surat ini secara permanen?')) {
    data[type] = data[type].filter(x => x.id !== id);
    saveData();
    document.getElementById('mainContent').innerHTML = renderSuratList(type);
  }
}

/* ============================================================
    DETAIL SURAT & TAMPILAN PDF (PREVIEW SIDE-BY-SIDE)
   ============================================================ */
function showDetail(type, id) {
  const s = data[type].find(x => x.id === id);
  document.getElementById('detailTitle').textContent = `Detail & Tampilan Surat — ${s.nomor}`;

  // Render layout terbagi dua: Sisi kiri detail data, Sisi kanan Preview PDF
  let html = `
  <div class="detail-layout">
    <div>
      <div class="detail-section">
        <h4>Informasi Dasar</h4>
        <div class="detail-grid">
          <div class="detail-row"><span class="d-label">ID Surat</span><span class="d-val"><b>${s.id}</b></span></div>
          <div class="detail-row"><span class="d-label">Tanggal Terdata</span><span class="d-val">${s.tgl}</span></div>
          <div class="detail-row full"><span class="d-label">Perihal</span><span class="d-val" style="font-weight:600">${s.perihal}</span></div>
          <div class="detail-row"><span class="d-label">${type==='masuk'?'Pengirim':'Tujuan'}</span><span class="d-val">${type==='masuk'?s.pengirim:s.tujuanUtama}</span></div>
          <div class="detail-row"><span class="d-label">Sifat / Status</span><span class="d-val"><span class="badge masuk">${s.sifat}</span> <span class="badge ${s.status}">${s.status}</span></span></div>
          ${type === 'keluar' ? `<div class="detail-row"><span class="d-label">Asal Instansi</span><span class="d-val">${s.asalInstansi || 'Internal'}</span></div>` : ''}
        </div>
      </div>

      ${type === 'keluar' ? `
      <div class="detail-section">
        <h4>Informasi Pengiriman & Penerimaan</h4>
        <div class="detail-grid">
          <div class="detail-row"><span class="d-label">Status Pengiriman</span><span class="d-val"><button class="badge badge-click ${s.statusPengiriman || 'belum_dibaca'}" onclick="showPengirimanStatus('${s.id}')">${labelStatusKirim(s.statusPengiriman)}</button></span></div>
          <div class="detail-row"><span class="d-label">Status Persetujuan</span><span class="d-val"><span class="badge ${s.statusPersetujuan || 'menunggu'}">${s.statusPersetujuan || 'menunggu'}</span></span></div>
          <div class="detail-row"><span class="d-label">Diterima Oleh</span><span class="d-val">${s.penerimaNama || '-'}</span></div>
          <div class="detail-row"><span class="d-label">Tanggal / Jam Diterima</span><span class="d-val">${s.penerimaTgl ? s.penerimaTgl : '-'}${s.penerimaJam ? ', ' + s.penerimaJam : ''}</span></div>
          <div class="detail-row"><span class="d-label">Tanggal / Jam Dibuka</span><span class="d-val">${s.dibukaTgl ? s.dibukaTgl : '-'}${s.dibukaJam ? ', ' + s.dibukaJam : ''}</span></div>
        </div>
      </div>` : ''}

      <div class="detail-section">
        <h4>Riwayat Alur Kendali</h4>
        <ul class="timeline">
          ${s.riwayat ? s.riwayat.map(r => `<li><div class="t-date">${r.tgl}</div><div class="t-act">${r.aksi}</div></li>`).join('') : '<li>Belum ada riwayat alur</li>'}
        </ul>
      </div>
    </div>

    <div>
      <div class="detail-section" style="height: 100%;">
        <h4>Pratinjau Berkas PDF</h4>
        <div class="pdf-container">
          ${s.pdfData ?
            `<iframe src="${s.pdfData}" class="pdf-viewer"></iframe>` :
            `<div class="no-pdf-placeholder">
              <i class="ti ti-file-off"></i>
              Berkas PDF digital surat belum diunggah.<br>Silakan tekan tombol edit untuk melampirkan berkas PDF.
             </div>`
          }
        </div>
      </div>
    </div>
  </div>`;

  document.getElementById('detailBody').innerHTML = html;
  document.getElementById('modalDetail').classList.remove('hidden');
}

function closeDetailModal() {
  document.getElementById('modalDetail').classList.add('hidden');
  // Membersihkan iframe agar file pdf tidak menggantung di memory dom browser
  document.getElementById('detailBody').innerHTML = "";
}

/* ============================================================
    HALAMAN: BUAT SURAT (COMPOSE LETTER) & SIMPAN SEBAGAI FILE PDF
   ============================================================ */
function renderBuatSurat() {
  resetLampiranTable();
  const todayISO = new Date().toISOString().slice(0,10);
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Buat Surat</div>
      <div class="page-sub">Tulis surat resmi, lihat pratinjaunya, lalu unduh sebagai berkas PDF</div>
    </div>
  </div>

  <div class="editor-layout">
    <div class="editor-form">
      <div class="form-field">
        <label>Jenis Surat</label>
        <select id="bs_jenis" onchange="updateLetterPreview()">
          <option value="keluar">Surat Keluar</option>
          <option value="masuk">Surat Masuk</option>
        </select>
      </div>

      <div class="form-section" style="padding-top:0;border-top:none">Kop Surat Instansi</div>
      <div class="form-field">
        <label>Nama Instansi (Asal Pengirim)</label>
        <input type="text" id="bs_instansi" value="${getCurrentInstansi()}" oninput="updateLetterPreview()">
        <div class="field-hint"><i class="ti ti-pencil"></i> Terisi otomatis dari akun yang login, tapi bisa diubah manual</div>
      </div>
      <div class="form-field">
        <label>Alamat Instansi</label>
        <input type="text" id="bs_alamat" value="Jl. Merdeka No. 1, Surabaya, Jawa Timur" oninput="updateLetterPreview()">
      </div>

      <div class="form-section">Informasi Surat</div>
      <div class="form-field">
        <label>Kota Asal Surat</label>
        <input type="text" id="bs_kota" value="Surabaya" oninput="updateLetterPreview()">
        <div class="field-hint"><i class="ti ti-map-pin"></i> Dipakai untuk baris tanggal, mis. "Surabaya, 18 Juli 2026"</div>
      </div>
      <div class="form-field">
        <label>Tanggal Surat</label>
        <input type="date" id="bs_tgl" value="${todayISO}" oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>Ukuran Kertas</label>
        <select id="bs_ukuran" onchange="updateLetterPreview()">
          <option value="a4">A4 (210 x 297 mm)</option>
          <option value="f4">F4 / Folio (215 x 330 mm)</option>
        </select>
      </div>
      <div class="form-field">
        <label>Nomor Surat</label>
        <input type="text" id="bs_nomor" value="003/OUT/VII/2026" oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>Lampiran</label>
        <input type="text" id="bs_lampiran" value="-" oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>Perihal</label>
        <input type="text" id="bs_perihal" value="Pemberitahuan" oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>Sifat Surat</label>
        <select id="bs_sifat" onchange="updateLetterPreview()">
          <option value="Biasa">Biasa</option>
          <option value="Penting">Penting</option>
          <option value="Rahasia">Rahasia</option>
        </select>
      </div>

      <div class="form-section">Tujuan Surat</div>
      <div class="form-field">
        <label>Kepada Yth.</label>
        <input type="text" id="bs_yth" value="Kepala Dinas Pendidikan Kota" oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>Alamat Tujuan (opsional)</label>
        <input type="text" id="bs_alamat_tujuan" value="di Tempat" oninput="updateLetterPreview()">
      </div>

      <div class="form-section">Isi Surat</div>
      <div class="form-field">
        <label>Pembuka</label>
        <textarea id="bs_pembuka" style="min-height:60px" oninput="updateLetterPreview()">Dengan hormat, bersama surat ini kami sampaikan hal sebagai berikut:</textarea>
      </div>
      <div class="form-field">
        <label>Isi / Uraian</label>
        <textarea id="bs_isi" style="min-height:140px" oninput="updateLetterPreview()">1. ...
2. ...
3. ...</textarea>
      </div>
      <div class="form-field">
        <label>Penutup</label>
        <textarea id="bs_penutup" style="min-height:60px" oninput="updateLetterPreview()">Demikian surat ini kami sampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.</textarea>
      </div>

      <div class="form-section">Penandatangan</div>
      <div class="form-field">
        <label>Jabatan</label>
        <input type="text" id="bs_jabatan" value="Kepala Badan" oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>Nama Penandatangan</label>
        <input type="text" id="bs_nama_ttd" value="Drs. Ahmad Fauzi, M.Si." oninput="updateLetterPreview()">
      </div>
      <div class="form-field">
        <label>NIP (opsional)</label>
        <input type="text" id="bs_nip" value="" oninput="updateLetterPreview()">
      </div>

      <div class="form-section">Lampiran Tabel (Halaman 2)</div>
      <label class="lamp-checkbox">
        <input type="checkbox" id="bs_lampiran_aktif" ${lampiranTable.aktif ? 'checked' : ''} onchange="toggleLampiranTable(this.checked)">
        Sertakan tabel lampiran sebagai halaman kedua surat
      </label>
      <div id="lampiranEditor" class="lamp-editor ${lampiranTable.aktif ? '' : 'hidden'}">
        ${renderLampiranEditorInner()}
      </div>

      <div class="form-section">Simpan / Unduh Surat</div>
      <div class="form-field">
        <label>Format Berkas</label>
        <select id="bs_format">
          <option value="pdf">PDF (.pdf)</option>
          <option value="doc">Word (.doc)</option>
          <option value="html">Halaman Web (.html)</option>
          <option value="txt">Teks Polos (.txt)</option>
        </select>
      </div>
      <div style="display:flex;gap:8px;margin-top:.5rem">
        <button class="btn-add" style="flex:1;justify-content:center" onclick="downloadLetter()">
          <i class="ti ti-download"></i> Unduh Surat
        </button>
        <button class="btn-sec" style="flex:1" onclick="saveLetterToInventaris()">
          <i class="ti ti-database-plus"></i> Simpan ke Inventaris
        </button>
      </div>
      <div style="font-size:12px;color:var(--text-muted);margin-top:8px">
        Pilih format berkas lalu tekan "Unduh Surat" — tersedia PDF, Word (.doc), halaman web (.html), atau teks polos (.txt). Jika tabel lampiran diaktifkan, tabel akan otomatis ikut disertakan sebagai halaman kedua di semua format. Menyimpan ke inventaris tetap menyimpan surat beserta berkas PDF-nya ke daftar Surat Masuk/Keluar.
      </div>
    </div>

    <div class="editor-preview-wrap">
      <div class="letter-pages" id="letterPreview"></div>
    </div>
  </div>`;
}

/* ============================================================
    TABEL LAMPIRAN (HALAMAN KEDUA SURAT)
   ============================================================
   Menyimpan struktur tabel (judul, kolom, baris) yang bisa
   diedit bebas oleh pengguna, lalu dirender sebagai halaman
   kedua di pratinjau, PDF, Word, HTML, maupun TXT.
*/
let lampiranTable = { aktif: false, judul: 'Lampiran', kolom: ['No', 'Uraian', 'Keterangan'], baris: [['1', '', '']] };

function resetLampiranTable() {
  lampiranTable = { aktif: false, judul: 'Lampiran', kolom: ['No', 'Uraian', 'Keterangan'], baris: [['1', '', '']] };
}

// Mencegah nilai input merusak atribut HTML saat dirender ulang
function escapeAttr(str) {
  return String(str ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function toggleLampiranTable(checked) {
  lampiranTable.aktif = checked;
  const el = document.getElementById('lampiranEditor');
  if (el) el.classList.toggle('hidden', !checked);
  updateLetterPreview();
}

function refreshLampiranEditor() {
  const el = document.getElementById('lampiranEditor');
  if (el) el.innerHTML = renderLampiranEditorInner();
  updateLetterPreview();
}

function renderLampiranEditorInner() {
  const kolomHtml = lampiranTable.kolom.map((k, ci) => `
    <th><input type="text" value="${escapeAttr(k)}" oninput="updateLampiranKolom(${ci}, this.value)" placeholder="Judul kolom"></th>`).join('');

  const barisHtml = lampiranTable.baris.map((row, ri) => `
    <tr>
      ${row.map((cell, ci) => `<td><input type="text" value="${escapeAttr(cell)}" oninput="updateLampiranCell(${ri}, ${ci}, this.value)"></td>`).join('')}
      <td class="lamp-row-del">
        <button class="btn-icon danger" style="width:26px;height:26px;padding:4px" title="Hapus baris" onclick="removeLampiranRow(${ri})">
          <i class="ti ti-trash" style="font-size:13px"></i>
        </button>
      </td>
    </tr>`).join('');

  return `
    <div class="form-field">
      <label>Judul Tabel</label>
      <input type="text" value="${escapeAttr(lampiranTable.judul)}" oninput="updateLampiranJudul(this.value)" placeholder="Contoh: Lampiran Daftar Peserta">
    </div>
    <table class="lamp-table-grid">
      <thead><tr>${kolomHtml}<th style="border:none;width:28px"></th></tr></thead>
      <tbody>${barisHtml}</tbody>
    </table>
    <div class="lamp-actions">
      <button class="btn-sec" onclick="addLampiranColumn()"><i class="ti ti-plus"></i> Tambah Kolom</button>
      <button class="btn-sec" onclick="removeLampiranColumn()"><i class="ti ti-minus"></i> Hapus Kolom</button>
      <button class="btn-sec" onclick="addLampiranRow()"><i class="ti ti-plus"></i> Tambah Baris</button>
    </div>`;
}

function updateLampiranJudul(v) { lampiranTable.judul = v; updateLetterPreview(); }
function updateLampiranKolom(ci, v) { lampiranTable.kolom[ci] = v; updateLetterPreview(); }
function updateLampiranCell(ri, ci, v) { lampiranTable.baris[ri][ci] = v; updateLetterPreview(); }

function addLampiranColumn() {
  lampiranTable.kolom.push('Kolom ' + (lampiranTable.kolom.length + 1));
  lampiranTable.baris.forEach(r => r.push(''));
  refreshLampiranEditor();
}
function removeLampiranColumn() {
  if (lampiranTable.kolom.length <= 1) return alert('Minimal harus ada 1 kolom.');
  lampiranTable.kolom.pop();
  lampiranTable.baris.forEach(r => r.pop());
  refreshLampiranEditor();
}
function addLampiranRow() {
  lampiranTable.baris.push(lampiranTable.kolom.map(() => ''));
  refreshLampiranEditor();
}
function removeLampiranRow(ri) {
  if (lampiranTable.baris.length <= 1) return alert('Minimal harus ada 1 baris.');
  lampiranTable.baris.splice(ri, 1);
  refreshLampiranEditor();
}

// Format tanggal Indonesia, contoh: 13 Juli 2026
function formatTglIndo(isoStr) {
  if(!isoStr) return '-';
  const bulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const d = new Date(isoStr + 'T00:00:00');
  return `${d.getDate()} ${bulan[d.getMonth()]} ${d.getFullYear()}`;
}

function getLetterFormValues() {
  return {
    jenis: document.getElementById('bs_jenis').value,
    instansi: document.getElementById('bs_instansi').value,
    alamat: document.getElementById('bs_alamat').value,
    kota: document.getElementById('bs_kota').value,
    ukuran: document.getElementById('bs_ukuran').value,
    nomor: document.getElementById('bs_nomor').value,
    tgl: document.getElementById('bs_tgl').value,
    lampiran: document.getElementById('bs_lampiran').value,
    perihal: document.getElementById('bs_perihal').value,
    sifat: document.getElementById('bs_sifat').value,
    yth: document.getElementById('bs_yth').value,
    alamatTujuan: document.getElementById('bs_alamat_tujuan').value,
    pembuka: document.getElementById('bs_pembuka').value,
    isi: document.getElementById('bs_isi').value,
    penutup: document.getElementById('bs_penutup').value,
    jabatan: document.getElementById('bs_jabatan').value,
    namaTtd: document.getElementById('bs_nama_ttd').value,
    nip: document.getElementById('bs_nip').value
  };
}

// Halaman pertama surat (kop, meta, isi, tanda tangan)
function buildLetterPage1Html(v) {
  return `
  <div class="letter-paper ukuran-${v.ukuran === 'f4' ? 'f4' : 'a4'}">
    <div class="letter-kop">
      <div class="kop-nama">${v.instansi || 'NAMA INSTANSI'}</div>
      <div class="kop-alamat">${v.alamat || ''}</div>
    </div>
    <div class="letter-meta">
      <div style="display:flex;justify-content:space-between;gap:1rem">
        <span class="letter-meta-row"><span class="letter-meta-label"><span>Nomor</span><span>:</span></span> ${v.nomor || '-'}</span>
        <span>${v.kota || '-'}, ${formatTglIndo(v.tgl)}</span>
      </div>
      <div class="letter-meta-row"><span class="letter-meta-label"><span>Lampiran</span><span>:</span></span> ${v.lampiran || '-'}</div>
      <div class="letter-meta-row"><span class="letter-meta-label"><span>Perihal</span><span>:</span></span> <b>${v.perihal || '-'}</b></div>
      ${v.sifat && v.sifat !== 'Biasa' ? `<div class="letter-meta-row"><span class="letter-meta-label"><span>Sifat</span><span>:</span></span> ${v.sifat}</div>` : ''}
    </div>
    <div class="letter-tujuan">
      Kepada Yth.<br>
      <b>${v.yth || '-'}</b><br>
      ${v.alamatTujuan || ''}
    </div>
    <div class="letter-body">${(v.pembuka ? v.pembuka + '\n\n' : '') + (v.isi || '') + (v.penutup ? '\n\n' + v.penutup : '')}</div>
    <div class="letter-ttd">
      <div class="letter-ttd-box">
        ${v.jabatan || ''}<br>
        <div class="ttd-space"></div>
        <b style="text-decoration:underline">${v.namaTtd || ''}</b>
        ${v.nip ? `<br>NIP. ${v.nip}` : ''}
      </div>
    </div>
  </div>`;
}

// Halaman kedua surat: kop surat + tabel lampiran + tanda tangan (hanya muncul kalau diaktifkan)
function buildLampiranPageHtml(v) {
  const kolomHtml = lampiranTable.kolom.map(k => `<th>${k || ''}</th>`).join('');
  const barisHtml = lampiranTable.baris.map(row => `<tr>${row.map(c => `<td>${c || ''}</td>`).join('')}</tr>`).join('');
  return `
  <div class="letter-paper ukuran-${v.ukuran === 'f4' ? 'f4' : 'a4'}">
    <div class="letter-kop">
      <div class="kop-nama">${v.instansi || 'NAMA INSTANSI'}</div>
      <div class="kop-alamat">${v.alamat || ''}</div>
    </div>
    <div class="letter-meta">
      <div style="display:flex;justify-content:space-between;gap:1rem">
        <span>Lampiran Surat Nomor : ${v.nomor || '-'}</span>
        <span>${v.kota || '-'}, ${formatTglIndo(v.tgl)}</span>
      </div>
    </div>
    <div class="letter-page-title" style="text-align:center">${lampiranTable.judul || 'Lampiran'}</div>
    <table class="letter-lampiran-table">
      <thead><tr>${kolomHtml}</tr></thead>
      <tbody>${barisHtml || `<tr><td colspan="${lampiranTable.kolom.length}" style="text-align:center;color:#999">Belum ada data</td></tr>`}</tbody>
    </table>
    <div class="letter-ttd" style="margin-top:28px">
      <div class="letter-ttd-box">
        ${v.jabatan || ''}<br>
        <div class="ttd-space"></div>
        <b style="text-decoration:underline">${v.namaTtd || ''}</b>
        ${v.nip ? `<br>NIP. ${v.nip}` : ''}
      </div>
    </div>
  </div>`;
}

function updateLetterPreview() {
  const v = getLetterFormValues();
  const el = document.getElementById('letterPreview');
  if(!el) return;
  const page1 = `<div class="letter-page-col">
      <div class="letter-page-caption">Surat Mentahan (Tanpa Tabel)</div>
      ${buildLetterPage1Html(v)}
    </div>`;
  const page2 = lampiranTable.aktif ? `<div class="letter-page-col">
      <div class="letter-page-caption">Surat Mentahan (Tabel Lampiran)</div>
      ${buildLampiranPageHtml(v)}
    </div>` : '';
  el.innerHTML = page1 + page2;
}

function initBuatSuratPreview() {
  updateLetterPreview();
}

// Menggambar kop surat (nama & alamat instansi + garis ganda), mengembalikan posisi Y berikutnya
function drawLetterKopPdf(doc, v, pageW, marginL, marginR) {
  let y = 20;
  doc.setFont('times', 'bold'); doc.setFontSize(14);
  doc.text(v.instansi || 'NAMA INSTANSI', pageW / 2, y, { align: 'center' });
  y += 6;
  doc.setFont('times', 'normal'); doc.setFontSize(10.5);
  doc.text(v.alamat || '', pageW / 2, y, { align: 'center' });
  y += 3;
  doc.setLineWidth(0.8); doc.line(marginL, y, pageW - marginR, y);
  y += 1.2;
  doc.setLineWidth(0.3); doc.line(marginL, y, pageW - marginR, y);
  y += 8;
  return y;
}

// Menggambar blok tanda tangan (jabatan, nama, NIP) di posisi kanan halaman
function drawLetterSignaturePdf(doc, v, pageW, marginR, y) {
  doc.setFont('times', 'normal'); doc.setFontSize(11.5);
  const ttdX = pageW - marginR - 55;
  doc.text(v.jabatan || '', ttdX, y);
  y += 22;
  doc.setFont('times', 'bold');
  const nameLine = v.namaTtd || '';
  doc.text(nameLine, ttdX, y);
  const nameWidth = doc.getTextWidth(nameLine);
  doc.setLineWidth(0.2);
  doc.line(ttdX, y + 1, ttdX + nameWidth, y + 1);
  doc.setFont('times', 'normal');
  if (v.nip) { y += 5.5; doc.text(`NIP. ${v.nip}`, ttdX, y); }
  return y;
}

// Membuat berkas PDF dari data surat menggunakan jsPDF, mengembalikan data URI base64
function buildLetterPdfDataUri(v) {
  const { jsPDF } = window.jspdf;
  const isF4 = v.ukuran === 'f4';
  const pdfFormat = isF4 ? [215, 330] : 'a4';
  const doc = new jsPDF({ unit: 'mm', format: pdfFormat });
  const pageW = isF4 ? 215 : 210, pageH = isF4 ? 330 : 297;
  const marginL = 25, marginR = 25, usableW = pageW - marginL - marginR;
  const bodyLimit = pageH - 27, ttdLimit = pageH - 47, lampiranLimit = pageH - 42;
  let y = drawLetterKopPdf(doc, v, pageW, marginL, marginR);

  doc.setFontSize(11.5);
  // Kolom label & nilai memakai posisi X tetap supaya titik dua selalu sejajar
  // (font Times bersifat proporsional, jadi padding spasi manual tidak presisi).
  const metaColonX = marginL + 17, metaValX = marginL + 20;
  doc.text('Nomor', marginL, y); doc.text(':', metaColonX, y); doc.text(v.nomor || '-', metaValX, y);
  doc.text(`${v.kota || '-'}, ${formatTglIndo(v.tgl)}`, pageW - marginR, y, { align: 'right' });
  y += 5.5;
  doc.text('Lampiran', marginL, y); doc.text(':', metaColonX, y); doc.text(v.lampiran || '-', metaValX, y); y += 5.5;
  doc.setFont('times', 'bold');
  doc.text('Perihal', marginL, y); doc.text(':', metaColonX, y); doc.text(v.perihal || '-', metaValX, y);
  doc.setFont('times', 'normal');
  if(v.sifat && v.sifat !== 'Biasa') { y += 5.5; doc.text('Sifat', marginL, y); doc.text(':', metaColonX, y); doc.text(v.sifat, metaValX, y); }

  y += 10;
  doc.text('Kepada Yth.', marginL, y); y += 5.5;
  doc.setFont('times', 'bold');
  doc.text(v.yth || '-', marginL, y); y += 5.5;
  doc.setFont('times', 'normal');
  if(v.alamatTujuan) { doc.text(v.alamatTujuan, marginL, y); y += 5.5; }

  y += 5;
  const bodyText = (v.pembuka ? v.pembuka + '\n\n' : '') + (v.isi || '') + (v.penutup ? '\n\n' + v.penutup : '');
  const lines = doc.splitTextToSize(bodyText, usableW);
  lines.forEach(line => {
    if (y > bodyLimit) { doc.addPage(pdfFormat); y = 20; }
    doc.text(line, marginL, y, { align: 'justify', maxWidth: usableW });
    y += 5.5;
  });

  y += 10;
  if (y > ttdLimit) { doc.addPage(pdfFormat); y = 20; }
  drawLetterSignaturePdf(doc, v, pageW, marginR, y);

  // Halaman kedua: kop surat + tabel lampiran + tanda tangan (kalau diaktifkan)
  if (lampiranTable.aktif) {
    doc.addPage(pdfFormat);
    let ty = drawLetterKopPdf(doc, v, pageW, marginL, marginR);

    doc.setFont('times', 'normal'); doc.setFontSize(11.5);
    doc.text(`Lampiran Surat Nomor : ${v.nomor || '-'}`, marginL, ty);
    doc.text(`${v.kota || '-'}, ${formatTglIndo(v.tgl)}`, pageW - marginR, ty, { align: 'right' });
    ty += 9;

    doc.setFont('times', 'bold'); doc.setFontSize(12.5);
    doc.text(lampiranTable.judul || 'Lampiran', pageW / 2, ty, { align: 'center' });
    ty += 6;

    doc.autoTable({
      startY: ty,
      head: [lampiranTable.kolom],
      body: lampiranTable.baris,
      margin: { left: marginL, right: marginR },
      styles: { font: 'times', fontSize: 10, cellPadding: 2.4, lineColor: [26, 26, 24], lineWidth: 0.2, textColor: [26, 26, 24] },
      headStyles: { fillColor: [241, 240, 236], textColor: [26, 26, 24], fontStyle: 'bold' },
      theme: 'grid'
    });

    let afterTableY = doc.lastAutoTable.finalY + 15;
    if (afterTableY > lampiranLimit) { doc.addPage(pdfFormat); afterTableY = 20; }
    drawLetterSignaturePdf(doc, v, pageW, marginR, afterTableY);
  }

  return doc.output('datauristring');
}

// Helper umum: memicu unduhan sebuah Blob dengan nama berkas tertentu
function triggerDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = fileName;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function safeFileName(v) {
  return (v.nomor || 'surat').replace(/[\/\\:*?"<>|]/g, '-');
}

/* ============================================================
    UNDUH SURAT — MULTI FORMAT (PDF / WORD / HTML / TXT)
   ============================================================ */
function downloadLetter() {
  const v = getLetterFormValues();
  if (!v.nomor || !v.perihal) return alert('Nomor Surat dan Perihal wajib diisi.');
  const format = document.getElementById('bs_format').value;
  if (format === 'pdf') downloadLetterPdf(v);
  else if (format === 'doc') downloadLetterDoc(v);
  else if (format === 'html') downloadLetterHtml(v);
  else if (format === 'txt') downloadLetterTxt(v);
}

function downloadLetterPdf(v) {
  const dataUri = buildLetterPdfDataUri(v);
  // Konversi dataURI menjadi Blob lalu unduh sebagai berkas .pdf
  const base64 = dataUri.split(',')[1];
  const byteChars = atob(base64);
  const byteNumbers = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
  const blob = new Blob([new Uint8Array(byteNumbers)], { type: 'application/pdf' });
  triggerDownload(blob, safeFileName(v) + '.pdf');
}

// CSS bersama untuk versi HTML maupun Word (dipisah supaya konsisten)
function letterExportCss() {
  return `
    body{font-family:'Times New Roman',Times,serif;font-size:12.5pt;line-height:1.55;color:#1a1a18}
    .letter-paper{width:100%;max-width:720px;margin:0 auto 28px;padding:0 0 30px 0}
    .letter-kop{text-align:center;border-bottom:3px double #1a1a18;padding-bottom:10px;margin-bottom:22px}
    .letter-kop .kop-nama{font-size:15pt;font-weight:bold;text-transform:uppercase}
    .letter-kop .kop-alamat{font-size:10.5pt;margin-top:2px}
    .letter-meta div{margin-bottom:2px}
    .letter-tujuan{margin-bottom:16px}
    .letter-body{white-space:pre-wrap;text-align:justify;margin-bottom:26px}
    .letter-ttd{text-align:right}
    .letter-ttd-box{display:inline-block;text-align:center;min-width:220px}
    .letter-ttd-box .ttd-space{height:64px}
    .letter-page-title{font-weight:bold;text-decoration:underline;margin-bottom:14px}
    .letter-lampiran-table{width:100%;border-collapse:collapse;font-size:11.5pt}
    .letter-lampiran-table th,.letter-lampiran-table td{border:1px solid #1a1a18;padding:6px 8px;text-align:left;vertical-align:top}
    .letter-lampiran-table th{background:#f1f0ec;font-weight:bold}`;
}

function downloadLetterHtml(v) {
  const page1 = buildLetterPage1Html(v);
  const page2 = lampiranTable.aktif ? buildLampiranPageHtml(v) : '';
  const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>${v.perihal || 'Surat'}</title>
<style>
  body{background:#f1f0ec;margin:0;padding:24px 0}
  ${letterExportCss()}
  .letter-paper{background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.12);padding:2.5cm 2cm;box-sizing:border-box}
  @media print{ body{background:#fff;padding:0} .letter-paper{box-shadow:none} .letter-paper + .letter-paper{page-break-before:always} }
</style>
</head>
<body>
${page1}
${page2}
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  triggerDownload(blob, safeFileName(v) + '.html');
}

// Berkas .doc yang dikenali Microsoft Word (HTML dengan namespace MSO)
function downloadLetterDoc(v) {
  const page1 = buildLetterPage1Html(v);
  const page2 = lampiranTable.aktif ? buildLampiranPageHtml(v) : '';
  const docHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="UTF-8">
<title>${v.perihal || 'Surat'}</title>
<style>${letterExportCss()}</style>
</head>
<body>
${page1}
${page2}
</body>
</html>`;
  const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
  triggerDownload(blob, safeFileName(v) + '.doc');
}

function buildLetterPlainText(v) {
  let t = '';
  t += (v.instansi || 'NAMA INSTANSI') + '\n';
  t += (v.alamat || '') + '\n';
  t += '='.repeat(50) + '\n\n';
  t += `Nomor    : ${v.nomor || '-'}\n`;
  t += `${v.kota || '-'}, ${formatTglIndo(v.tgl)}\n`;
  t += `Lampiran : ${v.lampiran || '-'}\n`;
  t += `Perihal  : ${v.perihal || '-'}\n`;
  if (v.sifat && v.sifat !== 'Biasa') t += `Sifat    : ${v.sifat}\n`;
  t += '\nKepada Yth.\n';
  t += (v.yth || '-') + '\n';
  if (v.alamatTujuan) t += v.alamatTujuan + '\n';
  t += '\n';
  t += (v.pembuka ? v.pembuka + '\n\n' : '') + (v.isi || '') + (v.penutup ? '\n\n' + v.penutup : '');
  t += '\n\n\n';
  t += (v.jabatan || '') + '\n\n\n\n';
  t += (v.namaTtd || '') + '\n';
  if (v.nip) t += `NIP. ${v.nip}\n`;

  if (lampiranTable.aktif) {
    t += '\n\n' + '='.repeat(50) + '\n';
    t += (v.instansi || 'NAMA INSTANSI') + '\n';
    t += (v.alamat || '') + '\n';
    t += '='.repeat(50) + '\n\n';
    t += `Lampiran Surat Nomor : ${v.nomor || '-'}\n`;
    t += `${v.kota || '-'}, ${formatTglIndo(v.tgl)}\n\n`;
    t += (lampiranTable.judul || 'Lampiran') + '\n\n';
    t += lampiranTable.kolom.join(' | ') + '\n';
    t += lampiranTable.kolom.map(() => '---').join('-|-') + '\n';
    lampiranTable.baris.forEach(row => { t += row.join(' | ') + '\n'; });
    t += '\n\n\n';
    t += (v.jabatan || '') + '\n\n\n\n';
    t += (v.namaTtd || '') + '\n';
    if (v.nip) t += `NIP. ${v.nip}\n`;
  }
  return t;
}

function downloadLetterTxt(v) {
  const txt = buildLetterPlainText(v);
  const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
  triggerDownload(blob, safeFileName(v) + '.txt');
}

function saveLetterToInventaris() {
  const v = getLetterFormValues();
  if(!v.nomor || !v.perihal) return alert('Nomor Surat dan Perihal wajib diisi.');
  const pdfDataUri = buildLetterPdfDataUri(v);
  const type = v.jenis;
  const newId = (type === 'masuk' ? 'SM' : 'SK') + String(data[type].length + 1).padStart(3, '0');
  let newSurat = {
    id: newId, nomor: v.nomor, tgl: v.tgl, perihal: v.perihal,
    sifat: v.sifat, status: 'proses', pdfData: pdfDataUri,
    riwayat: [{ tgl: v.tgl, aksi: 'Surat dibuat melalui menu Buat Surat' }]
  };
  if (type === 'masuk') { newSurat.pengirim = v.yth; newSurat.penerima = v.namaTtd; }
  else { newSurat.tujuanUtama = v.yth; newSurat.penandatangan = v.namaTtd; }
  data[type].push(newSurat);
  saveData();
  alert(`Surat berhasil disimpan ke daftar Surat ${type === 'masuk' ? 'Masuk' : 'Keluar'} beserta berkas PDF-nya.`);
  window.location.href = (type === 'masuk' ? 'surat-masuk.html' : 'surat-keluar.html');
}

/* ============================================================
    HALAMAN: MONITORING PENGIRIMAN
   ============================================================ */
function renderPengiriman() {
  return `
  <div class="page-header">
    <div><div class="page-title">Monitoring Pengiriman</div><div class="page-sub">Asal instansi otomatis mengikuti akun pengirim yang login &mdash; klik status untuk lihat detail kapan surat dibuka</div></div>
  </div>
  ${data.keluar.map(s => `
  <div class="kirim-card">
    <div class="kirim-header">
      <div>
        <div class="kirim-no">${s.nomor}</div>
        <div class="kirim-perihal">${s.perihal}</div>
      </div>
      <button class="badge badge-click ${s.statusPengiriman || 'belum_dibaca'}" onclick="showPengirimanStatus('${s.id}')">${labelStatusKirim(s.statusPengiriman)}</button>
    </div>
    <div class="kirim-route">
      <div class="kirim-node"><div class="kn-label">Asal Instansi</div><div class="kn-val">${s.asalInstansi || 'Internal'}</div></div>
      <i class="ti ti-arrow-narrow-right kirim-arrow"></i>
      <div class="kirim-node"><div class="kn-label">Penerima Luar</div><div class="kn-val">${s.tujuanUtama}</div></div>
    </div>
  </div>`).join('')}`;
}

/* ============================================================
    POPUP KLIK: DETAIL STATUS PENGIRIMAN (kapan dibuka, jam, dll)
   ============================================================ */
function showPengirimanStatus(id) {
  const s = data.keluar.find(x => x.id === id);
  if (!s) return;
  const stat = s.statusPengiriman || 'belum_dibaca';
  document.getElementById('pengirimanStatusTitle').textContent = 'Status Pengiriman — ' + s.nomor;

  let ket = '';
  if (stat === 'belum_dibaca') ket = 'Surat sudah terkirim ke tujuan namun belum dibuka/dibaca oleh penerima.';
  else if (stat === 'dibaca') ket = 'Surat sudah dibuka dan dibaca oleh penerima.';
  else if (stat === 'dibalas') ket = 'Surat sudah dibaca dan sudah dibalas oleh penerima.';
  else if (stat === 'diterima') ket = 'Surat sudah diterima dan disetujui oleh pihak penerima.';
  else if (stat === 'ditolak') ket = 'Surat ini ditolak oleh pihak penerima.';
  else if (stat === 'ddl') ket = 'Surat belum direspon oleh penerima dan sudah melewati batas waktu yang ditentukan.';

  document.getElementById('pengirimanStatusBody').innerHTML = `
    <div style="text-align:center;margin-bottom:1rem">
      <span class="badge ${stat}" style="font-size:13px;padding:6px 16px">${labelStatusKirim(stat)}</span>
      <p style="font-size:13px;color:var(--text-secondary);margin-top:.6rem">${ket}</p>
    </div>
    <div class="detail-grid">
      <div class="detail-row"><span class="d-label">Perihal</span><span class="d-val">${s.perihal}</span></div>
      <div class="detail-row"><span class="d-label">Dikirim Ke</span><span class="d-val">${s.tujuanUtama}</span></div>
      <div class="detail-row"><span class="d-label">Diterima Oleh</span><span class="d-val">${s.penerimaNama || '-'}</span></div>
      <div class="detail-row"><span class="d-label">Tanggal / Jam Diterima</span><span class="d-val">${s.penerimaTgl ? s.penerimaTgl : '-'}${s.penerimaJam ? ', pukul ' + s.penerimaJam : ''}</span></div>
      <div class="detail-row"><span class="d-label">Tanggal Dibuka</span><span class="d-val">${s.dibukaTgl || '-'}</span></div>
      <div class="detail-row"><span class="d-label">Jam Dibuka</span><span class="d-val">${s.dibukaJam || '-'}</span></div>
      <div class="detail-row"><span class="d-label">Status Persetujuan</span><span class="d-val"><span class="badge ${s.statusPersetujuan || 'menunggu'}">${s.statusPersetujuan || 'menunggu'}</span></span></div>
      ${stat === 'ditolak' && s.alasanTolak ? `<div class="detail-row full"><span class="d-label">Alasan Penolakan</span><span class="d-val">${s.alasanTolak}</span></div>` : ''}
    </div>`;

  document.getElementById('modalPengirimanStatus').classList.remove('hidden');
}

function closePengirimanStatus() {
  document.getElementById('modalPengirimanStatus').classList.add('hidden');
}

