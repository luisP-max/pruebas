// src/js/tickets/createTicket.js
import { ticketService } from './ticketService.js';
import { authService } from '../auth/authService.js';
import { checkAuth } from '../auth/authGuard.js';
import { storage } from '../utils/storage.js';

const user = checkAuth();
if (!user) window.location.href = 'index.html';

document.getElementById('user-info').textContent = 
    `${user.nombre || user.username} (${user.role})`;

// Mostrar campo de técnico solo si es Admin
if (user.role === 'admin') {
    document.getElementById('tecnicoGroup').classList.remove('hidden');
    loadTechnicians();
}

async function loadTechnicians() {
    try {
        const technicians = await authService.getTechnicians();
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

document.getElementById('ticketForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const tipo = document.getElementById('tipo').value;
    const descripcion = document.getElementById('descripcion').value;
    const tecnicoId = document.getElementById('tecnicoId') ? 
                      document.getElementById('tecnicoId').value : null;

    let ticketData = {
        nombre,
        tipo,
        descripcion,
        clienteId: user.id,
        clienteNombre: user.nombre || user.username,
        estado: 'Pendiente',
        fechaCreacion: new Date().toISOString()
    };

    // Reglas según rol
    if (user.role === 'tecnico') {
        ticketData.tecnicoId = user.id;
        ticketData.tecnicoNombre = user.nombre || user.username;
        ticketData.estado = 'Asignado';
    } 
    else if (user.role === 'admin' && tecnicoId) {
        ticketData.tecnicoId = tecnicoId;
        // Buscar nombre del técnico seleccionado
        const techs = await authService.getTechnicians();
        const tech = techs.find(t => t.id == tecnicoId);
        if (tech) ticketData.tecnicoNombre = tech.nombre || tech.username;
        ticketData.estado = 'Asignado';
    }
    // Cliente: no asigna técnico (queda pendiente)

    try {
        await ticketService.create(ticketData);
        alert("Ticket creado exitosamente");
        window.location.href = 'tickets.html';
    } catch (error) {
        alert("Error al crear el ticket: " + error.message);
    }
});

window.logout = () => {
    storage.removeUser();
    window.location.href = 'index.html';
};