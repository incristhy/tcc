import { useNavigate } from "react-router-dom";
import "./modulo1.css";
import { useContext, useState } from "react";
import { SimuladorContext } from "../../context/SimuladorContext";

function Modulo1() {
  const { setModulo1Completo } = useContext(SimuladorContext);
  const navigate = useNavigate();

  const [caras, setCaras] = useState(0);
  const [coroas, setCoroas] = useState(0);
  const [total, setTotal] = useState(0);
  const [resultado, setResultado] = useState("");
  const [girando, setGirando] = useState(false);

  function jogarMoeda() {
    setGirando(true);

    setTimeout(() => {
      const r = Math.random() < 0.5 ? "cara" : "coroa";
      setResultado(r);
      setTotal(prev => prev + 1);

      if (r === "cara") setCaras(prev => prev + 1);
      else setCoroas(prev => prev + 1);

      setGirando(false);
    }, 1000);
  }

  const porcentagemCaras = total ? ((caras / total) * 100).toFixed(1) : 0;
  const porcentagemCoroas = total ? ((coroas / total) * 100).toFixed(1) : 0;

  function concluirModulo() {
    setModulo1Completo(true);
    localStorage.setItem("modulo1_concluido", "true");
    navigate("/simulador");
  }

  return (
    <div className="modulo-page">

      <button className="btn-voltar" onClick={() => navigate("/")}>
        ← Voltar ao início
      </button>

      <header className="modulo-header">
        <div className="header-icon blue">🎲</div>
        <div>
          <h1>Algoritmos do Jogo de Azar</h1>
          <p className="subtitle">Desvendando a Caixa-Preta</p>
        </div>
      </header>

      <div className="intro-box-pedagogica">
        <p className="intro-text">
          Lembra da pergunta sobre por que o dono do cassino nunca fica pobre? A resposta não está na "sorte", mas na <strong>Arquitetura da Escolha</strong> e na <strong>Probabilidade Aplicada</strong>.
        </p>
        <p className="intro-text">
          Nesta etapa, vamos analisar como o sistema é programado para que a matemática trabalhe contra o jogador e como o nosso cérebro é "hackeado" para ignorar essa realidade.
        </p>
      </div>

      <div className="accordion-list">

        {/* ALEATORIEDADE E VIESES COGNITIVOS */}
        <details className="accordion-item">
          <summary>
            <div className="summary-content">
              <span className="icon-sm blue">🎲</span>
              <div>
                <strong>O Mito dos Padrões</strong>
                <p>Por que seu cérebro tenta te enganar.</p>
              </div>
            </div>
          </summary>
          <div className="accordion-body">
            <p>
              O cérebro humano evoluiu para identificar padrões em tudo (fenômeno chamado <strong>Apofenia</strong>). Em jogos de azar, isso cria a <strong>Falácia do Apostador</strong>: a crença errônea de que, se algo aconteceu muito agora, o oposto deve acontecer em breve para "equilibrar".
            </p>
            <p>
              No simulador, mesmo que saia "Cara" 10 vezes seguidas, a chance da 11ª jogada continua sendo exatamente 50%. O sistema não possui memória; a "sorte" não acumula.
            </p>
            <div className="saiba-mais-box">
              <div className="saiba-mais-header">🔍 Aprofundamento: Vieses Cognitivos</div>
              <div className="saiba-mais-content">
                A <strong>Falácia de Monte Carlo</strong> ocorreu em 1913, quando a bola de uma roleta caiu no preto 26 vezes seguidas. Apostadores perderam milhões achando que o "vermelho era inevitável". Na verdade, a chance continuava sendo a mesma em cada giro.
              </div>
              <a href="https://pm3.com.br/blog/vies-cognitivo/" target="_blank" rel="noopener noreferrer" className="artigo-link">
                Ler artigo sobre Vieses Cognitivos
              </a>
            </div>
          </div>
        </details>

        {/* PRNG - ENGENHARIA DA ALEATORIEDADE */}
        <details className="accordion-item">
          <summary>
            <div className="summary-content">
              <span className="icon-sm purple">#</span>
              <div>
                <strong>PRNG: A "Sorte" Programada</strong>
                <p>Como o computador calcula os resultados.</p>
              </div>
            </div>
          </summary>
          <div className="accordion-body">
            <p>
              Computadores não geram aleatoriedade pura. Eles utilizam o <strong>PRNG (Gerador de Números Pseudo-Aleatórios)</strong>, um algoritmo determinístico que simula o acaso através de fórmulas matemáticas complexas.
            </p>
            <p>
              Diferente de um dado físico, esses sistemas são configurados por desenvolvedores para garantir que a <strong>Margem de Lucro</strong> da plataforma seja mantida matematicamente, independente das vitórias individuais de curto prazo.
            </p>

            <div className="saiba-mais-box">
              <div className="saiba-mais-header">💻 Detalhe Técnico: Como funciona o PRNG</div>
              <div className="saiba-mais-content">
                A maioria dos jogos usa o algoritmo <strong>Mersenne Twister</strong>. Para que o jogo seja "justo", as plataformas modernas usam o sistema <strong>Provably Fair</strong>, onde o jogador pode verificar o "hash" da jogada para garantir que o resultado não foi alterado.
              </div>
              <a href="https://www-softswiss-com.translate.goog/knowledge-base/rng-igaming/?_x_tr_sl=en&_x_tr_tl=pt&_x_tr_hl=pt&_x_tr_pto=tc" target="_blank" rel="noopener noreferrer" className="artigo-link">
                Artigo: O que é RNG (Gerador de Números Aleatórios) em iGaming??
              </a>
            </div>
          </div>
        </details>

        {/* VANTAGEM DA CASA E RTP */}
        <details className="accordion-item">
          <summary>
            <div className="summary-content">
              <span className="icon-sm red">↘</span>
              <div>
                <strong>A Matemática do Desequilíbrio</strong>
                <p>O conceito de Valor Esperado Negativo.</p>
              </div>
            </div>
          </summary>
          <div className="accordion-body">
            <p style={{ fontSize: '15px', color: '#4a5568', lineHeight: '1.6' }}>
              Toda plataforma opera baseada no <strong>House Edge(Vantagem da Casa)</strong>.
              Isso significa que os prêmios pagos são sempre menores do que as chances reais de ganhar.
              A vantagem da Casa é baseada em dois pilares matemáticos fundamentais:
            </p>

            {/* PILAR 1: VALOR ESPERADO */}
            <div className="highlight-box">
              <span className="math-tag tag-red">1. Valor Esperado (EV)</span>
              <p style={{ fontSize: '14px', color: '#2d3748', margin: '5px 0' }}>
                O <strong>Expected Value</strong> é o cálculo do lucro médio de cada aposta. Nos cassinos, ele é sempre <strong>negativo</strong> para o jogador.
              </p>

              <div className="formula-display">
                EV = (P(ganhar) × Prêmio) + (P(perder) × Aposta)
              </div>

              <div style={{ fontSize: '13px', background: '#f7fafc', padding: '12px', borderRadius: '8px', marginTop: '10px', border: '1px solid #edf2f7' }}>
                <strong>Exemplo Real:</strong> Em uma roleta com 37 números (0 a 36), se você aposta R$ 10 no vermelho (18 números):<br />
                • Ganhar: 18/37 chances (R$ 10 de lucro)<br />
                • Perder: 19/37 chances (R$ 10 de prejuízo)<br />
                <strong>Resultado:</strong> <span style={{ color: '#e53e3e', fontWeight: 'bold' }}>-R$ 0,27 por rodada</span>.
              </div>
            </div>

            {/* PILAR 2: LEI DOS GRANDES NÚMEROS */}
            <div className="highlight-box" style={{ borderLeft: '4px solid #3182ce' }}>
              <span className="math-tag tag-blue">2. Lei dos Grandes Números</span>
              <p style={{ fontSize: '14px', color: '#2d3748', margin: '5px 0' }}>
                Esta lei afirma que, conforme o número de experimentos aumenta, a média dos resultados reais <strong>converge</strong> para o Valor Esperado.
              </p>

              <div style={{ display: 'flex', gap: '15px', marginTop: '15px' }}>
                <div style={{ flex: 1, padding: '10px', background: '#f0f4f8', borderRadius: '8px', fontSize: '12px' }}>
                  <strong>Curto Prazo:</strong><br />
                  Você pode ter sorte e sair no lucro. A "variância" permite ganhos temporários.
                </div>
                <div style={{ flex: 1, padding: '10px', background: '#2d3748', color: 'white', borderRadius: '8px', fontSize: '12px' }}>
                  <strong>Longo Prazo:</strong><br />
                  A sorte se dilui. Após 10.000 jogadas, é matematicamente quase impossível não estar no prejuízo previsto pelo EV.
                </div>
              </div>
            </div>

            <div style={{ padding: '15px', background: '#fffaf0', border: '1px solid #feebc8', borderRadius: '10px', marginTop: '20px' }}>
              <p style={{ margin: 0, fontSize: '14px', color: '#744210' }}>
                💡 <strong>Conclusão do Professor:</strong> O cassino não precisa que você perca <i>agora</i>. Ele só precisa que você continue jogando o suficiente para que a <strong>Lei dos Grandes Números</strong> entre em ação.
              </p>
            </div>

              <div className="saiba-mais-box">
              <a href="https://medium.com/data-hackers/lei-dos-grandes-números-e-cassinos-68148d80b38b" target="_blank" rel="noopener noreferrer" className="artigo-link">
                 Lei dos Grandes Números e Cassinos 
              </a>
            </div>
          </div>
        </details>

        {/* INDEPENDÊNCIA DE EVENTOS */}
        <details className="accordion-item">
          <summary>
            <div className="summary-content">
              <span className="icon-sm blue">📊</span>
              <div>
                <strong>Independência Estatística</strong>
                <p>Cada rodada é um novo começo isolado.</p>
              </div>
            </div>
          </summary>
          <div className="accordion-body">
            <p>
              Na estatística, dizemos que as rodadas são <strong>Eventos Independentes</strong>. O resultado de um giro não tem "fio condutor" com o próximo.
            </p>
            <p>
              A ideia de "recuperar o prejuízo" é um erro de lógica perigoso. Como o algoritmo não tem memória do seu histórico de perdas, cada nova aposta é um risco isolado com as mesmas chances desfavoráveis de antes.
            </p>
            <div className="saiba-mais-box">
              <div className="saiba-mais-header">🧠 Conceito: Eventos Independentes vs Dependentes</div>
              <div className="saiba-mais-content">
                No Baralho (Blackjack), os eventos são <strong>dependentes</strong> (se sai um Ás, há menos Ases no monte). Já em Slots e Roletas, os eventos são <strong>independentes</strong>. Confundir esses dois conceitos é o que leva a estratégias de apostas desastrosas.
              </div>
              <a href="https://www.consultingclub.com.br/post/por-trás-dos-panos-o-mundo-dos-cassinos-e-a-matemática-que-o-rege" target="_blank" rel="noopener noreferrer" className="artigo-link">
                Artigo: Por trás dos panos: o mundo dos cassinos e a matemática que o rege
              </a>
            </div>
          </div>
        </details>

        <div className="accordion-list">
          { }

          {/* ACCORDION DO VÍDEO */}
          <details className="accordion-item">
            <summary>
              <div className="summary-content">
                <span className="icon-sm purple">🎬</span>
                <div>
                  <strong>Vídeo: A Engenharia por Trás</strong>
                  <p>Análise técnica sobre sistemas de apostas.</p>
                </div>
              </div>
            </summary>
            <div className="accordion-body">
              <div className="video-container">
                <iframe
                  src="https://www.youtube.com/embed/gp7tck2QHkk"
                  title="Dev Gio"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="video-footer-context">
                <p>
                  <strong>Referência:</strong> O desenvolvedor <strong>Dev Gio</strong> detalha como a arquitetura das plataformas é desenhada para ser lucrativa e por que métodos de "hackear" o sistema são matematicamente impossíveis.
                </p>
              </div>
            </div>
          </details>

          {/* ACCORDION DO EXPERIMENTO */}
          <details className="accordion-item">
            <summary>
              <div className="summary-content">
                <span className="icon-sm red">🪙</span>
                <div>
                  <strong>Laboratório de Probabilidade</strong>
                  <p>Teste a Lei dos Grandes Números na prática.</p>
                </div>
              </div>
            </summary>
            <div className="accordion-body">
              <section className="experimento">
                <div className="moeda-container">
                  <div className={`moeda ${girando ? "girando" : ""}`}>
                    {resultado === "cara" ? "🙂" : resultado === "coroa" ? "🦅" : "?"}
                  </div>
                </div>

                <button onClick={jogarMoeda} className="btn-moeda" disabled={girando}>
                  {girando ? "Lançando..." : "Lançar Moeda"}
                </button>

                {total > 0 && (
                  <div className="resultado">
                    <p><strong>Total de Lançamentos:</strong> {total}</p>
                    <p>Caras (Azul): {caras} ({porcentagemCaras}%)</p>
                    <div className="barra"><div className="cara-bar" style={{ width: `${porcentagemCaras}%` }}></div></div>

                    <p>Coroas (Vermelho): {coroas} ({porcentagemCoroas}%)</p>
                    <div className="barra"><div className="coroa-bar" style={{ width: `${porcentagemCoroas}%` }}></div></div>
                  </div>
                )}

                {/* NOVA EXPLICAÇÃO DETALHADA */}
                <div className="explicacao-detalhada">
                  <h5>📚 O que isso prova?</h5>
                  <p>
                    Este experimento demonstra a <strong>Lei dos Grandes Números</strong>.
                    No início (com poucos lançamentos), você pode ver resultados como 80% Cara e 20% Coroa. Isso é a <strong>variância</strong>.
                  </p>
                  <p>
                    Porém, conforme o <strong>Total</strong> aumenta (chegando a 50, 100 lançamentos), as barras tendem a se equilibrar em 50%. Em jogos de azar, as casas usam essa mesma lei: elas não precisam ganhar de você em <em>todas</em> as rodadas, elas só precisam que você jogue <strong>muitas vezes</strong> para que a estatística de lucro delas se confirme.
                  </p>
                </div>
              </section>
            </div>
          </details>
        </div>

      </div>



      <section className="pontos-chave">
        <h4>Pontos-chave para lembrar</h4>
        <ul>
          <li><span>1</span> Cada rodada é independente.</li>
          <li><span>2</span> Ganhos são temporários, perdas acumulam.</li>
          <li><span>3</span> O sistema favorece a casa.</li>
        </ul>
      </section>

      <button className="botao-concluir" onClick={concluirModulo}>
        Concluir Módulo e Ir para o Simulador 🎮
      </button>

    </div>
  );
}

export default Modulo1;