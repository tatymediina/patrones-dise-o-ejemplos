interface Personal{
    updateStatus(message:string) : void
}

export class Kitchen implements Personal {
    updateStatus(message: string): void {
        console.log(`Cocineros notificados ${message}`)
    }
}

export class Waiter implements Personal{
    updateStatus(message:string): void {
        console.log(`Personal de Sala Notificados ${message}`)
    }
}

export class Notification implements Personal{
    updateStatus(message:string): void {
        console.log(`Personall de notificaciones al cliente notificados ${message}`)
    }
}

export class ObseverRestaurant {
    private personales: Personal[] = []
    private status:string
    

    constructor(status:string){
        this.status = status
    }

    addObserver(personal: Personal):void{
        this.personales.push(personal)
    }

    deleteObserver(personal:Personal):void{
        this.personales = this.personales.filter(per => per !== personal)
    }

    changeStatus(newStatus:string):void{
        this.status = newStatus
        this.notify()
        
    }

    private notify ():void{
        this.personales.forEach(per => per.updateStatus(this.status))
    }

}


const order = new ObseverRestaurant("En preparacion")

order.addObserver(new Kitchen())
order.addObserver(new Waiter())
order.addObserver(new Notification())

order.changeStatus("Listo para servir")



