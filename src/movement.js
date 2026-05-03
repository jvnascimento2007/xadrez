/*
    jv, 3 de maio de 2026
    
    Essa é a parte mais complexa do código, então decidi deixar bem documentada.
    Já sei que se não tive documentação disso, vai ser um grande esforço para
    qualquer um, inclusive eu mesmo que escrevi o código, entender o que acontece aqui.

    function checkValid(start, end, piece) {

        É a única função aqui que engloba as checagens de valides de movimento.
        
        Parametros:
            start - é o indice da posição onde a peça está, para calcular o tipo de movimento
            end - é o indice da posição para a onde a peça será movida, se válido
            piece - é o nome da peça, usado para escolher quais regras vão ser verificadas

        Para entender como os dois primeiros parametros são utilizados precisamos saber
        como os indices das posições do tabuleiro aqui funcionam.

        Para fazer as posições do tabuleiro de xadrez usei uma array unidimensional, ou seja,
        o indice vai de 0 até 63. Mesmo sendo um tabuleiro de duas dimensões, podemos representar
        uma lista unidimensional de 64 itens em um tabuleiro 8 por 8 com HTML e CSS.

        Então, aqui para calcular o movimento das peças, é feito assim:
        Somar ou subtrair o parametro start, por 1 ou 8 ou 16, e ver se é igual ao indice salvo
        no parametro end. Daí conseguimos ver se é um movimento válido ou não.

        Exemplos:

            Movimento para uma casa a direita -> (start + 1) 
            Movimento para uma casa a esquerda -> (start - 1)
            Movimento para uma casa acima/frente -> (start + 8)
            Movimento para duas casas acima/frente -> (start + 16)
            Movimento para n casas acima/frente -> (start + 8 * n)

        Aí se segue essa lógica para casas abaixo, nas diagonais e etc.
    }
*/

