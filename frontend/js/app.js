const app = {
    async navegar(vista) {
        const container = document.getElementById('main-view');
        
        try {
            const res = await fetch(`./${vista}.html`);
            if (!res.ok) throw new Error("No se pudo cargar la vista");
            container.innerHTML = await res.text();

            this.actualizarEstadoSidebar(vista);

            setTimeout(async () => {
                const datos = await api.fetchPacientes();
                
                if (vista === 'dashboard') {
                    const stats = ui.updateMetrics(datos);
                    ui.renderGrafico(stats);
                    ui.renderRecientes(datos);
                }
                
                if (vista === 'listado') {
                    ui.renderTablaCompleta(datos);
                }

                // Lógica de previsualización de imagen en tiempo real
                if (vista === 'evaluar') {
                    const inputFoto = document.getElementById('url_foto');
                    const imgPreview = document.getElementById('preview-foto');
                    
                    inputFoto?.addEventListener('input', (e) => {
                        const url = e.target.value.trim();
                        imgPreview.src = url ? url : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
                    });
                }
            }, 100);

        } catch (error) {
            console.error("Error en la navegación:", error);
            container.innerHTML = "<h2>Error al cargar la página.</h2>";
        }
    },

    actualizarEstadoSidebar(vista) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('onclick').includes(vista)) {
                link.classList.add('active');
            }
        });
    },

    async ejecutarIA() {
        const payload = {
            nombre: document.getElementById('nombre').value,
            url_foto: document.getElementById('url_foto').value, 
            edad: parseInt(document.getElementById('edad').value),
            peso: parseFloat(document.getElementById('peso').value),
            altura: parseFloat(document.getElementById('altura').value),
            presion: parseInt(document.getElementById('presion').value)
        };

        if (!payload.nombre || isNaN(payload.edad)) {
            alert("Por favor, completa todos los campos obligatorios.");
            return;
        }

        try {
            await api.enviarEvaluacion(payload);
            this.navegar('dashboard');
        } catch (error) {
            alert("Error al conectar con el servidor de IA.");
        }
    }
};

window.onload = async () => {
    const sideRes = await fetch('../components/sidebar.html');
    const sideHtml = await sideRes.text();
    document.getElementById('sidebar-container').innerHTML = sideHtml;
    app.navegar('dashboard');
};