export default interface Emprestavel{
    estaDisponivel():boolean
    marcarEmprestado():void
    marcarDevolvido():void
    prazoEmprestimoD():number
}
