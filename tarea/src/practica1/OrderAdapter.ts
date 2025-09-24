interface IOrder {
  submitOrder(message: string): void;
}

export class OldOrderSystem {
  placeOrder(order: string): void {
    console.log(`Procesando (sistema viejo): ${order}`);
  }
}

export class OrderAdapter implements IOrder {
  private oldSystem: OldOrderSystem;

  constructor(oldSystem: OldOrderSystem) {
    this.oldSystem = oldSystem;
  }

  submitOrder(message: string): void {
    this.oldSystem.placeOrder(message);
  }
}


const oldSystem = new OldOrderSystem();
const adapter = new OrderAdapter(oldSystem);

adapter.submitOrder('Orden para la mesa 5');
