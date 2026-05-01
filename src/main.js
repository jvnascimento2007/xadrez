import './style/style.css'
import './style/tablet-768px.css'

// código svg de cada peça
import {king, queen, bishop, knight, rook, pawn} from './pieces'

// elementos html
const chessBoard = document.getElementById('chess')
const turnSpan = document.getElementById('turn')

// monta o tabuleiro do jogo
var board = [
    rook, knight, bishop, queen, king, bishop, knight, rook,
    pawn, pawn, pawn, pawn, pawn, pawn, pawn, pawn,
    '', '', '', '', '', '', '', '',
    '', '', '', '', '', '', '', '',
    '', '', '', '', '', '', '', '',
    '', '', '', '', '', '', '', '',
    pawn, pawn, pawn, pawn, pawn, pawn, pawn, pawn,
    rook, knight, bishop, queen, king, bishop, knight, rook
]

// diz de quem é a vez
var turn = 'Pretas'

var allCells

var dragStartCell
var draggedPiece
var dragOverCell

// inicia o jogo
function init() {

    createBoard(board)
    
    loadAllCells()
    
    changeTurn()

}

// muda turnos
function changeTurn() {

    turn = (turn == 'Brancas') ? 'Pretas' : 'Brancas'

    turnSpan.innerHTML = turn

    turn == 'Brancas' ? reverseIds() : revertIds()
}

// cria o tabuleiro
function createBoard(board) {
    // itera cada um dos 64 espaços
    for(var i = 0; i < 64; i++) {
        // cria o elemento da célula de um espaço
        const cell = document.createElement('div')
        cell.classList.add('cell') // classe da célula
        cell.setAttribute('cell-id', i)

        // calcula se a linha é impar ou par
        const row = Math.floor((63 - i) / 8) + 1
        // se linha for par
        if(row % 2 == 0) {
            // escolhe a cor do fundo da célula contando de bege
            cell.classList.add((i % 2 == 0) ? 'beige' : 'brown')
        } else {
            // se não, começa contando de marrom
            cell.classList.add((i % 2 == 0) ? 'brown' : 'beige')
        }

        // se no tabuleiro o espaço não estiver vazio
        if(board[i] != '') {

            // cria elemento da peça
            cell.innerHTML = board[i]
            const piece = cell.firstChild // pega o elemento da peça que foi criada

            piece.setAttribute('draggable', true) // habilita eventos de pegar e soltar
            
            // se uma das primeiras peças, adiciona classe das pretas
            if(i < 16) {
                piece.firstChild.classList.add('black')
            } else {
                // se não, classe das brancas
                piece.firstChild.classList.add('white')
            }
            
            // insere a peça na célula
            cell.appendChild(piece)

        }

        // insere a celula no tabuleiro
        chessBoard.appendChild(cell)

    }

}

// carrega todas as célula do tabuleiro e adiciona os event handlers
function loadAllCells() {
    
    allCells = document.getElementsByClassName('cell') // carrega todos elementos .cell em allCells

    Array.from(allCells).forEach((cell) => {

        cell.addEventListener('dragstart', cellDragStart) // event handler de inicio do drag and drop
        cell.addEventListener('dragover', cellDragOver) // event handler de quando algo é arrastado pra célula
        cell.addEventListener('drop', cellDragDrop)

    })


}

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

    // diz se a jogada é válida
    const valid = checkValid(event.target)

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

        changeTurn() // muda o turno
    
    }

}

