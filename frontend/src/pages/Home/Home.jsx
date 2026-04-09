import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SimuladorContext } from "../../context/SimuladorContext"; // Ajuste o caminho se necessário
import "./home.css";

function Home() {
  const navigate = useNavigate();
  
  // Pegamos o estado global do seu Contexto
  const { modulo1Completo, modulo2Completo } = useContext(SimuladorContext);

  return (
    <div className="home-wrapper">
      <div className="home-container">
        <header className="home-header">
          <span className="badge-eco">Educação e Consciência</span>
          <h1 className="home-title">Bem-vindo ao A Cobrinha</h1>
          <p className="home-subtitle">
            Recurso interativo para entender probabilidade e os riscos da ludopatia.
          </p>
        </header>

        <div className="cards-grid">
          {/* Módulo 1: Sempre Ativo */}
          <div className="card active" onClick={() => navigate("/modulo1")}>
            <div className="card-icon icon-blue">🎲</div>
            <div className="card-content">
              <h3>Probabilidade e Jogos</h3>
              <p>Entenda o azar e como o PRNG funciona.</p>
              <span className="card-link">
                {modulo1Completo ? "Revisar conteúdo →" : "Acessar módulo →"}
              </span>
            </div>
            {modulo1Completo && <span className="check-badge">✓ Concluído</span>}
          </div>

          {/* Módulo 2: Só libera se M1 estiver completo */}
          <div 
            className={`card ${modulo1Completo ? "active" : "locked"}`} 
            onClick={() => modulo1Completo && navigate("/modulo2")}
          >
            <div className="card-icon icon-pink">🧠</div>
            <div className="card-content">
              <h3>Ludopatia e Riscos</h3>
              <p>Sinais de alerta e o ciclo vicioso do vício.</p>
              <span className="card-link">
                {modulo1Completo ? (modulo2Completo ? "Revisar →" : "Acessar módulo →") : "🔒 Bloqueado"}
              </span>
            </div>
            {modulo2Completo && <span className="check-badge">✓ Concluído</span>}
          </div>

          {/* Simulador: Só libera se M1 E M2 estiverem completos */}
          <div 
            className={`card ${modulo1Completo && modulo2Completo ? "active-sim" : "locked"}`}
            onClick={() => (modulo1Completo && modulo2Completo) && navigate("/simulador")}
          >
            <div className="card-icon icon-green">🐍</div>
            <div className="card-content">
              <h3>Simulador: A Cobrinha</h3>
              <p>Experimente na prática e analise as estatísticas.</p>
              <span className="card-link">
                {modulo1Completo && modulo2Completo ? "Iniciar Simulação →" : "🔒 Bloqueado"}
              </span>
            </div>
          </div>
        </div>

        {/* Removida a barra de progresso grande, mantendo apenas o aviso ético compactado */}
        <section className="objetivo-box">
          <div className="bulb-container">💡</div>
          <div className="objetivo-text">
            <h4>Objetivo Educacional</h4>
            <p>Consciência crítica sobre riscos matemáticos. Não incentivamos apostas.</p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;