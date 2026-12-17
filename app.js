// ==================== STATE & STORAGE ====================
const STORAGE_KEY = 'al_barakah_agro_data_v3';
const SETTINGS_KEY = 'al_barakah_agro_settings_v3';

const todayStr = () => new Date().toISOString().split('T')[0];

function getDefaultData() {
  const today = todayStr();
  const d = new Date();
  d.setDate(d.getDate() - 5);
  const fiveDaysAgo = d.toISOString().split('T')[0];

  const dPlus3 = new Date();
  dPlus3.setDate(dPlus3.getDate() + 3);
  const threeDaysLater = dPlus3.toISOString().split('T')[0];

  return {
    programs: [
      {
        id: 'prog_veg',
        name: 'আনসিজন সবজি',
        category: 'সবজি চাষ',
        description: 'মৌসুম-বহির্ভূত উচ্চমূল্যের সবজি চাষ প্রোগ্রাম।',
        projects: [
          {
            id: 'proj_cucumber',
            name: '১. শসা চাষ (ব্লক এ)',
            startDate: fiveDaysAgo,
            description: '২ বিঘা জমিতে হাইব্রিড শসা চাষ। মাচা পদ্ধতিতে চাষাবাদ।',
            expenses: [
              { id: 'e1', type: 'expense', date: fiveDaysAgo, desc: 'জমি তৈরি ও ট্রাক্টর ভাড়া', qty: 2, rate: 1500 },
              { id: 'e2', type: 'expense', date: fiveDaysAgo, desc: 'হাইব্রিড শসা বীজ', qty: 4, rate: 450 },
              { id: 'e3', type: 'expense', date: today, desc: 'জৈব ও ইউরিয়া সার', qty: 2, rate: 1200 }
            ],
            tasks: {
              [fiveDaysAgo]: ['বীজ রোপণ ও প্রাথমিক সেচ'],
              [today]: ['আজকে সার, পানি ও ছবি আপলোড করে অবস্থা দেখার দিন'],
              [threeDaysLater]: ['মাচা তৈরি ও আগাছা পরিষ্কার']
            }
          },
          {
            id: 'proj_bittergourd',
            name: '২. করলা চাষ (পূর্ব ব্লক)',
            startDate: today,
            description: '১ বিঘা জমিতে তিতা করলা চাষ।',
            expenses: [
              { id: 'e4', type: 'expense', date: today, desc: 'করলা বীজ ও পলিথিন', qty: 3, rate: 400 }
            ],
            tasks: {
              [today]: ['আজকে বীজ দেওয়ার দিন']
            }
          }
        ]
      },
      {
        id: 'prog_fish',
        name: 'মাছ ও পোনা',
        category: 'মাছ চাষ',
        description: 'পুকুরে মিশ্র মাছ ও পোনা চাষ প্রোগ্রাম।',
        projects: [
          {
            id: 'proj_rohu',
            name: 'রুই ও কাতলা পুকুর নং ১',
            startDate: fiveDaysAgo,
            description: 'রুই, কাতলা ও তেলাপিয়া মিশ্র চাষ।',
            expenses: [
              { id: 'e5', type: 'expense', date: fiveDaysAgo, desc: 'পোনা মাছ ক্রয়', qty: 50, rate: 120 },
              { id: 'e6', type: 'income', date: today, desc: 'ছোট মাছ আংশিক বিক্রয়', qty: 20, rate: 180 }
            ],
            tasks: {
              [today]: ['পুকুরে চুন ও খাবার প্রয়োগ']
            }
          }
        ]
      },
      {
        id: 'prog_mango',
        name: 'আম (Mango)',
        category: 'ফল বাগান',
        description: 'হিমসাগর ও আম্রপালি আম বাগান পরিচর্যা।',
        projects: [
          {
            id: 'proj_himsagar',
            name: 'হিমসাগর বাগান - সেক্টর ১',
            startDate: fiveDaysAgo,
            description: '৫০টি আম গাছের বাগান।',
            expenses: [],
            tasks: {}
          }
        ]
      },
      {
        id: 'prog_poultry',
        name: 'হাঁস-মুরগি',
        category: 'গবাদি পশু ও পাখি',
        description: 'দেশি মুরগি ও হাঁস পালন প্রোগ্রাম।',
        projects: [
          {
            id: 'proj_duck',
            name: 'হাঁস-মুরগি শেড ১',
            startDate: today,
            description: '১২০টি হাঁস ও মুরগি পালন।',
            expenses: [],
            tasks: {}
          }
        ]
      }
    ],
    memos: [
      {
        id: 'm1',
        title: 'বাজার দর - ডিসেম্বর',
        body: 'আজকে পাইকারি বাজারে শসা ৪০ টাকা কেজি, করলা ৫৫ টাকা কেজি এবং রুই মাছ ২৮০ টাকা কেজি দরে বিক্রি হয়েছে।',
        date: today
      },
      {
        id: 'm2',
        title: 'শ্রমিকদের সাপ্তাহিক হিসাব',
        body: 'রহিম ও করিম ৫ দিন কাজ করেছে। জনপ্রতি দৈনিক ৫০০ টাকা করে মোট ৫,০০০ টাকা পরিশোধ করা হয়েছে।',
        date: fiveDaysAgo
      }
    ],
    users: [
      { email: 'admin@albarakah.com', role: 'admin', name: 'প্রধান অ্যাডমিন' },
      { email: 'manager@albarakah.com', role: 'editor', name: 'ফার্ম ম্যানেজার' },
      { email: 'viewer@albarakah.com', role: 'viewer', name: 'পর্যবেক্ষক' }
    ]
  };
}

