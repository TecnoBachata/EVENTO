export interface I_vEvento {
  reportar(
    a: {
      cedula: string;
      nombre: string;
      apellido: string;
      edad: number;
      montoPagar(): number;
    },
    evento: {
      total: number;
      pReg: number;
      pVip: number;
    }
  ): void;
}