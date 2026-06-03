import { storage } from '../utils/storage.js';

export function checkAuth() {
    const user = storage.getUser();
    if (!user) {
        window.location.href = 'index.html';
        return null;
    }
    return user;
}

export function protectRoute(allowedRoles) {
    const user = checkAuth();
    if (!user || !allowedRoles.includes(user.role)) {
        alert("Acceso denegado");
        window.location.href = 'tickets.html';
        return false;
    }
    return user;
}