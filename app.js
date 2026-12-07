'use strict';

/* ══════════════════════════════════════════════════
   STORAGE KEYS & DEFAULT DATA
   ══════════════════════════════════════════════════ */
const STORAGE_KEYS = {
  USERS: 'scc_users_v1',
  SESSION: 'scc_session_v1',
  COMPLAINTS: 'scc_complaints_v1',
  FEEDBACK: 'scc_feedback_v1',
  NOTIFICATIONS: 'scc_notifications_v1',
  SCHEDULES: 'scc_schedules_v1',
  BANNER: 'scc_banner_v1'
};

const DEFAULT_USERS = [
  { id: '12304326', email: 'student@lpu.in', name: 'Utkarsh R. Shingade', role: 'student', pass: 'lpu123' },
  { id: 'MAINT-001', email: 'staff@lpu.in', name: 'Team A – Maintenance', role: 'staff', pass: 'staff123' }
];

const SAMPLE_COMPLAINTS = [
  { id: 'SCC-2612-001', problem: 'Bad Smell / Odour', location: 'Block 36 Backside', date: '2026-12-06', status: 'In Progress', urgency: 'High', update: 'Maintenance team assigned. Cleaning today 4 PM.', progress: 2, icon: '🦟', reporter: '12304326', photo: '' },
  { id: 'SCC-2612-002', problem: 'Stagnant Water', location: 'Block 37 Backside', date: '2026-12-05', status: 'Under Review', urgency: 'Medium', update: 'Complaint received and under review by supervisor.', progress: 1, icon: '💧', reporter: '12304110', photo: '' },
  { id: 'SCC-2612-003', problem: 'Garbage in Gutter', location: 'Food Court Area', date: '2026-12-04', status: 'Completed', urgency: 'Low', update: 'Gutter cleaned and cover installed. Issue resolved.', progress: 3, icon: '🗑️', reporter: '12304326', photo: '' },
  { id: 'SCC-2612-004', problem: 'Overflowing Water', location: 'Block 38 Backside', date: '2026-12-03', status: 'Submitted', urgency: 'Critical', update: 'Complaint registered. Awaiting assignment.', progress: 0, icon: '🌊', reporter: '12304590', photo: '' },
  { id: 'SCC-2612-005', problem: 'Blocked Drain', location: 'Main Drain Corridor', date: '2026-12-01', status: 'Completed', urgency: 'High', update: 'Drain unblocked. Slotted steel gutter cover placed.', progress: 3, icon: '🚧', reporter: '12304326', photo: '' }
];

const DEFAULT_UPCOMING = [
  { isoDate: '2026-12-07', day: '07', mon: 'Dec', location: 'Block 36 Backside', time: '4:00 PM', team: 'Team A', status: 'Today' },
  { isoDate: '2026-12-09', day: '09', mon: 'Dec', location: 'Block 37 Backside', time: '10:00 AM', team: 'Team B', status: 'Scheduled' },
  { isoDate: '2026-12-12', day: '12', mon: 'Dec', location: 'Food Court Area', time: '2:00 PM', team: 'Team A', status: 'Scheduled' },
  { isoDate: '2026-12-15', day: '15', mon: 'Dec', location: 'Block 38 Backside', time: '9:00 AM', team: 'Team C', status: 'Scheduled' },
  { isoDate: '2026-12-19', day: '19', mon: 'Dec', location: 'Main Drain Corridor', time: '11:00 AM', team: 'Team B', status: 'Scheduled' }
];

const SCHEDULE_PAST = [
  { day: '30', mon: 'Nov', location: 'Block 36 Backside', time: '3:00 PM', team: 'Team A' },
  { day: '25', mon: 'Nov', location: 'Block 37 Backside', time: '10:00 AM', team: 'Team C' },
  { day: '20', mon: 'Nov', location: 'Food Court Area', time: '1:00 PM', team: 'Team B' }
];

const SAMPLE_FEEDBACK = [
  { name: 'Rahul K.', area: 'Block 36 Backside', rating: 4, comment: 'Drainage improved after cleaning but still minor smell near corner.', date: '2026-12-05', tags: ['Fast response', 'Needs improvement'] },
  { name: 'Priya S.', area: 'Food Court Area', rating: 5, comment: 'Great work by maintenance team! Area looks much cleaner.', date: '2026-12-04', tags: ['Clean gutters', 'Good smell'] },
  { name: 'Amit V.', area: 'Block 38 Backside', rating: 2, comment: 'Water still stagnant near Block 38. Needs immediate attention.', date: '2026-12-02', tags: ['Water stagnant', 'Still smelly'] }
];

const DEFAULT_NOTIFICATIONS = [
  { id: 'n-1', category: 'complaint', icon: '✅', title: 'Issue Resolved', text: 'Complaint SCC-2612-003 at Food Court Area marked as Completed.', timestamp: Date.now() - 2 * 3600 * 1000, read: false, targetPage: 'status', targetId: 'SCC-2612-003' },
  { id: 'n-2', category: 'schedule', icon: '🗓️', title: 'Cleaning Today', text: 'Scheduled cleaning at Block 36 Backside today at 4:00 PM (Team A).', timestamp: Date.now() - 4 * 3600 * 1000, read: false, targetPage: 'schedule', targetId: '' },
  { id: 'n-3', category: 'alert', icon: '📢', title: 'Critical Complaint', text: 'New critical complaint SCC-2612-004 submitted at Block 38 Backside.', timestamp: Date.now() - 6 * 3600 * 1000, read: false, targetPage: 'status', targetId: 'SCC-2612-004' }
];

const CAMPUS_ZONES = [
  'Block 36 Backside',
  'Block 37 Backside',
  'Block 38 Backside',
  'Food Court Area',
  'Main Drain Corridor'
];

const STATUS_STEPS = ['Submitted', 'Under Review', 'In Progress', 'Completed'];
const STATUS_PILL_MAP = { 'Submitted': 'pill-submitted', 'Under Review': 'pill-review', 'In Progress': 'pill-inprogress', 'Completed': 'pill-completed' };
const RATING_LABELS = ['', 'Very Poor 😞', 'Poor 😕', 'Average 😐', 'Good 😊', 'Excellent 🤩'];
const EMOJI_MAP = ['😐', '😞', '😕', '😐', '😊', '🤩'];
const URGENCY_COLOR = { Low: '#16a34a', Medium: '#f59e0b', High: '#ef4444', Critical: '#7c3aed' };
const ICONS = {
  'Bad Smell / Odour': '🦟',
  'Stagnant Water': '💧',
  'Garbage in Gutter': '🗑️',
  'Overflowing Water': '🌊',
  'Mosquitoes / Insects': '🦟',
  'Blocked Drain': '🚧',
  'Other': '⚠️'
};

