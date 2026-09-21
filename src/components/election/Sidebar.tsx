import { useEffect, useMemo, useRef, useState } from "react";
import { BarChart3, Check, Copy, Menu, ShieldCheck } from "lucide-react";
import {
  BRANCO_NULO,
  GOVERNADORES,
  PRESIDENTES,
  SENADORES,
  UFS,
  type Sexo,
} from "@/data/election";

const PIX_KEY = "pesquisa@urnaviva.com.br";

const CATEGORIES = [
  "Moda & Estilo",
  "Acessórios",
  "Livros",
  "E-books",
  "Cursos",
  "Bandeiras",
];

const field =
  "mt-1 w-full rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-[13px] text-zinc-900 outline-none transition-colors focus:border-zinc-400 disabled:bg-zinc-50";

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-[11px] uppercase tracking-wide text-zinc-500">{children}</span>;
}

function ageFrom(birth: string) {
  const d = new Date(birth);
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

export function Sidebar() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const [birth, setBirth] = useState("");
  const [sexo, setSexo] = useState<Sexo | "">("");
  const [uf, setUf] = useState("");
  const [cidade, setCidade] = useState("");
  const [contato, setContato] = useState("");
  const [pres1, setPres1] = useState("");
  const [pres2, setPres2] = useState("");
  const [gov, setGov] = useState("");
  const [sen1, setSen1] = useState("");
  const [sen2, setSen2] = useState("");

  const govList = useMemo(() => (uf ? (GOVERNADORES[uf] ?? []) : []), [uf]);
  const senList = useMemo(() => (uf ? (SENADORES[uf] ?? []) : []), [uf]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Idade estática calculada no envio — guardamos o inteiro, não a data.
    const payload = {
      idade: birth ? ageFrom(birth) : null,
      sexo,
      uf,
      cidade,
      contato,
      pres1,
      pres2: pres2 === "nenhuma" ? null : pres2,
      gov,
      sen1,
      sen2,
    };
    // eslint-disable-next-line no-console
    console.log("voto registrado", payload);
    setSent(true);
  }

  return (
    <aside className="flex w-full shrink-0 flex-col gap-8 border-zinc-200 bg-white px-6 py-7 lg:sticky lg:top-0 lg:h-screen lg:w-80 lg:overflow-y-auto lg:border-r">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900">
            <BarChart3 className="h-4 w-4 text-zinc-50" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-tight text-zinc-900">Urna Viva</p>
            <p className="text-[11px] text-zinc-500">Inteligência eleitoral</p>
          </div>
        </div>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="true"
            aria-label="Links parceiros"
            className="flex flex-col items-center justify-center gap-0.5 text-zinc-600 transition-colors hover:text-zinc-900 cursor-pointer"
          >
            <Menu className="h-4 w-4" />
            <span className="text-[10px] font-semibold tracking-wider uppercase">Loja</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-50 mt-1.5 w-44 rounded-md border border-zinc-200 bg-white py-1 shadow-sm">
              {CATEGORIES.map((label) => (
                <a
                  key={label}
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2 text-[13px] text-zinc-700 transition-colors hover:bg-zinc-50"
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="border-t border-zinc-200 pt-6">
        {sent ? (
          <div className="rounded-md border border-zinc-200 bg-zinc-50 px-4 py-5 text-center">
            <Check className="mx-auto h-5 w-5 text-zinc-700" />
            <p className="mt-2 text-sm font-medium text-zinc-900">Voto registrado</p>
            <p className="mt-1 text-xs text-zinc-500">
              Obrigado por participar da pesquisa.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <h2 className="text-sm font-medium text-zinc-900">Participe da pesquisa</h2>
              <p className="mt-0.5 text-xs text-zinc-500">Leva menos de um minuto.</p>
            </div>

            <label className="block">
              <Label>Data de nascimento</Label>
              <input
                type="date"
                required
                value={birth}
                onChange={(e) => setBirth(e.target.value)}
                className={field}
              />
            </label>

            <label className="block">
              <Label>Sexo</Label>
              <select
                required
                value={sexo}
                onChange={(e) => setSexo(e.target.value as Sexo)}
                className={field}
              >
                <option value="">Selecione</option>
                <option value="M">Masculino</option>
                <option value="F">Feminino</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <Label>Estado</Label>
                <select
                  required
                  value={uf}
                  onChange={(e) => {
                    setUf(e.target.value);
                    setGov("");
                    setSen1("");
                    setSen2("");
                  }}
                  className={field}
                >
                  <option value="">UF</option>
                  {UFS.map((u) => (
                    <option key={u.uf} value={u.uf}>
                      {u.uf}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <Label>Cidade</Label>
                <input
                  required
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  placeholder="Sua cidade"
                  className={field}
                />
              </label>
            </div>

            <label className="block">
              <Label>Contato</Label>
              <input
                required
                value={contato}
                onChange={(e) => setContato(e.target.value)}
                placeholder="E-mail ou telefone"
                className={field}
              />
            </label>

            <div className="space-y-4 border-t border-zinc-200 pt-4">
              <label className="block">
                <Label>Presidente — 1ª opção</Label>
                <select
                  required
                  value={pres1}
                  onChange={(e) => setPres1(e.target.value)}
                  className={field}
                >
                  <option value="">Selecione</option>
                  <option value={BRANCO_NULO}>Voto Branco / Nulo</option>
                  {PRESIDENTES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} · {c.party}
                      {c.vice ? ` (Vice: ${c.vice.nome} · ${c.vice.party})` : ""}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <Label>Presidente — 2ª opção</Label>
                <select
                  required
                  value={pres2}
                  onChange={(e) => setPres2(e.target.value)}
                  className={field}
                >
                  <option value="">Selecione</option>
                  <option value={BRANCO_NULO}>Voto Branco / Nulo</option>
                  <option value="nenhuma">Não tenho 2ª opção</option>
                  {PRESIDENTES.filter((c) => c.id !== pres1).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} · {c.party}
                      {c.vice ? ` (Vice: ${c.vice.nome} · ${c.vice.party})` : ""}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <Label>Governador</Label>
                <select
                  required
                  disabled={!uf}
                  value={gov}
                  onChange={(e) => setGov(e.target.value)}
                  className={field}
                >
                  <option value="">{uf ? "Selecione" : "Escolha a UF primeiro"}</option>
                  <option value={BRANCO_NULO}>Voto Branco / Nulo</option>
                  {govList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} · {c.party}
                      {c.vice ? ` (Vice: ${c.vice.nome} · ${c.vice.party})` : ""}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <Label>Senador 1</Label>
                <select
                  required
                  disabled={!uf}
                  value={sen1}
                  onChange={(e) => {
                    setSen1(e.target.value);
                    if (e.target.value === sen2) setSen2("");
                  }}
                  className={field}
                >
                  <option value="">{uf ? "Selecione" : "Escolha a UF primeiro"}</option>
                  <option value={BRANCO_NULO}>Voto Branco / Nulo</option>
                  {senList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} · {c.party}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <Label>Senador 2</Label>
                <select
                  required
                  disabled={!uf}
                  value={sen2}
                  onChange={(e) => setSen2(e.target.value)}
                  className={field}
                >
                  <option value="">{uf ? "Selecione" : "Escolha a UF primeiro"}</option>
                  <option value={BRANCO_NULO}>Voto Branco / Nulo</option>
                  {senList.map((c) => (
                    <option key={c.id} value={c.id} disabled={c.id === sen1}>
                      {c.name} · {c.party}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-zinc-900 px-4 py-2.5 text-[13px] font-medium text-zinc-50 transition-colors hover:bg-zinc-800"
            >
              Enviar pesquisa
            </button>
          </form>
        )}
      </div>

      <div className="mt-auto space-y-5 border-t border-zinc-200 pt-6">
        <div>
          <p className="text-[13px] text-zinc-700">
            Apoie o projeto e ajude a manter a plataforma no ar
          </p>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(PIX_KEY);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="mt-2 flex w-full items-center justify-between rounded-md border border-zinc-200 px-3 py-2 text-left text-xs text-zinc-600 transition-colors hover:bg-zinc-50"
          >
            <span className="truncate">
              <span className="text-zinc-400">PIX </span>
              {PIX_KEY}
            </span>
            {copied ? (
              <Check className="h-3.5 w-3.5 text-zinc-700" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
            )}
          </button>
        </div>

        <p className="flex gap-2 text-[11px] leading-relaxed text-zinc-500">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400" />
          Para garantir a integridade estatística, nosso sistema utiliza verificação por
          sessão e impressão digital do dispositivo (fingerprint). Votos duplos e tráfego
          automatizado são ativamente descartados e invalidados.
        </p>
      </div>
    </aside>
  );
}
