import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mRegular extends Cl_mPersona {
    private _estudiante: boolean;

    constructor(n: string, a: string, c: string, s: string, f: string, est: boolean) {
        super(n, a, c, s, f);
        this._estudiante = est;
    }

    montoPagar(): number {
        return (this._estudiante && this.edad < 18) ? 5 : 10;
    }
}