const DEFAULT_FIREBASE_CONFIG = JSON.stringify({
  apiKey: "AIzaSyA0dDsUMQpW96jBIyzWC_ovcNlovolxWjk",
  authDomain: "al-barakah-agro.firebaseapp.com",
  projectId: "al-barakah-agro",
  storageBucket: "al-barakah-agro.firebasestorage.app",
  messagingSenderId: "625173952662",
  appId: "1:625173952662:web:736caa61ea2fb26188eab7",
  measurementId: "G-M9JSLXFFFJ"
});

let appData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || getDefaultData();
let appSettings = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {
  role: 'admin',
  geminiKey: '',
  firebaseConfig: DEFAULT_FIREBASE_CONFIG
};
if (!appSettings.firebaseConfig) {
  appSettings.firebaseConfig = DEFAULT_FIREBASE_CONFIG;
}

let currentProgramId = null;
let currentProjectId = null;
let calDate = new Date();
let selectedCalDate = todayStr();
let db = null;
let currentUser = null;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  updateDashboardStats();
  if (navigator.onLine && db && currentUser) {
    syncToFirestore();
  }
}

// ==================== INITIALIZATION & PWA ====================
window.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  registerSW();
  updateNetworkStatus();
  applyRole(appSettings.role || 'admin');
  updateDashboardStats();
  initFirebaseIfConfigured();
  checkTodayTasksPopup();
});

window.addEventListener('online', () => {
  updateNetworkStatus();
  manualSync();
});
window.addEventListener('offline', updateNetworkStatus);

function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((err) => console.log('SW reg skipped:', err));
  }
}

function updateNetworkStatus() {
  const badge = document.getElementById('networkStatus');
  const text = document.getElementById('networkText');
  if (navigator.onLine) {
    badge.className = 'status-badge online';
    text.textContent = 'অনলাইন';
  } else {
    badge.className = 'status-badge offline';
    text.textContent = 'অফলাইন (লোকাল)';
  }
}

