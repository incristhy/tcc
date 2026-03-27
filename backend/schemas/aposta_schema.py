from pydantic import BaseModel

class ApostaRequest(BaseModel):
    simulacao_id: int
    valor: float