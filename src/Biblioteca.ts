import Usuario from "./Usuario"
import ItemAcervo from "./ItemAcervo"
import Emprestimo from "./Emprestimo"
import BibliotecaException from "./BibliotecaException"
import ItemIndisponivelException from "./ItemIndisponivelException"
import UsuarioBloqueadoException from "./UsuarioBloqueadoException"
import ItemNaoEncontradoException from "./ItemNaoEncontradoException"
import UsuarioNaoEncontradoException from "./UsuarioNaoEncontradoException"

export default class Biblioteca{
    private usuarios:Usuario[]
    private itens:ItemAcervo[]
    private emprestimos:Emprestimo[]

    constructor(){
        this.usuarios = []
        this.itens = []
        this.emprestimos = []
    }

    cadastrarUsuario(usuario:Usuario):void{
        this.usuarios.push(usuario)
    }

    cadastrarItem(item:ItemAcervo):void{
        this.itens.push(item)
    }

    buscarUsuario(matricula:string):Usuario{
        for(let i = 0; i < this.usuarios.length; i++){
            if(this.usuarios[i].getMatricula() == matricula){
                return this.usuarios[i]
            }
        }
        throw new UsuarioNaoEncontradoException(matricula)
    }

    buscarItem(codigo:string):ItemAcervo{
        for(let i = 0; i < this.itens.length; i++){
            if(this.itens[i].getCodigo() == codigo){
                return this.itens[i]
            }
        }
        throw new ItemNaoEncontradoException(codigo)
    }

    emprestar(matricula:string, codigo:string):Emprestimo{
        let usuario = this.buscarUsuario(matricula)
        let item = this.buscarItem(codigo)

        if(usuario.estaBloqueado()){
            throw new UsuarioBloqueadoException(usuario.getMatricula(), usuario.getNome())
        }

        if(!item.estaDisponivel()){
            throw new ItemIndisponivelException(item.getCodigo(), item.getTitulo())
        }

        let emprestimo = new Emprestimo(usuario, item)
        item.marcarEmprestado()
        this.emprestimos.push(emprestimo)
        return emprestimo
    }

    devolver(codigo:string):void{
        let item = this.buscarItem(codigo)

        for(let i = 0; i < this.emprestimos.length; i++){
            if(this.emprestimos[i].getItem() == item){
                item.marcarDevolvido()
                this.emprestimos.splice(i, 1)
                return
            }
        }
        throw new BibliotecaException("Item " + codigo + " não possui empréstimo ativo")
    }

    itensDisponiveis():ItemAcervo[]{
        let disponiveis:ItemAcervo[] = []
        for(let i = 0; i < this.itens.length; i++){
            if(this.itens[i].estaDisponivel()){
                disponiveis.push(this.itens[i])
            }
        }
        return disponiveis
    }
}
