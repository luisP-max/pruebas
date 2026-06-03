// src/js/login.js
import { authService } from './auth/authService.js';
import { storage } from './utils/storage.js';

const form = document.getElementById('loginForm');

form.addEventListener('submit', async (e) => {
    e.preventDefault();   // ← Esto es muy importante

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorDiv = document.getElementById('errorMessage');

    if (errorDiv) errorDiv.classList.add('hidden');

    try {
        const user = await authService.login(username, password);
        
        storage.saveUser(user);
        storage.startInactivityTimer();

        // Redirección
        window.location.href = 'ticket.html';

    } catch (error) {
        if (errorDiv) {
            errorDiv.textContent = error.message || "Usuario o contraseña incorrectos";
            errorDiv.classList.remove('hidden');
        } else {
            alert(error.message || "Usuario o contraseña incorrectos");
        }
    }
});