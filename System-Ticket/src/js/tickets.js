import { renderDashboard } from './dashboard.js';
import { appContainer } from '../main.js';

// Exact endpoint for the tickets json-server on port 3002
const ticketsApi = 'http://localhost:3002/';

export function renderCreateTicketForm() {
  // Get the logged-in user session to know who is creating the ticket
  const user = JSON.parse(localStorage.getItem('currentUser'));

  // Security check: if there is no session, redirect to Login
  if (!user) {
    alert('Session expired. Please log in again.');
    window.location.reload();
    return;
  }

  // 1. Render the form structure inside the application container
  appContainer.innerHTML = `
        <div style="padding: 40px; max-width: 500px; margin: 50px auto; background: white; border: 1px solid #ccc; border-radius: 8px;">
            <h2 style="margin-top: 0;">Create New Ticket</h2>
            <p style="color: #64748b; margin-bottom: 20px;">Fill out the form to report a new technical issue.</p>
            
            <form id="ticket-form">
                <div style="margin-bottom: 15px;">
                    <label style="display:block; font-weight: bold; margin-bottom: 5px;">Ticket Title</label>
                    <input type="text" id="ticket-title" required placeholder="Example: Database connection failure" style="width:100%; padding:8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
                </div>
                
                <div style="margin-bottom: 15px;">
                    <label style="display:block; font-weight: bold; margin-bottom: 5px;">Type of Issue</label>
                    <select id="ticket-type" style="width:100%; padding:8px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box;">
                        <option value="error">Error / Bug</option>
                        <option value="hardware">Hardware Failure</option>
                        <option value="software">Software Update</option>
                        <option value="access">Access / Permissions</option>
                    </select>
                </div>

                <div style="margin-bottom: 20px;">
                    <label style="display:block; font-weight: bold; margin-bottom: 5px;">Description</label>
                    <textarea id="ticket-description" required placeholder="Describe the problem in detail so technical support can review it..." style="width:100%; padding:8px; border: 1px solid #ccc; border-radius: 4px; height: 120px; box-sizing: border-box; resize: vertical;"></textarea>
                </div>
                
                <div style="display: flex; gap: 10px;">
                    <button type="submit" style="flex: 1; padding:12px; background:blue; color:white; border:none; border-radius: 4px; cursor:pointer; font-weight: bold;">
                        Save Ticket
                    </button>
                    <button type="button" id="btn-cancel-ticket" style="flex: 1; padding:12px; background:#e2e8f0; color:#1e293b; border:none; border-radius: 4px; cursor:pointer; font-weight: bold;">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    `;

  // 2. Event listener for the Cancel button (Returns to Dashboard without saving)
  document.getElementById('btn-cancel-ticket').addEventListener('click', () => {
    renderDashboard();
  });

  // 3. Event listener to process the form (Axios POST request)
  document
    .getElementById('ticket-form')
    .addEventListener('submit', async (e) => {
      e.preventDefault(); // Prevent the page from reloading completely

      // Get clean data from inputs
      const titleValue = document.getElementById('ticket-title').value.trim();
      const typeValue = document.getElementById('ticket-type').value;
      const descriptionValue = document
        .getElementById('ticket-description')
        .value.trim();

      // Create the ticket object matching the structure expected by json-server
      const newTicket = {
        id: String(Date.now()), // Generate a unique ID based on milliseconds
        title: titleValue,
        description: descriptionValue,
        type: typeValue,
        assignedTo: user.username, // Automatically assigned to the technician who creates it
        status: 'open', // Default status set to open
      };

      try {
        // Send data to the tickets database via Axios
        await axios.post(ticketsApi, newTicket);

        alert('Ticket created successfully!');

        // Redirect to Dashboard to refresh the list and view the new ticket
        renderDashboard();
      } catch (error) {
        console.error('Error saving the ticket directly to port 3002:', error);
        alert(
          'Connection error with port 3002. Please ensure the data-db json-server is active.',
        );
      }
    });
}
