import Biblioteca from "./Biblioteca"
import Usuario from "./Usuario"
import Livro from "./Livro"
import Dvd from "./Dvd"
import Periodico from "./Periodico"
import Equipamento from "./Equipamento"
import BibliotecaException from "./BibliotecaException"
import ItemIndisponivelException from "./ItemIndisponivelException"
import UsuarioBloqueadoException from "./UsuarioBloqueadoException"
import ItemNaoEncontradoException from "./ItemNaoEncontradoException"
import UsuarioNaoEncontradoException from "./UsuarioNaoEncontradoException"

function tentarEmprestar(biblioteca:Biblioteca, matricula:string, codigo:string):void{
    try{
        let emp = biblioteca.emprestar(matricula, codigo)
        console.log(emp.getUsuario().getNome() + " pegou \"" + emp.getItem().getTitulo() +
            "\" oia, não esqueça de devolver até o dia" + emp.getDataPrevistaDevolucao())//.toLocaleDateString("pt-BR"))
    }catch(erro){
        if(erro instanceof UsuarioNaoEncontradoException){
            console.log("erro: " + erro.message)
        }else if(erro instanceof ItemNaoEncontradoException){
            console.log("erro : " + erro.message)
        }else if(erro instanceof UsuarioBloqueadoException){
            console.log("erro: " + erro.message)
        }else if(erro instanceof ItemIndisponivelException){
            console.log("erro : " + erro.message)
        }
    }
}

function tentarDevolver(biblioteca:Biblioteca, codigo:string):void{
    try{
        biblioteca.devolver(codigo)
        console.log("o item " + codigo + " foi devolvido com sucesso")
    }catch(erro){
        if(erro instanceof ItemNaoEncontradoException){
            console.log("erro: " + erro.message)
        }else if(erro instanceof BibliotecaException){
            console.log("erro: " + erro.message)
        }
    }
}

let biblioteca = new Biblioteca()

let carla = new Usuario("2024-001", "Carla Zambeli")
let lucas = new Usuario("2024-002", "lucas pavanato")
let aia = new Usuario("2024-003", "Aia Campopiano")

carla.setBloqueado(true)
biblioteca.cadastrarUsuario(carla)
biblioteca.cadastrarUsuario(lucas)
biblioteca.cadastrarUsuario(aia)

biblioteca.cadastrarItem(new Livro("L1", "Noite na Taverna", " Álvares de Azevedo"))
biblioteca.cadastrarItem(new Livro("L2", "Máquina do caos", "Max Fisher"))
biblioteca.cadastrarItem(new Dvd("D1", "Duna", 136))
biblioteca.cadastrarItem(new Dvd("D2", "Call me by your name", 169))
biblioteca.cadastrarItem(new Periodico("P1", "Revista Veja", "Ed. 2900"))
biblioteca.cadastrarItem(new Periodico("P2", "Revista XiqueXique", "Ed. 210"))
biblioteca.cadastrarItem(new Equipamento("E1", "Calculadora pinkPie", "PAT-007"))
biblioteca.cadastrarItem(new Equipamento("E2", "Calculadora Científica", "PAT-002"))

console.log("3 empréstimos com sucesso")
tentarEmprestar(biblioteca, "2024-001", "L1")
tentarEmprestar(biblioteca, "2024-002", "D1")
tentarEmprestar(biblioteca, "2024-001", "E1")

console.log("erros")
tentarEmprestar(biblioteca, "2024-002", "L1")
tentarEmprestar(biblioteca, "9999-999", "L2")
tentarEmprestar(biblioteca, "2024-003", "L2")
tentarEmprestar(biblioteca, "2024-001", "X99")

console.log("Disponíveis agora")
let disp = biblioteca.itensDisponiveis()
for(let i = 0; i < disp.length; i++){
    console.log(disp[i].getCodigo() + " - " + disp[i].getTitulo())
}

console.log("2 devoluções")
tentarDevolver(biblioteca, "L1")
tentarDevolver(biblioteca, "D1")
tentarDevolver(biblioteca, "L2")

console.log("L1 já está disponível?") 
tentarEmprestar(biblioteca, "2024-002", "L1")
