import ItemAcervo from "./ItemAcervo"

export default class Dvd extends ItemAcervo{
    private duracaoMinutos:number

    constructor(codigo:string, titulo:string, duracaoMinutos:number){
        super(codigo, titulo)
        this.duracaoMinutos = duracaoMinutos
    }

    getDuracaoMinutos():number{
        return this.duracaoMinutos
    }

    prazoEmprestimoD():number{
        return 7
    }
}
