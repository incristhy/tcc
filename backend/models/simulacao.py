from sqlalchemy import Column, Integer, Float, DateTime
from database import Base
import datetime

class Simulacao(Base):
    __tablename__ = "simulacao"

    id = Column(Integer, primary_key=True, index=True)
    data_inicio = Column(DateTime, default=datetime.datetime.utcnow)
    data_fim = Column(DateTime, nullable=True)

    saldo_inicial = Column(Float, default=100)
    saldo_final = Column(Float, nullable=True)

    total_apostado = Column(Float, default=0)
    total_ganho = Column(Float, default=0)
    total_perdido = Column(Float, default=0)

    total_rodadas = Column(Integer, default=0)