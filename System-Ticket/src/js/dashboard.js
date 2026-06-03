// src/js/dashboard.js
import { storage } from './utils/storage.js';
import { router } from '../router.js';

export function renderDashboard() {
    const currentUser = storage.getUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Mostrar el dashboard según el rol
    let html = `
        <div class="container mx-auto px-6 py-8">
            <div class="flex justify-between items-center mb-8">
                <h1 class="text-3xl font-bold">Dashboard - ${currentUser.role === 'admin' ? 'Administrador' : 'Técnico'}</h1>
                <div class="flex items-center gap-4">
                    <button onclick="logout()" class="btn btn-danger">Cerrar Sesión</button>
                </div>
            </div>
            <div id="dashboard-content"></div>
        </div>
    `;

    document.getElementById('app').innerHTML = html;

    // Cargar contenido según rol
    if (currentUser.role === 'admin') {
        import('./dashboardAdmin.js').then(({ renderAdminDashboard }) => renderAdminDashboard());
    } else {
        import('./dashboardTech.js').then(({ renderTechDashboard }) => renderTechDashboard());
    }
}