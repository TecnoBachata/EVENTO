import { I_vEvento } from "../interfaces/I_vEvento";

export default class Cl_vEvento implements I_vEvento {
    private tabla = document.getElementById("v_tabla")!;
    private reporte = document.getElementById("v_reporte")!;

    reportar(a: any, evento: any) {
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