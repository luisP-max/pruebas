// src/js/auth/authService.js
const AUTH_URL = 'http://localhost:3001';   // Puerto del json-server de autenticación

export const authService = {

    // Login
    async login(username, password) {
        try {
            const response = await axios.get(`${AUTH_URL}/users?username=${username}&password=${password}`);
            const users = response.data;

            if (users.length === 0) {
                throw new Error("Usuario o contraseña incorrectos");
            }

            const user = users[0];
            return {
                id: user.id,
                username: user.username,
                role: user.role,
                nombre: user.nombre || user.username
            };
        } catch (error) {
            console.error(error);
            throw new Error("Error en el login");
        }
    },

    // Registro de cliente (nuevo usuario)
    async register(userData) {
        try {
            const newUser = {
                ...userData,
                role: "cliente"
            };
            const response = await axios.post(`${AUTH_URL}/users`, newUser);
            return response.data;
        } catch (error) {
            console.error(error);
            throw new Error("Error al registrar usuario");
        }
    },

    // Obtener todos los técnicos (para el Admin)
    async getTechnicians() {
        try {
            const response = await axios.get(`${AUTH_URL}/users?role=tecnico`);
            return response.data;
        } catch (error) {
            console.error(error);
            return [];
        }
    }
};