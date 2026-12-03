import BibliotecaException from "./BibliotecaException"

export default class ItemIndisponivelException extends BibliotecaException{
    constructor(codigo:string, titulo:string){
        super("Item " + codigo + " (" + titulo + ") não está disponível no momento")
    }
}
