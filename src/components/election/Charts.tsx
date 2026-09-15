import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fmtInt, fmtPct, partyColor } from "@/data/election";
import { useElection } from "./store";

function Panel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-lg border border-zinc-200 bg-white">
      <header className="border-b border-zinc-200 px-5 py-3">
        <h2 className="text-sm font-medium text-zinc-900">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-zinc-500">{subtitle}</p>}
      </header>
      <div className="px-5 py-4">{children}</div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export function TopFive() {
  const { result, cargo, uf } = useElection();
  if (cargo === "governador" && !uf) return null;

  const top = result.list.slice(0, 5);
  return (
    <Panel
      title="Top 5 candidatos"
      subtitle={cargo === "senado" ? "Senador 1 e Senador 2 unificados" : undefined}
    >
      <ul className="divide-y divide-zinc-100">
        {top.map((r, i) => (
          <li key={r.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <span className="w-4 text-xs tabular-nums text-zinc-400">{i + 1}</span>
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-medium text-white"
              style={{ backgroundColor: partyColor(r.candidate.party) }}
            >
              {initials(r.candidate.name)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-zinc-900">
                {r.candidate.name}
              </span>
              <span className="block text-xs text-zinc-500">{r.candidate.party}</span>
            </span>
            <span className="text-right">
              <span className="block text-sm font-medium tabular-nums text-zinc-900">
                {fmtPct(result.valid ? (r.votes / result.valid) * 100 : 0)}
              </span>
              <span className="block text-xs tabular-nums text-zinc-500">
                {fmtInt(r.votes)}
              </span>
            </span>
          </li>
        ))}
        {!top.length && <li className="py-6 text-sm text-zinc-500">Sem dados no filtro atual.</li>}
      </ul>
    </Panel>
  );
}

export function CandidateBars() {
  const { result } = useElection();
  const data = result.list.slice(0, 10).map((r) => ({
    name: r.candidate.name,
    party: r.candidate.party,
    votes: Math.round(r.votes),
  }));

  return (
    <Panel title="Votos por candidato" subtitle="Números absolutos, do maior para o menor">
      <ResponsiveContainer width="100%" height={Math.max(220, data.length * 34)}>
        <BarChart data={data} layout="vertical" margin={{ left: 8, right: 24 }}>
          <XAxis
            type="number"
            tickFormatter={(v) => fmtInt(v as number)}
            tick={{ fontSize: 11, fill: "#a1a1aa" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={140}
            tick={{ fontSize: 11, fill: "#52525b" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "#fafafa" }}
            formatter={(v) => [fmtInt(v as number), "Votos"]}
            contentStyle={{
              border: "1px solid #e4e4e7",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Bar dataKey="votes" radius={[0, 4, 4, 0]} barSize={16}>
            {data.map((d) => (
              <Cell key={d.name} fill={partyColor(d.party)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Panel>
  );
}

export function PartyStack() {
  const { parties } = useElection();
  const row: Record<string, number | string> = { name: "Partidos" };
  for (const p of parties) row[p.party] = Math.round(p.votes);

  return (
    <Panel
      title="Força dos partidos"
      subtitle="Soma de todos os votos dos candidatos de cada legenda"
    >
      <ResponsiveContainer width="100%" height={110}>
        <BarChart data={[row]} layout="vertical" margin={{ left: 0, right: 0 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" hide />
          <Tooltip
            formatter={(v, k) => [fmtInt(v as number), k as string]}
            contentStyle={{ border: "1px solid #e4e4e7", borderRadius: 8, fontSize: 12 }}
          />
          {parties.map((p, i) => (
            <Bar
              key={p.party}
              dataKey={p.party}
              stackId="a"
              fill={partyColor(p.party)}
              barSize={38}
              radius={
                (i === 0
                  ? [4, 0, 0, 4]
                  : i === parties.length - 1
                    ? [0, 4, 4, 0]
                    : [0, 0, 0, 0]) as [number, number, number, number]
              }
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
        {parties.map((p) => (
          <li key={p.party} className="flex items-center gap-1.5 text-xs text-zinc-600">
            <span
              className="h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: partyColor(p.party) }}
            />
            {p.party}
            <span className="tabular-nums text-zinc-400">{fmtPct(p.pct)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
