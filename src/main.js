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

    changeTurn()

    createBoard(board)

    loadAllCells()

}

// muda turnos
function changeTurn() {

    turn = (turn == 'Brancas') ? 'Pretas' : 'Brancas'

    turnSpan.innerHTML = turn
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

    dragOverCell = event.target

}

// event handler drop de uma célula
function cellDragDrop(event) {

    event.stopPropagation()

    event.target.appendChild(draggedPiece)

}

// chama o ponto de partida
init()