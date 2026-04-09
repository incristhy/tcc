import { useState } from "react"; // Importe o useState
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LayoutContainer from "./components/layout/LayoutContainer";
import Home from "./pages/Home/Home";
import Modulo1 from "./pages/Modulo1/Modulo1";
import Modulo2 from "./pages/Modulo2/Modulo2";
import Simulador from "./pages/Simulador/Simulador";
import MediacaoInicial from "./pages/Home/MediacaoInicial"; 
import { SimuladorProvider } from "./context/SimuladorContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  // Estado para controlar se a mediação foi concluída
  const [mediacaoConcluida, setMediacaoConcluida] = useState(false);

  return (
    <SimuladorProvider>
      <BrowserRouter>
        {!mediacaoConcluida ? (
          /* 1. Se NÃO concluiu a mediação, mostra apenas a tela de reflexão */
          <MediacaoInicial onFinalizar={() => setMediacaoConcluida(true)} />
        ) : (
          /* 2. Se concluiu, libera o Layout e as Rotas da Home */
          <LayoutContainer>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/modulo1" element={<Modulo1 />} />
              <Route path="/modulo2" element={<Modulo2 />} />
              <Route
                path="/simulador"
                element={
                  <ProtectedRoute>
                    <Simulador />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </LayoutContainer>
        )}
      </BrowserRouter>
    </SimuladorProvider>
  );
}

export default App;