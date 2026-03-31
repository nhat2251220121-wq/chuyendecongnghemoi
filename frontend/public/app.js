// ── Config ────────────────────────────────────────────────────
// Tự động nhận diện: nếu chạy npm run dev (port 3000) hoặc VS Code Live Server (port 5500)
// thì gọi API thẳng vào backend port 5000. Nếu chạy Docker Nginx thì dùng link tương đối.
const isLocal = ['3000', '5500'].includes(window.location.port);
const API_BASE = window.API_BASE !== undefined ? window.API_BASE : (isLocal ? 'http://localhost:5000' : '');
window.API_BASE = API_BASE;

// ── State ──────────────────────────────────────────────────────
let tasks = [];
let filter = 'all';

// ── DOM refs ───────────────────────────────────────────────────
const taskForm      = document.getElementById('taskForm');
const taskTitleInp  = document.getElementById('taskTitle');
const taskDescInp   = document.getElementById('taskDesc');
const taskListEl    = document.getElementById('taskList');
const formMsg       = document.getElementById('formMsg');
const totalCount    = document.getElementById('totalCount');
const doneCount     = document.getElementById('doneCount');
const pendingCount  = document.getElementById('pendingCount');

// ── Fetch Tasks ────────────────────────────────────────────────
async function fetchTasks() {
  try {
    const res  = await fetch(`${API_BASE}/api/tasks`);
    const json = await res.json();
    tasks = json.data || [];
    renderTasks();
    renderStats();
  } catch (e) {
    if (taskListEl) {
      taskListEl.innerHTML = `<div class="empty-state"><p>⚠️ Không thể kết nối backend.<br><small>${e.message}</small></p></div>`;
    }
  }
}

// ── Render Tasks ───────────────────────────────────────────────
function renderTasks() {
  if (!taskListEl) return;
  const filtered = filter === 'all'
    ? tasks
    : filter === 'done'
      ? tasks.filter(t => t.done)
      : tasks.filter(t => !t.done);

  if (filtered.length === 0) {
    taskListEl.innerHTML = `<div class="empty-state"><p>Không có công việc nào 🎉</p></div>`;
    return;
  }

  taskListEl.innerHTML = filtered.map(t => `
    <div class="task-item ${t.done ? 'is-done' : ''}" data-id="${t._id}">
      <div class="task-check" onclick="toggleDone('${t._id}', ${!t.done})"></div>
      <div class="task-info">
        <div class="task-title">${escHtml(t.title)}</div>
        ${t.description ? `<div class="task-desc">${escHtml(t.description)}</div>` : ''}
      </div>
      <div class="task-date">${formatDate(t.createdAt)}</div>
      <div class="task-actions">
        <button class="btn-toggle ${t.done ? 'done-btn' : ''}" onclick="toggleDone('${t._id}', ${!t.done})">
          ${t.done ? '✓ Xong' : '○ Chưa'}
        </button>
        <button class="btn btn-ghost" onclick="deleteTask('${t._id}')">🗑</button>
      </div>
    </div>
  `).join('');
}

// ── Render Stats ───────────────────────────────────────────────
function renderStats() {
  if (!totalCount) return;
  const done = tasks.filter(t => t.done).length;
  totalCount.textContent   = tasks.length;
  doneCount.textContent    = done;
  pendingCount.textContent = tasks.length - done;
}

// ── Add Task ───────────────────────────────────────────────────
if (taskForm) {
  taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = taskTitleInp.value.trim();
    const description = taskDescInp ? taskDescInp.value.trim() : '';
    if (!title) return;

    setMsg('Đang thêm…', '');
    try {
      const res  = await fetch(`${API_BASE}/api/tasks`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ title, description }),
      });
      const json = await res.json();
      if (json.success) {
        taskTitleInp.value = '';
        if (taskDescInp) taskDescInp.value = '';
        setMsg('✅ Đã thêm công việc!', 'success');
        await fetchTasks();
        setTimeout(() => setMsg('', ''), 2500);
      } else {
        setMsg('❌ ' + json.message, 'error');
      }
    } catch (err) {
      setMsg('❌ Lỗi kết nối: ' + err.message, 'error');
    }
  });
}

// ── Toggle Done ────────────────────────────────────────────────
async function toggleDone(id, done) {
  try {
    await fetch(`${API_BASE}/api/tasks/${id}`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ done }),
    });
    await fetchTasks();
  } catch (e) {
    console.error(e);
  }
}

// ── Delete Task ────────────────────────────────────────────────
async function deleteTask(id) {
  if (!confirm('Xóa công việc này?')) return;
  try {
    await fetch(`${API_BASE}/api/tasks/${id}`, { method: 'DELETE' });
    await fetchTasks();
  } catch (e) {
    console.error(e);
  }
}

// ── Filter ─────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filter = btn.dataset.filter;
    renderTasks();
  });
});

// ── Utils ──────────────────────────────────────────────────────
function escHtml(s) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(s));
  return d.innerHTML;
}

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('vi-VN', { day:'2-digit', month:'2-digit', year:'numeric' });
}

function setMsg(text, type) {
  if (!formMsg) return;
  formMsg.textContent = text;
  formMsg.className = 'form-msg ' + type;
}

// ── Load app name ──────────────────────────────────────────────
(async () => {
  const el = document.getElementById('appName');
  if (el) {
    try {
      const res  = await fetch(`${API_BASE}/health`);
      const data = await res.json();
      if (data.app) el.textContent = data.app;
    } catch (_) {}
  }
})();

// ── Init ───────────────────────────────────────────────────────
if (taskListEl) fetchTasks();
