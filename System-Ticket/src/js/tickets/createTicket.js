// src/js/tickets/createTicket.js
import { ticketService } from './ticketService.js';
import { checkAuth } from '../auth/authGuard.js';

const user = checkAuth();
if (!user) {
    window.location.href = 'index.html';
    throw new Error('No autorizado');
}

document.getElementById('user-info').textContent = 
    `${user.nombre || user.username} (${user.role})`;

// Mostrar campo técnico solo si es Admin
if (user.role === 'admin') {
    document.getElementById('tecnicoGroup').classList.remove('hidden');
    loadTechnicians();
}

async function loadTechnicians() {
    try {
        const technicians = await authService.getTechnicians(); // Auth service ahora existe
        const select = document.getElementById('tecnicoId');
        technicians.forEach(tech => {
            const option = document.createElement('option');
            option.value = tech.id;
            option.textContent = tech.nombre || tech.username;
            select.appendChild(option);
        });
    } catch (e) {
        console.error("Error cargando técnicos");
    }
}

// ... (el resto del archivo se mantiene igual que antes, solo cambié la parte de redirect a window.location.href = 'tickets.html')

document.getElementById('ticketForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    // ... (el código de creación se mantiene igual)
});