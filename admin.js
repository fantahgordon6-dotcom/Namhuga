const loginForm = document.getElementById('loginForm');
const dashboardCard = document.getElementById('dashboardCard');
const loginCard = document.getElementById('loginCard');
const logoutBtn = document.getElementById('logoutBtn');
const contentForm = document.getElementById('contentForm');
const applicationForm = document.getElementById('applicationForm');
const applicationsList = document.getElementById('applicationsList');
const applicationCount = document.getElementById('applicationCount');

const demoUser = { username: 'admin', password: 'school2026' };
let applications = [];

function fetchApplications() {
  applications = window.schoolDB.getApplications();
  renderApplications();
}

function renderApplications() {
  applicationCount.textContent = applications.length;
  if (!applications.length) {
    applicationsList.innerHTML = '<p class="empty-state">No applications received yet.</p>';
    return;
  }

  applicationsList.innerHTML = applications
    .slice()
    .reverse()
    .map((app) => `
      <article class="application-item">
        <strong>${app.childName}</strong>
        <p>Parent: ${app.parentName}</p>
        <p>Phone: ${app.phone}</p>
        <p>Class: ${app.className}</p>
        <p>${app.message || 'No message provided.'}</p>
      </article>
    `)
    .join('');
}

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (username === demoUser.username && password === demoUser.password) {
      loginCard.classList.add('hidden');
      dashboardCard.classList.remove('hidden');
    } else {
      alert('Invalid credentials. Please use admin / school2026');
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    dashboardCard.classList.add('hidden');
    loginCard.classList.remove('hidden');
    loginForm.reset();
  });
}

if (contentForm) {
  contentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const content = {
      siteName: document.getElementById('siteName').value,
      heroTitle: document.getElementById('heroTitle').value,
      heroDescription: document.getElementById('heroDescription').value,
      contactEmail: document.getElementById('contactEmail').value,
    };

    window.schoolDB.saveContent(content);
    alert('Content saved successfully.');
  });
}

if (applicationForm) {
  applicationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const app = {
      childName: document.getElementById('childName').value.trim(),
      parentName: document.getElementById('parentName').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      className: document.getElementById('className').value.trim(),
      message: document.getElementById('applicationMessage').value.trim(),
    };

    window.schoolDB.addApplication(app);
    applicationForm.reset();
    fetchApplications();
    alert('Application saved successfully.');
  });
}

fetchApplications();