// verifica se a jogada em uma posição é válida
function checkValid(target) {

    // as três variaveis necessarias para calcular a validez de uma jogada
    const start = Number(dragStartCell.getAttribute('cell-id'))
    const end = Number(target.getAttribute('cell-id') || target.parentNode.getAttribute('cell-id'))
    const piece = draggedPiece.id

    // seleciona as regras de acordo com a peça
    switch(piece) {
        // as regras do peão
        case "pawn": {

            // diz quais são as posições iniciais dos peões
            const startPositions = [8,9,10,11,12,13,14,15]

            // se começa em uma posição inicial e a jogada é para duas casas a frente
            if(startPositions.includes(start) && (start + 16) == end) {
                return true
            }

            // se for uma jogada de tomada de peça
            const endHasPiece = document.querySelector(`[cell-id="${end}"]`).firstChild?.classList.contains('piece')

            // se a jogada é para uma casa a frente e não é tomada de peça
            if((start + 8) == end && !endHasPiece) {
                return true
            }

            if(endHasPiece) {
                // se a posição final for a diagonal esquerda
                if((start + 8) - 1 == end) {
                    return true
                } // se a posição final for a diagonal direita
                if((start + 8) + 1 == end) {
                    return true
                }
            }

            break

        }
        case "knight": { // regras de movimento do cavalo
            
            // movimento para frente
            if((start + 16) + 1 == end || (start + 16) - 1 == end) {
                return true
            }
            // movimento para trás
            if((start - 16) + 1 == end || (start - 16) - 1 == end) {
                return true
            }
            // movimento para esquerda
            if((start + 8) + 2 == end || (start - 8) + 2 == end) {
                return true
            }
            // movimento para direita
            if((start + 8) - 2 == end || (start - 8) - 2 == end) {
                return true
            }

            break

        }
        case "bishop": { // regras de movimento do bispo

            // movimentos diagonais de uma casa
            if((start + 8) + 1 == end || (start + 8) - 1 == end) {
                return true
            }
            if((start - 8) + 1 == end || (start - 8) - 1 == end) {
                return true
            }

            // movimentos diagonais de duas casas ou mais
            for(var i = 2; i <= 8; i++) {
                // movimentos para frente diagonal
                if((start + 8 * i) + i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + 8 * j) + j}"]`)?.firstChild) {
                           return false 
                        }
                    }
                    return true
                }
                if((start + 8 * i) - i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + 8 * j) - j}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                // movimentos para trás diagonal
                if((start - 8 * i) + i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - 8 * j) + j}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                if((start - 8 * i) - i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - 8 * j) - j}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
            }

            break

        }
        case "rook": { // regras de movimento da torre

            // movimentos simples de uma só casa
            if((start + 1) == end || (start - 1) == end) {
                return true
            }
            if((start + 8) == end || (start - 8) == end) {
                return true
            }

            // movimentos de duas casa ou mais
            for(var i = 2; i <= 8; i++) {
                // movimentos para os lados
                if((start + i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                if((start - i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                // movimentos para frente e trás
                if((start + 8 * i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + 8 * j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                if((start - 8 * i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - 8 * j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
            }

            break

        }
        case "queen": {

            // movimentos diagonais de uma casa do bispo
            if((start + 8) + 1 == end || (start + 8) - 1 == end) {
                return true
            }
            if((start - 8) + 1 == end || (start - 8) - 1 == end) {
                return true
            }

            // movimentos simples de uma só casa da torre
            if((start + 1) == end || (start - 1) == end) {
                return true
            }
            if((start + 8) == end || (start - 8) == end) {
                return true
            }

            // movimentos diagonais de duas casas ou mais do bispo
            for(var i = 2; i <= 8; i++) {
                // movimentos para frente diagonal
                if((start + 8 * i) + i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + 8 * j) + j}"]`)?.firstChild) {
                           return false 
                        }
                    }
                    return true
                }
                if((start + 8 * i) - i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + 8 * j) - j}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                // movimentos para trás diagonal
                if((start - 8 * i) + i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - 8 * j) + j}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                if((start - 8 * i) - i == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - 8 * j) - j}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
            }

            // movimentos de duas casa ou mais da torre
            for(var i = 2; i <= 8; i++) {
                // movimentos para os lados
                if((start + i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                if((start - i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                // movimentos para frente e trás
                if((start + 8 * i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start + 8 * j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
                if((start - 8 * i) == end) {
                    for(var j = 1; j < i; j++) {
                        if(document.querySelector(`[cell-id="${(start - 8 * j)}"]`)?.firstChild) {
                           return false
                        }
                    }
                    return true
                }
            }

            break

        }
        case "king": {

            // movimentos diagonais de uma casa do bispo
            if((start + 8) + 1 == end || (start + 8) - 1 == end) {
                return true
            }
            if((start - 8) + 1 == end || (start - 8) - 1 == end) {
                return true
            }

            // movimentos simples de uma só casa da torre
            if((start + 1) == end || (start - 1) == end) {
                return true
            }
            if((start + 8) == end || (start - 8) == end) {
                return true
            }
            
            break

        }

    }

    return false

}

// inverte os ids das células
function reverseIds() {
    Array.from(allCells).forEach((cell, index) => {

        cell.setAttribute('cell-id', (8*8 - 1) - index)

    })
}

// reverte os ids das células
function revertIds() {
    Array.from(allCells).forEach((cell, index) => {

        cell.setAttribute('cell-id', index)

    })
}

// chama o ponto de partida
init()