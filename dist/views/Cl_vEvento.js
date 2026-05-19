export default class Cl_vEvento {
    constructor() {
        this.tabla = document.getElementById("v_tabla");
        this.reporte = document.getElementById("v_reporte");
    }
    reportar(a, evento) {
        this.tabla.innerHTML += `
            <tr>
                <td>${a.cedula}</td>
                <td>${a.nombre} ${a.apellido}</td>
                <td>${a.edad}</td>
                <td>$${a.montoPagar()}</td>
            </tr>`;
        this.reporte.innerHTML = `
            <p><strong>Total:</strong> $${evento.total}</p>
            <p><strong>% Regular:</strong> ${evento.pReg.toFixed(2)}%</p>
            <p><strong>% VIP:</strong> ${evento.pVip.toFixed(2)}%</p>`;
    }
}
