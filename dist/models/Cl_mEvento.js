export default class Cl_mEvento {
    constructor() {
        this.acMonto = 0;
        this.cntTotal = 0;
        this.cntReg = 0;
        this.cntVip = 0;
    }
    procesarAsistente(a) {
        this.cntTotal++;
        this.acMonto += a.montoPagar();
        if (a.montoPagar() <= 10)
            this.cntReg++;
        else
            this.cntVip++;
    }
    get total() { return this.acMonto; }
    get pReg() { return this.cntTotal > 0 ? (this.cntReg / this.cntTotal) * 100 : 0; }
    get pVip() { return this.cntTotal > 0 ? (this.cntVip / this.cntTotal) * 100 : 0; }
}
