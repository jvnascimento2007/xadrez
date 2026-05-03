// código svg de cada peça
import {king, queen, bishop, knight, rook, pawn} from './pieces'

// drag and drop
import {cellDragStart, cellDragOver, cellDragDrop} from './dragAndDrop'

// elementos html
const chessBoard = document.getElementById('chess')
const turnSpan = document.getElementById('turn')
const infoDiv = document.getElementById('info')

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

// nessa variavel vai ser carregado todos os elementos de células
var allCells

// diz de quem é a vez
export var turn = 'Pretas'

// muda turnos
function changeTurn() {

    turn = (turn == 'Brancas') ? 'Pretas' : 'Brancas'

    turnSpan.innerHTML = turn

    turn == 'Brancas' ? reverseIds() : revertIds()
}

// cria o tabuleiro
function createBoard() {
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
        cell.addEventListener('drop', cellDragDrop) // event handler de quando algo é solto em uma célula

    })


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

// desativa funcionalidade de pegar e soltar peças
function unableDraggable() {

    // passa por todas as celulas e desabilita o atributo draggable de cada peça
    const cells = document.getElementsByClassName('cell')

    Array.from(cells).forEach((cell) => {

        cell.firstChild?.setAttribute('draggable', false)

    })

}

// checa condições de vítoria
function checkForWins() {
    // pega todos os reis do tabuleiro
    const kings = Array.from(document.querySelectorAll('#king'))
    
    // verifica se está faltando o rei branco
    if(!kings.some(king => king.firstChild.classList.contains('white'))) {
    
        // se sim, então vítoria as pretas
        infoDiv.innerHTML = "<h2>As Pretas venceram!</h2>"
        unableDraggable() // desabilita o pegar e soltar das peças

    }

    // verifica se está faltando o rei preto
    if(!kings.some(king => king.firstChild.classList.contains('black'))) {

        // se sim, então vítoria as brancas
        infoDiv.innerHTML = "<h2>As Brancas venceram!</h2>"
        unableDraggable() // desabilita o pegar e soltar das peças

    }

}

export {createBoard, changeTurn, loadAllCells, checkForWins}