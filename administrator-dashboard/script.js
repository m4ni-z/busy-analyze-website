const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme){
  if (theme === 'light'){
    document.documentElement.classList.add('light-mode');
    body.classList.add('light-mode');
    themeIcon.src = '../images/moon.ico';
  } else {
    document.documentElement.classList.remove('light-mode');
    body.classList.remove('light-mode');
    themeIcon.src = '../images/sun.ico';
  }
}

const savedTheme = localStorage.getItem('busyanalyze-theme') || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', function(){
  const isLight = body.classList.contains('light-mode');
  const newTheme = isLight ? 'dark' : 'light';
  localStorage.setItem('busyanalyze-theme', newTheme);
  applyTheme(newTheme);
});

// ---------- Stage / navbar scaling ----------
const BASE_WIDTH = 1920;
const BASE_HEIGHT = 1080;
const FLOAT_GAP = 16;
const stage = document.getElementById('stage');
const navbar = document.getElementById('navbar');

function isPhone(){
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  return w <= 1100 || w / h < 1.15 || (isTouch && w <= 1280);
}

function resizeStage(){
  const scale = Math.min(window.innerWidth / BASE_WIDTH, window.innerHeight / BASE_HEIGHT);

  if (isPhone()){
    body.classList.add('mobile');
    stage.style.transform = 'none';
    navbar.style.transform = 'none';
    navbar.style.top = '';
    navbar.style.left = '';
    if (themeToggle.parentElement !== navbar){
      navbar.appendChild(themeToggle);
    }
    themeToggle.style.transform = '';
    themeToggle.style.top = '';
    themeToggle.style.right = '';
    document.documentElement.style.setProperty('--nav-w', '270px');
  } else {
    body.classList.remove('mobile');
    stage.style.transform = `scale(${scale})`;
    navbar.style.transform = `scale(${scale})`;
    navbar.style.top = FLOAT_GAP * scale + 'px';
    navbar.style.left = FLOAT_GAP * scale + 'px';
    if (themeToggle.parentElement !== body){
      body.appendChild(themeToggle);
    }
    themeToggle.style.transformOrigin = 'top right';
    themeToggle.style.transform = `scale(${scale})`;
    themeToggle.style.top = FLOAT_GAP * scale + 'px';
    themeToggle.style.right = FLOAT_GAP * scale + 'px';
    document.documentElement.style.setProperty('--nav-w', (navbar.offsetWidth + FLOAT_GAP) + 'px');
  }
}
window.addEventListener('resize', resizeStage);
window.addEventListener('load', resizeStage);
resizeStage();

// ---------- Sidebar collapse ----------
const sidebar = document.getElementById('sidebar');
const sidebarTab = document.getElementById('sidebarTab');
const mainWrap = document.getElementById('main-wrap');
const collapseBtn = document.getElementById('sidebarCollapseBtn');

function setCollapsed(collapsed, persist = true){
  sidebar.classList.toggle('collapsed', collapsed);
  mainWrap.classList.toggle('sidebar-collapsed', collapsed);
  sidebarTab.classList.toggle('show', collapsed);
  // The choice is saved on laptop only
  if (persist && !body.classList.contains('mobile')){
    localStorage.setItem('busyanalyze-sidebar-collapsed', collapsed ? '1' : '0');
  }
}
collapseBtn.addEventListener('click', () => setCollapsed(true));
sidebarTab.addEventListener('click', () => setCollapsed(false));

// Phone: always starts closed. Laptop: starts open unless it was closed before.
const savedCollapsed = localStorage.getItem('busyanalyze-sidebar-collapsed');
setCollapsed(isPhone() ? true : savedCollapsed === '1', false);

// On phones, tapping the content closes the open sidebar
mainWrap.addEventListener('click', () => {
  if (body.classList.contains('mobile') && !sidebar.classList.contains('collapsed')){
    setCollapsed(true, false);
  }
});

// ---------- Sidebar navigation ----------
const items = document.querySelectorAll('.sidebar-item[data-page]');
const pageViews = document.querySelectorAll('.page-view');

items.forEach(item => {
  item.addEventListener('click', () => {
    items.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    pageViews.forEach(v => v.classList.toggle('active', v.id === 'page-' + item.dataset.page));
    mainWrap.scrollTop = 0;
    if (body.classList.contains('mobile')){
      setCollapsed(true, false);
    }
  });
});

// ---------- Member card credential toggle (Only for Active Dashboards) ----------
document.querySelectorAll('#dashboards-list .member-header').forEach(header => {
  header.style.cursor = 'pointer';
  header.addEventListener('click', (e) => {
    if (e.target.closest('.open-btn') || e.target.closest('.share-btn')) return;
    header.closest('.member-card').classList.toggle('open');
  });
});

// ---------- Toast Helper Function ----------
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message || 'Copied to clipboard';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

// ---------- Share button handling ----------
document.querySelectorAll('.share-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const card = btn.closest('.member-card');
    const name = card.querySelector('.member-name').textContent.trim();
    const openBtn = card.querySelector('.open-btn');
    const address = openBtn ? openBtn.getAttribute('href') : '';
    
    const isPortfolio = !!btn.closest('#page-portfolio');
    let text = '';

    if (isPortfolio) {
      text = `${name}\naddress: ${address}`;
    } else {
      const values = card.querySelectorAll('.detail-value');
      const username = values[0] ? values[0].textContent.trim() : '';
      const password = values[1] ? values[1].textContent.trim() : '';
      text = `${name}\nWebsite: busyanalyze.ir\nUsername: ${username}\nPassword: ${password}`;
    }

    navigator.clipboard.writeText(text).then(() => {
      showToast('Copied to clipboard');
    });
  });
});

// ---------- Copy specific username / password field ----------
document.querySelectorAll('.copy-field-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const line = btn.closest('.detail-line');
    const valEl = line ? line.querySelector('.detail-value') : null;
    if (valEl) {
      const textToCopy = valEl.textContent.trim();
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast('Copied to clipboard');
      });
    }
  });
});

// ---------- Log out ----------
document.getElementById('logoutBtn').addEventListener('click', function(){
  const currentTheme = localStorage.getItem('busyanalyze-theme');

  sessionStorage.clear();
  localStorage.clear();

  if (currentTheme){
    localStorage.setItem('busyanalyze-theme', currentTheme);
  }

  window.location.href = '../sign-in';
});