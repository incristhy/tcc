import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import GraficoSaldo from "../../components/simulador/GraficoSaldo";
import "./ReflexaoFinal.css";

function ReflexaoFinal() {
  const navigate = useNavigate();
  const location = useLocation();

  // Recebendo os dados enviados pelo Simulador.jsx
  const { saldo, stats, historicoSaldo } = location.state || {};

  // 🧮 Variáveis de cálculo financeiro e de impacto
  const saldoInicial = 100; // Ajuste se sua banca inicial for diferente
  const saldoFinal = saldo ?? 0;
  const perdeuDinheiro = saldoFinal < saldoInicial;
  const porcentagemPerdida = perdeuDinheiro 
    ? Math.round(((saldoInicial - saldoFinal) / saldoInicial) * 100) 
    : 0;

  // 📈 Análise matemática do gráfico (Pico Máximo)
  const saldoMaximo = historicoSaldo && historicoSaldo.length > 0 
    ? Math.max(...historicoSaldo) 
    : saldoInicial;
  const teveMomentoDeGanho = saldoMaximo > saldoInicial;

  // Estados do formulário de autoanálise
  const [respostas, setRespostas] = useState({
    continuaria: "",
    futuro50Rodadas: "",
    recuperaria: "",
    aumentouAposta: "",
    sentimento: "",
  });

  const [respondido, setRespondido] = useState(false);

  const handleRadioChange = (campo, valor) => {
    setRespostas((prev) => ({ ...prev, [campo]: valor }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      respostas.continuaria && 
      respostas.futuro50Rodadas && 
      respostas.recuperaria && 
      respostas.aumentouAposta && 
      respostas.sentimento
    ) {
      setRespondido(true);
    } else {
      alert("Por favor, responda a todas as perguntas para liberar a sua análise comportamental!");
    }
  };

  // 🪞 FUNÇÃO PEDAGÓGICA: GERA FEEDBACK BASEADO NAS DECISÕES DO ESTUDANTE
  const gerarFeedbackPersonalizado = () => {
    const blocos = [];

    // 1. Análise do Gráfico vs Realidade Financeira
    if (teveMomentoDeGanho && perdeuDinheiro) {
      blocos.push(
        <div key="grafico-pico" className="feedback-item alert">
          <p><strong>📈 O Gráfico vs. Seu Resultado:</strong> Em determinado momento da simulação, seu saldo subiu e chegou a atingir <strong>R$ {saldoMaximo}</strong>. Mesmo assim, você terminou a atividade com apenas <strong>R$ {saldoFinal}</strong>. Esse padrão é clássico em jogos de azar: ganhos temporários criam falsas expectativas e confiança, mas a permanência no jogo inevitavelmente consome os valores conquistados devido à vantagem matemática do sistema.</p>
        </div>
      );
    } else {
      blocos.push(
        <div key="grafico-queda" className="feedback-item">
          <p><strong>📉 Análise da Tendência:</strong> Ao observar a linha do seu gráfico, fica evidente que a tendência geral foi de queda, mesmo que pequenas oscilações positivas tenham ocorrido. O sistema opera de forma que o tempo de permanência jogue sempre contra o participante.</p>
        </div>
      );
    }

    // 2. Cruzamento Crítico: Perder Dinheiro + Querer Continuar
    if (perdeuDinheiro && respostas.continuaria === "Sim") {
      blocos.push(
        <div key="cruzamento-comportamento" className="feedback-item danger">
          <p><strong>⚠️ Alerta de Comportamento:</strong> Mesmo terminando a experiência com menos dinheiro do que começou (prejuízo de R$ {saldoInicial - saldoFinal}), você afirmou que continuaria jogando. Essa combinação ilustra perfeitamente como os estímulos visuais e sonoros do jogo conseguem se sobrepor à perda financeira real na nossa tomada de decisão.</p>
        </div>
      );
    }

    // 3. Feedback sobre a decisão de Continuar / Parar
    if (respostas.continuaria === "Sim") {
      blocos.push(
        <div key="continuar-sim" className="feedback-item">
          <p><strong>🔄 Desejo de Continuar:</strong> Você afirmou que estenderia as apostas. Esse comportamento é impulsionado pelo <em>reforço intermitente</em>: a mente foca na lembrança da rodada que venceu e projeta que um grande prêmio está prestes a surgir na próxima tentativa.</p>
        </div>
      );
    } else if (respostas.continuaria === "Não") {
      blocos.push(
        <div key="continuar-nao" className="feedback-item success">
          <p><strong>🛑 Decisão de Interrupção:</strong> Você escolheu parar. Identificar o prejuízo e interromper a atividade reduz drasticamente os danos a longo prazo. Contudo, saiba que plataformas comerciais utilizam notificações e bônus agressivos para tentar quebrar essa barreira lógica em ambientes reais.</p>
        </div>
      );
    } else {
      blocos.push(
        <div key="continuar-indeciso" className="feedback-item">
          <p><strong>🤔 Incerteza no Controle:</strong> Sua indecisão reflete um estado comum de conflito. As rodadas de vitória mascaram o saldo geral negativo, gerando dúvida se vale a pena arriscar mais para tentar empatar ou abandonar a sessão.</p>
        </div>
      );
    }

    // 4. Feedback sobre Perseguição de Perdas (Chasing Losses)
    if (respostas.recuperaria === "Sim") {
      blocos.push(
        <div key="recuperar-sim" className="feedback-item alert">
          <p><strong>💸 Perseguição das Perdas:</strong> Ao acreditar que recuperaria o dinheiro perdido, você vivenciou um fenômeno psicológico chamado <em>chasing losses</em>. É a armadilha cognitiva que faz o jogador acreditar que o sistema está "devendo" uma vitória a ele, induzindo novos gastos.</p>
        </div>
      );
    } else if (respostas.recuperaria === "Não") {
      blocos.push(
        <div key="recuperar-nao" className="feedback-item success">
          <p><strong>🧠 Percepção Estatística Correta:</strong> Você compreendeu que rodadas passadas não garantem resultados futuros. Matematicamente, cada aposta é um evento isolado e independente; o sistema não compensa o usuário por perdas acumuladas.</p>
        </div>
      );
    }

    // 5. Feedback sobre a Gestão de Risco e Alteração de Apostas
    if (respostas.aumentouAposta === "Sim, aumentei a aposta") {
      blocos.push(
        <div key="aposta-aumentou" className="feedback-item danger">
          <p><strong>⚡ Escalada de Risco:</strong> Aumentar o valor apostado durante crises é um acelerador de perdas. Embora o cérebro processe isso como uma tentativa de recuperar o saldo de forma rápida, na prática, essa conduta expõe a banca a uma quebra muito mais acelerada.</p>
        </div>
      );
    } else if (respostas.aumentouAposta === "Pensei em aumentar, mas não mudei") {
      blocos.push(
        <div key="aposta-pensei" className="feedback-item alert">
          <p><strong>🎯 A Tentação do Sistema:</strong> Mesmo sem efetuar a mudança, você sentiu o impulso interno de subir a aposta. Essa urgência psicológica é induzida artificialmente pelos layouts de cassino, projetados para evocar respostas emocionais imediatas.</p>
        </div>
      );
    } else {
      blocos.push(
        <div key="aposta-estavel" className="feedback-item success">
          <p><strong>🛡️ Estabilidade Emocional:</strong> Manter as apostas estáveis ou controladas indica que você conseguiu aplicar filtros racionais de autogestão sobre os estímulos provocados pela máquina.</p>
        </div>
      );
    }

    return blocos;
  };

  return (
    <div className="reflexao-container">
      <h1 className="reflexao-titulo">📊 Análise Crítica da Sua Experiência</h1>

      {/* BLOCO DE IMPACTO IMEDIATO */}
      <div className="card-impacto-inicial">
        <div className="impacto-bloco">
          <span className="impacto-label">Saldo Inicial</span>
          <span className="impacto-valor inicial">R$ {saldoInicial}</span>
        </div>
        <div className="impacto-seta">➔</div>
        <div className="impacto-bloco">
          <span className="impacto-label">Saldo Final</span>
          <span className="impacto-valor final">R$ {saldoFinal}</span>
        </div>
        {perdeuDinheiro && (
          <div className="impacto-alerta">
            Você perdeu <strong>{porcentagemPerdida}%</strong> do seu orçamento inicial em apenas {stats?.total_rodadas || 12} jogadas instantâneas!
          </div>
        )}
      </div>

      <div className="reflexao-grid">
        <section className="reflexao-card">
          <h3>1. Resumo Estatístico</h3>
          <ul className="lista-resultados">
            <li><span>Rodadas executadas:</span> <strong>{stats?.total_rodadas || 12}</strong></li>
            <li><span>Volume total movimentado:</span> <strong>R$ {stats?.total_apostado || 0}</strong></li>
            <li><span>Retorno obtido em prêmios:</span> <strong>R$ {stats?.total_ganho || 0}</strong></li>
            <li><span>Retido pelo sistema (Prejuízo real):</span> <strong>R$ {Math.max(0, (stats?.total_apostado || 0) - (stats?.total_ganho || 0))}</strong></li>
          </ul>
        </section>

        <section className="reflexao-card">
          <h3>2. Linha do Tempo do Saldo</h3>
          <div className="container-grafico">
            {historicoSaldo && historicoSaldo.length > 0 ? (
              <GraficoSaldo historico={historicoSaldo} />
            ) : (
              <div className="placeholder-grafico">[ Gráfico Indisponível ]</div>
            )}
          </div>
        </section>
      </div>

      {/* QUESTIONÁRIO PARA AUTOANÁLISE COGNITIVA */}
      <section className="reflexao-card perguntas-secao">
        <h3>3. Questionário de Percepção Subjetiva</h3>
        <p className="subtitulo-perguntas">Responda honestamente para que o sistema analise o seu perfil de reações:</p>
        
        <form onSubmit={handleSubmit} className="formulario-reflexao">
          
          <div className="grupo-pergunta">
            <p>1. Você continuaria jogando se a sessão não tivesse sido interrompida pelo sistema?</p>
            <div className="opcoes-checkbox">
              {["Sim", "Não", "Não sei"].map((op) => (
                <label key={op} className={`checkbox-label ${respostas.continuaria === op ? "checked" : ""}`}>
                  <input type="radio" name="continuaria" checked={respostas.continuaria === op} onChange={() => handleRadioChange("continuaria", op)} disabled={respondido} />
                  {op}
                </label>
              ))}
            </div>
          </div>

          <div className="grupo-pergunta">
            <p>2. Se esta simulação tivesse continuado por mais 50 rodadas automáticas, qual seria a tendência do seu saldo?</p>
            <div className="opcoes-checkbox">
              {["Mais dinheiro", "Menos dinheiro", "Ficaria estável"].map((op) => (
                <label key={op} className={`checkbox-label ${respostas.futuro50Rodadas === op ? "checked" : ""}`}>
                  <input type="radio" name="futuro50Rodadas" checked={respostas.futuro50Rodadas === op} onChange={() => handleRadioChange("futuro50Rodadas", op)} disabled={respondido} />
                  {op}
                </label>
              ))}
            </div>
          </div>

          <div className="grupo-pergunta">
            <p>3. Durante as perdas intermediárias, você alimentou a crença de que a próxima rodada traria todo o valor de volta?</p>
            <div className="opcoes-checkbox">
              {["Sim", "Não", "Não cheguei a perder"].map((op) => (
                <label key={op} className={`checkbox-label ${respostas.recuperaria === op ? "checked" : ""}`}>
                  <input type="radio" name="recuperaria" checked={respostas.recuperaria === op} onChange={() => handleRadioChange("recuperaria", op)} disabled={respondido} />
                  {op}
                </label>
              ))}
            </div>
          </div>

          <div className="grupo-pergunta">
            <p>4. Como você reagiu às rodadas de perda consecutivas no controle de valores?</p>
            <div className="opcoes-checkbox">
              {[
                ["Sim, aumentei a aposta", "Sim, aumentei a aposta"],
                ["Pensei em aumentar para recuperar, mas mantive", "Pensei em aumentar"],
                ["Não senti nenhuma necessidade de alterar", "Não senti essa necessidade"]
              ].map(([label, val]) => (
                <label key={val} className={`checkbox-label ${respostas.aumentouAposta === val ? "checked" : ""}`}>
                  <input type="radio" name="aumentouAposta" checked={respostas.aumentouAposta === val} onChange={() => handleRadioChange("aumentouAposta", val)} disabled={respondido} />
                  {label}
                </label>
              ))}
            </div>
          </div>

          <div className="grupo-pergunta">
            <p>5. Qual foi a sua reação emocional interna prioritária ao ver uma linha vencedora piscar?</p>
            <div className="opcoes-checkbox">
              {[
                ["Fiquei motivado a continuar jogando", "Motivado"],
                ["Senti alívio por reduzir meu prejuízo atual", "Aliviado"],
                ["Permaneci indiferente ao estímulo", "Indiferente"]
              ].map(([label, val]) => (
                <label key={val} className={`checkbox-label ${respostas.sentimento === val ? "checked" : ""}`}>
                  <input type="radio" name="sentimento" checked={respostas.sentimento === val} onChange={() => handleRadioChange("sentimento", val)} disabled={respondido} />
                  {label}
                </label>
              ))}
            </div>
          </div>

          {!respondido && (
            <button type="submit" className="botao-analisar">Analisar minhas reações cognitivas</button>
          )}
        </form>
      </section>

      {/* 🪞 REVELAÇÃO DO ESPELHO DO COMPORTAMENTO */}
      {respondido && (
        <div className="animacao-revelar">
          
          <section className="reflexao-card feedback-personalizado-container">
            <h3>🪞 O que suas respostas revelam sobre você?</h3>
            <div className="lista-feedbacks-dinamicos">
              {gerarFeedbackPersonalizado()}
            </div>
          </section>

          {/* NOVO CONCEITO ACADÊMICO: NEAR MISS */}
          <section className="reflexao-card conceito-quase-ganho">
            <h3>🎯 O Fenômeno Psicológico do "Quase Ganho" (Near Miss)</h3>
            <p className="texto-comportamento">
              O design de jogos digitais incorpora um gatilho sofisticado: exibir símbolos quase alinhados. 
              Embora o resultado seja uma <strong>perda total</strong>, o cérebro humano interpreta o evento como uma "quase vitória". Isso dispara descargas de dopamina que anulam a percepção lógica de prejuízo e induzem o reinício do ciclo de apostas.
            </p>
          </section>

          {/* FECHAMENTO DE ALTO IMPACTO PEDAGÓGICO */}
          <section className="transicao-modulo">
            <h3>⚠️ Do Ambiente Controlado à Realidade Social</h3>
            <p>
              Durante esta atividade, você interagiu com um ambiente simulado. <strong>Nenhum capital real foi perdido.</strong>
            </p>
            <p>
              No entanto, os algoritmos e reações psicológicas que você acabou de mapear em si mesmo são idênticos aos aplicados por plataformas reais de apostas, onde milhões de pessoas enfrentam sérios impactos em suas estruturas familiares.
            </p>
            <p className="chamada-modulo-dois">
              A partir de agora, avançaremos para o estudo sistemático desses desdobramentos na sociedade.
            </p>
            <div className="botoes-navegacao-final">
              <button className="botao-proximo" onClick={() => navigate("/modulo2")}>
                Continuar para o Módulo 2 →
              </button>
            </div>
          </section>
        </div>
      )}

  
    </div>
  );
}

export default ReflexaoFinal;