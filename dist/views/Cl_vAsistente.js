export default class Cl_vAsistente {
    get nombre() { return document.getElementById("v_nombre").value; }
    get apellido() { return document.getElementById("v_apellido").value; }
    get cedula() { return document.getElementById("v_cedula").value; }
    get sexo() { return document.getElementById("v_sexo").value; }
    get fecha() { return document.getElementById("v_fecha").value; }
    get tipo() { return document.getElementById("v_tipo").value; }
    get estudiante() { return document.getElementById("v_estudiante").checked; }
}
