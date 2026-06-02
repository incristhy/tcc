import React, {
  useState,
  useEffect,
  useMemo
} from "react";

import "./Dashboard.css";

function Alertas({ stats, ultimoResultado }) {

  const [animando, setAnimando] = useState(false);

  const rodadas =
    Number(stats?.total_rodadas) || 0;

  // 🎯 MENSAGENS
  const mensagensEducativas = {

    curioso: {
      ganhou: {
        t: "🪙 Curto Prazo",
        msg: "Vitórias acontecem no curto prazo, mas não mudam o sistema."
      },

      perdeu: {
        t: "🧠 Experimento da Moeda",
        msg: "No início parece aleatório, mas a matemática domina no longo prazo."
      },

      padrao: {
        t: "💻 Algoritmo PRNG",
        msg: "Este resultado foi gerado por um algoritmo controlado, não por sorte."
      }
    },

    confiante: {
      ganhou: {
        t: "🎰 Ilusão de Controle",
        msg: "Ganhar agora não aumenta suas chances na próxima rodada."
      },

      perdeu: {
        t: "📈 Falso Sucesso",
        msg: "Recuperar perdas cria a ilusão de controle, mas o azar é matemático."
      },

      padrao: {
        t: "⚠️ Independência",
        msg: "Mesmo com ganhos, o jogo continua desfavorável a você."
      }
    },

    preso: {
      ganhou: {
        t: "🎣 Isca do Sistema",
        msg: "Uma vitória pequena serve para te manter jogando enquanto o saldo cai."
      },

      perdeu: {
        t: "🔁 Falácia do Apostador",
        msg: "Não existe 'hora de ganhar'. Cada rodada é um novo prejuízo."
      },

      padrao: {
        t: "📉 Modelo de Perda",
        msg: "O sistema é projetado para que as perdas superem os ganhos."
      }
    },

    consciente: {
      ganhou: {
        t: "⏳ Alerta Final",
        msg: "O lucro momentâneo não apaga o histórico de perda acumulada."
      },

      perdeu: {
        t: "🛑 Valor Esperado",
        msg: "A longo prazo, a casa sempre retém a maior parte do valor."
      },

      padrao: {
        t: "🧪 Conclusão Lógica",
        msg: "A única forma de não perder dinheiro é não realizar a aposta."
      }
    }
  };

  // 🎯 DEFINIÇÃO DO ALERTA
  const nivelInfo = useMemo(() => {

    const tg = stats?.total_ganho || 0;
    const tp = stats?.total_perdido || 0;

    let nivel = "curioso";
    let cor = "#94a3b8";

    if (rodadas >= 20) {
      nivel = "consciente";
      cor = "#6366f1";

    } else if (
      rodadas > 10 &&
      tp > tg * 1.2
    ) {
      nivel = "preso";
      cor = "#f59e0b";

    } else if (
      rodadas > 5 &&
      tg >= tp * 0.8
    ) {
      nivel = "confiante";
      cor = "#22c55e";
    }

    const categoria =
      mensagensEducativas[nivel];

    const resultadoChave =
      ultimoResultado?.toLowerCase();

    let item =
      categoria[resultadoChave] ||
      categoria.padrao;

    if (!item) {
      item = {
        t: "Analisando...",
        msg: "Aguardando próxima rodada..."
      };
    }

    return {
      nivel,
      titulo: item.t,
      texto: item.msg,
      cor
    };

  }, [
    rodadas,
    ultimoResultado,
    stats.total_ganho,
    stats.total_perdido
  ]);

  // ✨ ANIMAÇÃO
  useEffect(() => {

    if (rodadas === 0) return;

    setAnimando(true);

    const timer = setTimeout(() => {
      setAnimando(false);
    }, 8000);

    return () => clearTimeout(timer);

  }, [rodadas, nivelInfo]);

  return (

    <div
      className={`insight-container ${
        animando ? "ativo" : "minificado"
      }`}
      style={{
        borderLeft:
          `6px solid ${nivelInfo.cor}`
      }}
    >

      <div className="insight-header">

        <span
          className="badge-nivel"
          style={{
            backgroundColor:
              nivelInfo.cor
          }}
        >
          {nivelInfo.nivel.toUpperCase()}
        </span>

        <span className="insight-titulo-principal">
          {nivelInfo.titulo}
        </span>

      </div>

      <p className="insight-texto">
        "{nivelInfo.texto}"
      </p>

    </div>
  );
}

export default Alertas;