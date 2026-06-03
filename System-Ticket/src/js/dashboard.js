import { renderCreateTicketForm } from './tickets.js';
import { renderLogin } from './auth.js';
import { appContainer } from '../main.js';

// Configuration of the API endpoints
const ticketsApi = 'http://localhost:3002/tickets';

export async function renderDashboard() {
  // 1. Get the current user session from localStorage
  const user = JSON.parse(localStorage.getItem('currentUser'));

  // If there is no user logged in, send them back to Login screen
  if (!user) {
    renderLogin();
    return;
  }

  // 2. Paint the main interface structure (Navbar + Workspace)
  appContainer.innerHTML = `
        <div style="background: #1e293b; color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center;">
            <h3>Ticket Dashboard</h3>
            <div>
                <span style="margin-right: 15px;">Welcome, <strong>${user.username}</strong> (${user.role.toUpperCase()})</span>
                <button id="btn-logout" style="background: #ef4444; color: white; border: none; padding: 5px 10px; cursor: pointer;">Logout</button>
            </div>
        </div>

        <div style="padding: 20px; max-width: 1200px; margin: 0 auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2>Workspace</h2>
                ${user.role === 'tecnico' ? '<button id="btn-go-create" style="background: #2563eb; color: white; padding: 10px; border: none; cursor: pointer;">+ Create Ticket</button>' : ''}
            </div>

            <div id="tickets-container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">
                <p>Loading tickets...</p>
            </div>
        </div>
    `;

  // 3. Event Listener for the Logout button
  document.getElementById('btn-logout').addEventListener('click', () => {
    localStorage.removeItem('currentUser'); // Clear session
    renderLogin(); // Redirect to login
  });

  // 4. Event Listener for the Create Button (only if it exists in the DOM)
  const createBtn = document.getElementById('btn-go-create');
  if (createBtn) {
    createBtn.addEventListener('click', () => {
      renderCreateTicketForm();
    });
  }

  // 5. Fetch and render the tickets based on user role
  await fetchAndRenderTickets(user);
}

// Helper function to fetch data from port 3002 and apply filters
async function fetchAndRenderTickets(user) {
  const container = document.getElementById('tickets-container');

  try {
    // Axios request to the tickets database (Port 3002)
    const response = await axios.get(ticketsApi);
    let tickets = response.data;

    // ROLE FILTER LOGIC: If user is technician, filter to show only their assigned tickets
    if (user.role === 'tecnico') {
      tickets = tickets.filter((ticket) => ticket.assignedTo === user.username);
    }

    // Check if there are no tickets to display
    if (tickets.length === 0) {
      container.innerHTML = '<p>No tickets found for your account.</p>';
      return;
    }

    // Clean the container before painting
    container.innerHTML = '';

    // Loop through each ticket and build its HTML structure
    tickets.forEach((ticket) => {
      container.innerHTML += `
                <div style="background: white; border: 1px solid #ccc; padding: 15px; border-radius: 5px; box-shadow: 2px 2px 5px rgba(0,0,0,0.05);">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span style="background: #e2e8f0; padding: 2px 6px; font-size: 12px; font-weight: bold; text-transform: uppercase;">${ticket.type}</span>
                        <span style="color: green; font-weight: bold; font-size: 12px; text-transform: uppercase;">${ticket.status}</span>
                    </div>
                    <h4 style="margin: 5px 0;">${ticket.title}</h4>
                    <p style="color: #64748b; font-size: 14px; margin-bottom: 15px;">${ticket.description}</p>
                    <div style="font-size: 12px; color: #475569; border-top: 1px dashed #cbd5e1; padding-top: 10px;">
                        <strong>Assigned to:</strong> ${ticket.assignedTo ? ticket.assignedTo : 'Unassigned'}
                    </div>
                </div>
            `;
    });
  } catch (error) {
    console.error('Error fetching tickets:', error);
    container.innerHTML =
      '<p style="color: red;">Error connecting to port 3002. Make sure the tickets JSON server is running.</p>';
  }
}
