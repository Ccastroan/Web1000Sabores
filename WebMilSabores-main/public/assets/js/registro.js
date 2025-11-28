// assets/js/registro.js
import { addUser } from '../../src/services/firestoreService.js';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../../src/config/firebase.js';

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registroForm');
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Limpiar errores cuando el usuario empiece a escribir
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            document.getElementById(`${input.id}Error`).textContent = '';
        });
    });

    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Resetear errores
        const errorElements = form.querySelectorAll('.invalid-feedback');
        errorElements.forEach(el => el.textContent = '');
        
        // Obtener valores
        const name = form.name.value.trim();
        const nacimiento = form.nacimiento.value;
        const email = form.email.value.trim();
        const emailConfirm = form.emailConfirm.value.trim();
        const password = form.password.value;
        const confirmPassword = form.confirmPassword.value;
        const codigo = form.codigo.value.trim();
        const region = form.region.value;
        const comuna = form.comuna.value;
        const phone = form.phone.value.trim();

        // Validaciones básicas
        let valid = true;
        
        // Validación de nombre
        if (name === "") {
            document.getElementById('nameError').textContent = "El nombre es obligatorio";
            valid = false;
        }

        // Validación de correo
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            document.getElementById('emailError').textContent = "Correo inválido";
            valid = false;
        }
        if (email !== emailConfirm) {
            document.getElementById('emailConfirmError').textContent = "Los correos no coinciden";
            valid = false;
        }

        // Validación de contraseña
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
        if (!passwordRegex.test(password)) {
            document.getElementById('passwordError').textContent = "La contraseña debe tener al menos 6 caracteres, una letra y un número";
            valid = false;
        }
        if (password !== confirmPassword) {
            document.getElementById('confirmPasswordError').textContent = "Las contraseñas no coinciden";
            valid = false;
        }

        // Validación de fecha de nacimiento
        if (!nacimiento) {
            document.getElementById('nacimientoError').textContent = "La fecha de nacimiento es obligatoria";
            valid = false;
        }

        // Validación de región y comuna
        if (!region) {
            document.getElementById('regionError').textContent = "La región es obligatoria";
            valid = false;
        }
        if (!comuna) {
            document.getElementById('comunaError').textContent = "La comuna es obligatoria";
            valid = false;
        }

        // Validación de teléfono (opcional pero con formato si se proporciona)
        if (phone) {
            const phoneRegex = /^\+?56\s?9\s?\d{4}\s?\d{4}$/;
            if (!phoneRegex.test(phone)) {
                document.getElementById('phoneError').textContent = "Formato inválido. Ejemplo: +56 9 1234 5678";
                valid = false;
            }
        }

        // Edad
        let edad = 0;
        if (nacimiento) {
            const hoy = new Date();
            const fechaNac = new Date(nacimiento);
            edad = hoy.getFullYear() - fechaNac.getFullYear();
            const m = hoy.getMonth() - fechaNac.getMonth();
            if (m < 0 || (m === 0 && hoy.getDate() < fechaNac.getDate())) {
                edad--;
            }
        }

        // Descuentos y beneficios
        let descuento = 0;
        let tortaGratis = false;
        // 50% descuento si mayor de 50 años
        if (edad > 50) {
            descuento = 50;
        }
        // 10% descuento si código FELICES50
        if (codigo.toUpperCase() === "FELICES50") {
            descuento = Math.max(descuento, 10); // Si ya tiene 50%, se mantiene el mayor
        }
        // Torta gratis para estudiantes Duoc en cumpleaños
        if (email.endsWith("@duoc.cl")) {
            const hoy = new Date();
            const fechaNac = new Date(nacimiento);
            if (hoy.getMonth() === fechaNac.getMonth() && hoy.getDate() === fechaNac.getDate()) {
                tortaGratis = true;
            }
        }

        // Si todo está bien, registrar usuario en Firebase
        if (valid) {
            try {
                submitButton.disabled = true;
                submitButton.innerHTML = '<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Registrando...';

                // Crear usuario en Firebase Auth
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                
                // Crear documento del usuario en Firestore
                await addUser({
                    uid: userCredential.user.uid,
                    name,
                    nacimiento,
                    edad,
                    email,
                    region,
                    comuna,
                    phone,
                    descuento,
                    tortaGratis,
                    createdAt: new Date()
                });

                // Mostrar mensaje de éxito
                const formAlert = document.getElementById('formAlert');
                formAlert.className = 'alert alert-success';
                formAlert.textContent = '¡Registro exitoso! Redirigiendo...';
                
                // Redireccionar después de 2 segundos
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);

            } catch (error) {
                console.error('Error en el registro:', error);
                const formAlert = document.getElementById('formAlert');
                formAlert.className = 'alert alert-danger';
                formAlert.textContent = 'Error en el registro: ' + (error.message || 'Por favor, intenta de nuevo');
                formAlert.classList.remove('d-none');
            } finally {
                submitButton.disabled = false;
                submitButton.textContent = 'Registrar';
            }
        }
    });
});