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

const BASE_WIDTH = 1920;
const BASE_HEIGHT = 1080;
const FLOAT_GAP = 16;
const stage = document.getElementById('stage');
const stageWrapper = document.getElementById('stageWrapper');
const navbar = document.getElementById('navbar');

function isPhone() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  return w <= 1100 || w / h < 1.15 || (isTouch && w <= 1280);
}

function resizeStage() {
  if (isPhone()) {
    body.classList.add('mobile');
    stage.style.transform = 'none';
    stageWrapper.style.height = '';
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

    const scale = window.innerWidth / BASE_WIDTH;
    stage.style.transform = `scale(${scale})`;
    stageWrapper.style.height = (stage.offsetHeight * scale) + 'px';

    const navbarScale = Math.min(window.innerWidth / BASE_WIDTH, window.innerHeight / BASE_HEIGHT);
    navbar.style.transform = `scale(${navbarScale})`;
    navbar.style.top = FLOAT_GAP * navbarScale + 'px';
    navbar.style.left = FLOAT_GAP * navbarScale + 'px';

    if (themeToggle.parentElement !== body) {
      body.appendChild(themeToggle);
    }
    themeToggle.style.transformOrigin = 'top right';
    themeToggle.style.transform = `scale(${navbarScale})`;
    themeToggle.style.top = FLOAT_GAP * navbarScale + 'px';
    themeToggle.style.right = FLOAT_GAP * navbarScale + 'px';
  }
}

window.addEventListener('resize', resizeStage);
resizeStage();