/* ══════════════════════════════════════════════════
   APPLICATION STATE
   ══════════════════════════════════════════════════ */
let users = loadJson(STORAGE_KEYS.USERS, DEFAULT_USERS);
let currentUser = loadSession();
let complaints = loadJson(STORAGE_KEYS.COMPLAINTS, SAMPLE_COMPLAINTS);
let feedback = loadJson(STORAGE_KEYS.FEEDBACK, SAMPLE_FEEDBACK);
let notifications = loadJson(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS);
let upcomingSchedules = loadJson(STORAGE_KEYS.SCHEDULES, DEFAULT_UPCOMING);
let bannerData = loadJson(STORAGE_KEYS.BANNER, {
  title: 'Maintenance Alert',
  body: 'Scheduled cleaning – Block 36-38 area today at 4:00 PM',
  dismissed: false
});

let currentPage = 'home';
let pendingRedirectPage = 'home';
let authRole = 'student';
let filterActive = 'All';
let notifFilter = 'all';
let selectedUrgency = 'Low';
let uploadedPhotoData = '';
let selectedRating = 0;
let selectedTags = [];
let aspectRatings = {};
let calYear = 2026;
let calMonth = 11; // December (0-indexed)

/* ══════════════════════════════════════════════════
   UTILITIES & STORAGE HELPERS
   ══════════════════════════════════════════════════ */
const $ = id => document.getElementById(id);
const qsa = sel => document.querySelectorAll(sel);

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore quota errors gracefully
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION) || sessionStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(user, remember = true) {
  const payload = JSON.stringify(user);
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  if (remember) localStorage.setItem(STORAGE_KEYS.SESSION, payload);
  else sessionStorage.setItem(STORAGE_KEYS.SESSION, payload);
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  currentUser = null;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function statusPill(status) {
  return `<span class="status-pill ${STATUS_PILL_MAP[status] || 'pill-submitted'}">${escapeHtml(status)}</span>`;
}

function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatRelativeTime(ts) {
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return `${Math.floor(diffSec / 86400)}d ago`;
}

function generateId() {
  const d = new Date();
  const num = complaints.length + 1;
  return `SCC-${String(d.getFullYear()).slice(-2)}${String(d.getMonth() + 1).padStart(2, '0')}-${String(num).padStart(3, '0')}`;
}

/* ══════════════════════════════════════════════════
   AUTH SYSTEM
   ══════════════════════════════════════════════════ */
function setAuthRole(role) {
  authRole = role === 'staff' ? 'staff' : 'student';
  qsa('.role-btn').forEach(b => b.classList.toggle('active', b.dataset.role === authRole));
  const isStaff = authRole === 'staff';
  $('loginIdLabel').textContent = isStaff ? 'Staff ID / Email' : 'Registration No / Email';
  $('loginId').placeholder = isStaff ? 'e.g. MAINT-001 or staff@lpu.in' : 'e.g. 12304326 or student@lpu.in';
  $('regIdLabel').textContent = isStaff ? 'Staff ID' : 'LPU Registration No';
  $('regUserId').placeholder = isStaff ? 'e.g. MAINT-002' : 'e.g. 12304326';
}

function setAuthTab(mode) {
  const isLogin = mode !== 'register';
  qsa('[data-auth-tab]').forEach(t => t.classList.toggle('active', t.dataset.authTab === (isLogin ? 'login' : 'register')));
  $('loginForm').style.display = isLogin ? 'flex' : 'none';
  $('registerForm').style.display = isLogin ? 'none' : 'flex';
  $('loginError').style.display = 'none';
  $('registerError').style.display = 'none';
}

function showLandingPage() {
  renderLanding();
  $('authScreen').style.display = 'none';
  $('appShell').style.display = 'none';
  $('landingPage').style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showAuthScreen(tab = 'login', role = 'student', redirectPage = 'home') {
  pendingRedirectPage = redirectPage;
  setAuthTab(tab);
  setAuthRole(role);
  $('landingPage').style.display = 'none';
  $('appShell').style.display = 'none';
  $('authScreen').style.display = 'flex';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showAppShell(page = 'home') {
  applyAuthUI();
  $('landingPage').style.display = 'none';
  $('authScreen').style.display = 'none';
  $('appShell').style.display = 'grid';
  navigate(page);
}

function renderLanding() {
  const resolved = complaints.filter(c => c.status === 'Completed').length;
  const active = complaints.filter(c => c.status !== 'Completed').length;
  const avg = feedback.length ? (feedback.reduce((s, f) => s + f.rating, 0) / feedback.length).toFixed(1) : '0.0';

  $('homeStatResolved').textContent = resolved;
  $('homeStatActive').textContent = active;
  $('homeStatZones').textContent = CAMPUS_ZONES.length;
  $('homeStatRating').textContent = `${avg}★`;
  $('homeAlertTitle').textContent = bannerData.title;
  $('homeAlertBody').textContent = bannerData.body;

  $('homeZoneList').innerHTML = CAMPUS_ZONES.map(zone => {
    const open = complaints.filter(c => c.location === zone && c.status !== 'Completed');
    const hasCritical = open.some(c => c.urgency === 'Critical' || c.urgency === 'High');
    const badgeCls = open.length === 0 ? 'ok' : hasCritical ? 'alert' : 'warn';
    const badgeText = open.length === 0 ? 'Clean' : `${open.length} Open`;
    return `
      <div class="zone-item">
        <div>
          <strong>${escapeHtml(zone)}</strong>
          <small>${open.length ? `Latest: ${escapeHtml(open[0].problem)}` : 'Gutter cover clear & flowing'}</small>
        </div>
        <span class="zone-badge ${badgeCls}">${badgeText}</span>
      </div>
    `;
  }).join('');

  $('homeSchedulePreview').innerHTML = upcomingSchedules.slice(0, 3).map(s => `
    <div class="schedule-card">
      <div class="sc-date-block"><span class="day-num">${escapeHtml(s.day)}</span><span class="day-mon">${escapeHtml(s.mon)}</span></div>
      <div class="sc-info">
        <strong>${escapeHtml(s.location)}</strong>
        <span>🕐 ${escapeHtml(s.time)} · 👷 ${escapeHtml(s.team)}</span>
      </div>
    </div>
  `).join('');

  const loggedIn = Boolean(currentUser);
  $('homeLoginBtn').style.display = loggedIn ? 'none' : 'inline-flex';
  $('homeRegisterBtn').style.display = loggedIn ? 'none' : 'inline-flex';
  $('homeGoDashboardBtn').style.display = loggedIn ? 'inline-flex' : 'none';
}

function setupAuth() {
  // Tab switch: Login / Register
  qsa('[data-auth-tab]').forEach(btn => {
    btn.addEventListener('click', () => setAuthTab(btn.dataset.authTab));
  });

  // Role toggle
  qsa('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => setAuthRole(btn.dataset.role));
  });

  // Show/hide password
  qsa('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', () => {
      const inp = $(btn.dataset.target);
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
  });

  // Demo credentials hint
  $('forgotPassBtn').addEventListener('click', () => {
    showToast('Demo Credentials', 'Student: 12304326 / lpu123  |  Staff: MAINT-001 / staff123', 'info');
  });

  // Quick demo buttons
  $('demoStudentBtn').addEventListener('click', () => completeLogin(DEFAULT_USERS[0], true));
  $('demoStaffBtn').addEventListener('click', () => completeLogin(DEFAULT_USERS[1], true));

  // Sign In submit
  $('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const ident = $('loginId').value.trim();
    const pass = $('loginPassword').value;
    const remember = $('rememberMe').checked;
    const errBox = $('loginError');
    errBox.style.display = 'none';

    if (!ident || !pass) {
      errBox.textContent = 'Please enter both your ID/Email and password.';
      errBox.style.display = 'block';
      return;
    }

    const found = users.find(
      u => (u.id.toLowerCase() === ident.toLowerCase() || u.email.toLowerCase() === ident.toLowerCase()) && u.role === authRole
    );

    if (!found || found.pass !== pass) {
      errBox.textContent = `Invalid ${authRole === 'staff' ? 'Staff' : 'Student'} credentials. Try Demo Access below or verify your role tab.`;
      errBox.style.display = 'block';
      return;
    }

    completeLogin(found, remember);
  });

  // Register submit
  $('registerForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('regName').value.trim();
    const id = $('regUserId').value.trim().toUpperCase();
    const email = $('regEmail').value.trim().toLowerCase();
    const pass = $('regPassword').value;
    const errBox = $('registerError');
    errBox.style.display = 'none';

    if (!name || !id || !email || pass.length < 6) {
      errBox.textContent = 'Please fill all fields. Password must be at least 6 characters.';
      errBox.style.display = 'block';
      return;
    }

    if (users.some(u => u.id.toLowerCase() === id.toLowerCase() || u.email.toLowerCase() === email)) {
      errBox.textContent = 'An account with this ID or email already exists.';
      errBox.style.display = 'block';
      return;
    }

    const newUser = { id, email, name, role: authRole, pass };
    users.push(newUser);
    saveJson(STORAGE_KEYS.USERS, users);
    completeLogin(newUser, true);
    pushNotification({
      category: 'alert',
      icon: '🎉',
      title: 'Welcome to SmartCampus!',
      text: `Account created for ${name} (${id}).`,
      targetPage: 'home'
    });
  });
}

