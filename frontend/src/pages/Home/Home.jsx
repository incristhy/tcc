import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SimuladorContext } from "../../context/SimuladorContext"; // Ajuste o caminho se necessário
import "./home.css";

function Home() {
  const navigate = useNavigate();

  // Pegamos o estado global do seu Contexto
  const {
    modulo1Completo,
    simuladorCompleto,
    modulo2Completo,
    modulo4Completo
  } = useContext(SimuladorContext);

  return (
    <div className="home-wrapper">
      <div className="home-container">
        <header className="home-header">
          <span className="badge-eco"> Educação • Conscientização • Prevenção</span>
          <h1 className="home-title">Cassinos Online: O Que Existe por Trás do Jogo</h1>
          <p className="home-subtitle">
             Um guia interativo para entender como os algoritmos funcionam, identificar riscos e proteger sua saúde financeira. <strong>Este recurso não incentiva a prática de apostas.</strong>
          </p>
        </header>

        <div className="cards-grid">

          {/* Módulo 1: Sempre Ativo */}
          <div className="card active" onClick={() => navigate("/modulo1")}>
            <div className="card-icon icon-blue">🎲</div>
            <div className="card-content">
              <h3>Algoritmos do Jogo de Azar</h3>
              <p>Descubra como o PRNG (Gerador de Números Pseudoaleatórios) é programado para garantir que a vantagem seja sempre da casa.</p>
              <span className="card-link">
                {modulo1Completo ? "Revisar conteúdo →" : "Acessar módulo →"}
              </span>
            </div>
            {modulo1Completo && <span className="check-badge">✓ Concluído</span>}
          </div>

          {/* Simulador: Só libera se M1 estiver completo */}
          <div
            className={`card ${modulo1Completo ? "active" : "locked"}`}
            onClick={() => {
              if (modulo1Completo) {
                console.log("Navegando para o simulador..."); // Adicione esse log para testar no console (F12)
                navigate("/simulador");
              } else {
                alert("Você precisa concluir o Módulo 1 primeiro!");
              }
            }}
          >
            <div className="card-icon icon-green">🐍</div>
            <div className="card-content">
              <h3>Simulador: A Cobrinha</h3>
              <p>Teste sua sorte no simulador e visualize, em tempo real, como os algoritmos de apostas se comportam na prática.</p>
              <span className="card-link">
                {modulo1Completo ? "Iniciar Simulação →" : "🔒 Bloqueado"}
              </span>
            </div>
            {simuladorCompleto && <span className="check-badge">✓ Concluído</span>}
          </div>



          {/* Módulo 2: Só libera se M1 e Simulador estiver completo */}
          <div
            className={`card ${simuladorCompleto ? "active" : "locked"}`}
            onClick={() => simuladorCompleto && navigate("/modulo2")}
          >
            <div className="card-icon icon-pink">🧠</div>
            <div className="card-content">
              <h3>Sinais de Alerta</h3>
              <p>Aprenda a identificar os primeiros sinais da ludopatia (vício em jogos) e entenda como funciona o ciclo da dependência química no cérebro.</p>
              <span className="card-link">
                {simuladorCompleto
                  ? (modulo2Completo ? "Revisar →" : "Acessar módulo →")
                  : "🔒 Bloqueado"}
              </span>
            </div>
            {modulo2Completo && <span className="check-badge">✓ Concluído</span>}
          </div>

          <div
            className={`card ${modulo2Completo ? "active" : "locked"}`}
            onClick={() => modulo2Completo && navigate("/modulo4")}
          >
            <div className="card-icon icon-purple">📊</div>
            <div className="card-content">
              <h3>Guia de Proteção e Realidade</h3>
              <p>Perdeu dinheiro? Saiba quais medidas tomar, como buscar ajuda e entenda o impacto real das apostas na sua vida financeira e pessoal.</p>
              <span className="card-link">
                {modulo2Completo
                  ? (modulo4Completo ? "Revisar →" : "Acessar módulo →")
                  : "🔒 Bloqueado"}
              </span>
            </div>
            {modulo4Completo && <span className="check-badge">✓ Concluído</span>}
          </div>


        </div>
      </div>
    </div >
  );
}

export default Home;