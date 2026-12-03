import ItemAcervo from "./ItemAcervo"

export default class Periodico extends ItemAcervo{
    private edicao:string

    constructor(codigo:string, titulo:string, edicao:string){
        super(codigo, titulo)
        this.edicao = edicao
    }

    getEdicao():string{
        return this.edicao
    }

    prazoEmprestimoD():number{
        return 3
    }
}