function completeLogin(user, remember) {
  currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  saveSession(currentUser, remember);
  const target = pendingRedirectPage || 'home';
  pendingRedirectPage = 'home';
  showAppShell(target);
  showToast(`Welcome, ${user.name}`, `Signed in as ${user.role === 'staff' ? 'Maintenance Staff' : 'LPU Student'}.`, 'info');
}

function logoutUser() {
  clearSession();
  $('userDropdown').style.display = 'none';
  $('notifPanel').style.display = 'none';
  $('loginPassword').value = '';
  showLandingPage();
  showToast('Signed Out', 'You have been signed out safely.', 'info');
}

function applyAuthUI() {
  if (!currentUser) return;
  const isStaff = currentUser.role === 'staff';
  const avatar = isStaff ? '👷' : '🎓';
  $('sideUserAvatar').textContent = avatar;
  $('sideUserName').textContent = currentUser.name;
  $('sideUserRole').textContent = `${isStaff ? 'Staff' : 'Student'} · ${currentUser.id}`;
  $('topUserAvatar').textContent = avatar;
  $('topUserName').textContent = currentUser.name;
  $('udFullName').textContent = currentUser.name;
  $('udMeta').textContent = `${isStaff ? 'Maintenance Staff' : 'Student'} · ${currentUser.id}`;

  // Auto-fill reporter ID & feedback name
  if (!$('studentId').value) $('studentId').value = currentUser.id;
  if (!$('fbName').value) $('fbName').value = currentUser.name;

  // Role-specific Staff Portal & Schedule editor visibility
  $('staffRoleTag').textContent = isStaff ? 'Active' : 'Staff';
  $('staffGateCard').style.display = isStaff ? 'none' : 'block';
  $('staffDashboard').style.display = isStaff ? 'block' : 'none';
  $('staffScheduleBox').style.display = isStaff ? 'block' : 'none';

  if (isStaff) {
    $('staffName').textContent = `${currentUser.id} – ${currentUser.name}`;
    renderStaffDashboard();
  }
  renderStatus(filterActive, $('searchComplaint').value);
}

/* ══════════════════════════════════════════════════
   NOTIFICATION SYSTEM
   ══════════════════════════════════════════════════ */
function pushNotification({ category = 'alert', icon = '🔔', title = 'Campus Update', text = '', targetPage = 'home', targetId = '' }) {
  const item = {
    id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    category,
    icon,
    title,
    text,
    timestamp: Date.now(),
    read: false,
    targetPage,
    targetId
  };
  notifications.unshift(item);
  notifications = notifications.slice(0, 40);
  saveJson(STORAGE_KEYS.NOTIFICATIONS, notifications);
  renderNotifications();

  // Ring bell
  const bell = $('notifBell');
  bell.classList.remove('ring');
  void bell.offsetWidth;
  bell.classList.add('ring');

  // Toast
  showToast(title, text, category === 'alert' ? 'alert' : 'info');

  // Optional browser desktop push notification
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(`SmartCampus: ${title}`, { body: text });
    } catch {
      // Ignore browser restriction errors
    }
  }
}

