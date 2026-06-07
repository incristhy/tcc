<<<<<<< HEAD
//const API_URL = "http://127.0.0.1:8000/simulador";
=======
>>>>>>> 16409a421d825879599e18badffce766e5f32639
const API_URL = "https://tcc-production-ec49.up.railway.app/simulador";

// Criar simulação
export async function criarSimulacao() {
  const response = await fetch(`${API_URL}/criar`, {
    method: "POST"
  });

  return response.json();
}

// Fazer aposta
export async function apostar(simulacao_id, valor) {
  const response = await fetch(`${API_URL}/apostar`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      simulacao_id: simulacao_id,
      valor: valor
    })
  });

  return response.json();
}
