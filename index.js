// tab switch
const loginTab = document.getElementById('loginTab');
const registerTab = document.getElementById('registerTab');
const loginCard = document.getElementById('loginCard');
const registerCard = document.getElementById('registerCard');

function show(tab){
  const isLogin = tab === 'login';
  loginTab.classList.toggle('active', isLogin);
  registerTab.classList.toggle('active', !isLogin);
  loginTab.setAttribute('aria-selected', isLogin);
  registerTab.setAttribute('aria-selected', !isLogin);
  loginCard.classList.toggle('hidden', !isLogin);
  registerCard.classList.toggle('hidden', isLogin);
}

loginTab.addEventListener('click', () => show('login'));
registerTab.addEventListener('click', () => show('register'));

// inline links
document.getElementById('goRegister').addEventListener('click', () => show('register'));
document.getElementById('goLogin').addEventListener('click', () => show('login'));

// password visibility toggles
document.querySelectorAll('.eye').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-target');
    const input = document.getElementById(id);
    const isPwd = input.type === 'password';
    input.type = isPwd ? 'text' : 'password';
    btn.setAttribute('aria-label', isPwd ? 'Hide password' : 'Show password');
  });
});

/* ===== Simple localStorage-backed auth ===== */
const STORAGE_KEY = 'auth_users_v1';

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}
function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}
function findUser(username) {
  return loadUsers().find(u => u.username === username);
}

/* --- LOGIN --- */
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const user = findUser(data.username);

  if (user && user.password === data.password) {
    alert("Logged in");
  } else {
    alert("Wrong username or password");
  }
});

/* --- REGISTER --- */
document.getElementById('registerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const users = loadUsers();

  // prevent duplicate usernames
  if (users.some(u => u.username === data.username)) {
    alert("Username already exists");
    return;
  }

  users.push({
    username: data.username,
    password: data.password,
    firstName: data.firstName,
    lastName: data.lastName
  });
  saveUsers(users);

  alert(`Successfully registered
Username: ${data.username}
First Name: ${data.firstName}
Last Name: ${data.lastName}`);
});
