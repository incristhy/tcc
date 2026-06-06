import { useNavigate } from "react-router-dom";
import '../Modulo1/modulo1.css'; // Reaproveita a estrutura base
import './modulo2.css';
import { useContext, useState } from "react";
import { SimuladorContext } from "../../context/SimuladorContext";

const Modulo2 = () => {

  const {setModulo2Completo} = useContext(SimuladorContext);
  const navigate = useNavigate();

  function concluirModulo() {
    setModulo2Completo(true);
    localStorage.setItem("modulo2_concluido", "true");
    navigate("/modulo4");
  }

  return (
    <div className="modulo-page">

      <button className="btn-voltar" onClick={() => navigate("/")}>
        ← Voltar ao início
      </button>

      <header className="modulo-header">
        <div className="header-icon red">🧠</div>
        <div>
          <h1>Sinais de Alerta</h1>
          <p className="subtitle">A Psicologia do Jogo e os Gatilhos de Vício</p>
        </div>
      </header>

      <p className="intro-text">
       Por que é tão difícil parar de clicar quando estamos perdendo? Entender como o nosso cérebro reage aos estímulos visuais e sonoros das apostas é o primeiro passo para manter o controle.
      </p>

      {/* BLOCO: O QUE É LUDOPATIA */}
      <section className="info-box" style={{ background: '#fff', border: '1px solid #e2e8f0', padding: '25px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>O Mecanismo da Dependência</h3>
        <p>A <strong>ludopatia</strong>, também conhecida como jogo patológico ou transtorno do jogo, é caracterizada pela <strong>incapacidade de controlar o impulso de jogar</strong>, mesmo quando isso causa prejuízos financeiros, emocionais e sociais graves.</p>
        <p>O cérebro de pessoas com ludopatia responde aos jogos de forma similar à <strong>dependência química</strong>, liberando dopamina (neurotransmissor do prazer) e criando um ciclo vicioso de busca por essa sensação.</p>
      </section>

      {/* BLOCO: SINAIS DE ALERTA */}
      <div className="alert-container">
        <div className="alert-header">
          <span>⚠️</span> Sinais de Alerta
        </div>
        <div className="alert-grid">
          <div className="alert-item"><span className="icon-circle">❗</span> Jogar com dinheiro que não pode perder</div>
          <div className="alert-item"><span className="icon-circle">❗</span> Mentir sobre gastos com jogo</div>
          <div className="alert-item"><span className="icon-circle">❗</span> Tentar recuperar perdas<strong>(chasing)</strong></div>
          <div className="alert-item"><span className="icon-circle">❗</span> Negligenciar responsabilidades</div>
          <div className="alert-item"><span className="icon-circle">❗</span> Irritação quando não está jogando</div>
          <div className="alert-item"><span className="icon-circle">❗</span> Pedir dinheiro emprestado para jogar</div>
        </div>
      </div>

      {/* BLOCO ISOLADO: O CICLO DO CHASING */}
      <div className="chasing-card">
        <div className="chasing-header">
          <div className="chasing-icon">🔄</div>
          <h3 style={{ margin: 0 }}>O Ciclo do "Chasing"</h3>
        </div>

        <p className="intro-text" style={{ fontSize: '15px', marginBottom: '25px' }}>
          Um dos comportamentos mais perigosos é o "chasing" - tentar recuperar perdas apostando cada vez mais. Esse ciclo funciona assim:
        </p>

        <div className="ciclo-lista">
          {/* Passo 1 */}
          <div className="ciclo-step step-1">
            <div className="step-number">1</div>
            <div className="step-content">
              <strong>Perda inicial</strong>
              <p>Você perde dinheiro em uma aposta</p>
            </div>
          </div>

          {/* Passo 2 */}
          <div className="ciclo-step step-2">
            <div className="step-number">2</div>
            <div className="step-content">
              <strong>Frustração e desejo de recuperação</strong>
              <p>Sensação de que "precisa ganhar de volta"</p>
            </div>
          </div>

          {/* Passo 3 */}
          <div className="ciclo-step step-3">
            <div className="step-number">3</div>
            <div className="step-content">
              <strong>Apostas maiores e mais frequentes</strong>
              <p>Tentativa desesperada de recuperar o prejuízo</p>
            </div>
          </div>

          {/* Passo 4 */}
          <div className="ciclo-step step-4">
            <div className="step-number">4</div>
            <div className="step-content">
              <strong>Perdas ainda maiores</strong>
              <p>O ciclo recomeça, agravando o problema</p>
            </div>
          </div>
        </div>
      </div>

      {/* BLOCO DE CONSCIENTIZAÇÃO E REFLEXÃO */}
      <section className="reflexao-box">
        <div className="reflexao-title">
          <div style={{ background: '#ed8936', color: 'white', width: '35px', height: '35px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
            🧠
          </div>
          <h3>Espaço de Reflexão e Consciência</h3>
        </div>

        <p className="intro-text" style={{ fontSize: '15px', color: '#718096', marginBottom: '30px' }}>
          Este espaço é para você pausar e avaliar o que aprendeu, além de refletir sobre o seu próprio comportamento.
        </p>

        {/* SUB-SEÇÃO 1: QUIZ */}
        <div className="reflexao-subsection">
          <h4>Pare e avalie-se: Nos últimos 12 meses, você já sentiu...</h4>

          <div className="quiz-pergunta">
            <div className="checkbox-fake"></div>
            <span>Necessidade de apostar quantias maiores para sentir excitação?</span>
          </div>

          <div className="quiz-pergunta">
            <div className="checkbox-fake"></div>
            <span>Inquietude ou irritabilidade ao tentar parar de jogar?</span>
          </div>

          <div className="quiz-pergunta">
            <div className="checkbox-fake"></div>
            <span>A sensação de "precisar recuperar" o que perdeu (chasing)?</span>
          </div>
        </div>

        {/* SUB-SEÇÃO 2: MITOS vs VERDADES */}
        <div className="reflexao-subsection">
          <h4>Não caia nestas armadilhas mentais:</h4>

          <div className="mv-row">
            <div className="mv-card mito">
              <span className="mv-label">❌ MITO</span>
              "Continuar jogando é a única forma de recuperar o que perdi."
            </div>
            <div className="mv-card verdade">
              <span className="mv-label">✅ VERDADE</span>
              Tentar recuperar o dinheiro é o gatilho para o vício (Ludopatia).
            </div>
          </div>

          <div className="mv-row">
            <div className="mv-card mito">
              <span className="mv-label">❌ MITO</span>
              "Eu consigo parar quando eu quiser, eu tenho controle."
            </div>
            <div className="mv-card verdade">
              <span className="mv-label">✅ VERDADE</span>
              O vício é um transtorno cerebral. Aceitar ajuda é sinal de força.
            </div>
          </div>
        </div>

        {/* SUB-SEÇÃO 3: BIBLIOTECA */}
        <div className="reflexao-subsection" style={{ marginBottom: 0 }}>
          <h4 style={{ marginBottom: '10px' }}>Estude mais sobre o assunto:</h4>
          <a href="https://drauziovarella.uol.com.br/podcasts/drauziocast/ludopatia-como-ocorre-o-vicio-em-jogos-de-azar/" target="_blank" rel="noreferrer" className="biblioteca-link">
            Ludopatia: como ocorre o vício em jogos de azar? (Drauzio Varella)
          </a>
          <a href="https://www.hospitaloswaldocruz.org.br/levecomvoce/vicio-em-apostas-quando-o-jogo-se-torna-uma-prisao/" target="_blank" rel="noreferrer" className="biblioteca-link">
            Vício em Apostas: Quando o jogo se torna uma prisão (Hosp. Oswaldo Cruz)
          </a>
        </div>
      </section>

      {/* BLOCO: ONDE BUSCAR AJUDA */}
      <div className="ajuda-container">
        <h4 style={{ marginTop: 0, color: '#276749' }}>Onde Buscar Ajuda?</h4>
        <p style={{ fontSize: '14px', color: '#2f855a', marginBottom: '20px' }}>Se você ou alguém próximo apresenta sinais, há apoio gratuito disponível:</p>

        <div className="ajuda-item">
          <div className="ajuda-icon" style={{ background: '#38a169', color: 'white' }}>🤝</div>
          <div>
            <strong>Jogadores Anônimos</strong>
            <p style={{ margin: 0, fontSize: '13px', color: '#4a5568' }}>Grupos de apoio mútuo em todo o Brasil.</p>
          </div>
        </div>

        <div className="ajuda-item">
          <div className="ajuda-icon" style={{ background: '#3182ce', color: 'white' }}>📞</div>
          <div>
            <strong>Centro de Valorização da Vida (CVV) - Ligue 188</strong>
            <p style={{ margin: 0, fontSize: '13px', color: '#4a5568' }}>Apoio emocional e prevenção 24h.</p>
          </div>
        </div>

        <div className="ajuda-item">
          <div className="ajuda-icon" style={{ background: '#e53e3e', color: 'white' }}>🏥</div>
          <div>
            <strong>Atendimento Psicológico</strong>
            <p style={{ margin: 0, fontSize: '13px', color: '#4a5568' }}>Procure o CAPS ou profissionais especializados.</p>
          </div>
        </div>
      </div>


      <button className="botao-concluir" onClick={concluirModulo}>
        Concluir e Ver Estratégias de Proteção 🛡️
      </button>
    </div>
  );
};

export default Modulo2;