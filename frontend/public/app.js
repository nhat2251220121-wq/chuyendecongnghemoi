// ── Config ────────────────────────────────────────────────────
const isLocal = ['3000', '5500', '5000'].includes(window.location.port);
const API_BASE = window.API_BASE !== undefined ? window.API_BASE : (isLocal ? 'http://localhost:5000' : '');

// ── DOM refs ───────────────────────────────────────────────────
const apiDot         = document.getElementById('apiDot');
const apiBadge       = document.getElementById('apiBadge');
const healthResponse = document.getElementById('healthResponse');

const aboutName  = document.getElementById('aboutName');
const aboutId    = document.getElementById('aboutId');
const aboutClass = document.getElementById('aboutClass');
const aboutUni   = document.getElementById('aboutUni');
const aboutMajor = document.getElementById('aboutMajor');

const studentCount  = document.getElementById('studentCount');
const studentTable  = document.getElementById('studentTableBody');
const tableLoader   = document.getElementById('tableLoader');

const studentForm = document.getElementById('studentForm');
const inpName     = document.getElementById('inpName');
const inpEmail    = document.getElementById('inpEmail');
const inpPhone    = document.getElementById('inpPhone');
const inpClass    = document.getElementById('inpClass');

// ── 1. Check Health ────────────────────────────────────────────
async function checkHealth() {
  try {
    const res  = await fetch(`${API_BASE}/health`);
    const data = await res.json();
    apiDot.className = 'status-dot';
    apiBadge.className = 'badge badge-success';
    apiBadge.textContent = 'HOẠT ĐỘNG';
    healthResponse.textContent = `GET /health → { "status": "${data.status}" }`;
  } catch (e) {
    apiDot.className = 'status-dot error';
    apiBadge.className = 'badge';
    apiBadge.style.background = '#ef4444';
    apiBadge.style.color = '#fff';
    apiBadge.textContent = 'MẤT KẾT NỐI';
    healthResponse.textContent = `GET /health → Lỗi kết nối`;
  }
}

// ── 2. Load Student Info (Left Card) ───────────────────────────
async function loadAbout() {
  try {
    const res  = await fetch(`${API_BASE}/about`);
    const data = await res.json();
    aboutName.textContent  = data.fullName || '—';
    aboutId.textContent    = data.studentId || '—';
    aboutClass.textContent = data.className || '—';
    aboutUni.textContent   = data.university || '—';
    aboutMajor.textContent = data.major || '—';
  } catch (e) {
    console.error('Cannot load about info', e);
    aboutName.textContent = 'Lỗi kết nối';
  }
}

// ── 3. Load Student List (Right Card) ──────────────────────────
async function loadStudents() {
  tableLoader.style.display = 'block';
  studentTable.innerHTML = '';
  
  try {
    const res  = await fetch(`${API_BASE}/api/students`);
    const json = await res.json();
    const students = json.data || [];
    
    studentCount.textContent = `${students.length} sinh viên`;
    
    if (students.length === 0) {
      tableLoader.textContent = 'Chưa có sinh viên nào';
      return;
    }
    
    tableLoader.style.display = 'none';
    studentTable.innerHTML = students.map((s, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${esc(s.fullName)}</td>
        <td>${esc(s.email)}</td>
        <td>${esc(s.phone)}</td>
        <td>${esc(s.className)}</td>
      </tr>
    `).join('');
    
  } catch (e) {
    tableLoader.textContent = 'Lỗi khi tải danh sách sinh viên';
    studentCount.textContent = '0 sinh viên';
  }
}

// ── 4. Add new Student ─────────────────────────────────────────
studentForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById('submitBtn');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.innerHTML = 'Đang thêm...';
  submitBtn.disabled = true;

  try {
    const payload = {
      fullName: inpName.value.trim(),
      email: inpEmail.value.trim(),
      phone: inpPhone.value.trim(),
      className: inpClass.value.trim()
    };

    const res  = await fetch(`${API_BASE}/api/students`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload)
    });
    
    const json = await res.json();
    if (json.success) {
      // Clear form
      inpName.value = '';
      inpEmail.value = '';
      inpPhone.value = '';
      inpClass.value = '';
      // Reload list
      await loadStudents();
    } else {
      alert('Lỗi: ' + json.message);
    }
  } catch (err) {
    alert('Lỗi kết nối: ' + err.message);
  } finally {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
});

// ── Utils ──────────────────────────────────────────────────────
function esc(str) {
  if (!str) return '—';
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML;
}

// ── Init ───────────────────────────────────────────────────────
checkHealth();
loadAbout();
loadStudents();

// Tự động check health mỗi 10 giây
setInterval(checkHealth, 10000);
