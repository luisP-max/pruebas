// src/js/register.js
import { storage } from './utils/storage.js';
import { authService } from './auth/authService.js';

export function renderRegister() {
    const form = document.getElementById('registerForm');
    const errorDiv = document.getElementById('errorMessage');

    if (!form) {
        document.getElementById('app').innerHTML = `
            <div class="login-container">
                <div class="login-card">
                    <form id="registerForm">
                        <div class="form-group">
                            <label class="form-label">Nombre de Usuario</label>
                            <input type="text" id="username" required class="form-input">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Contraseña</label>
                            <input type="password" id="password" required class="form-input">
                        </div>
                        <button type="submit" class="btn btn-primary w-full">Registrarse</button>
                    </form>
                </div>
            </div>
        `;
        form = document.getElementById('registerForm');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorDiv.classList.add('hidden');

        const username = document.getElementById('username').value.trim();
        const password = document.getElementId('password').value;

        try {
            const user = await authService.register({ username, password });

            if (!user) throw new Error('Error al registrar');

            storage.saveUser(user);
            storage.startInactivityTimer();

            // Redirigir al login (SPA)
            window.location.href = 'index.html';

        } catch (error) {
            errorDiv.textContent = error.message || 'Error al registrar usuario';
            errorDiv.classList.remove('hidden');
        }
    });
}