export function checkValid(start, end, piece) {
    // seleciona as regras de acordo com a peça
    switch(piece) {
        case "pawn": { // as regras do peão

            // lista das posições iniciais dos peões
            const startPositions = [8,9,10,11,12,13,14,15]

            // se movimento começa em uma posição incial e vai duas casas pra frente
            if(startPositions.includes(start) && (start + 16) == end) {
                return true // movimento válido
            }

            // constante recebe verdadeiro ou false se movimento é para uma casa com peça
            const endHasPiece = document.querySelector(`[cell-id="${end}"]`).firstChild?.classList.contains('piece')

            // se movimento é para frente e não há uma peça
            if((start + 8) == end && !endHasPiece) {
                return true // movimento válido
            }

            // se há uma peça, então
            if(endHasPiece) {
                // se movimento é para frente na diagonal esquerda
                if((start + 8) - 1 == end) {
                    return true // movimento válido
                } // se movimento é para frente na diagonal direita 
                if((start + 8) + 1 == end) {
                    return true // movimento válido
                }
            }

            break

        }
        case "knight": { // regras de movimento do cavalo
            
            // se movimento em L para frente a direita ou esquerda
            if((start + 16) + 1 == end || (start + 16) - 1 == end) {
                return true // movimento válido
            }
            // se movimento em L para trás a direita ou esquerda
            if((start - 16) + 1 == end || (start - 16) - 1 == end) {
                return true // movimento válido
            }
            // se movimento em L para direita superior ou inferior
            if((start + 8) + 2 == end || (start - 8) + 2 == end) {
                return true // movimento válido
            }
            // se movimento em L para esquerda superior ou inferior
            if((start + 8) - 2 == end || (start - 8) - 2 == end) {
                return true // movimento válido
            }

            break

        }
        case "bishop": { // regras de movimento do bispo

            // se movimento é para UMA casa diagonal superior direita ou esquerda
            if((start + 8) + 1 == end || (start + 8) - 1 == end) {
                return true // movimento válido
            }
            // se movimento é para UMA casa diagonal inferior direita ou esquerda
            if((start - 8) + 1 == end || (start - 8) - 1 == end) {
                return true // movimento válido
            }

            // para cada movimento com número i de casas (com i começando em 2) até i ser igual a 8
            for(var i = 2; i <= 8; i++) {
                // se movimento é para casa na diagonal superior dereita com número i de distância
                if((start + 8 * i) + i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal superior direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + 8 * j) + j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa na diagonal superior esquerda com número i de distância
                if((start + 8 * i) - i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal superior direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + 8 * j) - j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa na diagonal inferior direita com número i de distância
                if((start - 8 * i) + i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal inferior direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - 8 * j) + j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa na diagonal inferior esquerda com número i de distância
                if((start - 8 * i) - i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal inferior esquerda j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - 8 * j) - j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
            }

            break

        }
        case "rook": { // regras de movimento da torre

            // se movimento é para UMA casa a direita ou a esquerda
            if((start + 1) == end || (start - 1) == end) {
                return true // movimento válido
            }
            // se movimento é para UMA casa acima ou abaixo
            if((start + 8) == end || (start - 8) == end) {
                return true // movimento válido
            }

            // para cada movimento com número i de casas (com i começando em 2) até i ser igual a 8
            for(var i = 2; i <= 8; i++) {
                // se movimento é para casa a direita com número i de distância
                if((start + i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa a direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa a esquerda com número i de distância
                if((start - i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa a esquerda j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa acima com número i de distância
                if((start + 8 * i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa acima j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + 8 * j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa abaixo com número i de distância
                if((start - 8 * i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa abaixo j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - 8 * j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
            }

            break

        }
        case "queen": { // regras de movimento da rainha

            // se movimento é para UMA casa diagonal superior direita ou esquerda
            if((start + 8) + 1 == end || (start + 8) - 1 == end) {
                return true // movimento válido
            }
            // se movimento é para UMA casa diagonal inferior direita ou esquerda
            if((start - 8) + 1 == end || (start - 8) - 1 == end) {
                return true // movimento válido
            }

            // se movimento é para UMA casa a direita ou a esquerda
            if((start + 1) == end || (start - 1) == end) {
                return true // movimento válido
            }
            // se movimento é para UMA casa acima ou abaixo
            if((start + 8) == end || (start - 8) == end) {
                return true // movimento válido
            }

            // para cada movimento com número i de casas (com i começando em 2) até i ser igual a 8
            for(var i = 2; i <= 8; i++) {
                // se movimento é para casa na diagonal superior dereita com número i de distância
                if((start + 8 * i) + i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal superior direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + 8 * j) + j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa na diagonal superior esquerda com número i de distância
                if((start + 8 * i) - i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal superior direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + 8 * j) - j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa na diagonal inferior direita com número i de distância
                if((start - 8 * i) + i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal inferior direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - 8 * j) + j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa na diagonal inferior esquerda com número i de distância
                if((start - 8 * i) - i == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa diagonal inferior esquerda j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - 8 * j) - j}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
            }

            // para cada movimento com número i de casas (com i começando em 2) até i ser igual a 8
            for(var i = 2; i <= 8; i++) {
                // se movimento é para casa a direita com número i de distância
                if((start + i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa a direita j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa a esquerda com número i de distância
                if((start - i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa a esquerda j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa acima com número i de distância
                if((start + 8 * i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa acima j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start + 8 * j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
                // se movimento é para casa abaixo com número i de distância
                if((start - 8 * i) == end) {
                    // para cada casa número j anterior a i
                    for(var j = 1; j < i; j++) {
                        // se a casa abaixo j possui alguma peça
                        if(document.querySelector(`[cell-id="${(start - 8 * j)}"]`)?.firstChild) {
                           return false // então movimento inválido
                        }
                    }
                    // se não houver nenhuma peça no caminho
                    return true // movimento válido
                }
            }

            break

        }
        case "king": { // regras de movimento do rei

            // se movimento é para UMA casa diagonal superior direita ou esquerda
            if((start + 8) + 1 == end || (start + 8) - 1 == end) {
                return true // movimento válido
            }
            // se movimento é para UMA casa diagonal inferior direita ou esquerda
            if((start - 8) + 1 == end || (start - 8) - 1 == end) {
                return true // movimento válido
            }

            // se movimento é para UMA casa a direita ou a esquerda
            if((start + 1) == end || (start - 1) == end) {
                return true // movimento válido
            }
            // se movimento é para UMA casa acima ou abaixo
            if((start + 8) == end || (start - 8) == end) {
                return true // movimento válido
            }
            
            break

        }

    }

    return false

}