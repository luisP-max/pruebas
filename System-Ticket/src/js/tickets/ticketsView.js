// src/js/tickets/ticketsView.js
import { ticketService } from './ticketService.js';
import { checkAuth } from '../auth/authGuard.js';
import { storage } from '../utils/storage.js';

export async function initTicketsPage() {
    const user = checkAuth();
    if (!user) return;

    document.getElementById('user-info').textContent = 
        `${user.nombre || user.username} (${user.role})`;

    try {
        let tickets = [];

        if (user.role === 'admin') {
            tickets = await ticketService.getAll();
            document.getElementById('page-title').textContent = "Todos los Tickets";
        } else {
            tickets = await ticketService.getByUser(user.id, user.role);
            document.getElementById('page-title').textContent = "Mis Tickets";
        }

        renderTicketsTable(tickets, user);
    } catch (error) {
        console.error(error);
        alert("Error al cargar los tickets");
    }
}

function renderTicketsTable(tickets, user) {
    const container = document.getElementById('ticketsContainer');

    if (tickets.length === 0) {
        container.innerHTML = `
            <div class="no-tickets">
                <p>No hay tickets disponibles en este momento.</p>
            </div>`;
        return;
    }

    let html = `
        <table class="tickets-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Tipo</th>
                    <th>Estado</th>
                    <th>Cliente</th>
                    <th>Técnico</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    tickets.forEach(ticket => {
        html += `
            <tr>
                <td>${ticket.id}</td>
                <td>${ticket.nombre}</td>
                <td>${ticket.tipo}</td>
                <td>
                    <span class="status ${getStatusClass(ticket.estado)}">
                        ${ticket.estado || 'Pendiente'}
                    </span>
                </td>
                <td>${ticket.clienteNombre || 'N/A'}</td>
                <td>${ticket.tecnicoNombre || 'Sin asignar'}</td>
                <td class="actions">
                    ${generateActionButtons(ticket, user)}
                </td>
            </tr>
        `;
    });

    html += `</tbody></table>`;
    container.innerHTML = html;
}

function getStatusClass(estado) {
    if (!estado) return 'status-pending';
    if (estado === 'Solucionado') return 'status-success';
    if (estado === 'Asignado') return 'status-info';
    if (estado === 'En proceso') return 'status-warning';
    return 'status-pending';
}

function generateActionButtons(ticket, user) {
    let html = '';

    // Editar
    if (canEdit(ticket, user)) {
        html += `<button onclick="editTicket(${ticket.id})" class="btn btn-small btn-warning">Editar</button>`;
    }

    // Eliminar (solo admin)
    if (user.role === 'admin') {
        html += `<button onclick="deleteTicket(${ticket.id})" class="btn btn-small btn-danger">Eliminar</button>`;
    }

    // Cambiar Estado
    if (user.role === 'admin' || (user.role === 'tecnico' && ticket.tecnicoId == user.id)) {
        html += `<button onclick="changeStatus(${ticket.id})" class="btn btn-small btn-info">Estado</button>`;
    }

    return html || '<span class="text-muted">Sin acciones</span>';
}

function canEdit(ticket, user) {
    if (user.role === 'admin') return true;
    if (user.role === 'tecnico' && ticket.tecnicoId == user.id) return true;
    if (user.role === 'cliente') {
        return !ticket.tecnicoId || ticket.estado === 'Solucionado';
    }
    return false;
}

// Funciones globales para onclick
window.editTicket = (id) => {
    alert(`Editar ticket ${id} - (Próximamente modal o redirección)`);
};

window.deleteTicket = async (id) => {
    if (confirm('¿Eliminar este ticket?')) {
        try {
            await ticketService.delete(id);
            initTicketsPage();
        } catch (e) {
            alert('Error al eliminar');
        }
    }
};

window.changeStatus = async (id) => {
    const estado = prompt('Nuevo estado:\n1. En proceso\n2. Asignado\n3. Solucionado');
    if (!estado) return;

    let nuevoEstado = '';
    if (estado === '1') nuevoEstado = 'En proceso';
    else if (estado === '2') nuevoEstado = 'Asignado';
    else if (estado === '3') nuevoEstado = 'Solucionado';

    if (nuevoEstado) {
        try {
            await ticketService.update(id, { estado: nuevoEstado });
            initTicketsPage();
        } catch (e) {
            alert('Error al actualizar estado');
        }
    }
};

window.logout = () => {
    storage.removeUser();
    window.location.href = 'index.html';
};

window.goToCreateTicket = () => {
    window.location.href = 'create-ticket.html';
};

// Iniciar la página
document.addEventListener('DOMContentLoaded', initTicketsPage);