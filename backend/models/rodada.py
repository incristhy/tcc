from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey, Boolean
from database import Base
import datetime

class Rodada(Base):
    __tablename__ = "rodada"

    id = Column(Integer, primary_key=True, index=True)

    simulacao_id = Column(Integer, ForeignKey("simulacao.id"))

    valor_aposta = Column(Float)
    resultado = resultado = Column(String(50))

    valor_ganho = Column(Float)
    saldo_apos = Column(Float)

    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    quase_ganho = Column(Boolean, default=False) 