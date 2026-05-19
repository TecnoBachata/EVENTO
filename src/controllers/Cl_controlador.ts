import Cl_mEvento from "../models/Cl_mEvento.js";
import Cl_mRegular from "../models/Cl_mRegular.js";
import Cl_mVIP from "../models/Cl_mVIP.js";
import Cl_vEvento from "../views/Cl_vEvento.js";
import Cl_vAsistente from "../views/Cl_vAsistente.js";

const mEvento = new Cl_mEvento();
const vEvento = new Cl_vEvento();
const vAsistente = new Cl_vAsistente();

document.getElementById("v_btnProcesar")?.addEventListener("click", () => {
    let n;
    if (vAsistente.tipo === "1") {
        n = new Cl_mRegular(vAsistente.nombre, vAsistente.apellido, vAsistente.cedula, vAsistente.sexo, vAsistente.fecha, vAsistente.estudiante);
    } else {
        n = new Cl_mVIP(vAsistente.nombre, vAsistente.apellido, vAsistente.cedula, vAsistente.sexo, vAsistente.fecha);
    }
    mEvento.procesarAsistente(n);
    vEvento.reportar(n, mEvento);
});