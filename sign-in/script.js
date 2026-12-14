// Configuration of Google Apps Script Web App URL
const webAppUrl = "https://script.google.com/macros/s/AKfycbxOVXUshcp2K8wYTEz_qENYNrgb7Nq9-EBRLIALrStuB0c6ZB_q1EU6JmIUJlJc_GUvmw/exec";

const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme) {
  if (theme === 'light') {
    body.classList.add('light-mode');
    themeIcon.src = '../images/moon.ico';
  } else {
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

const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const eyeIcon = document.getElementById('eyeIcon');

const eyeOpenPath = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
const eyeClosedPath = '<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';

passwordToggle.addEventListener('click', function (e) {
  e.preventDefault();
  const isVisible = passwordInput.type === 'text';
  passwordInput.type = isVisible ? 'password' : 'text';
  eyeIcon.innerHTML = isVisible ? eyeOpenPath : eyeClosedPath;
});

// Handle form submission and verification via Google Sheets backend
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value;
  const errorMsg = document.getElementById('error-msg');
  const loginBtn = document.querySelector('.login-btn');

  errorMsg.style.display = "none";
  loginBtn.textContent = "Checking...";
  loginBtn.disabled = true;

  fetch(`${webAppUrl}?username=${encodeURIComponent(user)}&password=${encodeURIComponent(pass)}`)
    .then(response => response.json())
    .then(data => {
      if (data.status === "success") {
        try {
          localStorage.setItem('busyanalyze-session', JSON.stringify({
            redirect: data.redirect,
            time: Date.now()
          }));
        } catch (err) {
          console.error("Could not save session:", err);
        }
        window.location.href = data.redirect;
      } else {
        errorMsg.style.display = "block";
        loginBtn.textContent = "Login";
        loginBtn.disabled = false;
      }
    })
    .catch(error => {
      console.error("Error:", error);
      errorMsg.textContent = "Connection Error!";
      errorMsg.style.display = "block";
      loginBtn.textContent = "Login";
      loginBtn.disabled = false;
    });
});