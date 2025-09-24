type format = "pdf" | "word" |"text" 

interface IDocument {
    abrir():void;
    cerrar():void;
}

class DocumentPDF implements IDocument {

    tipo:string = "pdf"
   

   abrir(){
    console.log(`Abriendo Documento`)

   }
   cerrar(){
    console.log(`Cerrando Documento`)
   }
}

class DocumentWord implements IDocument {
  tipo:string = "word"
   

   abrir(){
    console.log(`Abriendo Documento`)

   }
   cerrar(){
    console.log(`Cerrando Documento`)
   }
}

class DocumentText implements IDocument{
     tipo:string = "text"
   

   abrir(){
    console.log(`Abriendo Documento`)

   }
   cerrar(){
    console.log(`Cerrando Documento`)
   }
}

class FabricaDocumentos {

  crearDocumento(tipo: format): IDocument {
    switch (tipo) {
      case "pdf":
        return new DocumentPDF()
      case "word":
        return new DocumentWord()
      case "text":
        return new DocumentText()
      default:
        throw new Error("Tipo no soportado");
    }
  }
}

const factory = new FabricaDocumentos();
const product = factory.crearDocumento("pdf");
product.abrir();