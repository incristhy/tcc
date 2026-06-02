import random


def executar_rodada(valor_aposta):
    """
    Executa uma rodada do simulador de apostas.

    Lógica:
    - Probabilidade de ganho menor que de perda (vantagem da casa)
    - Em caso de vitória, o jogador recebe 2x o valor apostado
    - Isso permite recuperar perdas anteriores e gerar lucro temporário
    - Inclusão de "quase ganho" para simular efeito psicológico

    Exemplo:
    Saldo = R$90
    Aposta = R$10

    Se perder:
    Saldo = R$80

    Se ganhar:
    Recebe R$20 (2x a aposta)
    Saldo = R$110

    Objetivo pedagógico:
    Demonstrar como jogos de azar combinam recompensas ocasionais,
    quase ganhos e expectativa negativa para manter o jogador
    engajado por mais tempo.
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