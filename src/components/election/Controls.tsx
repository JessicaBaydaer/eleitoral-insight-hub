import * as Slider from "@radix-ui/react-slider";
import { RefreshCw } from "lucide-react";
import { ufName, type Cargo, type Sexo } from "@/data/election";
import { useElection } from "./store";

const TABS: { id: Cargo; label: string }[] = [
  { id: "presidente", label: "Presidente" },
  { id: "governador", label: "Governador" },
  { id: "senado", label: "Senado" },
];

const UPDATED_AT = "15/09/2026 · 11:42";

export function Controls() {
  const { cargo, setCargo, ageRange, setAgeRange, sex, setSex, uf, clearUf } =
    useElection();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-medium tracking-tight text-zinc-900">
            Painel analítico
          </h1>
          <p className="mt-0.5 text-xs text-zinc-500">
            {uf ? (
              <>
                Recorte:{" "}
                <span className="font-medium text-zinc-700">{ufName(uf)}</span>{" "}
                <button onClick={clearUf} className="underline underline-offset-2">
                  limpar
                </button>
              </>
            ) : (
              "Visão nacional agregada"
            )}
          </p>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-zinc-500">
          <RefreshCw className="h-3.5 w-3.5" />
          Atualizado em: {UPDATED_AT}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-zinc-200 bg-white px-4 py-3">
        <div className="flex rounded-md border border-zinc-200 p-0.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setCargo(t.id)}
              className={`rounded-[5px] px-3.5 py-1.5 text-xs font-medium transition-colors ${
                cargo === t.id
                  ? "bg-zinc-900 text-zinc-50"
                  : "text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="min-w-56 flex-1">
          <div className="flex items-center justify-between text-[11px] text-zinc-500">
            <span className="uppercase tracking-wide">Faixa etária</span>
            <span className="font-medium text-zinc-700">
              {ageRange[0]} – {ageRange[1] >= 100 ? "100+" : ageRange[1]} anos
            </span>
          </div>
          <Slider.Root
            className="relative mt-2.5 flex h-4 w-full touch-none items-center"
            min={16}
            max={100}
            step={1}
            value={ageRange}
            onValueChange={(v) => setAgeRange([v[0], v[1]] as [number, number])}
            minStepsBetweenThumbs={1}
          >
            <Slider.Track className="relative h-1 w-full rounded-full bg-zinc-200">
              <Slider.Range className="absolute h-full rounded-full bg-zinc-900" />
            </Slider.Track>
            {[0, 1].map((i) => (
              <Slider.Thumb
                key={i}
                className="block h-3.5 w-3.5 rounded-full border border-zinc-300 bg-white shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20"
              />
            ))}
          </Slider.Root>
        </div>

        <label className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="uppercase tracking-wide">Sexo</span>
          <select
            value={sex}
            onChange={(e) => setSex(e.target.value as "todos" | Sexo)}
            className="rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-800 outline-none focus:border-zinc-400"
          >
            <option value="todos">Todos</option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
        </label>
      </div>
    </div>
  );
}