// ==================== NAVIGATION ====================
function navigateTo(viewName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  if (viewName === 'dashboard') updateDashboardStats();
  if (viewName === 'programs') renderProgramsList();
  if (viewName === 'projects') renderProjectsList();
  if (viewName === 'memos') renderMemos();
  if (window.lucide) lucide.createIcons();
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ==================== DASHBOARD ====================
function updateDashboardStats() {
  const progCount = appData.programs.length;
  const memoCount = appData.memos.length;
  let totalExp = 0;
  appData.programs.forEach((prog) => {
    (prog.projects || []).forEach((proj) => {
      (proj.expenses || []).forEach((e) => {
        if (e.type === 'expense') totalExp += Number(e.qty) * Number(e.rate);
      });
    });
  });

  document.getElementById('statPrograms').textContent = progCount;
  document.getElementById('statMemos').textContent = memoCount;
  document.getElementById('statTotalExpense').textContent = `৳ ${totalExp.toLocaleString('bn-BD')}`;
  document.getElementById('cardProgramCount').textContent = `${progCount}টি প্রোগ্রাম`;
  document.getElementById('cardMemoCount').textContent = `${memoCount}টি নোট`;
}

// ==================== PROGRAMS (LEVEL 1) ====================
function renderProgramsList() {
  const container = document.getElementById('programsList');
  const cardsHtml = appData.programs
    .map((p) => {
      const projCount = (p.projects || []).length;
      return `
      <div class="program-card" onclick="openProgramProjects('${p.id}')">
        <div class="panel-header">
          <span class="badge-green">${p.category}</span>
          <span class="age-badge">${projCount}টি প্রজেক্ট</span>
        </div>
        <h3 style="margin-bottom:6px;">${p.name}</h3>
        <p class="hint-text">${p.description || 'কোনো বিবরণ নেই'}</p>
        <div class="card-meta">
          <span class="arrow">প্রজেক্ট দেখুন →</span>
        </div>
      </div>`;
    })
    .join('');

  const addCardHtml = `
    <div class="add-dashed-card role-write" onclick="openNewProgramModal()">
      <i data-lucide="plus"></i>
      <span>নতুন প্রোগ্রাম</span>
    </div>`;

  container.innerHTML = cardsHtml + addCardHtml;
  if (window.lucide) lucide.createIcons();
}

function openNewProgramModal() {
  document.getElementById('progDateInput').value = todayStr();
  openModal('newProgramModal');
}

function saveNewProgram(e) {
  e.preventDefault();
  const newProg = {
    id: 'prog_' + Date.now(),
    name: document.getElementById('progNameInput').value.trim(),
    category: document.getElementById('progCatInput').value,
    description: document.getElementById('progDescInput').value.trim(),
    projects: []
  };
  appData.programs.push(newProg);
  saveData();
  closeModal('newProgramModal');
  e.target.reset();
  renderProgramsList();
}

// ==================== PROJECTS (LEVEL 2) ====================
function openProgramProjects(progId) {
  currentProgramId = progId;
  navigateTo('projects');
}

function renderProjectsList() {
  const prog = appData.programs.find((p) => p.id === currentProgramId);
  if (!prog) return;
  document.getElementById('currentProgramHeader').innerHTML = `<i data-lucide="folder-kanban" class="icon-md"></i> ${prog.name} — প্রজেক্টসমূহ`;

  const container = document.getElementById('projectsList');
  const projects = prog.projects || [];
  const cardsHtml = projects
    .map((proj) => {
      const age = calcDaysBetween(proj.startDate, todayStr());
      const expTotal = (proj.expenses || [])
        .filter((e) => e.type === 'expense')
        .reduce((sum, e) => sum + e.qty * e.rate, 0);

      return `
      <div class="program-card" onclick="openProjectDetail('${proj.id}')">
        <div class="panel-header">
          <span class="badge-amber">${prog.name}</span>
          <span class="age-badge">বয়স: ${age} দিন</span>
        </div>
        <h3 style="margin-bottom:6px;">${proj.name}</h3>
        <p class="hint-text">${proj.description || 'কোনো বিবরণ নেই'}</p>
        <div class="card-meta">
          <small>শুরু: ${proj.startDate}</small>
          <strong>খরচ: ৳ ${expTotal.toLocaleString()}</strong>
        </div>
      </div>`;
    })
    .join('');

  const addCardHtml = `
    <div class="add-dashed-card role-write" onclick="openNewProjectModal()">
      <i data-lucide="plus"></i>
      <span>নতুন প্রজেক্ট</span>
    </div>`;

  container.innerHTML = cardsHtml + addCardHtml;
  if (window.lucide) lucide.createIcons();
}

function openNewProjectModal() {
  document.getElementById('projDateInput').value = todayStr();
  openModal('newProjectModal');
}

function saveNewProject(e) {
  e.preventDefault();
  const prog = appData.programs.find((p) => p.id === currentProgramId);
  if (!prog) return;
  if (!prog.projects) prog.projects = [];
  prog.projects.push({
    id: 'proj_' + Date.now(),
    name: document.getElementById('projNameInput').value.trim(),
    startDate: document.getElementById('projDateInput').value,
    description: document.getElementById('projDescInput').value.trim(),
    expenses: [],
    tasks: {}
  });
  saveData();
  closeModal('newProjectModal');
  e.target.reset();
  renderProjectsList();
}

// ==================== PROJECT DETAIL ====================
function getCurrentProject() {
  const prog = appData.programs.find((p) => p.id === currentProgramId);
  if (!prog) return null;
  return (prog.projects || []).find((pr) => pr.id === currentProjectId);
}

function openProjectDetail(projId) {
  currentProjectId = projId;
  const prog = appData.programs.find((p) => p.id === currentProgramId);
  const proj = getCurrentProject();
  if (!proj) return;

  document.getElementById('detailProgramTitle').textContent = proj.name;
  document.getElementById('detailProgramDesc').textContent = proj.description || 'বিবরণ যোগ করা হয়নি।';
  document.getElementById('detailStartDate').textContent = proj.startDate;
  const dateInput = document.getElementById('detailStartDateInput');
  if (dateInput) dateInput.value = proj.startDate;
  document.getElementById('detailCategory').textContent = prog.name;

  const age = calcDaysBetween(proj.startDate, todayStr());
  document.getElementById('detailProgramAge').textContent = `বয়স: ${age} দিন`;

  renderExpenses(proj);
  const inlineDate = document.getElementById('inlineExpDate');
  if (inlineDate) inlineDate.value = todayStr();
  calDate = new Date();
  selectedCalDate = todayStr();
  renderCalendar(proj);
  document.getElementById('aiImageResult').textContent = '';
  navigateTo('program-detail');
}

function updateProjectStartDate(newDate) {
  const proj = getCurrentProject();
  if (!proj || !newDate) return;
  proj.startDate = newDate;
  saveData();
  document.getElementById('detailStartDate').textContent = newDate;
  const age = calcDaysBetween(proj.startDate, todayStr());
  document.getElementById('detailProgramAge').textContent = `বয়স: ${age} দিন`;
  renderCalendar(proj);
}

function editProgramDesc() {
  const proj = getCurrentProject();
  if (!proj) return;
  const updated = prompt('প্রজেক্টের নতুন বিবরণ লিখুন:', proj.description);
  if (updated !== null) {
    proj.description = updated.trim();
    saveData();
    document.getElementById('detailProgramDesc').textContent = proj.description;
  }
}

function deleteCurrentProgram() {
  if (appSettings.role !== 'admin') return alert('শুধুমাত্র অ্যাডমিন প্রজেক্ট মুছতে পারবেন!');
  if (!confirm('আপনি কি নিশ্চিতভাবে এই প্রজেক্টটি মুছে ফেলতে চান?')) return;
  const prog = appData.programs.find((p) => p.id === currentProgramId);
  if (!prog) return;
  prog.projects = prog.projects.filter((pr) => pr.id !== currentProjectId);
  saveData();
  navigateTo('projects');
}

// ==================== EXPENSES (AUTO-CALC) ====================
function renderExpenses(proj) {
  const tbody = document.getElementById('expenseTableBody');
  let totalExp = 0;
  let totalInc = 0;

  tbody.innerHTML = (proj.expenses || [])
    .map((e) => {
      const total = Number(e.qty) * Number(e.rate);
      if (e.type === 'expense') totalExp += total;
      else totalInc += total;

      return `
      <tr>
        <td>${e.date}</td>
        <td>${e.desc} <span class="${e.type === 'expense' ? 'badge-red' : 'badge-green'}">${e.type === 'expense' ? 'ব্যয়' : 'আয়'}</span></td>
        <td>${e.qty} × ৳${e.rate}</td>
        <td><strong>৳ ${total.toLocaleString()}</strong></td>
        <td class="role-admin"><button class="btn-sm btn-danger" onclick="deleteExpense('${e.id}')">×</button></td>
      </tr>`;
    })
    .join('');

  if (!proj.expenses || proj.expenses.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#64748b;">এখনো কোনো হিসাব যোগ করা হয়নি।</td></tr>';
  }

  document.getElementById('progTotalExpense').textContent = `৳ ${totalExp.toLocaleString()}`;
  document.getElementById('progTotalIncome').textContent = `৳ ${totalInc.toLocaleString()}`;
  const net = totalInc - totalExp;
  document.getElementById('progNetProfit').textContent = `৳ ${net.toLocaleString()}`;
}

function calcInlinePreview() {
  const qty = Number(document.getElementById('inlineExpQty').value) || 0;
  const rate = Number(document.getElementById('inlineExpRate').value) || 0;
  document.getElementById('inlineExpTotal').textContent = `৳ ${(qty * rate).toLocaleString()}`;
}

function saveInlineExpense(e) {
  e.preventDefault();
  const proj = getCurrentProject();
  if (!proj) return;
  proj.expenses.push({
    id: 'exp_' + Date.now(),
    type: document.getElementById('inlineExpType').value,
    date: document.getElementById('inlineExpDate').value,
    desc: document.getElementById('inlineExpDesc').value.trim(),
    qty: Number(document.getElementById('inlineExpQty').value) || 1,
    rate: Number(document.getElementById('inlineExpRate').value) || 0
  });
  saveData();
  document.getElementById('inlineExpDesc').value = '';
  document.getElementById('inlineExpQty').value = '1';
  document.getElementById('inlineExpRate').value = '';
  calcInlinePreview();
  renderExpenses(proj);
}

function openAddExpenseModal() {
  document.getElementById('expDateInput').value = todayStr();
  calcExpensePreview();
  openModal('addExpenseModal');
}

function calcExpensePreview() {
  const qty = Number(document.getElementById('expQtyInput').value) || 0;
  const rate = Number(document.getElementById('expRateInput').value) || 0;
  document.getElementById('expTotalPreview').textContent = `৳ ${(qty * rate).toLocaleString()}`;
}

function saveExpense(e) {
  e.preventDefault();
  const proj = getCurrentProject();
  if (!proj) return;
  proj.expenses.push({
    id: 'exp_' + Date.now(),
    type: document.getElementById('expTypeInput').value,
    date: document.getElementById('expDateInput').value,
    desc: document.getElementById('expDescInput').value.trim(),
    qty: Number(document.getElementById('expQtyInput').value),
    rate: Number(document.getElementById('expRateInput').value)
  });
  saveData();
  closeModal('addExpenseModal');
  e.target.reset();
  renderExpenses(proj);
}

function deleteExpense(expId) {
  if (appSettings.role !== 'admin') return;
  const proj = getCurrentProject();
  if (!proj) return;
  proj.expenses = proj.expenses.filter((x) => x.id !== expId);
  saveData();
  renderExpenses(proj);
}

// ==================== CALENDAR & POPUP ====================
function calcDaysBetween(startStr, endStr) {
  const s = new Date(startStr);
  const e = new Date(endStr);
  const diff = Math.floor((e - s) / (1000 * 60 * 60 * 24));
  return diff >= 0 ? diff + 1 : 0;
}

function changeCalMonth(delta) {
  calDate.setMonth(calDate.getMonth() + delta);
  const proj = getCurrentProject();
  if (proj) renderCalendar(proj);
}

function renderCalendar(proj) {
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const monthNames = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  document.getElementById('calMonthYear').textContent = `${monthNames[month]}, ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const grid = document.getElementById('calendarGrid');
  const today = todayStr();

  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += '<div class="cal-day empty"></div>';
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const hasTask = proj.tasks && proj.tasks[dateStr] && proj.tasks[dateStr].length > 0;
    const isCompleted = dateStr >= proj.startDate && dateStr <= today;
    const isToday = dateStr === today;
    const isSelected = dateStr === selectedCalDate;
    const ageNum = dateStr >= proj.startDate ? calcDaysBetween(proj.startDate, dateStr) : null;

    let classes = 'cal-day';
    if (isCompleted) classes += ' completed-day';
    if (hasTask) classes += ' has-task';
    if (isToday) classes += ' today-day';
    if (isSelected) classes += ' selected-day';

    html += `
      <div class="${classes}" onclick="selectCalDate('${dateStr}')">
        <span>${d}</span>
        ${ageNum ? `<span class="day-age-num">${ageNum}দিন</span>` : ''}
      </div>`;
  }

  grid.innerHTML = html;
  renderSelectedDateTasks(proj);
}

function selectCalDate(dateStr) {
  selectedCalDate = dateStr;
  const proj = getCurrentProject();
  if (proj) renderCalendar(proj);
}

function renderSelectedDateTasks(proj) {
  document.getElementById('selectedDateTitle').textContent = `তারিখ: ${selectedCalDate}`;
  const list = document.getElementById('selectedDateTaskList');
  const tasks = (proj.tasks && proj.tasks[selectedCalDate]) || [];
  if (!tasks.length) {
    list.innerHTML = '<li style="color:#64748b;">এই দিনে কোনো নির্ধারিত কাজ নেই।</li>';
  } else {
    list.innerHTML = tasks.map((t) => `<li>${t}</li>`).join('');
  }
}

function openAddTaskModal() {
  document.getElementById('taskDateInput').value = selectedCalDate;
  openModal('addTaskModal');
}

function saveCalendarTask(e) {
  e.preventDefault();
  const proj = getCurrentProject();
  if (!proj) return;
  const dateStr = document.getElementById('taskDateInput').value;
  const title = document.getElementById('taskTitleInput').value.trim();
  if (!proj.tasks) proj.tasks = {};
  if (!proj.tasks[dateStr]) proj.tasks[dateStr] = [];
  proj.tasks[dateStr].push(title);
  saveData();
  closeModal('addTaskModal');
  e.target.reset();
  renderCalendar(proj);
}

let pendingAlertsQueue = [];
let currentAlertIndex = 0;

function checkTodayTasksPopup() {
  const today = todayStr();
  pendingAlertsQueue = [];
  appData.programs.forEach((prog) => {
    (prog.projects || []).forEach((proj) => {
      if (proj.tasks && proj.tasks[today] && proj.tasks[today].length > 0) {
        proj.tasks[today].forEach((t, idx) => {
          if (!t.startsWith('[সম্পন্ন]')) {
            pendingAlertsQueue.push({
              progId: prog.id,
              projId: proj.id,
              progName: prog.name,
              projName: proj.name,
              date: today,
              taskIdx: idx,
              taskText: t
            });
          }
        });
      }
    });
  });

  currentAlertIndex = 0;
  if (pendingAlertsQueue.length > 0) {
    showNextAlertPopup();
  }
}

function showNextAlertPopup() {
  if (currentAlertIndex >= pendingAlertsQueue.length) {
    closeModal('todayPopupModal');
    return;
  }
  const item = pendingAlertsQueue[currentAlertIndex];
  document.getElementById('todayPopupCounter').textContent = `অ্যালার্ট ${currentAlertIndex + 1} / ${pendingAlertsQueue.length}`;
  document.getElementById('todayPopupBody').innerHTML = `
    <p style="margin-bottom:4px; color:#a3e635; font-weight:600;">${item.progName} → ${item.projName}</p>
    <p style="font-size:1rem;">• ${item.taskText}</p>
  `;
  document.getElementById('todayProgressBox').style.display = 'none';
  document.getElementById('taskProgressNote').value = '';
  openModal('todayPopupModal');
}

function handleAlertAction(action) {
  const item = pendingAlertsQueue[currentAlertIndex];
  if (!item) return;

  if (action === 'done') {
    const prog = appData.programs.find((p) => p.id === item.progId);
    const proj = prog && (prog.projects || []).find((pr) => pr.id === item.projId);
    if (proj && proj.tasks && proj.tasks[item.date]) {
      proj.tasks[item.date][item.taskIdx] = `[সম্পন্ন] ${item.taskText}`;
      saveData();
      if (currentProjectId === proj.id) renderCalendar(proj);
    }
  }
  currentAlertIndex++;
  showNextAlertPopup();
}

function showProgressInput() {
  document.getElementById('todayProgressBox').style.display = 'block';
  document.getElementById('taskProgressNote').focus();
}

function saveTaskProgress() {
  const note = document.getElementById('taskProgressNote').value.trim();
  const item = pendingAlertsQueue[currentAlertIndex];
  if (note && item) {
    const prog = appData.programs.find((p) => p.id === item.progId);
    const proj = prog && (prog.projects || []).find((pr) => pr.id === item.projId);
    if (proj && proj.tasks && proj.tasks[item.date]) {
      proj.tasks[item.date][item.taskIdx] = `${item.taskText} (অগ্রগতি: ${note})`;
      saveData();
      if (currentProjectId === proj.id) renderCalendar(proj);
    }
  }
  currentAlertIndex++;
  showNextAlertPopup();
}

// ==================== GEMINI AI SCHEDULE & VISION ====================
async function generateScheduleWithGemini() {
  const proj = getCurrentProject();
  if (!proj) return;
  const apiKey = appSettings.geminiKey;
  if (!apiKey) {
    alert('দয়া করে সেটিংস (⚙️) থেকে আপনার Gemini API Key যোগ করুন।');
    openSettingsModal();
    return;
  }

  const promptText = document.getElementById('aiPromptInput').value.trim() || `${proj.name}`;
  const statusEl = document.getElementById('aiStatusMsg');
  statusEl.textContent = '⏳ Gemini AI শিডিউল তৈরি করছে...';

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Create a farming task schedule in Bengali for "${promptText}" starting from ${proj.startDate}. Include periodic photo check-in reminders every 7 days. Return ONLY a valid JSON array of objects with "dayOffset" (number) and "task" (short Bengali instruction).`
          }]
        }]
      })
    });
    const data = await res.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = rawText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) throw new Error('Invalid AI response');
    const items = JSON.parse(jsonMatch[0]);

    if (!proj.tasks) proj.tasks = {};
    items.forEach((item) => {
      const d = new Date(proj.startDate);
      d.setDate(d.getDate() + Number(item.dayOffset));
      const dStr = d.toISOString().split('T')[0];
      if (!proj.tasks[dStr]) proj.tasks[dStr] = [];
      progTasksPush(proj.tasks[dStr], item.task);
    });

    saveData();
    renderCalendar(proj);
    statusEl.textContent = `✅ ${items.length}টি কাজ ক্যালেন্ডারে যুক্ত হয়েছে!`;
  } catch (err) {
    statusEl.textContent = '❌ AI শিডিউল তৈরি করতে সমস্যা হয়েছে। API Key বা ইন্টারনেট চেক করুন।';
  }
}

