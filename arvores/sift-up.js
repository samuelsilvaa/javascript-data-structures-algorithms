// sift up

/*
ANTES:
        100
       /   \
     70     90
    /  \   /  \
   40  60 80  50

*/

let heap = [100, 70, 90, 40, 60, 80, 50]

function inserirMaxHeap(heap, valor) {
    heap.push(valor) // 1. adiciona o valor no final

    let indice = heap.length - 1 // 2. descobre o indice do valor adicionado

    while(indice > 0) { // 3. Enquanto o indice for maior que 0 descubra o pai e compare os valores
        let pai = Math.floor((indice - 1) / 2) // 4. descobrir quem é o pai

        if(heap[indice] > heap[pai]) { // 5. se o indice for maior que o pai, precisamos trocar

            let temp = heap[indice]
            heap[indice] = heap[pai]
            heap[pai] = temp

            indice = pai   // pai é o "indice" e "heap[pai]" é o valor
        } else {
            break
        }
    }
}

inserirMaxHeap(heap, 95)
console.log(heap)

/*
 DEPOIS:
         100
        /   \
      95     90
     /  \   /  \
   70   60 80  50
  /
40


 */