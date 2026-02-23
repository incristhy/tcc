import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      <h2>Plataforma de Mediação</h2>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/modulo1">Módulo 1</Link> |{" "}
        <Link to="/modulo2">Módulo 2</Link> |{" "}
        <Link to="/simulador">Simulador</Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    padding: "15px",
    backgroundColor: "#222",
    color: "white",
  },
};

export default Header;