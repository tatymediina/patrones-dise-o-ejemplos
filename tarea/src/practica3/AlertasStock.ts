interface ObservadorStock {
    actualizar(message:string):void
}

class Producto {
    private observadores: ObservadorStock[]= []
    private status: string

    constructor(status:string){
        this.status = status
    }

    agregarObservador(observadores: ObservadorStock){
        this.observadores.push(observadores)
    }

    eliminarObservador(observadores:ObservadorStock){
        this.observadores=this.observadores.filter(o => o !== observadores)
    }

    cambiarEstado(newStatus:string){
        this.status = newStatus
        this.notify()
    }

    notify(){
        this.observadores.forEach((o)=>o.actualizar(this.status))
    }

}

class AlertasCompras implements ObservadorStock {

    actualizar(message: string): void {
        console.log(`Alertas notificados ${message}`)
    }


}

class MostrarEndashboard implements ObservadorStock{
     actualizar(message: string): void {
        console.log(`Dashboard notificados ${message}`)
    }
}

const product = new Producto("Nuevo producto")

const aler = new AlertasCompras()
const dash = new MostrarEndashboard()

product.agregarObservador(aler)
product.agregarObservador(dash)

product.cambiarEstado("nuevo tomate")


product.eliminarObservador(aler)
