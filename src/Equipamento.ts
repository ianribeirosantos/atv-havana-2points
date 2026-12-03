import ItemAcervo from "./ItemAcervo"

export default class Equipamento extends ItemAcervo{
    private patrimonio:string

    constructor(codigo:string, titulo:string, patrimonio:string){
        super(codigo, titulo)
        this.patrimonio = patrimonio
    }

    getPatrimonio():string{
        return this.patrimonio
    }

    prazoEmprestimoD():number{
        return 1
    }
}
