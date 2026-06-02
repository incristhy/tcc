import { useState } from "react";
import SlotReel from "./SlotReel";

const simbolos = ["🍒", "🍋", "💎", "⭐", "🪙", "🐍"];

function SlotMachine({ onResultado, encerrado }) {
  const [reels, setReels] = useState(["🐍", "🐍", "🐍"]);
  const [girando, setGirando] = useState(false);
  const [ganhou, setGanhou] = useState(false);



  const girar = async () => {
    if (girando) return;

    setGirando(true);
    setGanhou(false);

    // 1. Inicia o efeito visual de embaralhar (Blur)
    let interval = setInterval(() => {
      setReels([
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
      ]);
    }, 80);

    try {
      const data = await onResultado(); // Chama a lógica da API

      setTimeout(() => {
        clearInterval(interval);

        let resultadoFinal;
        if (data.resultado === "ganhou") {
          // No Fortune Tiger, os símbolos iguais brilham
          const simboloVencedor = simbolos[Math.floor(Math.random() * (simbolos.length - 1))];
          resultadoFinal = [simboloVencedor, simboloVencedor, simboloVencedor];
        } else {
          // Garante que não terá 3 iguais se perdeu
          resultadoFinal = [
            simbolos[0],
            simbolos[1],
            simbolos[2]
          ].sort(() => Math.random() - 0.5);
        }

        // 2. Parada Sequencial (O "Suspense")
        setReels([resultadoFinal[0], "🎰", "🎰"]);

        setTimeout(() => {
          setReels([resultadoFinal[0], resultadoFinal[1], "🎰"]);

          setTimeout(() => {
            setReels(resultadoFinal);
            setGirando(false);
            if (data.resultado === "ganhou") setGanhou(true);
          }, 600);
        }, 500);

      }, 1000); // Tempo total de giro
    } catch (error) {
      clearInterval(interval);
      setGirando(false);
    }
  };

  return (
    <div className="slot-machine-wrapper">
      <div className={`slot-container ${ganhou ? "vitoria-glow" : ""}`}>
        <div className="slot-reels">
          {reels.map((s, i) => (
            <SlotReel key={i} simbolo={s} girando={girando} ganhou={ganhou} />
          ))}
        </div>
      </div>

      <button
        className="btn-girar-main"
        onClick={girar}
        disabled={girando || encerrado}
      >
        {encerrado
          ? "SIMULAÇÃO FINALIZADA"
          : girando
            ? "SORTEANDO..."
            : "JOGAR"}
      </button>
    </div>
  );
}

export default SlotMachine;