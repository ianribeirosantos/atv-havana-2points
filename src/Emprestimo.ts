import Usuario from "./Usuario"
import ItemAcervo from "./ItemAcervo"

export default class Emprestimo{
    private usuario:Usuario
    private item:ItemAcervo
    private dataEmprestimo:Date
    private dataDevolucao:Date

    constructor(usuario:Usuario, item:ItemAcervo){
        this.usuario = usuario
        this.item = item
        this.dataEmprestimo = new Date()
        this.dataDevolucao = new Date()
        this.dataDevolucao.setDate(this.dataEmprestimo.getDate() + item.prazoEmprestimoD())
    }

    getUsuario():Usuario{
        return this.usuario
    }

    getItem():ItemAcervo{
        return this.item
    }

    getDataEmprestimo():Date{
        return this.dataEmprestimo
    }

    getDataPrevistaDevolucao():Date{
        return this.dataDevolucao
    }
}
