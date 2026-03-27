import { useState } from "react";
import SlotReel from "./SlotReel";

const simbolos = ["🍒", "🍋", "💎", "⭐", "🪙", "🐍"];

function SlotMachine({ onResultado }) {
  const [reels, setReels] = useState(["❓", "❓", "❓"]);
  const [girando, setGirando] = useState(false);
  const [ganhou, setGanhou] = useState(false);

  const girar = async () => {
    setGirando(true);
    setGanhou(false);

    let interval = setInterval(() => {
      setReels([
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
      ]);
    }, 100);

    const data = await onResultado(); // chama API

    setTimeout(() => {
      clearInterval(interval);

      let resultadoFinal;

      if (data.resultado === "ganhou") {
        const simbolo = simbolos[Math.floor(Math.random() * simbolos.length)];
        resultadoFinal = [simbolo, simbolo, simbolo];
        setGanhou(true);
      } else {
        resultadoFinal = [
          simbolos[Math.floor(Math.random() * simbolos.length)],
          simbolos[Math.floor(Math.random() * simbolos.length)],
          simbolos[Math.floor(Math.random() * simbolos.length)],
        ];
      }

      // parada sequencial
      setTimeout(() => setReels([resultadoFinal[0], "❓", "❓"]), 200);
      setTimeout(() => setReels([resultadoFinal[0], resultadoFinal[1], "❓"]), 500);
      setTimeout(() => {
        setReels(resultadoFinal);
        setGirando(false);
      }, 800);

    }, 1500);
  };

  return (
    <div>
      <div className="slot">
        {reels.map((s, i) => (
          <SlotReel key={i} simbolo={s} girando={girando} ganhou={ganhou} />
        ))}
      </div>

      <button onClick={girar} disabled={girando}>
        🎰 GIRAR
      </button>
    </div>
  );
}

export default SlotMachine;