function progTasksPush(arr, task) {
  if (!arr.includes(task)) arr.push(task);
}

async function analyzeImageWithGemini() {
  const fileInput = document.getElementById('aiImageInput');
  const resultEl = document.getElementById('aiImageResult');
  const apiKey = appSettings.geminiKey;
  if (!apiKey) {
    alert('ছবি বিশ্লেষণের জন্য সেটিংস (⚙️) থেকে Gemini API Key যোগ করুন।');
    openSettingsModal();
    return;
  }
  if (!fileInput.files || !fileInput.files[0]) {
    alert('দয়া করে প্রথমে একটি ছবি নির্বাচন করুন।');
    return;
  }

  resultEl.textContent = '⏳ Gemini AI ছবি বিশ্লেষণ করছে...';
  const file = fileInput.files[0];
  const reader = new FileReader();
  reader.onload = async () => {
    const base64Data = reader.result.split(',')[1];
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: 'এই খামার/ফসল/মাছের ছবিটি দেখে বাংলায় বলুন: ১) এখন কী হাল-অবস্থায় আছে? ২) রোগ বা সমস্যা থাকলে তা কী? ৩) এখন কী কী পদক্ষেপ বা পরিচর্যা করা লাগবে?' },
              { inline_data: { mime_type: file.type, data: base64Data } }
            ]
          }]
        })
      });
      const data = await res.json();
      const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'বিশ্লেষণ পাওয়া যায়নি।';
      resultEl.textContent = reply;
    } catch (err) {
      resultEl.textContent = '❌ ছবি বিশ্লেষণে সমস্যা হয়েছে।';
    }
  };
  reader.readAsDataURL(file);
}

