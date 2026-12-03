import BibliotecaException from "./BibliotecaException"

export default class ItemNaoEncontradoException extends BibliotecaException{
    constructor(codigo:string){
        super("Item com código " + codigo + " não encontrado")
    }
}
