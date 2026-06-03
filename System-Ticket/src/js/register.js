// src/js/register.js
import { authService } from './auth/authService.js';

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const errorDiv = document.getElementById('errorMessage');

    errorDiv.classList.add('hidden');

    // Validaciones
    if (password !== confirmPassword) {
        errorDiv.textContent = "Las contraseñas no coinciden";
        errorDiv.classList.remove('hidden');
        return;
    }

    if (password.length < 4) {
        errorDiv.textContent = "La contraseña debe tener al menos 4 caracteres";
        errorDiv.classList.remove('hidden');
        return;
    }

    try {
        const userData = {
            nombre,
            username,
            password,
            role: "cliente"   // Siempre se registra como cliente
        };

        await authService.register(userData);

        alert("¡Registro exitoso! Ahora puedes iniciar sesión.");
        window.location.href = 'index.html';

    } catch (error) {
        errorDiv.textContent = error.message || "Error al registrar usuario";
        errorDiv.classList.remove('hidden');
    }
});