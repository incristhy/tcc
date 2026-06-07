from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware 
from database import engine, Base
from sqlalchemy import text

# importar models
from models.simulacao import Simulacao
from models.rodada import Rodada

# criar tabelas automaticamente
Base.metadata.create_all(bind=engine)

# importar router
from routers import simulador_router

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # libera acesso do React
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#  rotas do simulador
app.include_router(simulador_router.router)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/test-db")
def test_db():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        return {"database": "connected"}