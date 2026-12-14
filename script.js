const video = document.getElementById('logoVideo');
const logoImage = document.getElementById('logoImage');
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function syncLogoImageSize() {
  const w = video.videoWidth || video.offsetWidth;
  const h = video.videoHeight || video.offsetHeight;
  if (w && h) {
    logoImage.style.width = w + 'px';
    logoImage.style.height = h + 'px';
  }
}

video.addEventListener('loadedmetadata', syncLogoImageSize);
window.addEventListener('resize', syncLogoImageSize);

video.addEventListener('ended', function () {
  video.pause();
});

video.play().catch(function () {
  document.addEventListener('click', function () {
    video.play();
  }, { once: true });
});

function applyTheme(theme) {
  if (theme === 'light') {
    body.classList.add('light-mode');
    video.style.display = 'none';
    logoImage.style.display = 'block';
    syncLogoImageSize();
    video.pause();
    themeIcon.src = 'images/moon.ico';
  } else {
    body.classList.remove('light-mode');
    logoImage.style.display = 'none';
    video.style.display = 'block';
    video.play().catch(function () {});
    themeIcon.src = 'images/sun.ico';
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
  stage.style.transform = `scale(${scale})`;
  stage.style.left = (window.innerWidth - BASE_WIDTH * scale) / 2 + 'px';
  stage.style.top = (window.innerHeight - BASE_HEIGHT * scale) / 2 + 'px';

  if (isPhone()) {
    body.classList.add('mobile');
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