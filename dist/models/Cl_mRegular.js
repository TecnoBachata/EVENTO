import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mRegular extends Cl_mPersona {
    constructor(n, a, c, s, f, est) {
        super(n, a, c, s, f);
        this._estudiante = est;
    }
    montoPagar() {
        return (this._estudiante && this.edad < 18) ? 5 : 10;
    }
}
