import BibliotecaException from "./BibliotecaException"

export default class UsuarioBloqueadoException extends BibliotecaException{
    constructor(matricula:string, nome:string){
        super("Usuário " + nome + " (matrícula " + matricula + ") está bloqueado")
    }
}
