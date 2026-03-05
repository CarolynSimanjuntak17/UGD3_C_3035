document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const errorDiv = document.getElementById('errorMessage');

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // cegah refresh halaman

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Reset error dulu
    errorDiv.textContent = '';

    if (!username || !password) {
      errorDiv.textContent = 'Username atau Password tidak boleh kosong!';
      errorDiv.style.color = '#e74c3c';
      
      // Optional: efek shake sederhana pada form saat error
      form.classList.add('shake');
      setTimeout(() => form.classList.remove('shake'), 500);
      return;
    }

    // Jika lolos validasi → redirect ke Instagram pribadi
    // Ganti link ini dengan Instagram kamu sendiri!
    const instagramUrl = 'https://www.instagram.com/namainstagramkamu/'; 
    
    window.location.href = instagramUrl;
  });

  // Optional: hilangkan pesan error saat user mulai ketik lagi
  [usernameInput, passwordInput].forEach(input => {
    input.addEventListener('input', () => {
      errorDiv.textContent = '';
    });
  });
});

// Optional CSS untuk efek shake (tambahkan di style.css jika mau pakai)
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-8px); }
    75% { transform: translateX(8px); }
  }
  .shake {
    animation: shake 0.5s ease-in-out;
  }
`;
document.head.appendChild(shakeStyle);