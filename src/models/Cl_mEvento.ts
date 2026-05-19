export default class Cl_mEvento {
    private acMonto: number = 0;
    private cntTotal: number = 0;
    private cntReg: number = 0;
    private cntVip: number = 0;

    procesarAsistente(a: any) {
        this.cntTotal++;
        this.acMonto += a.montoPagar();
        if (a.montoPagar() <= 10) this.cntReg++;
        else this.cntVip++;
    }

    get total() { return this.acMonto; }
    get pReg() { return this.cntTotal > 0 ? (this.cntReg / this.cntTotal) * 100 : 0; }
    get pVip() { return this.cntTotal > 0 ? (this.cntVip / this.cntTotal) * 100 : 0; }
}