// estrutura completa da tabela hash

let tabela = new Array(5).fill(null)

// função hash melhorada (Evita colisões)
function hash(chave) {
    let soma = 0

    for(let i = 0; i < chave.length; i++) {
        soma += chave.charCodeAt(i) // ex: "gato" -> "i = 0" -> "g"
    }

    return soma % tabela.length // para garantir que o indice fique dentro do tamanho da tabela


    //ela ainda pode gerar colisões, mas tende a distribuir melhor as palavras.
}

// Inserir
function inserir(chave, valor) {
    let indice = hash(chave)

    if (tabela[indice] === null) {
        tabela[indice] = []
    }

    tabela[indice].push(valor)
}

// Buscar
function buscar(chave, valor) {
    let indice = hash(chave)

    if (tabela[indice] === null) {
        return false
    }

    return tabela[indice].includes(valor)
}

// Remover
function remover(chave, valor) {
    let indice = hash(chave)

    if (tabela[indice] === null) {
        return false
    }

    let posicao = tabela[indice].indexOf(valor)

    if (posicao === -1) {
        return false
    }

    tabela[indice].splice(posicao, 1)

    return true
}


inserir("gato", "Animal doméstico")
inserir("pato", "Ave")
inserir("casa", "Moradia")

console.log(tabela)