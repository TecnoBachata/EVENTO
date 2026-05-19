import {I_vAsistente} from "../interfaces/I_vAsistente";

export default class Cl_vAsistente implements I_vAsistente {    
    get nombre() { return (document.getElementById("v_nombre") as HTMLInputElement).value; }
    get apellido() { return (document.getElementById("v_apellido") as HTMLInputElement).value; }
    get cedula() { return (document.getElementById("v_cedula") as HTMLInputElement).value; }
    get sexo() { return (document.getElementById("v_sexo") as HTMLSelectElement).value; }
    get fecha() { return (document.getElementById("v_fecha") as HTMLInputElement).value; }
    get tipo() { return (document.getElementById("v_tipo") as HTMLSelectElement).value; }
    get estudiante() { return (document.getElementById("v_estudiante") as HTMLInputElement).checked; }
}