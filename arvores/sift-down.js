// sift down

/*
ANTES:
        100
       /   \
     70     90
    /  \   /  \
   40  60 80  50

*/

let heap = [100, 70, 90, 40, 60, 80, 50]

function removerMaxHeap(heap) {
    let maior = heap[0] // gurda o maior elemento do array em uma variavel
    let ultimo = heap.pop() // remove o ultimo elemento do array e guarda na variavel

    // se o array for vazio 
    if (heap.length === 0) {
        return maior
    }


    heap[0] = ultimo // coloca o ultimo elemento no indice 0

    let indice = 0 // indice para acompanhar o elemento que está descendo

    //descobre o filho a esquerda
    let esquerda = 2 * indice + 1


    while (esquerda < heap.length) {
        // descobre o filho a direita
        let direita = 2 * indice + 2

        let maiorFilho = esquerda

        if (direita < heap.length && heap[direita] > heap[esquerda]) {
            maiorFilho = direita // maior filho guarda o indice do maior filho e não o valor
        }
        //se o maiorFilho for maior que o pai, precisamos trocar:
        if (heap[maiorFilho] > heap[indice]) {

            let temp = heap[indice]
            heap[indice] = heap[maiorFilho]
            heap[maiorFilho] = temp

            indice = maiorFilho // o indice é atualizado

        } else {
            break
        }

        esquerda = 2 * indice + 1 // precisamos calcular novamente o esquerdo
    }


    return maior
}

let removido = removerMaxHeap(heap)

console.log(removido)
console.log(heap)

/*
 DEPOIS:
         90
        /   \
      70     80
     /  \   /  
    40  60 50



 */


// heapify:

let heapify = [40, 10, 30, 5, 20, 60]

function construirHeapMax(heap) {
    // calcula o ultimo nó que possui filhos
    let inicio = Math.floor((heap.length - 2) / 2)

    //percorre os pais de baixo para cima
    for (let i = inicio; i >= 0; i--) {
        //diz ao Sift Down em qual indice começar
        let indice = i
        let esquerda = 2 * indice + 1

        while (esquerda < heap.length) {
            let direita = 2 * indice + 2
            let maiorFilho = esquerda

            // Se o filho direito existe E o valor do filho direito é maior que o valor do filho esquerdo...
            if (direita < heap.length && heap[direita] > heap[esquerda]) {
                maiorFilho = direita
            }
            // Se o valor do maior filho for maior que o valor do pai, troca.
            if (heap[maiorFilho] > heap[indice]) {
                let temp = heap[indice]

                heap[indice] = heap[maiorFilho]
                heap[maiorFilho] = temp

                indice = maiorFilho
            } else {
                break
            }

            esquerda = 2 * indice + 1

        }

    }

}


construirHeapMax(heapify)
console.log(heapify)