function renderNotifications() {
  const unreadCount = notifications.filter(n => !n.read).length;
  const badge = $('notifBadge');
  badge.textContent = unreadCount;
  badge.classList.toggle('empty', unreadCount === 0);
  $('notifUnreadText').textContent = `${unreadCount} unread`;

  let list = notifications;
  if (notifFilter === 'unread') list = list.filter(n => !n.read);
  else if (notifFilter !== 'all') list = list.filter(n => n.category === notifFilter);

  if (!list.length) {
    $('notifList').innerHTML = `<div class="notif-empty">No notifications in this filter.</div>`;
    return;
  }

  $('notifList').innerHTML = list.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" data-notif-id="${escapeHtml(n.id)}">
      <div class="notif-item-icon">${escapeHtml(n.icon)}</div>
      <div class="notif-item-body">
        <p>${escapeHtml(n.title)} — ${escapeHtml(n.text)}</p>
        <span>${formatRelativeTime(n.timestamp)} · ${escapeHtml(n.category.toUpperCase())}</span>
      </div>
    </div>
  `).join('');
}

function toggleNotifPanel() {
  const p = $('notifPanel');
  const isHidden = p.style.display === 'none';
  $('userDropdown').style.display = 'none';
  p.style.display = isHidden ? 'block' : 'none';
  if (isHidden) renderNotifications();
}

function hideNotifPanel() {
  $('notifPanel').style.display = 'none';
}

function updatePushButtonUI() {
  const dot = $('pushStatusDot');
  const label = $('pushBtnLabel');
  if (!('Notification' in window)) {
    dot.className = 'status-dot off';
    label.textContent = 'Alerts N/A';
    return;
  }
  if (Notification.permission === 'granted') {
    dot.className = 'status-dot on';
    label.textContent = 'Alerts On';
  } else {
    dot.className = 'status-dot off';
    label.textContent = 'Enable Alerts';
  }
}

/* ══════════════════════════════════════════════════
   NAVIGATION & TOASTS
   ══════════════════════════════════════════════════ */
function navigate(page) {
  if (!page) return;
  qsa('.page').forEach(p => p.classList.remove('active'));
  qsa('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
  qsa('.nav-link').forEach(a => a.classList.remove('active'));

  const pg = document.getElementById('page' + page[0].toUpperCase() + page.slice(1));
  if (pg) pg.classList.add('active');
  document.querySelector(`.bottom-nav-btn[data-page="${page}"]`)?.classList.add('active');
  document.querySelector(`.nav-link[data-page="${page}"]`)?.classList.add('active');

  const meta = {
    home: ['Dashboard', 'LPU Smart Campus Cleanliness Overview'],
    report: ['Report a Problem', 'Submit drainage & gutter issues with photos'],
    status: ['Complaint Status', 'Real-time 4-step maintenance tracker'],
    schedule: ['Cleaning Schedule', 'Campus maintenance calendar & roster'],
    staff: ['Staff Portal', 'Maintenance queue & campus alert broadcaster'],
    feedback: ['Feedback', 'Rate area cleanliness & staff response'],
    about: ['About Project', 'PID803 · Product Design Studio-II · CA-3']
  };
  const [title, subtitle] = meta[page] || ['Smart Campus', 'LPU Drainage Management'];
  $('topBarTitle').textContent = title;
  $('topBarSubtitle').textContent = subtitle;
  currentPage = page;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeSideNav();
  hideNotifPanel();
  $('userDropdown').style.display = 'none';

  if (page !== 'report') {
    $('reportForm').style.display = 'flex';
    $('successCard').style.display = 'none';
  }
  if (page !== 'feedback') {
    $('feedbackForm').style.display = 'flex';
    $('fbSuccessCard').style.display = 'none';
  }
}

function openSideNav() {
  $('sidenav').classList.add('open');
  $('overlay').classList.add('active');
}

function closeSideNav() {
  $('sidenav').classList.remove('open');
  $('overlay').classList.remove('active');
}

function showToast(title, msg = '', type = 'info') {
  const container = $('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `
    <div class="toast-body">
      <strong>${escapeHtml(title)}</strong>
      ${msg ? `<span>${escapeHtml(msg)}</span>` : ''}
    </div>
  `;
  container.appendChild(t);
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transition = 'opacity .25s ease';
    setTimeout(() => t.remove(), 260);
  }, 3400);
}

/* ══════════════════════════════════════════════════
   HOME DASHBOARD & ZONE MONITOR
   ══════════════════════════════════════════════════ */
function renderBanner() {
  if (bannerData.dismissed) {
    $('alertBanner').style.display = 'none';
    return;
  }
  $('alertBanner').style.display = 'flex';
  $('alertBannerTitle').textContent = bannerData.title;
  $('alertBannerBody').textContent = bannerData.body;
}

function renderHome() {
  renderBanner();
  const list = $('complaintsList');
  list.innerHTML = complaints.slice(0, 4).map(c => `
    <div class="complaint-item" data-open-status="${escapeHtml(c.id)}">
      <div class="ci-icon" style="background:${c.urgency === 'Critical' ? '#f3e8ff' : c.urgency === 'High' ? '#fee2e2' : '#dcfce7'}">${escapeHtml(c.icon)}</div>
      <div class="ci-body">
        <div class="ci-title">${escapeHtml(c.problem)} <small style="color:#64748b;font-weight:500;">(${escapeHtml(c.id)})</small></div>
        <div class="ci-loc">📍 ${escapeHtml(c.location)}</div>
        <div class="ci-meta"><span class="ci-date">${formatDate(c.date)}</span>${statusPill(c.status)}</div>
      </div>
    </div>
  `).join('');

  const activeCount = complaints.filter(c => c.status !== 'Completed').length;
  const resolvedCount = complaints.filter(c => c.status === 'Completed').length;
  const todayIso = new Date().toISOString().slice(0, 10);
  const todayCount = complaints.filter(c => c.date === todayIso).length;
  const avg = feedback.length
    ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
    : '0.0';

  $('statResolved').textContent = resolvedCount;
  $('statActive').textContent = activeCount;
  $('statToday').textContent = todayCount;
  $('statAvgRating').textContent = `${avg}★`;
  $('navActiveCount').textContent = activeCount;

  // Dynamic Campus Zone Health
  $('zoneList').innerHTML = CAMPUS_ZONES.map(zone => {
    const open = complaints.filter(c => c.location === zone && c.status !== 'Completed');
    const hasCritical = open.some(c => c.urgency === 'Critical' || c.urgency === 'High');
    const badgeCls = open.length === 0 ? 'ok' : hasCritical ? 'alert' : 'warn';
    const badgeText = open.length === 0 ? 'Clean' : `${open.length} Open`;
    return `
      <div class="zone-item">
        <div>
          <strong>${escapeHtml(zone)}</strong>
          <small>${open.length ? `Latest: ${escapeHtml(open[0].problem)}` : 'Gutter cover clear & flowing'}</small>
        </div>
        <span class="zone-badge ${badgeCls}">${badgeText}</span>
      </div>
    `;
  }).join('');
}

/* ══════════════════════════════════════════════════
   COMPLAINT STATUS & STAFF ACTIONS
   ══════════════════════════════════════════════════ */
function renderStatus(filter = 'All', search = '') {
  const list = $('statusList');
  let filtered = complaints;
  if (filter !== 'All') filtered = filtered.filter(c => c.status === filter);
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(c =>
      c.id.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q) ||
      c.problem.toLowerCase().includes(q)
    );
  }

  if (!filtered.length) {
    list.innerHTML = `<div class="card-surface" style="grid-column:1/-1;text-align:center;color:#64748b;">No complaints match your filter.</div>`;
    return;
  }

  const isStaff = currentUser?.role === 'staff';

  list.innerHTML = filtered.map(c => {
    const dots = STATUS_STEPS.map((s, i) => {
      const cls = i < c.progress ? 'done' : i === c.progress ? 'active' : '';
      const isLast = i === STATUS_STEPS.length - 1;
      return `
        <div class="pt-step">
          ${!isLast ? `<div class="pt-line ${i < c.progress ? 'done' : ''}"></div>` : ''}
          <div class="pt-dot ${cls}">${cls === 'done' ? '✓' : i + 1}</div>
          <div class="pt-label">${s.split(' ')[0]}</div>
        </div>`;
    }).join('');

    return `
      <article class="status-card">
        <div class="sc-header">
          <div>
            <div class="sc-id">${escapeHtml(c.id)}</div>
            <div class="sc-date">${formatDate(c.date)} · Reporter: ${escapeHtml(c.reporter || 'Student')}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            ${statusPill(c.status)}
            <span style="font-size:.68rem;font-weight:700;color:${URGENCY_COLOR[c.urgency] || '#16a34a'}">● ${escapeHtml(c.urgency)}</span>
          </div>
        </div>
        <div class="sc-body">
          <div class="sc-problem">${escapeHtml(c.icon)} ${escapeHtml(c.problem)}</div>
          <div class="sc-location">📍 ${escapeHtml(c.location)}</div>
          ${c.photo ? `<img class="sc-photo-thumb" src="${c.photo}" alt="Evidence for ${escapeHtml(c.id)}" data-lightbox-id="${escapeHtml(c.id)}"/>` : ''}
          <div class="sc-update">💬 ${escapeHtml(c.update)}</div>
          <div class="progress-track">${dots}</div>
          ${c.status !== 'Completed' && isStaff ? `<button class="update-status-btn" data-advance-id="${escapeHtml(c.id)}">Advance to Next Step →</button>` : ''}
        </div>
      </article>
    `;
  }).join('');
}

function advanceStatus(id, customNote = '') {
  const c = complaints.find(x => x.id === id);
  if (!c || c.progress >= 3) return;
  c.progress++;
  c.status = STATUS_STEPS[c.progress];
  const defaultUpdates = [
    'Complaint registered. Awaiting assignment.',
    'Complaint received and under review by supervisor.',
    'Maintenance team assigned. Cleaning in progress.',
    'Gutter cleaned and cover installed. Issue resolved.'
  ];
  c.update = customNote.trim() || defaultUpdates[c.progress];
  saveJson(STORAGE_KEYS.COMPLAINTS, complaints);

  renderStatus(filterActive, $('searchComplaint').value);
  renderHome();
  if (currentUser?.role === 'staff') renderStaffDashboard();

  pushNotification({
    category: 'complaint',
    icon: c.status === 'Completed' ? '✅' : '🔧',
    title: `${c.id} → ${c.status}`,
    text: `${c.location}: ${c.update}`,
    targetPage: 'status',
    targetId: c.id
  });
}

function openStatus(id) {
  navigate('status');
  $('searchComplaint').value = id;
  filterActive = 'All';
  qsa('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === 'All'));
  renderStatus('All', id);
}

/* ══════════════════════════════════════════════════
   SCHEDULE & CALENDAR
   ══════════════════════════════════════════════════ */
function renderSchedule() {
  $('scheduleList').innerHTML = upcomingSchedules.map(s => `
    <div class="schedule-card">
      <div class="sc-date-block"><span class="day-num">${escapeHtml(s.day)}</span><span class="day-mon">${escapeHtml(s.mon)}</span></div>
      <div class="sc-info">
        <strong>${escapeHtml(s.location)}</strong>
        <span>🕐 ${escapeHtml(s.time)} · 👷 ${escapeHtml(s.team)}</span>
        <div style="margin-top:6px;">${statusPill(s.status === 'Today' ? 'In Progress' : 'Submitted')}</div>
      </div>
    </div>
  `).join('');

  $('previousList').innerHTML = SCHEDULE_PAST.map(s => `
    <div class="schedule-card prev-sc-card">
      <div class="sc-date-block"><span class="day-num">${escapeHtml(s.day)}</span><span class="day-mon">${escapeHtml(s.mon)}</span></div>
      <div class="sc-info">
        <strong>${escapeHtml(s.location)}</strong>
        <span>🕐 ${escapeHtml(s.time)} · 👷 ${escapeHtml(s.team)}</span>
        <div style="margin-top:6px;">${statusPill('Completed')}</div>
      </div>
    </div>
  `).join('');
}

function renderCalendar(year, month) {
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  $('currentMonth').textContent = `${names[month]} ${year}`;
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const eventMap = new Map();
  upcomingSchedules.forEach(s => {
    if (!s.isoDate) return;
    const [sy, sm, sd] = s.isoDate.split('-').map(Number);
    if (sy === year && sm - 1 === month) eventMap.set(sd, s);
  });

  let html = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<div class="cal-day-name">${d}</div>`).join('');
  for (let i = 0; i < first; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= total; d++) {
    const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    const ev = eventMap.get(d);
    html += `<div class="cal-day${isToday ? ' today' : ''}${ev ? ' has-event' : ''}" ${ev ? `data-cal-event="${escapeHtml(ev.location)} at ${escapeHtml(ev.time)} (${escapeHtml(ev.team)})"` : ''}>${d}</div>`;
  }
  $('miniCalendar').innerHTML = html;
}

