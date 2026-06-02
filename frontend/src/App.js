import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LayoutContainer from "./components/layout/LayoutContainer";
import Home from "./pages/Home/Home";
import Modulo1 from "./pages/Modulo1/Modulo1";
import Modulo2 from "./pages/Modulo2/Modulo2";
import Modulo4 from "./pages/Modulo4/Modulo4";
import Simulador from "./pages/Simulador/Simulador";
import MediacaoInicial from "./pages/Home/MediacaoInicial";
import Introducao from "./pages/Home/Introducao";
import ReflexaoFinal from "./pages/Simulador/ReflexaoFinal";

import { SimuladorProvider } from "./context/SimuladorContext";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  // 🔁 Controle de fluxo (intro → mediação → app)
  const [etapa, setEtapa] = useState("intro");

  return (
    <SimuladorProvider>
      <BrowserRouter>

        {/* 🧠 ETAPA 1 — INTRODUÇÃO */}
        {etapa === "intro" && (
          <Introducao onIniciar={() => setEtapa("mediacao")} />
        )}

        {/* 🧠 ETAPA 2 — MEDIAÇÃO */}
        {etapa === "mediacao" && (
          <MediacaoInicial onFinalizar={() => setEtapa("app")} />
        )}

        {/* 🧠 ETAPA 3 — APP LIBERADO */}
        {etapa === "app" && (
          <LayoutContainer>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/modulo1" element={<Modulo1 />} />
              <Route path="/modulo2" element={<Modulo2 />} />
              <Route path="/modulo4" element={<Modulo4 />} />
               <Route path="/reflexao-final" element={<ReflexaoFinal />} />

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