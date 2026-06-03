// src/js/router.js
import { checkAuth } from './auth/authGuard.js';

export function protectPage(allowedRoles = ['admin', 'tecnico', 'cliente']) {
    const user = checkAuth();
    if (!user) return false;

    if (!allowedRoles.includes(user.role)) {
        alert("Acceso denegado: No tienes permisos suficientes.");
        window.location.href = 'tickets.html';
        return false;
    }
    return true;
}

// Ejemplo de uso en otras páginas:
// protectPage(['admin']); // Solo admin