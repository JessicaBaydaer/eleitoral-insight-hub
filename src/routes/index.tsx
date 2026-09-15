import { createFileRoute } from "@tanstack/react-router";
import { ElectionProvider } from "@/components/election/store";
import { Sidebar } from "@/components/election/Sidebar";
import { Controls } from "@/components/election/Controls";
import { Kpis } from "@/components/election/Kpis";
import { BrazilMap } from "@/components/election/BrazilMap";
import { CandidateBars, PartyStack, TopFive } from "@/components/election/Charts";

const TITLE = "Urna Viva — Inteligência e pesquisa eleitoral em tempo real";
const DESC =
  "Painel eleitoral interativo com mapa do Brasil, filtros por idade, sexo e estado, e resultados em tempo real para Presidente, Governador e Senado.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ElectionProvider>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 antialiased lg:flex">
        <Sidebar />
        <main className="flex-1 space-y-5 px-5 py-7 lg:px-8">
          <Controls />
          <Kpis />
          <BrazilMap />
          <div className="grid gap-5 xl:grid-cols-2">
            <TopFive />
            <CandidateBars />
          </div>
          <PartyStack />
        </main>
      </div>
    </ElectionProvider>
  );
}
