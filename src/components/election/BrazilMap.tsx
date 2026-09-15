import { useMemo, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { X } from "lucide-react";
import {
  geoStates,
  partyColor,
  PARTIES,
  ufName,
  fmtPct,
  type GeoFeature,
} from "@/data/election";
import { useElection } from "./store";

const W = 720;
const H = 640;

export function BrazilMap() {
  const { uf, toggleUf, clearUf, stateWinners, cityWinners, cargo } = useElection();
  const [hover, setHover] = useState<string | null>(null);

  const focus: GeoFeature | null = useMemo(
    () => (uf ? (geoStates.features.find((f) => f.properties.uf === uf) ?? null) : null),
    [uf],
  );

  const { paths, project } = useMemo(() => {
    const projection = geoMercator().fitExtent(
      [
        [16, 16],
        [W - 16, H - 16],
      ],
      (focus ?? geoStates) as never,
    );
    const path = geoPath(projection);
    const features = focus ? [focus] : geoStates.features;
    return {
      paths: features.map((f) => ({
        uf: f.properties.uf,
        d: path(f as never) ?? "",
        centroid: path.centroid(f as never),
      })),
      project: (lon: number, lat: number) => projection([lon, lat]) ?? [0, 0],
    };
  }, [focus]);

  const legend = useMemo(() => {
    const used = new Set(
      Object.values(stateWinners)
        .filter(Boolean)
        .map((w) => w!.party),
    );
    return PARTIES.filter((p) => used.has(p.id));
  }, [stateWinners]);

  const hoverInfo = hover ? stateWinners[hover] : null;

  return (
    <section className="rounded-lg border border-zinc-200 bg-white">
      <header className="flex items-center justify-between border-b border-zinc-200 px-5 py-3">
        <div>
          <h2 className="text-sm font-medium text-zinc-900">
            Mapa eleitoral {uf ? `— ${ufName(uf)}` : "— Brasil"}
          </h2>
          <p className="mt-0.5 text-xs text-zinc-500">
            {uf
              ? "Municípios coloridos pelo partido vencedor. Clique novamente no estado para voltar."
              : "Clique em um estado para filtrar todo o painel."}
          </p>
        </div>
        {uf && (
          <button
            onClick={clearUf}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 py-1.5 text-xs text-zinc-600 transition-colors hover:bg-zinc-50"
          >
            <X className="h-3.5 w-3.5" /> Limpar
          </button>
        )}
      </header>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto max-h-[70vh] w-full">
          {paths.map((p) => {
            const winner = stateWinners[p.uf];
            const active = uf === p.uf;
            return (
              <path
                key={p.uf}
                d={p.d}
                fill={winner ? partyColor(winner.party) : "#e4e4e7"}
                fillOpacity={hover && hover !== p.uf && !active ? 0.55 : 0.9}
                stroke="#ffffff"
                strokeWidth={1}
                className="cursor-pointer transition-[fill-opacity] duration-150"
                onMouseEnter={() => setHover(p.uf)}
                onMouseLeave={() => setHover(null)}
                onClick={() => toggleUf(p.uf)}
              />
            );
          })}

          {!uf &&
            paths.map((p) => (
              <text
                key={`l-${p.uf}`}
                x={p.centroid[0]}
                y={p.centroid[1]}
                textAnchor="middle"
                dominantBaseline="middle"
                className="pointer-events-none select-none fill-white text-[10px] font-medium"
              >
                {p.uf}
              </text>
            ))}

          {uf &&
            cityWinners.map((c) => {
              const [x, y] = project(c.lon, c.lat);
              const r = 5 + Math.min(9, Math.sqrt(c.votes) / 300);
              return (
                <g key={c.name + c.lon}>
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    fill={c.winner ? partyColor(c.winner.party) : "#a1a1aa"}
                    stroke="#ffffff"
                    strokeWidth={1.5}
                    fillOpacity={0.92}
                  >
                    <title>{`${c.name} — ${c.winner?.name ?? "sem dados"} (${fmtPct(c.pct)})`}</title>
                  </circle>
                </g>
              );
            })}
        </svg>

        {hoverInfo && hover && (
          <div className="pointer-events-none absolute left-4 top-4 rounded-md border border-zinc-200 bg-white/95 px-3 py-2 text-xs shadow-sm backdrop-blur">
            <p className="font-medium text-zinc-900">{ufName(hover)}</p>
            <p className="mt-0.5 text-zinc-500">
              {hoverInfo.name} · {hoverInfo.party} · {fmtPct(hoverInfo.pct)}
            </p>
          </div>
        )}
      </div>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-200 px-5 py-3">
        <span className="text-[11px] uppercase tracking-wide text-zinc-400">
          {cargo === "presidente" ? "Liderança presidencial" : "Liderança local"}
        </span>
        {legend.map((p) => (
          <span key={p.id} className="flex items-center gap-1.5 text-xs text-zinc-600">
            <span
              className="h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: p.color }}
            />
            {p.id}
          </span>
        ))}
      </footer>
    </section>
  );
}
