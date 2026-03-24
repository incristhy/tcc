import { useContext } from "react";
import { SimuladorContext } from "../../context/SimuladorContext";
import "./progress.css";

function ProgressBar() {

  const { progresso } = useContext(SimuladorContext);

  return (

    <div className="progress-wrapper">

      <div className="progress-track">

        <div
          className="progress-fill"
          style={{ width: `${progresso}%` }}
        >
          {progresso > 10 && (
            <span className="progress-percent">{progresso}%</span>
          )}
        </div>

      </div>

      <div className="progress-text">
        Progresso do percurso
      </div>

    </div>

  );
}

export default ProgressBar;