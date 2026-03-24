import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SimuladorContext } from "../../context/SimuladorContext";
import "./modulo.css";

function Modulo1() {
  const { setModulo1Completo } = useContext(SimuladorContext);
  const navigate = useNavigate();

  function concluirModulo() {
    setModulo1Completo(true);
    navigate("/modulo2");
  }

  return (
    <div className="modulo-container">
      <h1>Módulo 1 — Fundamentos Matemáticos</h1>

      <p className="objetivo">
        Objetivo: compreender os mecanismos matemáticos que estruturam
        jogos de aposta digitais.
      </p>

      <section className="secao">
        <h2>1. PRNG (Pseudo-Random Number Generator)</h2>
        <p>
          Jogos digitais utilizam algoritmos chamados PRNG para gerar
          números aparentemente aleatórios.
        </p>
      </section>

      <section className="secao">
        <h2>2. RTP (Return to Player)</h2>
        <p>
          RTP é a porcentagem teórica do valor apostado que retorna
          aos jogadores ao longo de muitas rodadas.
        </p>
      </section>

      <section className="secao destaque">
        <h2>3. Vantagem da Casa</h2>
        <p>
          A vantagem da casa representa a margem matemática
          que garante lucro à plataforma no longo prazo.
        </p>
      </section>

      <div className="reflexao">
        <strong>Reflexão:</strong>
        Se a matemática favorece a casa no longo prazo,
        qual é o risco real de apostar repetidamente?
      </div>

      <button
        className="botao-concluir"
        onClick={concluirModulo}
      >
        Concluir Módulo
      </button>
    </div>
  );
}

export default Modulo1;