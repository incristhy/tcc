import { createContext, useState } from "react";

export const SimuladorContext = createContext();

export function SimuladorProvider({ children }) {
  const [modulo1Completo, setModulo1Completo] = useState(false);
  const [simuladorCompleto, setSimuladorCompleto] = useState(false);
  const [modulo2Completo, setModulo2Completo] = useState(false);
  const [modulo4Completo, setModulo4Completo] = useState(false);

  const progresso =
    (Number(modulo1Completo) +
      Number(simuladorCompleto) +
      Number(modulo2Completo) +
      Number(modulo4Completo)) / 4 * 100;

  return (
    <SimuladorContext.Provider
      value={{
        modulo1Completo,
        setModulo1Completo,
        simuladorCompleto,
        setSimuladorCompleto,
        modulo2Completo,
        setModulo2Completo,
        setModulo4Completo,
        progresso
      }}
    >
      {children}
    </SimuladorContext.Provider>
  );
}