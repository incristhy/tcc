import { BrowserRouter, Routes, Route } from "react-router-dom";

import LayoutContainer from "./components/layout/LayoutContainer";
import Home from "./pages/Home/Home";
import Modulo1 from "./pages/Modulo1/Modulo1";
import Modulo2 from "./pages/Modulo2/Modulo2";
import Simulador from "./pages/Simulador/Simulador";

function App() {
  return (
    <BrowserRouter>
      <LayoutContainer>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modulo1" element={<Modulo1 />} />
          <Route path="/modulo2" element={<Modulo2 />} />
          <Route path="/simulador" element={<Simulador />} />
        </Routes>
      </LayoutContainer>
    </BrowserRouter>
  );
}

export default App;