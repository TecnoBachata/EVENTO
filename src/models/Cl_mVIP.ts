import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mVIP extends Cl_mPersona {
    constructor(n: string, a: string, c: string, s: string, f: string) {
        super(n, a, c, s, f);
    }

    montoPagar(): number {
        return this.sexo === "F" ? 25 : 30;
    }
}