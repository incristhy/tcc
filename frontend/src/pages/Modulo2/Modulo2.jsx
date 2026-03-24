import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SimuladorContext } from "../../context/SimuladorContext";
import "../Modulo1/modulo.css";

function Modulo2() {
  const { setModulo2Completo } = useContext(SimuladorContext);
  const navigate = useNavigate();

  function concluirModulo() {
    setModulo2Completo(true);
    navigate("/simulador");
  }

  return (
    <div className="modulo-container">
      <h1>Módulo 2 — Psicologia do Jogo e Ludopatia</h1>

      <section className="secao">
        <h2>Dopamina e Sistema de Recompensa</h2>
        <p>
          A dopamina é um neurotransmissor associado ao prazer e à
          expectativa de recompensa.
        </p>
      </section>

      <section className="secao">
        <h2>Falácia do Apostador</h2>
        <p>
          A falácia do apostador é a crença equivocada de que eventos
          passados influenciam resultados futuros.
        </p>
      </section>

      <div className="reflexao">
        <strong>Reflexão:</strong>
        Compreender esses mecanismos ajuda a evitar
        decisões baseadas em ilusões cognitivas.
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

export default Modulo2;