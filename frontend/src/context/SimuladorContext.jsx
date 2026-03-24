import { createContext, useState} from "react";

export const SimuladorContext = createContext();

export function SimuladorProvider({ children }) {
  const [modulo1Completo, setModulo1Completo] = useState(false);
  const [modulo2Completo, setModulo2Completo] = useState(false);

  const progresso =
    (Number(modulo1Completo) + Number(modulo2Completo)) / 2 * 100;

  return (
    <SimuladorContext.Provider
      value={{
        modulo1Completo,
        setModulo1Completo,
        modulo2Completo,
        setModulo2Completo,
        progresso
      }}
    >
      {children}
    </SimuladorContext.Provider>
  );
}