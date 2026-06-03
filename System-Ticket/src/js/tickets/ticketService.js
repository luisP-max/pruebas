const API_URL = 'http://localhost:3002';

export const ticketService = {
    async getAll() {
        const res = await axios.get(`${API_URL}/tickets`);
        return res.data;
    },

    async getByUser(userId, role) {
        const tickets = await this.getAll();
        if (role === 'admin') return tickets;

        return tickets.filter(t => 
            (role === 'tecnico' && t.tecnicoId == userId) ||
            (role === 'cliente' && t.clienteId == userId)
        );
    },

    async create(ticket) {
        const res = await axios.post(`${API_URL}/tickets`, ticket);
        return res.data;
    },

    async update(id, data) {
        const res = await axios.patch(`${API_URL}/tickets/${id}`, data);
        return res.data;
    },

    async delete(id) {
        await axios.delete(`${API_URL}/tickets/${id}`);
    }
};