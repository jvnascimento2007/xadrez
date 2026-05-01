import './style/style.css'
import './style/tablet-768px.css'

import { createBoard, loadAllCells, changeTurn } from './board'

// inicia o jogo
function init() {

    createBoard()
    
    loadAllCells()
    
    changeTurn()

}

// chama o ponto de partida
init()