import { CheckCircle2, PieChart, Ban } from "lucide-react";
import { fmtInt, fmtPct } from "@/data/election";
import { useElection } from "./store";

function Card({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-5 py-4">
      <div className="flex items-center gap-2 text-zinc-400">
        {icon}
        <span className="text-[11px] uppercase tracking-wide">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 tabular-nums">
        {value}
      </p>
      <p className="mt-1 text-xs text-zinc-500">{hint}</p>
    </div>
  );
}

export function Kpis() {
  const { result, electorate, uf, cargo } = useElection();
  const total = result.valid + result.bn;
  const base = cargo === "senado" ? electorate * 2 : electorate;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card
        icon={<CheckCircle2 className="h-3.5 w-3.5" />}
        label="Votos válidos"
        value={fmtInt(result.valid)}
        hint={uf ? "No estado selecionado" : "Total nacional apurado"}
      />
      <Card
        icon={<PieChart className="h-3.5 w-3.5" />}
        label="Representatividade"
        value={fmtPct(base ? (result.valid / base) * 100 : 0)}
        hint={`Sobre colégio eleitoral de ${fmtInt(base)}`}
      />
      <Card
        icon={<Ban className="h-3.5 w-3.5" />}
        label="Brancos e nulos"
        value={fmtInt(result.bn)}
        hint={`${fmtPct(total ? (result.bn / total) * 100 : 0)} do total apurado`}
      />
    </div>
  );
}
