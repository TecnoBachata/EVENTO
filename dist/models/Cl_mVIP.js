import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mVIP extends Cl_mPersona {
    constructor(n, a, c, s, f) {
        super(n, a, c, s, f);
    }
    montoPagar() {
        return this.sexo === "F" ? 25 : 30;
    }
}
