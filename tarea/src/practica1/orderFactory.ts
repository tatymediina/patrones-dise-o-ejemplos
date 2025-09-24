interface IOrder {
   type:string 
   place():void
}


export class DineIn implements IOrder{

    type:string = "DineIn"
    private tableNumber: number;

    constructor(tableNumber: number){
        this.tableNumber = tableNumber
    }

    place(){
        console.log((`Pedido para la mesa ${this.tableNumber}`))

    }

}

export class TakeAway implements IOrder {
     type:string = "TakeAway"
     private deliveryAddress:string

    constructor( deliveryAddress:string){
        this.deliveryAddress =  deliveryAddress
    }
     place(){
        console.log(`Pedido para entregar en ${this.deliveryAddress}`)
        
    }
   
}

export class OrderFactory {
    createOrder(type:string, details:any){
        switch (type) {
            case "DineIn":
                return new DineIn(details.tableNumber)
                
        
            case "TakeAway":
                return new TakeAway(details.deliveryAddress)
                
        
            default:
                throw new Error("Orden no soportada");
                
        }
    }

}

const orderFactory = new OrderFactory();

const dineInOrder = orderFactory.createOrder("DineIn", { tableNumber: 5 });
const takeAwayOrder = orderFactory.createOrder("TakeAway", { deliveryAddress: "Junin 123" });

dineInOrder.place(); // "Se colocó un pedido para la mesa 5"
takeAwayOrder.place(); // "Se colocó un pedido para entregar en Junin 123"
