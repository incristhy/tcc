import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { SimuladorContext } from "../context/SimuladorContext";

function ProtectedRoute({ children }) {
  const { modulo1Completo, modulo2Completo } =
    useContext(SimuladorContext);

  if (!modulo1Completo || !modulo2Completo) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;