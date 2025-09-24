interface IReservas {
    agregarReservas(nombre:string, cantidad:number, fecha:string): void;
    listarReservas(): void;
}

export class ReservationManager implements IReservas{
   
    static instancia: ReservationManager;
    private reservas :{
        nombre :string;
        cantidad: number;
        fecha: string;
    }[] = []

    public static getInstance(){
        if(!ReservationManager.instancia){
            ReservationManager.instancia = new ReservationManager();
        }
        return ReservationManager.instancia;
    }
    public agregarReservas(nombre:string, cantidad:number, fecha:string){
        this.reservas.push({nombre, cantidad,fecha });
    }

    public listarReservas(){
        return this.reservas
    }

}


const cliente = ReservationManager.getInstance()

cliente.agregarReservas("Maria", 4, "12-12-12")
cliente.agregarReservas("Lucas", 5, "32-43-24")

console.log(cliente.listarReservas())

