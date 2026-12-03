import BibliotecaException from "./BibliotecaException"

export default class UsuarioNaoEncontradoException extends BibliotecaException{
    constructor(matricula:string){
        super("Usuário com matrícula " + matricula + " não encontrado")
    }
}
