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

// inicia o jogo
function init() {

    changeTurn()

    createBoard(board)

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
            const piece = document.createElement('div')
            piece.innerHTML = board[i] // insere código svg no html
            
            piece.classList.add('piece') // adiciona classe de peça
            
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

// chama o ponto de partida
init()