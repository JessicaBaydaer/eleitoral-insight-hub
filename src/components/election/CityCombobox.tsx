import { useEffect, useMemo, useRef, useState } from "react";
import MUNICIPIOS from "@/data/municipios.json";

const MAP = MUNICIPIOS as Record<string, string[]>;
const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function CityCombobox({
  uf,
  value,
  onChange,
  className,
}: {
  uf: string;
  value: string;
  onChange: (v: string) => void;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const list = useMemo(() => (uf ? (MAP[uf] ?? []) : []), [uf]);
  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return q ? list.filter((c) => norm(c).includes(q)) : list;
  }, [list, query]);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div ref={ref} className="relative">
      <input
        required
        disabled={!uf}
        value={open ? query : value}
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onInvalid={(e) =>
          (e.target as HTMLInputElement).setCustomValidity("Selecione uma cidade da lista")
        }
        onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
        placeholder={uf ? value || "Buscar cidade" : "Selecione a UF primeiro"}
        className={className}
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
      />
      {open && uf && (
        <ul className="absolute left-0 right-0 z-50 mt-1 max-h-56 overflow-auto rounded-md border border-zinc-200 bg-white py-1 text-sm shadow-sm">
          {filtered.length === 0 && (
            <li className="px-3 py-1.5 text-zinc-400">Nenhuma cidade encontrada</li>
          )}
          {filtered.map((c) => (
            <li
              key={c}
              role="option"
              aria-selected={c === value}
              onMouseDown={(e) => {
                e.preventDefault();
                onChange(c);
                setQuery("");
                setOpen(false);
              }}
              className={`cursor-pointer px-3 py-1.5 hover:bg-zinc-100 ${
                c === value ? "font-medium text-zinc-900" : "text-zinc-700"
              }`}
            >
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
