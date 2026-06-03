// src/js/auth/authService.js
export const authService = {
    login: async (username, password) => {
        try {
            const response = await axios.get('http://localhost:3001/auth-db');
            const users = response.data;
            const user = users.find(u => u.username === username && u.password === password);
            return user || null;
        } catch (error) {
            console.error('Error en login:', error);
            throw new Error('Error de conexión con el servidor de autenticación');
        }
    },

    register: async (userData) => {
        try {
            const response = await axios.post('http://localhost:3001/auth-db', userData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Error al registrar usuario');
        }
    },

    getTechnicians: async () => {
        try {
            const response = await axios.get('http://localhost:3001/auth-db');
            return response.data.filter(u => u.role === 'tech' || u.role === 'tecnico');
        } catch (error) {
            console.error('Error obteniendo técnicos:', error);
            return [];
        }
    }
};