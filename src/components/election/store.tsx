import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  filterVotes,
  partyTally,
  tally,
  ufElectorate,
  TOTAL_ELECTORATE,
  winnersByCity,
  winnersByState,
  type Cargo,
  type Sexo,
} from "@/data/election";

interface Ctx {
  cargo: Cargo;
  setCargo: (c: Cargo) => void;
  uf: string | null;
  toggleUf: (uf: string) => void;
  clearUf: () => void;
  ageRange: [number, number];
  setAgeRange: (r: [number, number]) => void;
  sex: "todos" | Sexo;
  setSex: (s: "todos" | Sexo) => void;
  rows: ReturnType<typeof filterVotes>;
  result: ReturnType<typeof tally>;
  parties: ReturnType<typeof partyTally>;
  stateWinners: ReturnType<typeof winnersByState>;
  cityWinners: ReturnType<typeof winnersByCity>;
  electorate: number;
}

const ElectionContext = createContext<Ctx | null>(null);

export function ElectionProvider({ children }: { children: ReactNode }) {
  const [cargo, setCargo] = useState<Cargo>("presidente");
  const [uf, setUf] = useState<string | null>(null);
  const [ageRange, setAgeRange] = useState<[number, number]>([16, 100]);
  const [sex, setSex] = useState<"todos" | Sexo>("todos");

  const value = useMemo<Ctx>(() => {
    const base = { cargo, ageRange, sex };
    const rows = filterVotes({ ...base, uf });
    return {
      cargo,
      setCargo,
      uf,
      toggleUf: (next: string) => setUf((cur) => (cur === next ? null : next)),
      clearUf: () => setUf(null),
      ageRange,
      setAgeRange,
      sex,
      setSex,
      rows,
      result: tally(rows, cargo),
      parties: partyTally(rows, cargo),
      stateWinners: winnersByState(base),
      cityWinners: uf ? winnersByCity(uf, base) : [],
      electorate: uf ? ufElectorate(uf) : TOTAL_ELECTORATE,
    };
  }, [cargo, uf, ageRange, sex]);

  return <ElectionContext.Provider value={value}>{children}</ElectionContext.Provider>;
}

export function useElection() {
  const ctx = useContext(ElectionContext);
  if (!ctx) throw new Error("useElection deve ser usado dentro de ElectionProvider");
  return ctx;
}
