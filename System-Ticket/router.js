// src/js/router.js
import { renderLogin } from './login.js';
import { renderRegister } from './register.js';
import { renderDashboard } from './dashboard.js';

export function router() {
    const currentPath = window.location.pathname;

    if (currentPath === '/' || currentPath === '/index.html') {
        renderLogin();
    } 
    else if (currentPath === '/register.html') {
        renderRegister();
    } 
    else if (currentPath === '/ticket.html') {
        renderDashboard();
    } 
    else {
        document.getElementById('app').innerHTML = `
            <div class="error-message">
                <h2>404 - Página no encontrada</h2>
                <p>La ruta solicitada no existe.</p>
            </div>
        `;
    }
}