import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { usePractice } from "../../hooks/usePractice";

type PracticeApi = ReturnType<typeof usePractice>;

const PracticeContext = createContext<PracticeApi | null>(null);

export function PracticeProvider({ children }: { children: ReactNode }) {
  const value = usePractice();
  return (
    <PracticeContext.Provider value={value}>{children}</PracticeContext.Provider>
  );
}

export function usePracticeContext() {
  const ctx = useContext(PracticeContext);
  if (!ctx) throw new Error("usePracticeContext must be used within PracticeProvider");
  return ctx;
}
