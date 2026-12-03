// criar um min heap

let min = [40, 10, 30, 5, 20, 60]

function construirMinHeap(heap) {
    // calcula o ultimo nó que possui filhos
    let inicio = Math.floor((heap.length - 2) / 2)

    //percorre os pais de baixo para cima
    for (let i = inicio; i >= 0; i--) {
        //diz ao Sift Down em qual indice começar
        let indice = i
        let esquerda = 2 * indice + 1

        while (esquerda < heap.length) {
            let direita = 2 * indice + 2
            let menorFilho = esquerda

            //Se o filho direito existe e é menor que o filho esquerdo, o menorFilho passa a ser o direito..
            if (direita < heap.length && heap[direita] < heap[esquerda]) {
                menorFilho = direita
            }
            // Se o valor do menorFilho for menor que o valor do pai, troca.
            if (heap[menorFilho] < heap[indice]) {
                let temp = heap[indice]

                heap[indice] = heap[menorFilho]
                heap[menorFilho] = temp

                indice = menorFilho
            } else {
                break
            }

            esquerda = 2 * indice + 1

        }

    }

}

construirMinHeap(min)
console.log(min)


// remover um min heap

let minheap = [ 5, 10, 30, 40, 20, 60 ]
function removerMinHeap(heap) {
    let menor = heap[0] // gurda o menor elemento do array em uma variavel
    let ultimo = heap.pop() // remove o ultimo elemento do array e guarda na variavel

    // se o array for vazio 
    if (heap.length === 0) {
        return menor
    }


    heap[0] = ultimo // coloca o ultimo elemento no indice 0

    let indice = 0 // indice para acompanhar o elemento que está descendo

    //descobre o filho a esquerda
    let esquerda = 2 * indice + 1


    while (esquerda < heap.length) {
        // descobre o filho a direita
        let direita = 2 * indice + 2

        let menorFilho = esquerda

        if (direita < heap.length && heap[direita] < heap[esquerda]) {
            menorFilho = direita 
        }
        //se o menorFilho for menor que o pai, precisamos trocar:
        if (heap[menorFilho] < heap[indice]) {

            let temp = heap[indice]
            heap[indice] = heap[menorFilho]
            heap[menorFilho] = temp

            indice = menorFilho // o indice é atualizado

        } else {
            break
        }

        esquerda = 2 * indice + 1 // precisamos calcular novamente o esquerdo
    }


    return menor
}

let removido = removerMinHeap(minheap)

console.log(removido)
console.log(minheap)





// sift up do min heap
let siftHeap = [ 10, 20, 30, 40, 60 ]

function inserirMinHeap(heap, valor) {
    heap.push(valor) // 1. adiciona o valor no final

    let indice = heap.length - 1 // 2. descobre o indice do valor adicionado

    while(indice > 0) { // 3. Enquanto o indice for maior que 0 descubra o pai e compare os valores
        let pai = Math.floor((indice - 1) / 2) // 4. descobrir quem é o pai

        if(heap[indice] < heap[pai]) { // 5. Se o filho for menor que o pai, precisamos trocar.

            let temp = heap[indice]
            heap[indice] = heap[pai]
            heap[pai] = temp

            indice = pai   // pai é o "indice" e "heap[pai]" é o valor
        } else {
            break
        }
    }
}

inserirMinHeap(siftHeap, 5)
console.log(siftHeap)




// heapify do min heap

let heapify = [40, 10, 30, 5, 20, 60]

function siftMinHeap(heap) {
    // calcula o ultimo nó que possui filhos
    let inicio = Math.floor((heap.length - 2) / 2)

    //percorre os pais de baixo para cima
    for (let i = inicio; i >= 0; i--) {
        //diz ao Sift Down em qual indice começar
        let indice = i
        let esquerda = 2 * indice + 1

        while (esquerda < heap.length) {
            let direita = 2 * indice + 2
            let menorFilho = esquerda

           // Se o filho direito existe E o valor do filho direito é menor que o filho esquerdo... 
            if (direita < heap.length && heap[direita] < heap[esquerda]) {
                menorFilho = direita
            }
            // Se o valor do menor filho for menor que o valor do pai, troca.
            if (heap[menorFilho] < heap[indice]) {
                let temp = heap[indice]

                heap[indice] = heap[menorFilho]
                heap[menorFilho] = temp

                indice = menorFilho
            } else {
                break
            }

            esquerda = 2 * indice + 1

        }

    }

}


siftMinHeap(heapify)
console.log(heapify)