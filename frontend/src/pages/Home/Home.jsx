import { useNavigate } from "react-router-dom";
import "./home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="titulo">
        Plataforma de Mediação Educacional sobre Jogos de Azar
      </h1>

      <p className="descricao">
        Esta plataforma tem como objetivo demonstrar, de forma educativa,
        os riscos estatísticos envolvidos em jogos de aposta,
        promovendo reflexão crítica sobre probabilidade e perda financeira.
      </p>

      <div className="aviso-etico">
        <h3>Aviso Ético</h3>
        <p>
          Este simulador NÃO incentiva apostas reais. 
          O objetivo é educacional e visa conscientizar sobre
          os riscos matemáticos envolvidos.
        </p>
      </div>

      <button
        className="botao-iniciar"
        onClick={() => navigate("/modulo1")}
      >
        Iniciar Percurso
      </button>
    </div>
  );
}

export default Home;