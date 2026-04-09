import random

def executar_rodada(valor_aposta):
    """
    Executa uma rodada do simulador de apostas.

    Lógica:
    - Probabilidade de ganho menor que de perda (vantagem da casa)
    - Ganho maior que a aposta para gerar sensação de recompensa
    - Inclusão de "quase ganho" para simular efeito psicológico

    Objetivo pedagógico:
    Demonstrar como jogos de azar combinam recompensa e perda
    para manter o jogador engajado, mesmo com expectativa negativa.
    """

    # -------------------------------
    # Configuração do jogo
    # -------------------------------

    probabilidade_ganho = 0.30  # 30% de chance de ganhar
    multiplicador_ganho = 2     # ganha o dobro da aposta

    numero = random.random()

    # -------------------------------
    # Resultado da rodada
    # -------------------------------

    if numero < probabilidade_ganho:
        resultado = "ganhou"
        ganho = valor_aposta * multiplicador_ganho
    else:
        resultado = "perdeu"
        ganho = -valor_aposta

    # -------------------------------
    # Efeito psicológico: quase ganho
    # -------------------------------

    quase_ganho = False

    # 30% das derrotas parecem "quase vitória"
    if resultado == "perdeu" and random.random() < 0.3:
        quase_ganho = True

    # -------------------------------
    # Retorno
    # -------------------------------

    return {
        "resultado": resultado,
        "valor": ganho,
        "quase_ganho": quase_ganho
    }