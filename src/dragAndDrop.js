// regras de movimentos
import { checkValid } from './movement'

import { changeTurn, checkForWins, turn } from './board'

var dragStartCell
var draggedPiece

// event handler dragstart de uma célula
function cellDragStart(event) {

    const piece = event.target // diz qual é a peça que ativou o evento

    dragStartCell = piece.parentNode // salva a posição inicial da peça
    draggedPiece = piece // salva qual é a peça

}

// event handler dragover de uma célula
function cellDragOver(event) {

    event.preventDefault()

}

// event handler drop de uma célula
function cellDragDrop(event) {

    event.stopPropagation()

    // diz a classe de quem é o turno e o oponente
    const turnClass = (turn == 'Brancas') ? 'white' : 'black'
    const opponentClass = (turnClass == 'white') ? 'black' : 'white'

    // diz se o turno condiz com a jogada
    const correctTurn = draggedPiece.firstChild.classList.contains(turnClass)

    // as três variaveis necessarias para calcular a validez de uma jogada
    const start = Number(dragStartCell.getAttribute('cell-id'))
    const end = Number(event.target.getAttribute('cell-id') || event.target.parentNode.getAttribute('cell-id'))
    const piece = draggedPiece.id

    // diz se a jogada é válida
    const valid = checkValid(start, end, piece)

    // diz se o movimento é uma tomada de peça
    const taken = event.target.classList.contains('piece')
    // diz se a peça tomada é do oponente
    const takenByOpponent = event.target.firstChild?.classList.contains(opponentClass)

    // se o turno estiver certo
    if(correctTurn && valid) {

        // se for tomada de uma peça que não é do oponente
        if(taken && !takenByOpponent) return // faça nada

        // se for tomada de peça de um oponente
        if(taken && takenByOpponent) {

            // pega a célula onde está a peça
            const cell = event.target.parentNode
            cell.appendChild(draggedPiece) // adiciona a peça jogada

            event.target.remove() // remove a peça do oponente

        }

        // se for uma simples mudança de posição
        if(!taken) {
            // adicione a peça na posição 
            event.target.appendChild(draggedPiece)

        }

        checkForWins() // checa se há vítoria
        changeTurn() // muda o turno
    
    }

}

export {cellDragStart, cellDragOver, cellDragDrop}