function loadSampleSchedule() {
  const proj = getCurrentProject();
  if (!proj) return;
  const sample = [
    { dayOffset: 0, task: 'বীজ বপন ও প্রাথমিক পানি সেচ' },
    { dayOffset: 5, task: 'চারা গজানো পর্যবেক্ষণ ও ছবি আপলোড' },
    { dayOffset: 12, task: 'প্রথম দফা সার প্রয়োগ ও মাচা তৈরি' },
    { dayOffset: 25, task: 'ফুল ও ফল আসা শুরু - ভিটামিন স্প্রে' },
    { dayOffset: 40, task: 'ফল সংগ্রহ শুরু' }
  ];
  if (!proj.tasks) proj.tasks = {};
  sample.forEach((item) => {
    const d = new Date(proj.startDate);
    d.setDate(d.getDate() + item.dayOffset);
    const dStr = d.toISOString().split('T')[0];
    if (!proj.tasks[dStr]) proj.tasks[dStr] = [];
    progTasksPush(proj.tasks[dStr], item.task);
  });
  saveData();
  renderCalendar(proj);
  document.getElementById('aiStatusMsg').textContent = '✅ ডেমো শিডিউল ক্যালেন্ডারে যুক্ত হয়েছে!';
}

// ==================== MEMOS ====================
function renderMemos() {
  const query = (document.getElementById('memoSearch').value || '').toLowerCase();
  const container = document.getElementById('memosList');
  const filtered = appData.memos.filter(
    (m) => m.title.toLowerCase().includes(query) || m.body.toLowerCase().includes(query)
  );

  const cardsHtml = filtered
    .map(
      (m) => `
    <div class="memo-item-card">
      <div class="panel-header">
        <h4>${m.title}</h4>
        <button class="btn-sm btn-danger role-admin" onclick="deleteMemo('${m.id}')">মুছুন</button>
      </div>
      <p class="desc-text">${m.body}</p>
      <small style="color:#64748b;">তারিখ: ${m.date}</small>
    </div>`
    )
    .join('');

  const addCardHtml = `
    <div class="add-dashed-card role-write" onclick="openNewMemoModal()">
      <i data-lucide="plus"></i>
      <span>নতুন নোট</span>
    </div>`;

  container.innerHTML = cardsHtml + addCardHtml;
  if (window.lucide) lucide.createIcons();
}

