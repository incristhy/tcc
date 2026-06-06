import { useState, useEffect, useContext } from "react";
import "./Simulador.css";
import { criarSimulacao, apostar } from "../../services/api";
import SlotMachine from "../../components/simulador/Slotmachine";
import Dashboard from "../../components/simulador/Dashboard";
import GraficoSaldo from "../../components/simulador/GraficoSaldo";
import Alertas from "../../components/simulador/Alertas";
import { SimuladorContext } from "../../context/SimuladorContext";
import { useNavigate } from "react-router-dom";


function Simulador() {

  const navigate = useNavigate();

  const { setSimuladorCompleto } = useContext(SimuladorContext);

  const [saldo, setSaldo] = useState(0);
  const [valorAposta, setValorAposta] = useState(10);
  const [simulacaoId, setSimulacaoId] = useState(null);
  const [resultado, setResultado] = useState("");
  const [vitorias, setVitorias] = useState(0);
  const [historicoSaldo, setHistoricoSaldo] = useState([]);

  // ⛶ Estado para controlar se a tela cheia está ativa localmente
  const [telaCheia, setTelaCheia] = useState(false);

  // 🏠 Função simples para voltar à Home limpa
  const sairAntecipado = () => {
    // Desliga o modo tela cheia no Layout se estiver ativo antes de mudar de página
    if (telaCheia) {
      window.dispatchEvent(new CustomEvent("toggleModoCinema", { detail: { ativo: false } }));
    }
    navigate("/");
  };

  //Tutorial
  const [mostrarTutorial, setMostrarTutorial] = useState(true);

  const [stats, setStats] = useState({
    total_apostado: 0,
    total_perdido: 0,
    total_ganho: 0,
    total_rodadas: 0
  });

  // ⛶ Função que avisa o LayoutContainer sobre a mudança de tela
  const alternarTelaCheia = () => {
    const novoEstado = !telaCheia;
    setTelaCheia(novoEstado);

    // Cria e dispara o evento customizado que o LayoutContainer está escutando
    const evento = new CustomEvent("toggleModoCinema", { detail: { ativo: novoEstado } });
    window.dispatchEvent(evento);
  };

  // 🎯 executar aposta
  const executarAposta = async () => {


    let id = simulacaoId;

    try {
      // cria simulação automaticamente
      if (!id) {
        const nova = await criarSimulacao();
        setSimulacaoId(nova.id);
        setSaldo(nova.saldo);
        id = nova.id;
      }

      const data = await apostar(id, valorAposta);

      if (data.erro) {
        alert(data.erro);
        return;
      }


      setSaldo(data.saldo_atual);
      setHistoricoSaldo(prev => [...prev, data.saldo_atual]);
      setResultado(data.resultado);


      // contar vitória
      if (data.valor > 0) {
        setVitorias((prev) => prev + 1);
      }

      // atualizar stats corretamente (ACUMULANDO)
      setStats((prev) => ({
        total_apostado: prev.total_apostado + valorAposta,
        total_rodadas: prev.total_rodadas + 1,
        total_ganho:
          data.valor > 0
            ? prev.total_ganho + data.valor
            : prev.total_ganho,
        total_perdido:
          data.valor < 0
            ? prev.total_perdido + Math.abs(data.valor)
            : prev.total_perdido
      }));

      return data;

      //console.log("APOSTA:", valorAposta);
      //console.log("VALOR RETORNADO:", data.valor);
      //console.log("SALDO ATUAL:", data.saldo_atual);
    } catch (error) {
      console.error("Erro na aposta:", error);
    }
  };

  // 📊 taxa de vitória REAL
  const taxaVitoria =
    stats.total_rodadas > 0
      ? ((vitorias / stats.total_rodadas) * 100).toFixed(1)
      : 0;

  //Contador de Rodadas

  const MAX_RODADAS = 12;

  const rodadasRestantes = Math.max(
    0,
    MAX_RODADAS - stats.total_rodadas
  );

  //Encerrar Simulação
  const simulacaoEncerrada =
    stats.total_rodadas >= MAX_RODADAS ||
    (simulacaoId && saldo <= 0);

  // ➕ aumentar aposta
  const aumentarAposta = () => {
    if (valorAposta + 10 <= saldo) {
      setValorAposta(prev => prev + 10);
    }
  };

  // ➖ diminuir aposta
  const diminuirAposta = () => {
    setValorAposta((prev) => (prev > 10 ? prev - 10 : 10));
  };

  //  FINALIZAÇÃO AUTOMÁTICA

  useEffect(() => {

    let timer;

    if (
      stats.total_rodadas > 0 &&
      (
        stats.total_rodadas >= MAX_RODADAS ||
        saldo <= 0
      )
    ) {

      timer = setTimeout(() => {

        setSimuladorCompleto(true);

        // ⛶ Desliga o modo tela cheia no LayoutContainer antes de mudar de página
        window.dispatchEvent(new CustomEvent("toggleModoCinema", { detail: { ativo: false } }));

        navigate("/reflexao-final", {
          state: {
            saldo,
            stats,
            historicoSaldo
          }
        });

      }, 1000);

    }

    return () => clearTimeout(timer);

  }, [
    stats.total_rodadas,
    saldo,
    historicoSaldo,
    stats,
    navigate,
    setSimuladorCompleto
  ]);



  return (
    <div className="container">

      <button
        onClick={sairAntecipado}
        title="Sair da simulação e voltar para a página inicial"
        aria-label="Voltar para a página inicial"
        style={{
          position: telaCheia ? "fixed" : "absolute",
          top: "15px",
          left: telaCheia ? "20px" : "0px",
          zIndex: 1100,
          background: "rgba(255, 255, 255, 0.08)",
          color: "#ffffff",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          padding: "10px 16px",
          borderRadius: "20px",
          cursor: "pointer", // Corrigido aqui com aspas!
          fontWeight: "600",
          fontSize: "0.85rem",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          transition: "all 0.2s ease-in-out"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
          e.currentTarget.style.borderColor = "#ffb703";
          e.currentTarget.style.color = "#ffb703";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.2)";
          e.currentTarget.style.color = "#a7b782";
        }}
      >
        <span>←</span> 
      </button>

      {/* 💡 MODAL DE TUTORIAL INICIAL DETALHADO */}
      {mostrarTutorial && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0, 0, 0, 0.85)",
          zIndex: 2000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }}>
          <div style={{
            background: "#13101c",
            border: "2px solid #ffb703",
            borderRadius: "12px",
            maxWidth: "520px",
            width: "100%",
            padding: "30px",
            boxShadow: "0 0 25px rgba(255, 183, 3, 0.3)",
            color: "#ffffff",
            fontFamily: "sans-serif"
          }}>
            <h2 style={{ color: "#ffb703", marginTop: 0, display: "flex", alignItems: "center", gap: "10px", fontSize: "1.4rem" }}>
              <span>🎮</span> Guia de Funcionamento da Simulação
            </h2>

            <p style={{ lineHeight: "1.6", color: "#ccc", fontSize: "0.95rem" }}>
              Leia atentamente as instruções para entender a mecânica da atividade antes de começar:
            </p>

            <ul style={{ paddingLeft: "20px", lineHeight: "1.6", color: "#eee", margin: "18px 0", fontSize: "0.9rem" }}>
              <li style={{ marginBottom: "8px" }}>
                <strong>Saldo Inicial:</strong> Antes de começar, seu saldo visualizado é zero. Assim que você iniciar a simulação, você receberá automaticamente um <strong>saldo inicial de R$ 100</strong>.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>Aposta Inicial:</strong> A sua primeira jogada começará obrigatoriamente com o valor de <strong>R$ 10</strong>. Nesta primeira rodada, não é permitido aumentar o valor da aposta.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>Gerenciamento de Valores:</strong> Nas rodadas seguintes, você poderá ajustar o valor a ser apostado, mas lembre-se: você só pode aumentar a aposta até o <strong>valor máximo do seu saldo atual</strong>.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>Condições de Término:</strong> A simulação será encerrada automaticamente em duas situações: se o seu <strong>saldo acabar</strong> ou se você atingir o limite de <strong>12 rodadas máximas</strong>.
              </li>
              <li style={{ marginBottom: "8px" }}>
                <strong>Análise Crítica:</strong> Fique atento ao ambiente! Observe o comportamento do <strong>gráfico de saldo</strong>, as atualizações do <strong>dashboard</strong> e os <strong>avisos e alertas</strong> que aparecem na parte superior da tela.
              </li>
            </ul>

            <p style={{ fontSize: "0.95rem", color: "#ffb703", fontWeight: "500", textAlign: "center", margin: "15px 0" }}>
              🛑 <em>Não tenha pressa para jogar. Aproveite a simulação para investigar e compreender o sistema!</em>
            </p>

            <button
              onClick={() => setMostrarTutorial(false)}
              style={{
                width: "100%",
                background: "#ffb703",
                color: "#000000",
                border: "none",
                padding: "14px",
                borderRadius: "6px",
                fontWeight: "bold",
                fontSize: "1rem",
                cursor: "pointer",
                marginTop: "10px",
                boxShadow: "0 4px 10px rgba(255, 183, 3, 0.2)",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ffc83b";
                e.currentTarget.style.transform = "scale(1.02)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#ffb703";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Começar Simulação (Clique aqui para Jogar)
            </button>
          </div>
        </div>
      )}

      {/* ⛶ BOTÃO DO MODO FOCO / TELA CHEIA ATUALIZADO */}
      <button
        onClick={alternarTelaCheia}
        title={telaCheia ? "Clique para restaurar o tamanho original da página e ver o cabeçalho" : "Expandir simulador: oculta o menu e o rodapé para focar totalmente no jogo"}
        aria-label={telaCheia ? "Sair do modo tela cheia" : "Ativar modo foco em tela cheia"}
        style={{
          position: telaCheia ? "fixed" : "absolute",
          top: "15px",
          right: telaCheia ? "20px" : "0px",
          zIndex: 1100,
          background: telaCheia ? "#ffb703" : "rgba(255, 183, 3, 0.12)",
          color: telaCheia ? "#000000" : "#ffb703",
          border: "2px solid #ffb703", // Borda ligeiramente mais grossa para destacar
          padding: "10px 16px", // Mais área de clique
          borderRadius: "20px", // Formato arredondado combinando com a image_94f0aa.png
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "0.85rem",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          boxShadow: telaCheia ? "0 0 15px rgba(255, 183, 3, 0.5)" : "0 4px 6px rgba(0,0,0,0.2)",
          transition: "all 0.2s ease-in-out"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#ffb703";
          e.currentTarget.style.color = "#000000";
          e.currentTarget.style.boxShadow = "0 0 12px rgba(255, 183, 3, 0.6)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = telaCheia ? "#ffb703" : "rgba(255, 183, 3, 0.12)";
          e.currentTarget.style.color = telaCheia ? "#000000" : "#ffb703";
          e.currentTarget.style.boxShadow = telaCheia ? "0 0 15px rgba(255, 183, 3, 0.5)" : "0 4px 6px rgba(0,0,0,0.2)";
        }}
      >
        {telaCheia ? (
          <>
            <span style={{ fontSize: "1.1rem" }}>🗗</span>
            <span>Restaurar Tela</span>
          </>
        ) : (
          <>
            <span style={{ fontSize: "1.1rem" }}>⛶</span>

          </>
        )}
      </button>

      <div className="app-container">

        {/* 🎮 LADO ESQUERDO (JOGO) */}
        <div className="left-panel">

          <Alertas
            stats={stats}
            ultimoResultado={resultado}
          />

          <div className="game-card">
            <h1>🐍 A Cobrinha</h1>
            <h2 className="saldo">Saldo: R$ {saldo}</h2>

            <SlotMachine
              onResultado={executarAposta}
              encerrado={simulacaoEncerrada}
            />

            {/* 🎯 APOSTA */}
            <div className="bet-container">
              <p>Aposta</p>

              <div className="bet-controls">
                <button onClick={diminuirAposta}>-</button>
                <span className="bet-value">{valorAposta}</span>
                <button onClick={aumentarAposta}>+</button>
              </div>
            </div>

            {/* 🎰 BOTÃO PRINCIPAL */}



          </div>

        </div>

        {/* 📊 LADO DIREITO */}
        <div className="right-panel">

          <Dashboard
            stats={stats}
            taxaVitoria={taxaVitoria}
            saldo={saldo}
            rodadasRestantes={rodadasRestantes}
          />

          <div className="grafico-card">
            <GraficoSaldo historico={historicoSaldo} />
          </div>

        </div>


      </div>
    </div>
  );
}

export default Simulador;