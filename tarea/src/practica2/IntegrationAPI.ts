interface ServiciosPagos {
   pagar():void 
}
class APIPagosExterna {
  monto: number;
  moneda: string;
  referencia: string;

  constructor(monto: number, moneda: string, referencia: string) {
    this.monto = monto;
    this.moneda = moneda;
    this.referencia = referencia;
  }
  realizarPago(monto: number, moneda: string, referencia: string): void {
    console.log(
      `Pago de ${monto} con moneda ${moneda}. Referencia ${referencia}`
    );
  }
}

export class AdaptadorPagos implements ServiciosPagos {
  private adapter: APIPagosExterna;

  constructor(adapter: APIPagosExterna) {
    this.adapter = adapter;
  }
  pagar(): void {
    this.adapter.realizarPago;
  }
}

const api = new APIPagosExterna(100, "dolares", "23/02/2303");

const adapter = new AdaptadorPagos(api);

adapter.pagar()
