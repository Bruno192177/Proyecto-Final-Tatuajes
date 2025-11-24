//Variables
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePwd = document.getElementById('togglePwd');
const errorBox = document.getElementById('errorBox');
const rememberCheckbox = document.getElementById('remember').checked;

// Mostrar/Ocultar contraseña
togglePwd.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePwd.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        togglePwd.textContent = '👁️';
    }
});

// Manejo de login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
        errorBox.textContent = 'Por favor ingresa tu correo y contraseña.';
        errorBox.hidden = false;
        return;
    }

    const usuario = { email };

    // Se evalúa al momento de enviar el formulario
    if (document.getElementById('remember').checked) {
        localStorage.setItem('usuario', JSON.stringify(usuario));
    } else {
        sessionStorage.setItem('usuario', JSON.stringify(usuario));
    }

    // Redirigir al dashboard
    window.location.href = 'dashboard.html';
});

// Opcional: precargar datos si existe sesión activa
window.addEventListener('load', () => {
    const usuario = localStorage.getItem('usuario') || sessionStorage.getItem('usuario');
    if (usuario) {
        // Usuario ya logueado, redirigir directamente
        window.location.href = 'index.html';
    }
});
