import { useState } from "react";
import "./Simulador.css";
import { criarSimulacao, apostar } from "../../services/api";
import SlotMachine from "../../components/simulador/Slotmachine";
import Dashboard from "../../components/simulador/Dashboard";
import GraficoSaldo from "../../components/simulador/GraficoSaldo";


function Simulador() {
  const [saldo, setSaldo] = useState(0);
  const [valorAposta, setValorAposta] = useState(10);
  const [simulacaoId, setSimulacaoId] = useState(null);
  const [resultado, setResultado] = useState("");
  const [vitorias, setVitorias] = useState(0);
  const [historicoSaldo, setHistoricoSaldo] = useState([]);

  const [stats, setStats] = useState({
    total_apostado: 0,
    total_perdido: 0,
    total_ganho: 0,
    total_rodadas: 0
  });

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

      console.log("DADOS:", data);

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

      console.log("APOSTA:", valorAposta);
      console.log("VALOR RETORNADO:", data.valor);
      console.log("SALDO ATUAL:", data.saldo_atual);
    } catch (error) {
      console.error("Erro na aposta:", error);
    }
  };

  // 📊 taxa de vitória REAL
  const taxaVitoria =
    stats.total_rodadas > 0
      ? ((vitorias / stats.total_rodadas) * 100).toFixed(1)
      : 0;

  // ➕ aumentar aposta
  const aumentarAposta = () => {
    setValorAposta((prev) => prev + 10);
  };

  // ➖ diminuir aposta
  const diminuirAposta = () => {
    setValorAposta((prev) => (prev > 10 ? prev - 10 : 10));
  };

  return (
    <div className="container">
      <div className="app-container">

        {/* 🎮 LADO ESQUERDO (JOGO) */}
        <div className="left-panel">

          <div className="game-card">
            <h1>🐍 A Cobrinha</h1>
            <h2 className="saldo">Saldo: R$ {saldo}</h2>

            <SlotMachine onResultado={executarAposta} />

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