// src/js/tickets/editTicket.js
import { ticketService } from './ticketService.js';
import { checkAuth } from '../auth/authGuard.js';

const user = checkAuth();
if (!user) {
    window.location.href = 'index.html';
    throw new Error('No autorizado');
}

document.getElementById('user-info').textContent = 
    `${user.nombre || user.username} (${user.role})`;

document.getElementById('ticketForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = new URLSearchParams(window.location.search).get('id');
    const nombre = document.getElementById('nombre').value;
    const tipo = document.getElementById('tipo').value;
    const descripcion = document.getElementById('descripcion').value;

    const ticketData = {
        nombre,
        tipo,
        descripcion,
        clienteId: user.id,
        clienteNombre: user.nombre || user.username,
        estado: document.getElementById('estado').value || 'Pendiente'
    };

    // Solo admin puede cambiar técnico
    if (user.role === 'admin') {
        const tecnicoId = document.getElementById('tecnicoId').value;
        if (tecnicoId) {
            ticketData.tecnicoId = tecnicoId;
        }
    }

    try {
        await ticketService.update(id, ticketData);
        alert("Ticket actualizado correctamente");
        window.location.href = 'tickets.html';
    } catch (error) {
        alert("Error al actualizar ticket: " + error.message);
    }
});