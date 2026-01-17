const API = 'http://localhost:3000';

function login() {
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const msg = document.getElementById('msg');

  fetch(API + '/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
    .then(res => res.json())
    .then(data => {
      if (!data.token) {
        msg.innerText = 'Credenciales incorrectas';
        msg.className = 'error';
        return;
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('email', email.value);
      window.location.href = 'dashboard.html';
    });
}

function register() {
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const msg = document.getElementById('msg');

  fetch(API + '/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  })
    .then(res => res.text())
    .then(text => {
      msg.innerText = text;
      msg.className = text.toLowerCase().includes('ok') ? 'success' : 'error';
      if (text.toLowerCase().includes('ok')) {
        setTimeout(() => window.location.href = 'login.html', 1500);
      }
    });
}

function checkSession() {
  if (!localStorage.getItem('token')) {
    window.location.href = 'login.html';
  }
}

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}

document.addEventListener('DOMContentLoaded', () => {

  const userEmail = document.getElementById('userEmail');
  if (userEmail) userEmail.innerText = localStorage.getItem('email');

  const profileEmail = document.getElementById('profileEmail');
  if (profileEmail) profileEmail.innerText = localStorage.getItem('email');

  const clock = document.getElementById('clock');
  if (clock) {
    setInterval(() => {
      clock.innerText = new Date().toLocaleTimeString();
    }, 1000);
  }

  loadRole();
  loadStories();
});

function loadRole() {
  fetch(API + '/role', {
    headers: { Authorization: localStorage.getItem('token') }
  })
    .then(r => r.json())
    .then(d => {
      const roleValue = document.getElementById('userRole');
if (roleValue) {
  roleValue.innerText = d.role;
  if (d.role === 'admin') {
    roleValue.style.color = '#f87171'; // rojo admin
  } else {
    roleValue.style.color = '#60a5fa'; // azul usuario
  }
}
      const roleSpan = document.getElementById('userRole');
      const adminBadge = document.getElementById('adminBadge');
      const adminBtn = document.getElementById('adminNavBtn');
      const adminSection = document.getElementById('admin');

      if (roleSpan) roleSpan.innerText = d.role;

      if (d.role === 'admin') {
        if (adminBadge) adminBadge.style.display = 'inline-block';
        if (adminBtn) adminBtn.style.display = 'inline-block';
      } else {
        if (adminBadge) adminBadge.remove();
        if (adminBtn) adminBtn.remove();
        if (adminSection) adminSection.remove();
      }
    })
    .catch(() => {
      const adminSection = document.getElementById('admin');
      if (adminSection) adminSection.remove();
    });
}

function saveStory() {
  const storyText = document.getElementById('storyText');
  if (!storyText) return;

  fetch(API + '/stories', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: localStorage.getItem('token')
    },
    body: JSON.stringify({ text: storyText.value })
  }).then(loadStories);
}

function loadStories() {
  const cont = document.getElementById('storiesContainer');
  const statStories = document.getElementById('statStories');
  if (!cont) return;

  fetch(API + '/stories')
    .then(r => r.json())
    .then(data => {
      cont.innerHTML = '';
      data.forEach(s => {
        cont.innerHTML += `<details><summary>Historia</summary><p>${s.text}</p></details>`;
      });
      if (statStories) statStories.innerText = data.length;
    });
}

function loadAdminStats() {
  const adminData = document.getElementById('adminData');
  if (!adminData) return;

  adminData.innerText = JSON.stringify({
    sistema: 'Silud',
    acceso: 'Administrador',
    hora: new Date().toLocaleString()
  }, null, 2);
}

function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) target.classList.add('active');
}

function toggleExtreme() {
  document.body.classList.toggle('night-extreme');
}

function startExtremeModeCheck() {
  if (new Date().getHours() >= 22) {
    document.body.classList.add('night-extreme');
  }
}

const rain = document.getElementById('rainAudio');
let rainOn = false;
function toggleRain() {
  if (!rain) return;
  rainOn ? rain.pause() : rain.play();
  rainOn = !rainOn;
}
