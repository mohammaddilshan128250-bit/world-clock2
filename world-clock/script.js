// === DATA ===
let cities = [
    // Original + 25 more
    { name: 'New York', country: 'United States', code: 'US', timezone: 'America/New_York' },
    { name: 'London', country: 'United Kingdom', code: 'GB', timezone: 'Europe/London' },
    { name: 'Tokyo', country: 'Japan', code: 'JP', timezone: 'Asia/Tokyo' },
    { name: 'Sydney', country: 'Australia', code: 'AU', timezone: 'Australia/Sydney' },
    { name: 'Berlin', country: 'Germany', code: 'DE', timezone: 'Europe/Berlin' },
    { name: 'Paris', country: 'France', code: 'FR', timezone: 'Europe/Paris' },
    { name: 'Shanghai', country: 'China', code: 'CN', timezone: 'Asia/Shanghai' },
    { name: 'Mumbai', country: 'India', code: 'IN', timezone: 'Asia/Kolkata' },
    { name: 'Dubai', country: 'UAE', code: 'AE', timezone: 'Asia/Dubai' },
    { name: 'Singapore', country: 'Singapore', code: 'SG', timezone: 'Asia/Singapore' },
    { name: 'Moscow', country: 'Russia', code: 'RU', timezone: 'Europe/Moscow' },
    { name: 'São Paulo', country: 'Brazil', code: 'BR', timezone: 'America/Sao_Paulo' },
    { name: 'Cairo', country: 'Egypt', code: 'EG', timezone: 'Africa/Cairo' },
    { name: 'Toronto', country: 'Canada', code: 'CA', timezone: 'America/Toronto' },
    { name: 'Seoul', country: 'South Korea', code: 'KR', timezone: 'Asia/Seoul' },
    { name: 'Mexico City', country: 'Mexico', code: 'MX', timezone: 'America/Mexico_City' },
    { name: 'Buenos Aires', country: 'Argentina', code: 'AR', timezone: 'America/Argentina/Buenos_Aires' },
    { name: 'Bangkok', country: 'Thailand', code: 'TH', timezone: 'Asia/Bangkok' },
    { name: 'Lagos', country: 'Nigeria', code: 'NG', timezone: 'Africa/Lagos' },
    { name: 'Jakarta', country: 'Indonesia', code: 'ID', timezone: 'Asia/Jakarta' },
    { name: 'Istanbul', country: 'Turkey', code: 'TR', timezone: 'Europe/Istanbul' },
    { name: 'Madrid', country: 'Spain', code: 'ES', timezone: 'Europe/Madrid' },
    { name: 'Rome', country: 'Italy', code: 'IT', timezone: 'Europe/Rome' },
    { name: 'Cape Town', country: 'South Africa', code: 'ZA', timezone: 'Africa/Johannesburg' },
    { name: 'Riyadh', country: 'Saudi Arabia', code: 'SA', timezone: 'Asia/Riyadh' },
    { name: 'Amsterdam', country: 'Netherlands', code: 'NL', timezone: 'Europe/Amsterdam' },
    { name: 'Stockholm', country: 'Sweden', code: 'SE', timezone: 'Europe/Stockholm' },
    { name: 'Warsaw', country: 'Poland', code: 'PL', timezone: 'Europe/Warsaw' },
    { name: 'Kyiv', country: 'Ukraine', code: 'UA', timezone: 'Europe/Kiev' },
    { name: 'Lisbon', country: 'Portugal', code: 'PT', timezone: 'Europe/Lisbon' },
    { name: 'Athens', country: 'Greece', code: 'GR', timezone: 'Europe/Athens' },
    { name: 'Helsinki', country: 'Finland', code: 'FI', timezone: 'Europe/Helsinki' }
];

let onlineUsers = new Map();
let currentUser = null;
let isAdmin = false;

