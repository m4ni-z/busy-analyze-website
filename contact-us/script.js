const FORMSPREE_URL = 'https://formspree.io/f/meakkrzv';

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

// ---------- Contact form (Formspree) ----------
const contactForm = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');
const formStatus = document.getElementById('form-status');

function showStatus(type, text) {
  formStatus.className = type;
  formStatus.textContent = text;
  resizeStage();
}

contactForm.addEventListener('submit', async function (e) {
  e.preventDefault();

  const requiredFields = [
    document.getElementById('cname'),
    document.getElementById('cemail'),
    document.getElementById('cmessage')
  ];
  let firstInvalid = null;

  requiredFields.forEach(function (field) {
    const value = field.value.trim();
    let ok = value.length > 0;
    if (field.id === 'cemail') {
      ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }
    field.classList.toggle('invalid', !ok);
    if (!ok && !firstInvalid) {
      firstInvalid = field;
    }
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  if (FORMSPREE_URL.indexOf('YOUR_FORM_ID') !== -1) {
    showStatus('error', 'Something went wrong. Please try again.');
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = 'Sending...';
  formStatus.className = '';
  formStatus.textContent = '';

  try {
    const response = await fetch(FORMSPREE_URL, {
      method: 'POST',
      body: buildFormData(),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      contactForm.reset();
      showStatus('success', 'Your message was sent successfully. Thank you!');
    } else {
      showStatus('error', 'Something went wrong. Please try again.');
    }
  } catch (err) {
    showStatus('error', 'Something went wrong. Please try again.');
  }

  sendBtn.disabled = false;
  sendBtn.textContent = 'Send Message';
});

window.addEventListener('load', resizeStage);


// Clear the red border while the visitor is typing
['cname', 'cemail', 'cmessage'].forEach(function (id) {
  document.getElementById(id).addEventListener('input', function (e) {
    e.target.classList.remove('invalid');
  });
});

// Join the dial code and the phone number into one value for Formspree
function buildFormData() {
  const data = new FormData(contactForm);
  const number = document.getElementById('cphone').value.trim();
  const code = document.getElementById('phoneCodeBtn').getAttribute('data-code');
  data.set('phone', number ? code + ' ' + number : '');
  return data;
}

// ---------- Country dial code picker ----------
(function () {
  const COUNTRIES = [
    ['Iran', '+98'], ['Afghanistan', '+93'], ['Albania', '+355'], ['Algeria', '+213'],
    ['Argentina', '+54'], ['Armenia', '+374'], ['Australia', '+61'], ['Austria', '+43'],
    ['Azerbaijan', '+994'], ['Bahrain', '+973'], ['Bangladesh', '+880'], ['Belgium', '+32'],
    ['Brazil', '+55'], ['Canada', '+1'], ['China', '+86'], ['Denmark', '+45'],
    ['Egypt', '+20'], ['Finland', '+358'], ['France', '+33'], ['Georgia', '+995'],
    ['Germany', '+49'], ['Greece', '+30'], ['India', '+91'], ['Indonesia', '+62'],
    ['Iraq', '+964'], ['Ireland', '+353'], ['Israel', '+972'], ['Italy', '+39'],
    ['Japan', '+81'], ['Jordan', '+962'], ['Kazakhstan', '+7'], ['Kuwait', '+965'],
    ['Lebanon', '+961'], ['Malaysia', '+60'], ['Mexico', '+52'], ['Netherlands', '+31'],
    ['New Zealand', '+64'], ['Norway', '+47'], ['Oman', '+968'], ['Pakistan', '+92'],
    ['Poland', '+48'], ['Portugal', '+351'], ['Qatar', '+974'], ['Russia', '+7'],
    ['Saudi Arabia', '+966'], ['Singapore', '+65'], ['South Africa', '+27'],
    ['South Korea', '+82'], ['Spain', '+34'], ['Sweden', '+46'], ['Switzerland', '+41'],
    ['Syria', '+963'], ['Turkey', '+90'], ['Turkmenistan', '+993'],
    ['United Arab Emirates', '+971'], ['Ukraine', '+380'], ['United Kingdom', '+44'],
    ['United States', '+1'], ['Uzbekistan', '+998']
  ];

  const btn = document.getElementById('phoneCodeBtn');
  const btnText = document.getElementById('phoneCodeText');
  const list = document.getElementById('phoneList');
  const search = document.getElementById('phoneSearch');
  const options = document.getElementById('phoneOptions');
  const phoneInput = document.getElementById('cphone');

  let selectedName = 'Iran';

  function render(filter) {
    const query = (filter || '').trim().toLowerCase();
    options.innerHTML = '';
    let count = 0;

    COUNTRIES.forEach(function (item) {
      if (query && item[0].toLowerCase().indexOf(query) === -1 && item[1].indexOf(query) === -1) {
        return;
      }

      const li = document.createElement('li');
      li.className = 'phone-option' + (item[0] === selectedName ? ' selected' : '');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(item[0] === selectedName));

      const name = document.createElement('span');
      name.textContent = item[0];
      const code = document.createElement('span');
      code.textContent = item[1];
      li.appendChild(name);
      li.appendChild(code);

      li.addEventListener('click', function () {
        selectedName = item[0];
        btn.setAttribute('data-code', item[1]);
        btnText.textContent = item[1];
        closeList();
        phoneInput.focus();
      });

      options.appendChild(li);
      count++;
    });

    if (!count) {
      const empty = document.createElement('li');
      empty.className = 'phone-empty';
      empty.textContent = 'No results';
      options.appendChild(empty);
    }
  }

  function openList() {
    render('');
    search.value = '';
    list.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    search.focus();

    const selected = options.querySelector('.selected');
    if (selected) {
      selected.scrollIntoView({ block: 'nearest' });
    }
  }

  function closeList() {
    list.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function () {
    if (list.classList.contains('open')) {
      closeList();
    } else {
      openList();
    }
  });

  search.addEventListener('input', function () {
    render(search.value);
  });

  // Pressing Enter in the search box must not submit the form
  search.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
    }
  });

  document.addEventListener('pointerdown', function (e) {
    if (!list.classList.contains('open')) return;
    if (list.contains(e.target) || btn.contains(e.target)) return;
    closeList();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && list.classList.contains('open')) {
      closeList();
      btn.focus();
    }
  });
})();