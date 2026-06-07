import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function GraficoSaldo({ historico }) {
  const data = {
    labels: historico.map((_, i) => i + 1),
    datasets: [
      {
        label: "Saldo ao longo do tempo",
        data: historico,

        borderWidth: 3,
        tension: 0.4,
        fill: true,

        // 🎯 cor da linha dinâmica
        segment: {
          borderColor: (ctx) => {
            const { p0, p1 } = ctx;
            return p1.parsed.y >= p0.parsed.y
              ? "#22c55e" // verde
              : "#ef4444"; // vermelho
          },
        },

        // 🎯 cor do fundo dinâmica
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { ctx: canvas, chartArea } = chart;

          if (!chartArea) return null;

          const gradient = canvas.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );

          gradient.addColorStop(0, "rgba(34,197,94,0.3)"); // verde topo
          gradient.addColorStop(1, "rgba(239,68,68,0.05)"); // vermelho baixo

          return gradient;
        },

        pointRadius: 4,
        pointBackgroundColor: (ctx) => {
          const i = ctx.dataIndex;
          if (i === 0) return "#fff";

          return historico[i] >= historico[i - 1]
            ? "#22c55e"
            : "#ef4444";
        },
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: "#e2e8f0",
        },
      },
      tooltip: {
        backgroundColor: "#0f172a",
        titleColor: "#dee5ef",
        bodyColor: "#e2e8f0",
        borderColor: "#334155",
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: { color: "#f9fafc" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
      y: {
        ticks: { color: "#c4c4d8" },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  return (
    <div className="grafico-card">
      <h3>📉 Evolução do Saldo</h3>
      <div className="chart-wrapper">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default GraficoSaldo;