// === DOM ===
const els = {
    clockGrid: document.getElementById('clockGrid'),
    adminPanel: document.getElementById('adminPanel'),
    userModal: document.getElementById('userModal'),
    adminModal: document.getElementById('adminModal'),
    authButtons: document.getElementById('authButtons'),
    userProfile: document.getElementById('userProfile'),
    welcomeUser: document.getElementById('welcomeUser'),
    logoutBtn: document.getElementById('logoutBtn'),
    userLoginBtn: document.getElementById('userLoginBtn'),
    adminLoginBtn: document.getElementById('adminLoginBtn'),
    themeToggle: document.getElementById('themeToggle'),
    addCityForm: document.getElementById('addCityForm'),
    cityList: document.getElementById('cityList'),
    userList: document.getElementById('userList'),
    onlineCount: document.getElementById('onlineCount'),
    userMessage: document.getElementById('userMessage'),
    sendBroadcast: document.getElementById('sendBroadcast'),
    broadcastMsg: document.getElementById('broadcastMsg'),
    saveSettings: document.getElementById('saveSettings'),
    siteTitle: document.getElementById('siteTitle'),
    mainTitle: document.getElementById('mainTitle'),
    mainSubtitle: document.getElementById('mainSubtitle'),
    setSiteTitle: document.getElementById('setSiteTitle'),
    setMainTitle: document.getElementById('setMainTitle'),
    setMainSubtitle: document.getElementById('setMainSubtitle'),
    timezoneSelect: document.getElementById('timezone')
};

// === Timezones ===
const timezones = cities.map(c => c.timezone);
timezones.forEach(tz => {
    const opt = document.createElement('option');
    opt.value = tz; opt.textContent = tz;
    els.timezoneSelect.appendChild(opt);
});

// === Helpers ===
function formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
}

function getTimeOfDay(hour) {
    if (hour >= 5 && hour < 12) return { label: 'Morning', class: 'morning' };
    if (hour >= 12 && hour < 17) return { label: 'Afternoon', class: 'morning' };
    if (hour >= 17 && hour < 21) return { label: 'Evening', class: 'evening' };
    return { label: 'Night', class: 'night' };
}

function createClockCard(city) {
    const now = new Date().toLocaleString('en-US', { timeZone: city.timezone });
    const date = new Date(now);
    const timeStr = formatTime(date);
    const dateStr = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    const hour = date.getHours();
    const timeOfDay = getTimeOfDay(hour);

    const card = document.createElement('div');
    card.className = 'clock-card';
    card.innerHTML = `
        <div class="card-header">
            <span class="country-flag">${city.code}</span>
            <span class="country-name">${city.name}<br><small>${city.country}</small></span>
        </div>
        <div class="current-time" data-timezone="${city.timezone}">${timeStr}</div>
        <div class="date"><span>Calendar</span> ${dateStr}</div>
        <div class="time-of-day">
            <span class="time-label">Time of day</span>
            <span class="time-badge ${timeOfDay.class}">${timeOfDay.label}</span>
        </div>
    `;
    return card;
}

function renderClocks() {
    els.clockGrid.innerHTML = '';
    cities.forEach(city => els.clockGrid.appendChild(createClockCard(city)));
}

function updateClocks() {
    document.querySelectorAll('.current-time').forEach(el => {
        const tz = el.dataset.timezone;
        const now = new Date().toLocaleString('en-US', { timeZone: tz });
        const date = new Date(now);
        el.textContent = formatTime(date);
        const hour = date.getHours();
        const tod = getTimeOfDay(hour);
        const badge = el.parentElement.querySelector('.time-badge');
        badge.textContent = tod.label;
        badge.className = `time-badge ${tod.class}`;
    });
}

// === Admin UI ===
function showAdminPanel() {
    els.adminPanel.classList.remove('hidden');
    els.adminPanel.classList.add('active');
    renderAdminCities();
    renderOnlineUsers();
}

function hideAdminPanel() {
    els.adminPanel.classList.add('hidden');
    els.adminPanel.classList.remove('active');
}

function renderAdminCities() {
    els.cityList.innerHTML = '';
    cities.forEach((city, i) => {
        const li = document.createElement('li');
        li.className = 'city-item';
        li.innerHTML = `
            <div class="city-info">
                <div class="city-name-admin">${city.name}, ${city.country}</div>
                <div class="city-timezone">${city.timezone}</div>
            </div>
            <button class="btn btn-delete" data-index="${i}">Delete</button>
        `;
        els.cityList.appendChild(li);
    });
    addDeleteListeners();
}

function addDeleteListeners() {
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.onclick = () => {
            const i = btn.dataset.index;
            cities.splice(i, 1);
            renderClocks();
            renderAdminCities();
        };
    });
}

function renderOnlineUsers() {
    els.userList.innerHTML = '';
    els.onlineCount.textContent = onlineUsers.size;
    onlineUsers.forEach((user, id) => {
        const li = document.createElement('li');
        li.className = 'user-item';
        li.innerHTML = `
            <div class="user-info">
                <div class="user-name">${user.name}</div>
                <div class="user-ip">${user.ip} • ${new Date(user.loginTime).toLocaleTimeString()}</div>
            </div>
        `;
        els.userList.appendChild(li);
    });
}