function openNewMemoModal() {
  openModal('newMemoModal');
}

function saveNewMemo(e) {
  e.preventDefault();
  appData.memos.unshift({
    id: 'm_' + Date.now(),
    title: document.getElementById('memoTitleInput').value.trim(),
    body: document.getElementById('memoBodyInput').value.trim(),
    date: todayStr()
  });
  saveData();
  closeModal('newMemoModal');
  e.target.reset();
  renderMemos();
}

function deleteMemo(id) {
  if (appSettings.role !== 'admin') return;
  appData.memos = appData.memos.filter((m) => m.id !== id);
  saveData();
  renderMemos();
}

// ==================== AUTH, RBAC & CLOUD SYNC ====================
function openAuthModal() {
  document.getElementById('roleSelect').value = appSettings.role || 'admin';
  renderConnectedEmails();
  openModal('authModal');
}

function renderConnectedEmails() {
  const listEl = document.getElementById('connectedEmailsList');
  const users = appData.users || [];
  const roleLabels = { admin: 'অ্যাডমিন', editor: 'এডিটর', viewer: 'ভিউয়ার' };
  listEl.innerHTML = users
    .map(
      (u) => `
    <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg); padding:6px 10px; border-radius:8px;">
      <span>${u.email}</span>
      <span class="badge-green">${roleLabels[u.role] || u.role}</span>
    </div>`
    )
    .join('');
}

