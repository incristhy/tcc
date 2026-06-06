import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { SimuladorContext } from "../../context/SimuladorContext";
import './Modulo4.css';


const Modulo4 = () => {

  const navigate = useNavigate();
  const { setModulo4Completo } = useContext(SimuladorContext);
  const [respostaFinal, setRespostaFinal] = useState(null);

  // Controla a exibição da tela de encerramento do guia
  const [jornadaConcluida, setJornadaConcluida] = useState(false);

  const finalizarTudo = () => {
    setModulo4Completo(true);
    localStorage.setItem("modulo4_concluido", "true");
    setJornadaConcluida(true); // Ativa o encerramento na tela
  };

  // 🏁 TELA DE ENCERRAMENTO DO GUIA (REMODELADA COM FEEDBACK PERSONALIZADO)
  if (jornadaConcluida) {
    return (
      <div className="modulo4-container finalizacao-tela fade-in" style={{ padding: '40px 20px' }}>
        <div className="card-sucesso-final" style={{ maxWidth: '720px', margin: '0 auto', background: '#ffffff', borderRadius: '16px', padding: '35px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>

          <div style={{ textAlign: 'center' }}>
            <div className="escudo-animado" style={{ fontSize: '3rem', marginBottom: '10px' }}>🛡️</div>
            <h2 style={{ color: '#2d3748', fontSize: '26px', marginBottom: '5px', fontWeight: '700' }}>Jornada de Consciência Concluída!</h2>
            <p style={{ color: '#718096', fontSize: '15px', marginTop: '0' }}>Você passou por todas as etapas da simulação crítica.</p>
          </div>

          <hr style={{ border: '0', height: '1px', background: '#e2e8f0', margin: '25px 0' }} />

          {/* 🧠 O GANCHO PEDAGÓGICO: RETORNO À PERGUNTA INICIAL */}
          <div className="mediacao-final-box" style={{ background: '#f7fafc', padding: '25px', borderRadius: '12px', border: '1px solid #e2e8f0', textAlign: 'left', marginBottom: '25px' }}>
            <h3 style={{ fontSize: '17px', color: '#1a202c', marginTop: '0', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700' }}>
              <span>💡</span> Reavaliando a Pergunta Inicial:
            </h3>

            <h4 style={{ color: '#2d3748', fontSize: '18px', fontWeight: '600', background: '#fff', padding: '16px', borderRadius: '8px', borderLeft: '4px solid #ffb703', margin: '15px 0 20px 0', lineHeight: '1.4' }}>
              Se o jogo é "aleatório", por que o dono do cassino nunca fica pobre? 💸
            </h4>

            <p style={{ color: '#4a5568', fontSize: '14px', marginBottom: '20px', lineHeight: '1.5' }}>
              Depois de passar pela teoria, pela prática do simulador e pela reflexão, <strong>qual das afirmações abaixo melhor representa a sua percepção real agora?</strong> Escolha a que faz mais sentido para você:
            </p>

            {/* OPÇÕES DE COMPREENSÃO PROGRESSIVA */}
            <div className="opcoes-reflexao" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>

              {/* Opção 1: Percepção Inicial / Senso Comum */}
              <label style={{
                display: 'flex', alignItems: 'center', padding: '16px', borderRadius: '10px', border: respostaFinal === 'sorte' ? '2px solid #ed8936' : '1px solid #e2e8f0',
                background: respostaFinal === 'sorte' ? '#fffaf0' : '#fff', cursor: 'pointer', transition: 'all 0.2s', fontSize: '14.5px', color: '#2d3748'
              }} onClick={() => setRespostaFinal('sorte')}>
                <input type="radio" name="reflexao-final" checked={respostaFinal === 'sorte'} readOnly style={{ marginRight: '14px', transform: 'scale(1.2)' }} />
                <span>Ainda acho que é principalmente sorte ou azar de cada rodada.</span>
              </label>

              {/* Opção 2: Percepção Intermediária / Foco no Acumulado */}
              <label style={{
                display: 'flex', alignItems: 'center', padding: '16px', borderRadius: '10px', border: respostaFinal === 'acumulado' ? '2px solid #3182ce' : '1px solid #e2e8f0',
                background: respostaFinal === 'acumulado' ? '#ebf8ff' : '#fff', cursor: 'pointer', transition: 'all 0.2s', fontSize: '14.5px', color: '#2d3748'
              }} onClick={() => setRespostaFinal('acumulado')}>
                <input type="radio" name="reflexao-final" checked={respostaFinal === 'acumulado'} readOnly style={{ marginRight: '14px', transform: 'scale(1.2)' }} />
                <span>Percebi que ganhar algumas vezes não significa ter lucro no longo prazo.</span>
              </label>

              {/* Opção 3: Percepção Crítica Integrada / Sistêmica */}
              <label style={{
                display: 'flex', alignItems: 'center', padding: '16px', borderRadius: '10px', border: respostaFinal === 'sistemica' ? '2px solid #38a169' : '1px solid #e2e8f0',
                background: respostaFinal === 'sistemica' ? '#f0fff4' : '#fff', cursor: 'pointer', transition: 'all 0.2s', fontSize: '14.5px', color: '#2d3748'
              }} onClick={() => setRespostaFinal('sistemica')}>
                <input type="radio" name="reflexao-final" checked={respostaFinal === 'sistemica'} readOnly style={{ marginRight: '14px', transform: 'scale(1.2)' }} />
                <span>Percebi que o sistema combina vantagem matemática e estímulos psicológicos para manter o jogador apostando.</span>
              </label>
            </div>
          </div>

          {/* FEEDBACK PERSONALIZADO DINÂMICO */}
          {respostaFinal === 'sorte' && (
            <div className="feedback-box fade-in" style={{ background: '#fffaf0', color: '#c05621', padding: '18px', borderRadius: '10px', fontSize: '14px', marginBottom: '25px', borderLeft: '4px solid #dd6b20', lineHeight: '1.6' }}>
              <strong>🔍 Uma nova perspectiva para refletir:</strong> Você ainda atribui o resultado principalmente ao acaso. Repare que, mesmo em uma experiência curta no simulador, foi possível observar perdas acumuladas apesar de algumas vitórias pontuais. No longo prazo, a vantagem matemática do sistema tende a prevalecer sobre a sorte.
            </div>
          )}

          {respostaFinal === 'acumulado' && (
            <div className="feedback-box fade-in" style={{ background: '#ebf8ff', color: '#2b6cb0', padding: '18px', borderRadius: '10px', fontSize: '14px', marginBottom: '25px', borderLeft: '4px solid #3182ce', lineHeight: '1.6' }}>
              <strong>💡 Excelente observação!</strong> Você identificou um ponto central da simulação: vitórias ocasionais e temporárias podem criar a falsa sensação de sucesso, mas o resultado acumulado continua caindo. O gráfico e o saldo final ajudam a separar o "ganhar uma rodada" de realmente "ter lucro".
            </div>
          )}

          {respostaFinal === 'sistemica' && (
            <div className="feedback-box fade-in" style={{ background: '#f0fff4', color: '#22543d', padding: '18px', borderRadius: '10px', fontSize: '14px', marginBottom: '25px', borderLeft: '4px solid #38a169', lineHeight: '1.6' }}>
              <strong>🎯 Compreensão Crítica e Integrada!</strong> Você uniu os dois eixos fundamentais deste guia: a vantagem matemática invisível do software e os gatilhos psicológicos que nos incentivam a continuar clicando. Essa combinação poderosa explica por que as plataformas nunca perdem no final das contas.
            </div>
          )}

          {/* TEXTO DE CONTEXTUALIZAÇÃO PEDAGÓGICA DO TCC */}
          <div style={{ background: '#f7fafc', padding: '20px', borderRadius: '10px', marginBottom: '30px', border: '1px dashed #e2e8f0', textAlign: 'left' }}>
            <p style={{ margin: 0, fontSize: '13.5px', color: '#4a5568', lineHeight: '1.6' }}>
              <strong>Fechamento do Guia:</strong> Após a mediação, a simulação prática e a análise do comportamento, a questão deixa de ser sobre "sorte" e passa a ser sobre como sistemas digitais usam probabilidade e design de interação para influenciar decisões. O objetivo desta experiência não foi ensinar a jogar melhor, mas sim desenvolver <strong>letramento digital crítico</strong> para reconhecer mecanismos de risco e proteção.
            </p>
          </div>

          {/* BOTÃO DE CONCLUSÃO */}
          <div style={{ textAlign: 'center' }}>
            <button
              className="botao-voltar-home"
              onClick={() => navigate("/")}
              disabled={!respostaFinal}
              style={{
                background: respostaFinal ? '#2d3748' : '#cbd5e0',
                color: '#ffffff',
                border: 'none',
                padding: '14px 35px',
                borderRadius: '8px',
                cursor: respostaFinal ? 'pointer' : 'not-allowed',
                fontWeight: '600',
                fontSize: '15px',
                transition: 'all 0.2s',
                boxShadow: respostaFinal ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              {respostaFinal ? "Concluir e Voltar ao Painel Geral 🏠" : "Selecione uma reflexão para concluir"}
            </button>
          </div>

        </div>
      </div>
    );
  }


  return (
    <div className="modulo4-container modulo-page">

      <button className="btn-voltar" onClick={() => navigate("/")}>
        ← Voltar ao início
      </button>


      {/* HEADER */}
      <header className="modulo4-header">
        <h1>⚖️ Guia de Proteção <br></br></h1>
      </header>

      <p className="intro-text">
        O que você experimentou no simulador não é apenas um jogo de computador. No mundo real,
        existem leis, direitos e consequências que impactam diretamente o seu futuro.
      </p>

      {/* ⚠️ REGULAMENTAÇÃO */}
      {/* ⚠️ REGULAMENTAÇÃO */}
      <section className="secao-regulamentacao">
        <h2>⚠️ Plataformas: Regulamentadas vs Ilegais</h2>

        <p className="intro-text">
          No Brasil, apostas online passaram a ser regulamentadas recentemente.
          Nem todas as plataformas seguem a lei — e isso muda completamente o nível de proteção do jogador.
        </p>

        <div className="grid-regulacao">

          <div className="card-reg ok">
            <h3>✔ Regulamentadas</h3>
            <ul>
              <li>Autorizadas pelo governo brasileiro</li>
              <li>Devem seguir regras de transparência</li>
              <li>Possuem canais de reclamação oficiais</li>
              <li>Podem ser acionadas legalmente</li>
            </ul>

            <a
              href="https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas"
              target="_blank"
              rel="noopener noreferrer"
              className="link-oficial"
            >
              🔗 Ver regulamentação oficial
            </a>
          </div>

          <div className="card-reg danger">
            <h3>❌ Não regulamentadas</h3>
            <ul>
              <li>Operam fora da legislação brasileira</li>
              <li>Podem bloquear saques sem justificativa</li>
              <li>Não respondem a órgãos de defesa</li>
              <li>Podem sair do ar sem aviso</li>
            </ul>

            <a
              href="https://www.consumidor.gov.br/pages/principal/?1777763977643"
              target="_blank"
              rel="noopener noreferrer"
              className="link-oficial"
            >
              🔗 Saiba onde reclamar
            </a>
          </div>

        </div>

        <div className="alerta-reg">
          <p>
            🚨 <strong>Atenção:</strong> Mesmo em plataformas regulamentadas,
            o risco financeiro continua existindo. A regulamentação protege contra fraudes,
            mas não impede perdas.
          </p>
        </div>
      </section>

      {/* ⚖️ JURÍDICO */}
      {/* ⚖️ JURÍDICO - VERSÃO ROBUSTA */}
      <section className="secao-juridica">
        <div className="juridico-header">
          <h2>📂 Direitos e Ações Legais</h2>
          <p>O Código de Defesa do Consumidor e as novas leis de apostas protegem você contra abusos.</p>
        </div>

        <div className="grid-juridico">
          <div className="card-passo">
            <span className="numero">01</span>
            <h3>Preservação de Provas</h3>
            <p>O primeiro passo é técnico: capture prints das conversas com o suporte, histórico de depósitos, termos de uso da época e comprovantes de saques negados. Isso é a base de qualquer ação legal.</p>
          </div>

          <div className="card-passo">
            <span className="numero">02</span>
            <h3>Instâncias Administrativas</h3>
            <p>Antes de ir à justiça, formalize reclamações no <strong>Consumidor.gov</strong> e no <strong>Procon</strong> do seu estado. Empresas regulamentadas são obrigadas a responder nestes canais para manter suas licenças.</p>
          </div>

          <div className="card-passo">
            <span className="numero">03</span>
            <h3>Ação Judicial (JEC)</h3>
            <p>Para valores de até 40 salários mínimos, você pode recorrer ao Juizado Especial Cível. Se o valor for até 20 salários, nem precisa de advogado. É o caminho para reaver fundos retidos ilicitamente.</p>
          </div>

          <div className="card-passo">
            <span className="numero">04</span>
            <h3>Esfera Criminal</h3>
            <p>Se a plataforma desapareceu ou claramente operou um esquema de pirâmide, o Boletim de Ocorrência (preferencialmente na Delegacia de Crimes Cibernéticos) é essencial para investigação policial.</p>
          </div>
        </div>

        <div className="nota-informativa">
          <p>💡 <strong>Dica Legal:</strong> Verifique sempre se a empresa possui um representante legal no Brasil. Empresas sem sede no país são muito mais difíceis de acionar judicialmente.</p>
        </div>
      </section>
      {/* 🛠️ O QUE FAZER */}
      <section className="secao-acao">
        <h2>🛠️ Se você já perdeu dinheiro</h2>

        <ul>
          <li>Interrompa o uso da plataforma imediatamente</li>
          <li>Não tente recuperar o prejuízo com novas apostas</li>
          <li>Registre provas do ocorrido</li>
          <li>Busque ajuda financeira ou psicológica se necessário</li>
        </ul>
      </section>

      {/* 🚨 FINAL */}
      {/* 🚨 AVISO SIMPLES ANTES DA FINALIZAÇÃO */}
      <footer className="modulo4-footer">
        <div className="alerta-final-simples">
          <span>🚨</span>
          <p>
            Lembre-se:  O verdadeiro ganho é entender o truque e escolher não jogar.
          </p>
        </div>

        <button className="botao-concluir final" onClick={finalizarTudo}>
          Concluir Guia
        </button>
      </footer>
    </div>
  );
};

export default Modulo4;