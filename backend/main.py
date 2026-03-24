from fastapi import FastAPI
from database import engine
from sqlalchemy import text

# importar router
from routers import simulador_router

app = FastAPI()

# incluir rotas do simulador
app.include_router(simulador_router.router)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/test-db")
def test_db():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        return {"database": "connected"}