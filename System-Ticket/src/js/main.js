// src/js/main.js
import { storage } from './utils/storage.js';

// Función global de logout (usada en varios archivos)
window.logout = () => {
    storage.removeUser();
    window.location.href = 'index.html';
};

// Función para verificar si hay sesión activa en páginas protegidas
export function initApp() {
    const currentUser = storage.getUser();
    if (currentUser) {
        storage.startInactivityTimer();
    }
}

// Iniciar cuando se carga cualquier página
document.addEventListener('DOMContentLoaded', initApp);