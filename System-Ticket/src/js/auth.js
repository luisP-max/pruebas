import { renderDashboard } from './dashboard.js';
import { appContainer } from '../main.js';

// Configuration of the Auth API endpoint
const authApi = 'http://localhost:3001/auth-db';

export function renderLogin() {
  // 1. Render the Sign In form structure
  appContainer.innerHTML = `
        <div style="padding: 40px; max-width: 400px; margin: 100px auto; background: white; border: 1px solid #ccc; border-radius: 8px;">
            <h2 style="margin-top:0;">Sign In</h2>
            <p style="color: #64748b;">Ticket Management System</p>
            
            <form id="login-form">
                <div style="margin-bottom: 15px;">
                    <label style="display:block; margin-bottom:5px; font-weight:bold;">Username</label>
                    <input type="text" id="username" required placeholder="Enter username" style="width:100%; padding:8px; box-sizing:border-box; border:1px solid #ccc; border-radius:4px;">
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="display:block; margin-bottom:5px; font-weight:bold;">Password</label>
                    <input type="password" id="password" required placeholder="Enter password" style="width:100%; padding:8px; box-sizing:border-box; border:1px solid #ccc; border-radius:4px;">
                </div>
                
                <button type="submit" style="width:100%; padding:10px; background:blue; color:white; border:none; border-radius:4px; font-weight:bold; cursor:pointer;">
                    Login
                </button>
            </form>
        </div>
    `;

  // 2. Event listener for the Login form submission
  document
    .getElementById('login-form')
    .addEventListener('submit', async (e) => {
      e.preventDefault(); // Prevent page reload

      const usernameInput = document.getElementById('username').value.trim();
      const passwordInput = document.getElementById('password').value.trim();

      try {
        // Axios request to get users from the auth JSON server
        const response = await axios.get(authApi);
        const users = response.data;

        // Check if the user exists and credentials match correctly
        const validUser = users.find(
          (u) => u.username === usernameInput && u.password === passwordInput,
        );

        if (validUser) {
          // Store user session data in localStorage
          localStorage.setItem('currentUser', JSON.stringify(validUser));
          // Jump to the Dashboard screen
          renderDashboard();
        } else {
          alert('Incorrect username or password');
        }
      } catch (error) {
        console.error('Error connecting to the users server:', error);
        alert(
          'Connection error with port 3001. Make sure the JSON server auth is enabled.',
        );
      }
    });
}
