// Variables
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const cerrarLightbox = document.getElementById('cerrar-lightbox');
const botonesLoginRequerido = document.querySelectorAll('.require-login');
const loginButton = document.getElementById('loginButton');

// Actualizar botón Login a Perfil si el usuario ya está logueado
const usuario = JSON.parse(localStorage.getItem('usuario')) || JSON.parse(sessionStorage.getItem('usuario'));
if (usuario) {
    loginButton.textContent = 'Perfil';
    loginButton.href = 'dashboard.html';
}

// Funcionalidad Lightbox
document.querySelectorAll('.galeria-item').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    });
});

// Cerrar lightbox al hacer click fuera de la imagen
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// Botones que requieren login
botonesLoginRequerido.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault(); // prevenimos acción por defecto

        // Revisar usuario logueado en tiempo real
        const usuarioActual = JSON.parse(localStorage.getItem('usuario')) || JSON.parse(sessionStorage.getItem('usuario'));

        if (!usuarioActual) {
            alert('Debes iniciar sesión para usar esta función.');
            window.location.href = 'login.html';
        } else {
            // Usuario logueado → ir al dashboard en la sección "agendar"
            window.location.href = 'dashboard.html#agendar';
        }
    });
});

// Scroll suave para menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Funciones opcionales para pruebas de login
function loginDePrueba(usuario) {
    localStorage.setItem('usuario', JSON.stringify(usuario));
    loginButton.textContent = 'Perfil';
    loginButton.href = 'dashboard.html';
}

function logoutDePrueba() {
    localStorage.removeItem('usuario');
    sessionStorage.removeItem('usuario');
    loginButton.textContent = 'Login';
    loginButton.href = 'login.html';
}
