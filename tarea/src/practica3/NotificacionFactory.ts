interface INotificacion {
  enviar(): void;
}

class NotificacionEmail implements INotificacion {
  enviar(): void {
    console.log("Notificación por email enviada");
  }
}

class NotificacionSMS implements INotificacion {
  enviar(): void {
    console.log("Notificación por SMS enviada");
  }
}

class NotificacionPush implements INotificacion {
  enviar(): void {
    console.log("Notificación push enviada");
  }
}

class NotificacionFactory {
  crearNotificacion(tipo: string): INotificacion {
    switch (tipo) {
      case "sms":
        return new NotificacionSMS();
      case "email":
        return new NotificacionEmail();
      case "push":
        return new NotificacionPush();
      default:
        throw new Error("No existe esa opción");
    }
  }
}


const factory = new NotificacionFactory();
const notif = factory.crearNotificacion("sms");
notif.enviar();
