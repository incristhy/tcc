from fastapi import APIRouter, Depends
from database import get_db
from services.simulador_service import criar_simulacao, apostar
from schemas.aposta_schema import ApostaRequest

router = APIRouter(
    prefix="/simulador",
    tags=["Simulador"]
)


# =========================
# Criar simulação
# =========================
@router.post("/criar")
def criar(db=Depends(get_db)):

    simulacao = criar_simulacao(db)

    saldo_atual = (
    simulacao.saldo_inicial
    + simulacao.total_ganho
    - simulacao.total_perdido
)

    return {
        "id": simulacao.id,
        "saldo_inicial": simulacao.saldo_inicial,
        "saldo": saldo_atual
    }


# =========================
# Apostar
# =========================
@router.post("/apostar")
def realizar_aposta(dados: ApostaRequest, db=Depends(get_db)):
    print("DADOS RECEBIDOS:", dados)
    resultado = apostar(db, dados)

    return resultado