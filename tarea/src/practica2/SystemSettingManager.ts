class ConfiguracionSistema{
  private static instancia: ConfiguracionSistema;
  private constructor(
    public puertoServidor: string,
    public baseDatosUrl:string,
    public modoDebug: boolean,
    
  ) {}
  static getInstancia(): ConfiguracionSistema {
    if (!ConfiguracionSistema.instancia) {
      ConfiguracionSistema.instancia = new ConfiguracionSistema("1233", "http://", false);
      console.log("Nueva conexión creada");
    }
    return ConfiguracionSistema.instancia;
  }
  conectar() {
    console.log(`Conectado a ${this.puertoServidor}:${this.baseDatosUrl} como ${this.modoDebug}`);
  }
  desconectar() {
    console.log("Desconectado");
  }
}


const db1 = ConfiguracionSistema.getInstancia();
db1.conectar();
const db2 = ConfiguracionSistema.getInstancia();
console.log(db1 === db2); 
