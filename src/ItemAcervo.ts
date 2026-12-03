import Emprestavel from "./Emprestavel"

export default abstract class ItemAcervo implements Emprestavel{
    private codigo:string
    private titulo:string
    private disponivel:boolean

    constructor(codigo:string, titulo:string){
        this.codigo = codigo
        this.titulo = titulo
        this.disponivel = true
    }

    getCodigo():string{
        return this.codigo
    }

    getTitulo():string{
        return this.titulo
    }

    estaDisponivel():boolean{
        return this.disponivel
    }

    marcarEmprestado():void{
        this.disponivel = false
    }

    marcarDevolvido():void{
        this.disponivel = true
    }

    abstract prazoEmprestimoD():number
}
