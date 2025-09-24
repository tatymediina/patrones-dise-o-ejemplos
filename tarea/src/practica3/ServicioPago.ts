interface IPago {
    pagar(cantidad:number, moneda:string):void
}

class PagoMercadoLibre {

    procesarPago(cantidad:number, moneda:string):void {
        console.log((`Se pagó ${cantidad} con la moneda ${moneda}`))
    }
}


class Checkout implements IPago{

    private adapter : PagoMercadoLibre

    constructor(adapter: PagoMercadoLibre){
        this.adapter = adapter
    }

    pagar(cantidad:number, moneda:string){
        this.adapter.procesarPago(cantidad, moneda)
    }

}


