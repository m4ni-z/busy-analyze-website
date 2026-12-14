const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme) {
  if (theme === 'light') {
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

themeToggle.addEventListener('click', function () {
  const isLight = body.classList.contains('light-mode');
  const newTheme = isLight ? 'dark' : 'light';
  localStorage.setItem('busyanalyze-theme', newTheme);
  applyTheme(newTheme);
});

// Scale Handler
const BASE_WIDTH = 1920;
const BASE_HEIGHT = 1080;
const FLOAT_GAP = 16;
const stage = document.getElementById('stage');
const navbar = document.getElementById('navbar');

function isPhone() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  return w <= 1100 || w / h < 1.15 || (isTouch && w <= 1280);
}

function resizeStage() {
  const scale = Math.min(
    window.innerWidth / BASE_WIDTH,
    window.innerHeight / BASE_HEIGHT
  );

  if (isPhone()) {
    body.classList.add('mobile');
    stage.style.transform = 'none';
    stage.style.left = '';
    stage.style.top = '';
    navbar.style.transform = 'none';
    navbar.style.top = '';
    navbar.style.left = '';
    if (themeToggle.parentElement !== navbar) {
      navbar.appendChild(themeToggle);
    }
    themeToggle.style.transform = '';
    themeToggle.style.top = '';
    themeToggle.style.right = '';
  } else {
    body.classList.remove('mobile');
    stage.style.transform = `scale(${scale})`;
    stage.style.left = (window.innerWidth - BASE_WIDTH * scale) / 2 + 'px';
    stage.style.top = (window.innerHeight - BASE_HEIGHT * scale) / 2 + 'px';

    navbar.style.transform = `scale(${scale})`;
    navbar.style.top = FLOAT_GAP * scale + 'px';
    navbar.style.left = FLOAT_GAP * scale + 'px';
    if (themeToggle.parentElement !== body) {
      body.appendChild(themeToggle);
    }
    themeToggle.style.transformOrigin = 'top right';
    themeToggle.style.transform = `scale(${scale})`;
    themeToggle.style.top = FLOAT_GAP * scale + 'px';
    themeToggle.style.right = FLOAT_GAP * scale + 'px';
  }
}

window.addEventListener('resize', resizeStage);
resizeStage();

// Toggle Full Width for Help Card
function toggleExpandHelp() {
  const container = document.getElementById('dashContainer');
  const icon = document.getElementById('expandIcon');
  
  container.classList.toggle('expanded-mode');
  
  if (container.classList.contains('expanded-mode')) {
    icon.innerHTML = '<path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"/>';
  } else {
    icon.innerHTML = '<path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>';
  }
}

// Phone only: animate the menu items from their old position/size to the new one
function flipMenu(change) {
  if (!body.classList.contains('mobile') || !Element.prototype.animate) {
    change();
    return;
  }
  const items = document.querySelectorAll('.options-menu > *');
  const first = Array.from(items, el => el.getBoundingClientRect());

  change();

  items.forEach((el, i) => {
    const last = el.getBoundingClientRect();
    const f = first[i];
    const dx = f.left - last.left;
    const dy = f.top - last.top;
    const sx = f.width / last.width;
    const sy = f.height / last.height;
    el.animate(
      [
        { transformOrigin: 'top left', transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
        { transformOrigin: 'top left', transform: 'none' }
      ],
      { duration: 450, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
    );
  });
}

// Menu Switcher with Toggle logic
function selectOption(targetKey) {
  const container = document.getElementById('dashContainer');
  const buttons = document.querySelectorAll('.option-btn');
  const cards = document.querySelectorAll('.content-card');

  const clickedBtn = Array.from(buttons).find(btn =>
    btn.textContent.toLowerCase().includes(targetKey)
  );

  flipMenu(() => {
    if (clickedBtn && clickedBtn.classList.contains('active')) {
      container.classList.remove('active-mode');
      container.classList.remove('expanded-mode');
      buttons.forEach(btn => btn.classList.remove('active'));
      cards.forEach(card => card.classList.remove('show'));
      return;
    }

    container.classList.add('active-mode');

    buttons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.textContent.toLowerCase().includes(targetKey)) {
        btn.classList.add('active');
      }
    });

    cards.forEach(card => card.classList.remove('show'));
    const activeCard = document.getElementById(`card-${targetKey}`);
    if (activeCard) {
      activeCard.classList.add('show');
    }

    if (targetKey !== 'help') {
      container.classList.remove('expanded-mode');
    }
  });
}

function handleLogout() {
  const currentTheme = localStorage.getItem('busyanalyze-theme');

  sessionStorage.clear();
  localStorage.clear();

  if (currentTheme) {
    localStorage.setItem('busyanalyze-theme', currentTheme);
  }

  window.location.href = '../sign-in';
}

// Spoiler Toggle Function
function toggleSpoiler(element) {
  element.classList.toggle('revealed');
}

// Copy to Clipboard Function
function copyToClipboard(text, btnElement) {
  navigator.clipboard.writeText(text).then(() => {
    btnElement.style.borderColor = '#117865';
    setTimeout(() => {
      btnElement.style.borderColor = 'rgba(242, 201, 21, 0.4)';
    }, 1000);
  });
}