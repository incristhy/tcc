import random

def executar_rodada(valor_aposta):
    
    # Probabilidade baseada em House Edge de 5% (RTP de 95%)
    # Isso significa que, em média, o jogador perde 5% do valor apostado ao longo do tempo.
    #
    # Cálculo da expectativa:
    # 47,5% de chance de ganhar (lucro de 1x a aposta)
    # 52,5% de chance de perder (perda de 1x a aposta)
    #
    # 0.475 * (+1) + 0.525 * (-1) = -0.05
    #
    # Ou seja:
    # A cada rodada, o jogador perde em média 5% da aposta,
    # garantindo a vantagem da casa, mesmo que existam ganhos pontuais.

    probabilidade_ganho = 0.475  # 47,5%

    numero = random.random()

    if numero < probabilidade_ganho:
        resultado = "ganhou"
        ganho = valor_aposta  # lucro de 1x a aposta
    else:
        resultado = "perdeu"
        ganho = -valor_aposta

    return {
        "resultado": resultado,
        "valor": ganho
    }

#Mesmo quando o jogador ganha, o valor recebido é proporcionalmente menor em relação às perdas
#  possíveis, o que gera uma expectativa negativa ao longo do tempo, simulando o comportamento 
# real de jogos de azar.