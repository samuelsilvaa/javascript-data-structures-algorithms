
// Hash table é uma estrutura de dados composta por chave e valor
// let usuario = {
//     nome: "Samuel",
//     idade: 21,
//     linguagem: "JavaScript"
// }

// console.log(usuario["linguagem"]) // JavaScript

let tabela = [null, null, null, null, null]

function hash(chave) {
    return chave.length % 5 // retorna o indice
}


// inserção com tratamento de colisão usando o Chaining

function inserir(tabela, chave, valor) {
    let indice = hash(chave) // 1. calcula o indice

    if(tabela[indice] === null) { // 2. cria uma lista naquele indice se ele for NULL
        tabela[indice] = []
    }

    tabela[indice].push(valor) // 3. adiciona o valor no indice
}

hash("gato") // 4
hash("pato") // 4

inserir(tabela, "gato", "Animal doméstico")
inserir(tabela, "pato", "Ave")

/*

gato: "Animal doméstico"
pato: "Ave"

*/

console.log(tabela)

let tabelaGet = [
    null,
    null,
    null,
    null,
    ["gato", "pato"]
]


// função de busca
function buscar(tabela, chave, valor) {

    let indice = hash(chave)

    if(tabela[indice] === null) {
        return false
    }

    return tabela[indice].includes(valor)

}

console.log(buscar(tabelaGet, "gato", "gato"))
console.log(buscar(tabelaGet, "gato", "cachorro"))

let tabelaRemove = [null, null, null, null, ["gato", "pato", "cachorro"]]


// função de remoção
function remover(tabela, chave, valor) {

    let indice = hash(chave)

    if(tabela[indice] === null) {
        return false
    }

    let posicao = tabela[indice].indexOf(valor)

    if(posicao === -1) {
        return false
    }

    tabela[indice].splice(posicao, 1)

    return true

}

remover(tabelaRemove, "gato", "pato")
console.log(tabelaRemove[4])