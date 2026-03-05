document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const errorDiv = document.getElementById('errorMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    errorDiv.textContent = ''; // reset

    if (!username || !password) {
      errorDiv.textContent = 'Username atau Password Tidak Boleh Kosong';
      return;
    }

    // Jika valid → redirect ke IG pribadi
    // Ganti dengan link IG kamu
    window.location.href = 'https://www.instagram.com/namainstagramkamu/';
  });

  // Hilangkan error saat mulai ketik
  [usernameInput, passwordInput].forEach(input => {
    input.addEventListener('input', () => {
      errorDiv.textContent = '';
    });
  });
});