function changeUserRole(role) {
  appSettings.role = role;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(appSettings));
  applyRole(role);
}

function applyRole(role) {
  document.body.classList.remove('role-admin', 'role-editor', 'role-viewer');
  document.body.classList.add(`role-${role}`);
  const labels = { admin: 'অ্যাডমিন', editor: 'এডিটর', viewer: 'ভিউয়ার' };
  document.getElementById('userRoleBadge').textContent = labels[role] || 'অ্যাডমিন';
}

function openSettingsModal() {
  document.getElementById('geminiKeyInput').value = appSettings.geminiKey || '';
  document.getElementById('firebaseConfigInput').value = appSettings.firebaseConfig || '';
  openModal('settingsModal');
}

function saveSettings() {
  appSettings.geminiKey = document.getElementById('geminiKeyInput').value.trim();
  appSettings.firebaseConfig = document.getElementById('firebaseConfigInput').value.trim();
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(appSettings));
  closeModal('settingsModal');
  initFirebaseIfConfigured();
  alert('সেটিংস সংরক্ষিত হয়েছে!');
}

function initFirebaseIfConfigured() {
  if (!appSettings.firebaseConfig || typeof firebase === 'undefined') return;
  try {
    const cfg = JSON.parse(appSettings.firebaseConfig);
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    db = firebase.firestore();
    firebase.auth().onAuthStateChanged((user) => {
      currentUser = user;
      if (user) {
        document.getElementById('userName').textContent = user.displayName || user.email;
        document.getElementById('logoutBtn').style.display = 'block';
        syncFromFirestore();
      } else {
        document.getElementById('userName').textContent = 'লগইন করুন';
        document.getElementById('logoutBtn').style.display = 'none';
      }
    });
  } catch (e) {
    console.warn('Firebase config error:', e);
  }
}

