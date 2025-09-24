class AppConfig {
    tema:string
    idioma:string
    apiUrl:string

    private constructor(tema:string, // ! el constructor debe ser privado
    idioma:string,
    apiUrl:string){
        this.tema = tema
        this.idioma= idioma
        this.apiUrl = apiUrl
    }
    private static instancia: AppConfig // ! La instancia debe ser privada y estatica

    static obtenerInstancia(){ // ! El metodo de obtenr intancia debe ser estatico

        if (!AppConfig.instancia){
            AppConfig.instancia = new AppConfig("song", "español", "http://")
        }
        return AppConfig.instancia 
    }

    public obtenerConfig(){
        return `El tema es ${this.tema} que está en el idioma ${this.idioma} y se puede acceder por medio de este link ${this.apiUrl}`
    }

    public actualizarConfig(newTema:string, newIdioma:string, newApiUrl:string){
        this.idioma = newIdioma
        this.tema = newTema
        this.apiUrl = newApiUrl
    }

}

const app = AppConfig.obtenerInstancia()
app.obtenerConfig()
app.actualizarConfig("song2", "ingles", "http://")

