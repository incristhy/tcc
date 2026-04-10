import React, { useState, useEffect, useMemo } from "react";
import "./Dashboard.css";


function Dashboard({ stats, taxaVitoria, saldo, ultimoResultado }) {

  const [insightAtivo, setInsightAtivo] = useState(null);
  const [animando, setAnimando] = useState(false);

  const rodadas = Number(stats?.total_rodadas) || 0;

  // 1. Organizamos TODAS as suas mensagens originais por nível de consciência
  const mensagensEducativas = {
    curioso: {
      ganhou: { t: "🪙 Curto Prazo", msg: "Vitórias acontecem no curto prazo, mas não mudam o sistema." },
      perdeu: { t: "🧠 Experimento da Moeda", msg: "No início parece aleatório, mas a matemática domina no longo prazo." },
      padrao: { t: "💻 Algoritmo PRNG", msg: "Este resultado foi gerado por um algoritmo controlado, não por sorte." }
    },
    confiante: {
      ganhou: { t: "🎰 Ilusão de Controle", msg: "Ganhar agora não aumenta suas chances na próxima rodada." },
      perdeu: { t: "📈 Falso Sucesso", msg: "Recuperar perdas cria a ilusão de controle, mas o azar é matemático." },
      padrao: { t: "⚠️ Independência", msg: "Mesmo com ganhos, o jogo continua desfavorável a você." }
    },
    preso: {
      ganhou: { t: "🎣 Isca do Sistema", msg: "Uma vitória pequena serve para te manter jogando enquanto o saldo cai." },
      perdeu: { t: "🔁 Falácia do Apostador", msg: "Não existe 'hora de ganhar'. Cada rodada é um novo prejuízo." },
      padrao: { t: "📉 Modelo de Perda", msg: "O sistema é projetado para que as perdas superem os ganhos." }
    },
    consciente: {
      ganhou: { t: "⏳ Alerta Final", msg: "O lucro momentâneo não apaga o histórico de perda acumulada." },
      perdeu: { t: "🛑 Valor Esperado", msg: "A longo prazo, a casa sempre retém a maior parte do valor." },
      padrao: { t: "🧪 Conclusão Lógica", msg: "A única forma de não perder dinheiro é não realizar a aposta." }
    }
  };
  // 2. Lógica para definir nível e a mensagem exata
  const nivelInfo = useMemo(() => {
    // 1. Pegamos os dados com valores padrão para evitar erros
    const tg = stats?.total_ganho || 0;
    const tp = stats?.total_perdido || 0;

    let nivel = "curioso";
    let cor = "#94a3b8";

    // 2. Definimos o nível baseado na experiência do jogador
    if (rodadas >= 20) {
      nivel = "consciente";
      cor = "#6366f1";
    } else if (rodadas > 10 && tp > tg * 1.2) {
      nivel = "preso";
      cor = "#f59e0b";
    } else if (rodadas > 5 && tg >= tp * 0.8) {
      nivel = "confiante";
      cor = "#22c55e";
    }

    // 3. Pegamos a categoria de mensagens do nível atual
    const categoria = mensagensEducativas[nivel];

    // 4. Seleção da mensagem (IMPORTANTE: convertemos para lowercase para evitar erro de digitação)
    const resultadoChave = ultimoResultado?.toLowerCase();

    // Escolhemos: Ganhou, Perdeu ou o Padrão do nível
    let item = categoria[resultadoChave] || categoria.padrao;

    // 5. Fallback final: Se por algum milagre ainda for nulo, pegamos a primeira mensagem da categoria
    if (!item) {
      item = categoria.ganhou || categoria.perdeu || { t: "Analisando...", msg: "Aguardando próxima rodada..." };
    }

    return {
      nivel,
      titulo: item.t,
      texto: item.msg,
      cor
    };
    // Adicionamos TODAS as dependências que podem mudar
  }, [rodadas, ultimoResultado, stats.total_ganho, stats.total_perdido]);

  // 3. Efeito de animação
  useEffect(() => {
    if (rodadas === 0) return;

    setInsightAtivo(nivelInfo);
    setAnimando(true);

    const timer = setTimeout(() => {
      setAnimando(false);
    }, 8000);

    return () => clearTimeout(timer);
  }, [rodadas, nivelInfo]);


  return (
    <div className="simulador-root">
      <div className="dashboard">
        <div className={`insight-container ${animando ? "ativo" : "minificado"}`}
          style={{ borderLeft: `6px solid ${nivelInfo.cor}` }}>
          <div className="insight-header">
            <span className="badge-nivel" style={{ backgroundColor: nivelInfo.cor }}>
              {nivelInfo.nivel.toUpperCase()}
            </span>
            <span className="insight-titulo-principal">{nivelInfo.titulo}</span>
          </div>
          <p className="insight-texto">"{nivelInfo.texto}"</p>
        </div>
        <h2>📊 Estatísticas</h2>

        <div className="dashboard-grid">
          <div className="card">
            <p>Total Apostado</p>
            <h3>R$ {stats.total_apostado}</h3>
          </div>

          <div className="card">
            <p>Total Perdido</p>
            <h3 className="perda">R$ {stats.total_perdido}</h3>
          </div>

          <div className="card">
            <p>Total Ganho</p>
            <h3 className="ganho">R$ {stats.total_ganho}</h3>
          </div>

          <div className="card">
            <p>Rodadas</p>
            <h3>{stats.total_rodadas}</h3>
          </div>

          <div className="card destaque">
            <p>Taxa de Vitória</p>
            <h3>{taxaVitoria}%</h3>
          </div>

          <div className="card alerta">
            <p>Saldo Atual</p>
            <h3>R$ {saldo}</h3>
          </div>
        </div>
      </div>
    </div>

  );

}



export default Dashboard;