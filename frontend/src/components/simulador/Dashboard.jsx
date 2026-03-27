import "./Dashboard.css";

function Dashboard({ stats, taxaVitoria, saldo }) {
  return (
    <div className="dashboard">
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
  );
}

export default Dashboard;