function signInWithGoogle() {
  if (typeof firebase === 'undefined' || !firebase.apps.length) {
    alert('ক্লাউড সিঙ্ক চালু করতে সেটিংস (⚙️) থেকে Firebase Config যোগ করুন। আপাতত লোকাল মোডে সব কাজ চলবে।');
    return;
  }
  const provider = new firebase.auth.GoogleAuthProvider();
  firebase.auth().signInWithPopup(provider).catch((err) => alert('লগইন ব্যর্থ: ' + err.message));
}

function signOutGoogle() {
  if (typeof firebase !== 'undefined' && firebase.apps.length) {
    firebase.auth().signOut();
  }
}

function syncToFirestore() {
  if (!db || !currentUser) return;
  db.collection('farms').doc(currentUser.uid).set({ data: appData, updatedAt: Date.now() });
}

function syncFromFirestore() {
  if (!db || !currentUser) return;
  db.collection('farms').doc(currentUser.uid).get().then((doc) => {
    if (doc.exists && doc.data().data) {
      appData = doc.data().data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      updateDashboardStats();
    }
  });
}

function manualSync() {
  if (!navigator.onLine) {
    alert('আপনি বর্তমানে অফলাইনে আছেন। ইন্টারনেট সংযোগ পেলে অটোমেটিক সিঙ্ক হবে।');
    return;
  }
  if (db && currentUser) {
    syncToFirestore();
    alert('✅ ক্লাউডের সাথে ডাটা সিঙ্ক সম্পন্ন হয়েছে!');
  } else {
    alert('✅ লোকাল স্টোরেজে ডাটা সুরক্ষিত আছে।');
  }
}

function handleGlobalSearch(q) {
  const query = (q || '').trim().toLowerCase();
  if (!query) return;
  const memoMatch = appData.memos.some(
    (m) => m.title.toLowerCase().includes(query) || m.body.toLowerCase().includes(query)
  );
  if (memoMatch) {
    document.getElementById('memoSearch').value = q;
    navigateTo('memos');
  } else {
    navigateTo('programs');
  }
}
