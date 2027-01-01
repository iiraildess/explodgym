"use client";

import { createContext, useContext } from "react";

const UnidadesContext = createContext([]);

export function UnidadesProvider({ unidades, children }) {
  return (
    <UnidadesContext.Provider value={unidades}>
      {children}
    </UnidadesContext.Provider>
  );
}

export function useUnidades() {
  return useContext(UnidadesContext);
}
