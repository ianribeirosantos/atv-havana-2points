import ItemAcervo from "./ItemAcervo"

export default class Livro extends ItemAcervo{
    private autor:string

    constructor(codigo:string, titulo:string, autor:string){
        super(codigo, titulo)
        this.autor = autor
    }

    getAutor():string{
        return this.autor
    }

    prazoEmprestimoD():number{
        return 14
    }
}
