const ui = {
    updateMetrics(pacientes) {
        const stats = {
            total: pacientes.length,
            bajo: pacientes.filter(p => p.riesgo === 'Bajo').length,
            medio: pacientes.filter(p => p.riesgo === 'Medio').length,
            alto: pacientes.filter(p => p.riesgo === 'Alto').length
        };

        if (document.getElementById('stat-total')) {
            document.getElementById('stat-total').innerText = stats.total;
            document.getElementById('stat-bajo').innerText = stats.bajo;
            document.getElementById('stat-medio').innerText = stats.medio;
            document.getElementById('stat-alto').innerText = stats.alto;
        }
        return stats;
    },

    renderGrafico(stats) {
        const ctx = document.getElementById('graficoRiesgos');
        if (!ctx) return;
        if (window.miGraficoIA) window.miGraficoIA.destroy();

        window.miGraficoIA = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Bajo', 'Medio', 'Alto'],
                datasets: [{
                    data: [stats.bajo, stats.medio, stats.alto],
                    backgroundColor: ['#05cd99', '#ffa800', '#ee5d50'],
                    hoverOffset: 10,
                    borderWidth: 0
                }]
            },
            options: {
                cutout: '70%',
                plugins: {
                    legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } }
                }
            }
        });
    },

    renderRecientes(pacientes) {
        const lista = document.getElementById('lista-recientes');
        if (!lista) return;

        const recientes = [...pacientes].reverse().slice(0, 5);

        if (recientes.length === 0) {
            lista.innerHTML = '<tr><td style="color:#94a3b8; padding:20px;">No hay registros</td></tr>';
            return;
        }

        lista.innerHTML = recientes.map(p => `
            <tr style="border-bottom: 1px solid #f1f5f9;">
                <td style="padding: 12px 0; display: flex; align-items: center; gap: 12px;">
                    <img src="${p.url_foto || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}" 
                         style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;">
                    <div>
                        <div style="font-weight: 600; color: #1e293b;">${p.nombre}</div>
                        <div style="font-size: 11px; color: #64748b;">${p.edad} años • IMC: ${p.imc}</div>
                    </div>
                </td>
                <td style="text-align: right; padding: 12px 0;">
                    <span class="badge ${p.riesgo.toLowerCase()}">${p.riesgo}</span>
                </td>
            </tr>
        `).join('');
    },

    renderTablaCompleta(pacientes) {
        const tabla = document.getElementById('tabla-completa');
        if (!tabla) return;

        if (pacientes.length === 0) {
            tabla.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:40px; color:#94a3b8;">No hay pacientes registrados aún.</td></tr>';
            return;
        }

        tabla.innerHTML = pacientes.map(p => `
            <tr>
                <td>
                    <img src="${p.url_foto || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}" 
                         style="width: 35px; height: 35px; border-radius: 50%; object-fit: cover; border: 1px solid #e2e8f0;">
                </td>
                <td><span class="patient-name">${p.nombre}</span></td>
                <td>${p.edad} años</td>
                <td>${p.imc} <span style="color:#94a3b8; font-size:11px;">kg/m²</span></td>
                <td>${p.presion} <span style="color:#94a3b8; font-size:11px;">mmHg</span></td>
                <td><span class="badge ${p.riesgo.toLowerCase()}">${p.riesgo}</span></td>
            </tr>
        `).join('');
    }
};