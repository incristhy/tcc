from models.simulacao import Simulacao
from models.rodada import Rodada
from services.motor_simulador import executar_rodada


# =========================
# Criar simulação
# =========================
def criar_simulacao(db):

    simulacao = Simulacao(
        saldo_inicial=100
    )

    db.add(simulacao)
    db.commit()
    db.refresh(simulacao)

    return simulacao


# =========================
# Buscar simulação
# =========================
def buscar_simulacao(db, simulacao_id):

    return db.query(Simulacao).filter(
        Simulacao.id == simulacao_id
    ).first()


# =========================
# Apostar (MOTOR COMPLETO)
# =========================
def apostar(db, dados):

    valor_aposta = dados.valor
    simulacao_id = dados.simulacao_id

    if valor_aposta is None or simulacao_id is None:
        return {"erro": "Dados incompletos"}

    simulacao = buscar_simulacao(db, simulacao_id)

    if not simulacao:
        return {"erro": "Simulação não encontrada"}

    # =========================
    # 🔒 LIMITE DE RODADAS (NOVO)
    # =========================
    MAX_RODADAS = 30

    if simulacao.total_rodadas >= MAX_RODADAS:
        return {"erro": "Limite de rodadas atingido"}

    # =========================
    # saldo atual
    # =========================
    saldo_atual = (
        simulacao.saldo_inicial
        + simulacao.total_ganho
        - simulacao.total_perdido
    )

    if saldo_atual < valor_aposta:
        return {"erro": "Saldo insuficiente"}

    # =========================
    # MOTOR
    # =========================
    resultado = executar_rodada(valor_aposta)

    saldo_apos = saldo_atual + resultado["valor"]

    # =========================
    # SALVAR RODADA (COM QUASE GANHO)
    # =========================
    nova_rodada = Rodada(
        valor_aposta=valor_aposta,
        resultado=resultado["resultado"],
        valor_ganho=resultado["valor"],
        saldo_apos=saldo_apos,
        simulacao_id=simulacao_id,
        quase_ganho=resultado["quase_ganho"]  # 👈 NOVO
    )

    db.add(nova_rodada)

    # =========================
    # ATUALIZAR SIMULAÇÃO
    # =========================
    simulacao.total_apostado += valor_aposta
    simulacao.total_rodadas += 1

    if resultado["valor"] > 0:
        simulacao.total_ganho += resultado["valor"]
    else:
        simulacao.total_perdido += abs(resultado["valor"])

    simulacao.saldo_final = saldo_apos

    db.commit()
    db.refresh(simulacao)

    # =========================
    # RETORNO (COM QUASE GANHO)
    # =========================
    return {
        "resultado": resultado["resultado"],
        "valor": resultado["valor"],
        "quase_ganho": resultado["quase_ganho"],  # 👈 NOVO
        "saldo_atual": saldo_apos,
        "total_apostado": simulacao.total_apostado,
        "total_perdido": simulacao.total_perdido,
        "total_ganho": simulacao.total_ganho,
        "total_rodadas": simulacao.total_rodadas
    }