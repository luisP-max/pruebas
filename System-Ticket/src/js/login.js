// src/js/login.js
import { storage } from './utils/storage.js';
import { authService } from './auth/authService.js';
import { router } from '../router.js';

export function renderLogin() {
    const form = document.getElementById('loginForm');
    const errorDiv = document.getElementById('errorMessage');
    const appContainer = document.getElementById('app');

    if (!form) {
        appContainer.innerHTML = `
            <div class="login-container">
                <div class="login-card">
                    <form id="loginForm">
                        <div class="form-group">
                            <label class="form-label">Usuario</label>
                            <input type="text" id="username" required class="form-input">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Contraseña</label>
                            <input type="password" id="password" required class="form-input">
                        </div>
                        <button type="submit" class="btn btn-primary w-full">Iniciar Sesión</button>
                    </form>
                </div>
            </div>
        `;
        form = document.getElementById('loginForm');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorDiv.classList.add('hidden');

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        try {
            const user = await authService.login(username, password);

            if (!user) throw new Error('Credenciales inválidas');

            storage.saveUser(user);
            storage.startInactivityTimer();

            // Redirigir al dashboard (SPA - SIN RECARGAR)
            window.location.href = 'ticket.html';
            // renderDashboard();

        } catch (error) {
            console.error(error);
            errorDiv.textContent = error.message || 'Usuario o contraseña incorrectos';
            errorDiv.classList.remove('hidden');
        }
    });
}