// Variables
const userGreeting = document.getElementById('userGreeting');
const accionesUsuario = document.getElementById('accionesUsuario');
const btnAgendar = document.getElementById('btnAgendar');
const btnCotizar = document.getElementById('btnCotizar');
const btnMisCitas = document.getElementById('btnMisCitas');
const logoutBtn = document.getElementById('logoutBtn');

// Obtener usuario desde localStorage o sessionStorage
const usuario = JSON.parse(localStorage.getItem('usuario')) || JSON.parse(sessionStorage.getItem('usuario'));

// Si no hay usuario, redirigir a login
if (!usuario) {
    alert('Debes iniciar sesión para acceder al dashboard.');
    window.location.href = 'login.html';
} else {
    // Mostrar nombre del usuario en saludo
    if (usuario.email) {
        const nombre = usuario.email.split('@')[0]; // extraemos nombre de email
        userGreeting.textContent = `Bienvenido, ${nombre}`;
    }
}

// Funciones para mostrar formularios dinámicamente
function mostrarAgendar() {
    accionesUsuario.innerHTML = `
        <h3>Agendar Cita</h3>
        <form id="formAgendar">
            <label for="fecha">Fecha:</label>
            <input type="date" id="fecha" required>
            
            <label for="hora">Hora:</label>
            <input type="time" id="hora" required>
            
            <label for="artista">Artista:</label>
            <select id="artista">
                <option value="Raven Solís">Raven Solís</option>
                <option value="Kai Mendoza">Kai Mendoza</option>
                <option value="Luna Herrera">Luna Herrera</option>
                <option value="Dante Cruz">Dante Cruz</option>
            </select>
            
            <button type="submit" class="btn-primary">Agendar</button>
        </form>
    `;

    // Scroll suave a la sección de agendar
    document.getElementById('accionesUsuario').scrollIntoView({behavior: 'smooth', block: 'start'});

    // Manejo del submit del formulario
    document.getElementById('formAgendar').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Cita agendada con éxito!');
        e.target.reset();
    });
}

function mostrarCotizar() {
    accionesUsuario.innerHTML = `
        <h3>Cotizar Tatuaje</h3>
        <form id="formCotizar">
            <label for="descripcion">Descripción del tatuaje:</label>
            <textarea id="descripcion" placeholder="Describe tu tatuaje..." required></textarea>
            
            <label for="tamano">Tamaño:</label>
            <select id="tamano">
                <option value="Pequeño">Pequeño</option>
                <option value="Mediano">Mediano</option>
                <option value="Grande">Grande</option>
            </select>
            
            <button type="submit" class="btn-primary">Solicitar Cotización</button>
        </form>
    `;

    document.getElementById('accionesUsuario').scrollIntoView({behavior: 'smooth', block: 'start'});

    document.getElementById('formCotizar').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Cotización solicitada con éxito!');
        e.target.reset();
    });
}

function mostrarMisCitas() {
    accionesUsuario.innerHTML = `
        <h3>Mis Citas</h3>
        <p>No hay citas registradas aún.</p>
        <!-- Aquí puedes agregar la tabla/lista con citas futuras -->
    `;

    document.getElementById('accionesUsuario').scrollIntoView({behavior: 'smooth', block: 'start'});
}

// Eventos botones
btnAgendar.addEventListener('click', mostrarAgendar);
btnCotizar.addEventListener('click', mostrarCotizar);
btnMisCitas.addEventListener('click', mostrarMisCitas);

// Manejo logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('usuario');
    sessionStorage.removeItem('usuario');
    window.location.href = 'index.html';
});

// Ejecutar función automática si venimos desde index.html#agendar
window.addEventListener('load', () => {
    if (window.location.hash === '#agendar') {
        mostrarAgendar();
    }
});
