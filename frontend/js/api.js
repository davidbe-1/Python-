const API_URL = "http://127.0.0.1:8000";

const api = {
    async fetchPacientes() {
        const res = await fetch(`${API_URL}/pacientes`);
        return await res.json();
    },
    async enviarEvaluacion(data) {
        const res = await fetch(`${API_URL}/evaluar`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(data)
        });
        return await res.json();
    }
};