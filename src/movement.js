// verifica se a jogada em uma posição é válida
export function checkValid(start, end, piece) {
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