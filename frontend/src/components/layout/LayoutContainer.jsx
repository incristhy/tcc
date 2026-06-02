import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

function LayoutContainer({ children }) {
  const [modoCinema, setModoCinema] = useState(false);

  // Escuta o evento para ativar/desativar a tela cheia de qualquer lugar do app
  useEffect(() => {
    const alternarModo = (e) => {
      setModoCinema(e.detail.ativo);
    };

    window.addEventListener("toggleModoCinema", alternarModo);
    return () => window.removeEventListener("toggleModoCinema", alternarModo);
  }, []);

  return (
    <div 
      style={{ 
        display: "flex", 
        flexDirection: "column", 
        minHeight: "100vh",
        backgroundColor: modoCinema ? "#0b0813" : "transparent" // Garante o fundo escuro do simulador
      }}
    >
      {/* Esconde o Header se o Modo Cinema estiver ativo */}
      {!modoCinema && <Header />}
      
      <main 
        style={{ 
          padding: modoCinema ? "0" : "20px", 
          flex: 1,
          width: "100%"
        }}
      >
        {children}
      </main>
      
      {/* Esconde o Footer se o Modo Cinema estiver ativo */}
      {!modoCinema && <Footer />}
    </div>
  );
}

export default LayoutContainer;