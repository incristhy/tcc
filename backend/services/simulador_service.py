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
# Atualizar simulação
# =========================
def atualizar_simulacao(db, simulacao):

    db.commit()
    db.refresh(simulacao)

    return simulacao


# =========================
# Apostar (MOTOR COMPLETO)
# =========================
def apostar(db, dados):

    # =========================
    # 1️⃣ Receber dados da requisição
    # =========================
    valor_aposta = dados.valor
    simulacao_id = dados.simulacao_id

    # Validação básica
    if valor_aposta is None or simulacao_id is None:
        return {"erro": "Dados incompletos"}

    # =========================
    # 2️⃣ Buscar simulação no banco
    # =========================
    simulacao = buscar_simulacao(db, simulacao_id)

    if not simulacao:
        return {"erro": "Simulação não encontrada"}

    # =========================
    # 3️⃣ Calcular saldo atual
    # =========================
    # saldo = saldo inicial + ganhos - perdas
    saldo_atual = (
        simulacao.saldo_inicial
        + simulacao.total_ganho
        - simulacao.total_perdido
    )

    # =========================
    # 4️⃣ Validar saldo
    # =========================
    if saldo_atual < valor_aposta:
        return {"erro": "Saldo insuficiente"}

    # =========================
    # 5️⃣ Executar motor do simulador
    # =========================
    resultado = executar_rodada(valor_aposta)

    # =========================
    # 6️⃣ Calcular saldo após a rodada
    # =========================
    saldo_apos = saldo_atual + resultado["valor"]

    # =========================
    # 7️⃣ Criar registro da rodada
    # =========================
    nova_rodada = Rodada(
        valor_aposta=valor_aposta,
        resultado=resultado["resultado"],
        valor_ganho=resultado["valor"],  # positivo (ganho) ou negativo (perda)
        saldo_apos=saldo_apos,
        simulacao_id=simulacao_id
    )

    db.add(nova_rodada)

    # =========================
    # 8️⃣ Atualizar métricas da simulação
    # =========================
    simulacao.total_apostado += valor_aposta
    simulacao.total_rodadas += 1

    if resultado["valor"] > 0:
        simulacao.total_ganho += resultado["valor"]
    else:
        simulacao.total_perdido += abs(resultado["valor"])

    # =========================
    # 9️⃣ Atualizar saldo final
    # =========================
    simulacao.saldo_final = saldo_apos

    # =========================
    # 🔟 Salvar alterações no banco
    # =========================
    db.commit()
    db.refresh(simulacao)

    # =========================
    # 1️⃣1️⃣ Retornar resposta
    # =========================
    return {
        "resultado": resultado["resultado"],
        "valor": resultado["valor"],
        "saldo_atual": saldo_apos,
        "total_apostado": simulacao.total_apostado,
        "total_perdido": simulacao.total_perdido,
        "total_ganho": simulacao.total_ganho,
        "total_rodadas": simulacao.total_rodadas
    }