/* ══════════════════════════════════════════════════
   STAFF PORTAL
   ══════════════════════════════════════════════════ */
function renderStaffDashboard() {
  const assigned = complaints.filter(c => c.status !== 'Completed');
  $('ssAssigned').textContent = assigned.length;
  $('ssInProg').textContent = complaints.filter(c => c.status === 'In Progress').length;
  $('ssDone').textContent = complaints.filter(c => c.status === 'Completed').length;

  if (!assigned.length) {
    $('staffComplaintList').innerHTML = `<div class="card-surface" style="text-align:center;color:#64748b;">All campus complaints are resolved! 🎉</div>`;
    return;
  }

  $('staffComplaintList').innerHTML = assigned.map(c => `
    <div class="status-card">
      <div class="sc-header">
        <div>
          <div class="sc-id">${escapeHtml(c.id)}</div>
          <div class="sc-date">📍 ${escapeHtml(c.location)} · Urgency: ${escapeHtml(c.urgency)}</div>
        </div>
        <div>${statusPill(c.status)}</div>
      </div>
      <div class="sc-body">
        <div class="sc-problem">${escapeHtml(c.icon)} ${escapeHtml(c.problem)}</div>
        <div class="sc-update">💬 ${escapeHtml(c.update)}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input type="text" class="form-control" style="flex:1;min-width:180px;" id="note-${escapeHtml(c.id)}" placeholder="Optional supervisor note…"/>
          <button class="submit-btn" style="padding:10px 14px;font-size:.8rem;" data-staff-advance="${escapeHtml(c.id)}">Next Step →</button>
        </div>
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════════════════
   REPORT FORM & FEEDBACK
   ══════════════════════════════════════════════════ */
function setupReportForm() {
  qsa('.urgency-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('.urgency-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedUrgency = btn.dataset.value;
      $('urgencyLevel').value = selectedUrgency;
    });
  });

  $('description').addEventListener('input', function () {
    if (this.value.length > 250) this.value = this.value.slice(0, 250);
    $('charCount').textContent = this.value.length;
  });

  $('photoUpload').addEventListener('change', function () {
    const file = this.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('File too large', 'Please upload an image smaller than 5MB.', 'error');
      this.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = e => {
      uploadedPhotoData = e.target.result;
      $('previewImg').src = uploadedPhotoData;
      $('uploadZone').style.display = 'none';
      $('photoPreview').style.display = 'block';
    };
    reader.readAsDataURL(file);
  });

  $('removePhoto').addEventListener('click', () => {
    $('photoUpload').value = '';
    uploadedPhotoData = '';
    $('uploadZone').style.display = 'block';
    $('photoPreview').style.display = 'none';
  });

  $('reportForm').addEventListener('submit', e => {
    e.preventDefault();
    const loc = $('locationSelect').value;
    const prob = $('problemType').value;
    const desc = $('description').value.trim();
    const reporter = $('studentId').value.trim() || currentUser?.id || 'Student';

    if (!loc || !prob || !desc) {
      showToast('Missing Fields', 'Please select location, problem type, and enter a description.', 'error');
      return;
    }

    const id = generateId();
    const newComplaint = {
      id,
      problem: prob,
      location: loc,
      date: new Date().toISOString().slice(0, 10),
      status: 'Submitted',
      urgency: selectedUrgency,
      update: desc,
      progress: 0,
      icon: ICONS[prob] || '⚠️',
      reporter,
      photo: uploadedPhotoData
    };

    complaints.unshift(newComplaint);
    saveJson(STORAGE_KEYS.COMPLAINTS, complaints);

    $('successId').textContent = id;
    $('reportForm').reset();
    $('charCount').textContent = '0';
    uploadedPhotoData = '';
    $('uploadZone').style.display = 'block';
    $('photoPreview').style.display = 'none';
    $('studentId').value = currentUser?.id || '';
    $('reportForm').style.display = 'none';
    $('successCard').style.display = 'block';

    renderHome();
    renderStatus(filterActive, $('searchComplaint').value);
    if (currentUser?.role === 'staff') renderStaffDashboard();

    pushNotification({
      category: 'complaint',
      icon: '📢',
      title: `New Complaint ${id}`,
      text: `${prob} reported at ${loc} (${selectedUrgency}).`,
      targetPage: 'status',
      targetId: id
    });
  });

  $('trackBtn').addEventListener('click', () => openStatus(complaints[0]?.id || ''));
  $('submitAnotherBtn').addEventListener('click', () => {
    $('successCard').style.display = 'none';
    $('reportForm').style.display = 'flex';
  });
}

function setupFeedback() {
  qsa('#starRow .star').forEach(s => {
    s.addEventListener('mouseover', () => highlightStars(+s.dataset.val));
    s.addEventListener('mouseleave', () => highlightStars(selectedRating));
    s.addEventListener('click', () => {
      selectedRating = +s.dataset.val;
      highlightStars(selectedRating);
      $('fbEmoji').textContent = EMOJI_MAP[selectedRating];
      $('fbRatingLabel').textContent = RATING_LABELS[selectedRating];
    });
  });

  qsa('.mini-stars').forEach(container => {
    const aspect = container.dataset.aspect;
    container.innerHTML = '★★★★★'.split('').map((s, i) => `<span class="mini-star" data-val="${i + 1}">${s}</span>`).join('');
    container.querySelectorAll('.mini-star').forEach(ms => {
      ms.addEventListener('click', () => {
        const val = +ms.dataset.val;
        aspectRatings[aspect] = val;
        container.querySelectorAll('.mini-star').forEach((x, xi) => x.classList.toggle('active', xi < val));
      });
    });
  });

  qsa('.fb-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.classList.toggle('active');
      const t = tag.dataset.tag;
      selectedTags = selectedTags.includes(t) ? selectedTags.filter(x => x !== t) : [...selectedTags, t];
    });
  });

  $('feedbackForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!selectedRating) {
      showToast('Rating Required', 'Please tap a star rating before submitting.', 'error');
      return;
    }
    const loc = $('fbLocation').value || 'Overall Campus';
    const comment = $('fbComment').value.trim();
    const name = $('fbName').value.trim() || currentUser?.name || 'Anonymous';

    feedback.unshift({
      name,
      area: loc,
      rating: selectedRating,
      comment: comment || 'No additional comment.',
      date: new Date().toISOString().slice(0, 10),
      tags: [...selectedTags]
    });
    saveJson(STORAGE_KEYS.FEEDBACK, feedback);

    $('feedbackForm').style.display = 'none';
    $('fbSuccessCard').style.display = 'block';
    renderRecentFeedback();
    renderHome();

    pushNotification({
      category: 'alert',
      icon: '⭐',
      title: 'Feedback Recorded',
      text: `${name} rated ${loc} (${selectedRating}/5).`,
      targetPage: 'feedback'
    });
  });

  $('fbAnotherBtn').addEventListener('click', () => {
    $('fbSuccessCard').style.display = 'none';
    $('feedbackForm').style.display = 'flex';
  });

  renderRecentFeedback();
}

function highlightStars(val) {
  qsa('#starRow .star').forEach((s, i) => s.classList.toggle('active', i < val));
}

function renderRecentFeedback() {
  $('recentFeedback').innerHTML = feedback.map(f => `
    <div class="complaint-item" style="cursor:default;">
      <div class="ci-icon" style="background:#fef9c3;font-size:1rem;">${f.rating}★</div>
      <div class="ci-body">
        <div class="ci-title">${escapeHtml(f.name)} · ${escapeHtml(f.area)}</div>
        <div class="ci-loc" style="margin-top:3px;">"${escapeHtml(f.comment)}"</div>
        <div class="ci-meta">
          <span class="ci-date">${formatDate(f.date)}</span>
          <span style="font-size:.72rem;color:#d97706;font-weight:700;">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</span>
        </div>
        ${f.tags.length ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;">${f.tags.map(t => `<span style="font-size:.66rem;background:#f1f5f9;border-radius:99px;padding:2px 8px;color:#475569;">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
      </div>
    </div>
  `).join('');
}

/* ══════════════════════════════════════════════════
   GLOBAL EVENT WIRING
   ══════════════════════════════════════════════════ */
function wireEvents() {
  // Landing page actions
  $('homeLoginBtn').addEventListener('click', () => showAuthScreen('login', 'student', 'home'));
  $('homeRegisterBtn').addEventListener('click', () => showAuthScreen('register', 'student', 'home'));
  $('homeGoDashboardBtn').addEventListener('click', () => showAppShell('home'));
  $('footerLoginBtn').addEventListener('click', () => currentUser ? showAppShell('home') : showAuthScreen('login', 'student', 'home'));
  $('heroReportBtn').addEventListener('click', () => currentUser ? showAppShell('report') : showAuthScreen('login', 'student', 'report'));
  $('heroStaffBtn').addEventListener('click', () => currentUser ? showAppShell('staff') : showAuthScreen('login', 'staff', 'staff'));
  $('homeViewScheduleBtn').addEventListener('click', () => currentUser ? showAppShell('schedule') : showAuthScreen('login', 'student', 'schedule'));
  $('homeDemoStudentBtn').addEventListener('click', () => completeLogin(DEFAULT_USERS[0], true));
  $('homeDemoStaffBtn').addEventListener('click', () => completeLogin(DEFAULT_USERS[1], true));
  $('backToHomeBtn').addEventListener('click', showLandingPage);
  $('sideHomePageBtn').addEventListener('click', () => { closeSideNav(); showLandingPage(); });
  $('topHomePageBtn').addEventListener('click', () => { $('userDropdown').style.display = 'none'; showLandingPage(); });

  $('menuBtn').addEventListener('click', openSideNav);
  $('closeNav').addEventListener('click', closeSideNav);
  $('overlay').addEventListener('click', closeSideNav);
  $('notifBell').addEventListener('click', e => { e.stopPropagation(); toggleNotifPanel(); });
  $('closeNotif').addEventListener('click', hideNotifPanel);

  $('alertClose').addEventListener('click', () => {
    bannerData.dismissed = true;
    saveJson(STORAGE_KEYS.BANNER, bannerData);
    $('alertBanner').style.display = 'none';
  });

  // User dropdown & logout
  $('userChipBtn').addEventListener('click', e => {
    e.stopPropagation();
    hideNotifPanel();
    const dd = $('userDropdown');
    dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
  });
  $('topLogoutBtn').addEventListener('click', logoutUser);
  $('sideLogoutBtn').addEventListener('click', logoutUser);
  $('switchRoleBtn').addEventListener('click', logoutUser);

  // Close popovers on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('.notif-wrapper')) hideNotifPanel();
    if (!e.target.closest('.user-menu-wrap')) $('userDropdown').style.display = 'none';
  });

  // Notification actions & filters
  $('markAllReadBtn').addEventListener('click', () => {
    notifications.forEach(n => { n.read = true; });
    saveJson(STORAGE_KEYS.NOTIFICATIONS, notifications);
    renderNotifications();
  });
  $('clearNotifBtn').addEventListener('click', () => {
    notifications = [];
    saveJson(STORAGE_KEYS.NOTIFICATIONS, notifications);
    renderNotifications();
  });
  qsa('#notifFilterBar .nf-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      qsa('#notifFilterBar .nf-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      notifFilter = chip.dataset.nf;
      renderNotifications();
    });
  });

  // Browser push permission & test alert
  $('enablePushBtn').addEventListener('click', async () => {
    if (!('Notification' in window)) {
      showToast('Browser Alerts Unsupported', 'In-app notifications remain active.', 'alert');
      return;
    }
    const perm = await Notification.requestPermission();
    updatePushButtonUI();
    if (perm === 'granted') {
      pushNotification({
        category: 'alert',
        icon: '🔔',
        title: 'Desktop Alerts Enabled',
        text: 'You will now receive browser notifications for campus updates.',
        targetPage: 'home'
      });
    } else {
      showToast('Permission Not Granted', 'In-app notification center is still active.', 'alert');
    }
  });

  $('simulateNotifBtn').addEventListener('click', () => {
    const samples = [
      { category: 'schedule', icon: '🧹', title: 'Cleaning Starting Soon', text: 'Team A arriving at Block 36 Backside in 15 mins.', targetPage: 'schedule' },
      { category: 'complaint', icon: '✅', title: 'Gutter Cover Installed', text: 'Slotted steel cover fitted at Main Drain Corridor.', targetPage: 'status' },
      { category: 'alert', icon: '⚠️', title: 'Water Flow Check', text: 'Food Court Area drain inspected — flow normal.', targetPage: 'home' }
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    pushNotification(pick);
  });

  // Navigation buttons & links
  document.addEventListener('click', e => {
    const navEl = e.target.closest('[data-nav]');
    if (navEl) { navigate(navEl.dataset.nav); return; }

    const bottomBtn = e.target.closest('.bottom-nav-btn[data-page]');
    if (bottomBtn) { navigate(bottomBtn.dataset.page); return; }

    const openStatusEl = e.target.closest('[data-open-status]');
    if (openStatusEl) { openStatus(openStatusEl.dataset.openStatus); return; }

    const advEl = e.target.closest('[data-advance-id]');
    if (advEl) { advanceStatus(advEl.dataset.advanceId); return; }

    const staffAdvEl = e.target.closest('[data-staff-advance]');
    if (staffAdvEl) {
      const cid = staffAdvEl.dataset.staffAdvance;
      const note = document.getElementById(`note-${cid}`)?.value || '';
      advanceStatus(cid, note);
      return;
    }

    const notifItem = e.target.closest('[data-notif-id]');
    if (notifItem) {
      const n = notifications.find(x => x.id === notifItem.dataset.notifId);
      if (n) {
        n.read = true;
        saveJson(STORAGE_KEYS.NOTIFICATIONS, notifications);
        renderNotifications();
        hideNotifPanel();
        if (n.targetId) openStatus(n.targetId);
        else if (n.targetPage) navigate(n.targetPage);
      }
      return;
    }

    const calEv = e.target.closest('[data-cal-event]');
    if (calEv) {
      showToast('Scheduled Cleaning', calEv.dataset.calEvent, 'info');
      return;
    }

    const thumb = e.target.closest('[data-lightbox-id]');
    if (thumb) {
      const comp = complaints.find(c => c.id === thumb.dataset.lightboxId);
      if (comp && comp.photo) {
        $('modalPhotoImg').src = comp.photo;
        $('modalPhotoCaption').textContent = `${comp.id} · ${comp.problem} (${comp.location})`;
        $('photoModal').style.display = 'flex';
      }
    }
  });

  $('closePhotoModal').addEventListener('click', () => { $('photoModal').style.display = 'none'; });
  $('photoModal').addEventListener('click', e => { if (e.target === $('photoModal')) $('photoModal').style.display = 'none'; });

  qsa('.nav-link[data-page]').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); navigate(a.dataset.page); });
  });

  // Status filter & search
  qsa('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      qsa('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      filterActive = tab.dataset.filter;
      renderStatus(filterActive, $('searchComplaint').value);
    });
  });
  $('searchComplaint').addEventListener('input', function () {
    renderStatus(filterActive, this.value);
  });

  // Calendar controls
  $('prevMonth').addEventListener('click', () => {
    calMonth--;
    if (calMonth < 0) { calMonth = 11; calYear--; }
    renderCalendar(calYear, calMonth);
  });
  $('nextMonth').addEventListener('click', () => {
    calMonth++;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    renderCalendar(calYear, calMonth);
  });

  // Staff inline switch from Staff Portal gate
  $('staffLoginBtn').addEventListener('click', () => {
    const id = $('staffId').value.trim();
    const pass = $('staffPass').value;
    const found = users.find(u => u.role === 'staff' && u.id.toLowerCase() === id.toLowerCase() && u.pass === pass);
    if (!found) {
      showToast('Invalid Staff Login', 'Try MAINT-001 / staff123', 'error');
      return;
    }
    completeLogin(found, true);
    navigate('staff');
  });
  $('quickStaffSwitchBtn').addEventListener('click', () => {
    completeLogin(DEFAULT_USERS[1], true);
    navigate('staff');
  });

  // Staff Broadcast Alert Form
  $('broadcastForm').addEventListener('submit', e => {
    e.preventDefault();
    const title = $('alertTitleInput').value.trim();
    const body = $('alertMsgInput').value.trim();
    if (!title || !body) return;
    bannerData = { title, body, dismissed: false };
    saveJson(STORAGE_KEYS.BANNER, bannerData);
    renderBanner();
    $('broadcastForm').reset();
    pushNotification({
      category: 'alert',
      icon: '📣',
      title,
      text: body,
      targetPage: 'home'
    });
  });

  // Staff Add Schedule Form
  $('addScheduleForm').addEventListener('submit', e => {
    e.preventDefault();
    const isoDate = $('schedDate').value;
    const location = $('schedLocation').value;
    const time = $('schedTime').value.trim();
    const team = $('schedTeam').value;
    if (!isoDate || !location || !time) return;

    const dt = new Date(isoDate + 'T00:00:00');
    const day = String(dt.getDate()).padStart(2, '0');
    const mon = dt.toLocaleString('en-US', { month: 'short' });
    const isToday = isoDate === new Date().toISOString().slice(0, 10);

    upcomingSchedules.unshift({ isoDate, day, mon, location, time, team, status: isToday ? 'Today' : 'Scheduled' });
    saveJson(STORAGE_KEYS.SCHEDULES, upcomingSchedules);
    renderSchedule();
    renderCalendar(calYear, calMonth);
    $('addScheduleForm').reset();

    pushNotification({
      category: 'schedule',
      icon: '🗓️',
      title: 'New Cleaning Scheduled',
      text: `${location} on ${day} ${mon} at ${time} (${team}).`,
      targetPage: 'schedule'
    });
  });
}

/* ══════════════════════════════════════════════════
   INIT
   ══════════════════════════════════════════════════ */
function init() {
  setupAuth();
  setupReportForm();
  setupFeedback();
  wireEvents();
  updatePushButtonUI();

  renderHome();
  renderLanding();
  renderStatus();
  renderSchedule();
  renderCalendar(calYear, calMonth);
  renderNotifications();

  if (currentUser) {
    showAppShell('home');
  } else {
    showLandingPage();
  }
}

document.addEventListener('DOMContentLoaded', init);