function showMessage(msg) {
    els.userMessage.textContent = msg;
    els.userMessage.classList.remove('hidden');
    setTimeout(() => els.userMessage.classList.add('hidden'), 5000);
}

// === Login / Logout ===
function loginUser(name) {
    currentUser = { name, id: Date.now() + Math.random() };
    onlineUsers.set(currentUser.id, {
        name, ip: `192.168.1.${Math.floor(Math.random() * 255)}`, loginTime: Date.now()
    });
    els.welcomeUser.textContent = `Hi, ${name}!`;
    els.authButtons.classList.add('hidden');
    els.userProfile.classList.remove('hidden');
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    showMessage(`Welcome, ${name}!`);
    renderOnlineUsers();
}

function logoutUser() {
    if (currentUser) onlineUsers.delete(currentUser.id);
    currentUser = null;
    localStorage.removeItem('currentUser');
    els.authButtons.classList.remove('hidden');
    els.userProfile.classList.add('hidden');
    hideAdminPanel();
    renderOnlineUsers();
}

function loginAdmin() {
    isAdmin = true;
    localStorage.setItem('isAdmin', 'true');
    showAdminPanel();
    alert('Admin logged in!');
}

// === Event Listeners ===
document.querySelectorAll('.close').forEach(c => {
    c.onclick = () => document.getElementById(c.dataset.modal).classList.remove('active');
});

els.userLoginBtn.onclick = () => els.userModal.classList.add('active');
els.adminLoginBtn.onclick = () => els.adminModal.classList.add('active');

document.getElementById('userLoginForm').onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById('userUsername').value.trim();
    if (name) {
        loginUser(name);
        els.userModal.classList.remove('active');
    }
};

document.getElementById('adminLoginForm').onsubmit = e => {
    e.preventDefault();
    const id = document.getElementById('adminId').value;
    const pass = document.getElementById('adminPassword').value;
    if (id === 'admin' && pass === 'admin123') {
        loginAdmin();
        els.adminModal.classList.remove('active');
    } else {
        alert('Invalid credentials');
    }
};

els.logoutBtn.onclick = logoutUser;

els.addCityForm.onsubmit = e => {
    e.preventDefault();
    if (!isAdmin) return;
    const name = document.getElementById('cityName').value.trim();
    const country = document.getElementById('countryName').value.trim();
    const code = document.getElementById('countryCode').value.trim().toUpperCase();
    const tz = els.timezoneSelect.value;
    if (name && country && code.length === 2 && tz) {
        cities.push({ name, country, code, timezone: tz });
        renderClocks();
        renderAdminCities();
        e.target.reset();
    }
};

els.sendBroadcast.onclick = () => {
    if (!isAdmin) return;
    const msg = els.broadcastMsg.value.trim();
    if (msg) {
        showMessage("Admin: " + msg);
        els.broadcastMsg.value = '';
    }
};

els.saveSettings.onclick = () => {
    if (!isAdmin) return;
    els.siteTitle.textContent = els.setSiteTitle.value;
    els.mainTitle.textContent = els.setMainTitle.value;
    els.mainSubtitle.textContent = els.setMainSubtitle.value;
    localStorage.setItem('siteSettings', JSON.stringify({
        title: els.setSiteTitle.value,
        main: els.setMainTitle.value,
        sub: els.setMainSubtitle.value
    }));
    alert('Settings saved!');
};

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab + 'Tab').classList.remove('hidden');
    };
});

// Theme
els.themeToggle.onclick = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    els.themeToggle.textContent = isDark ? 'Dark Mode' : 'Light Mode';
};

// === Init ===
renderClocks();
setInterval(updateClocks, 1000);
updateClocks();
setInterval(renderOnlineUsers, 3000);

// Restore session
const savedUser = localStorage.getItem('currentUser');
if (savedUser) {
    currentUser = JSON.parse(savedUser);
    loginUser(currentUser.name);
}

if (localStorage.getItem('isAdmin') === 'true') {
    isAdmin = true;
    showAdminPanel();
}

const savedSettings = localStorage.getItem('siteSettings');
if (savedSettings) {
    const s = JSON.parse(savedSettings);
    els.siteTitle.textContent = s.title;
    els.mainTitle.textContent = s.main;
    els.mainSubtitle.textContent = s.sub;
    els.setSiteTitle.value = s.title;
    els.setMainTitle.value = s.main;
    els.setMainSubtitle.value = s.sub;
}

// System theme
if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
    els.themeToggle.textContent = 'Light Mode';
}
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    const theme = e.matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    els.themeToggle.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
});