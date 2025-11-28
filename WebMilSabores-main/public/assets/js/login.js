// assets/js/login.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('loginForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = form.email.value.trim();
        const password = form.password.value;

        let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
        const usuario = usuarios.find(u => u.email === email && u.password === password);

        if (usuario) {
            alert('¡Login exitoso!');
            // Redirigir según rol si lo tienes guardado
            window.location.href = "index.html";
        } else {
            document.getElementById('loginAlert').classList.remove('d-none');
            document.getElementById('loginAlert').textContent = "Correo o contraseña incorrectos";
        }
    });
});