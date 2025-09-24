interface Observador {
  update(message: string): void;
}

interface ISystem {
  addObserver(o: Observador): void;
  removeObserver(o: Observador): void;
  notifyObservers(): void;
}

export class Usuario implements Observador {
  update(message: string): void {
    console.log(`Observador notificado:${message}`);
  }
}
export class Administrador implements Observador {
  update(message: string): void {
    console.log(`Observador notificado: ${message}`);
  }
}
export class SistemaLog implements Observador {
  update(message: string): void {
    console.log(`Observador notificado: ${message}`);
  }
}


class SistemaNotificaciones implements ISystem {
  private observers: Observador[] = [];
  private state: string = "";

  addObserver(o: Observador): void {
    this.observers.push(o);
  }

  removeObserver(o: Observador): void {
    this.observers = this.observers.filter(obs => obs !== o);
  }

  setState(newState: string): void {
    this.state = newState;
    this.notifyObservers();
  }

  notifyObservers(): void {
    this.observers.forEach(obs => obs.update(this.state));
  }
}



const subject = new SistemaNotificaciones();
const observer1 = new Usuario();
subject.addObserver(observer1);

subject.setState("Nuevo estado");