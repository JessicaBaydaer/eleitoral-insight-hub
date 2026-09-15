import rawGeo from "./br-states.json";

/* ------------------------------------------------------------------ */
/* Tipos                                                               */
/* ------------------------------------------------------------------ */

export type Sexo = "M" | "F";
export type Cargo = "presidente" | "governador" | "senado";

export interface Party {
  id: string;
  name: string;
  color: string;
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  uf?: string;
}

export interface VoteRecord {
  uf: string;
  age: number;
  sex: Sexo;
  city: number;
  pres1: string;
  pres2: string | null;
  gov: string;
  sen1: string;
  sen2: string;
  weight: number;
}

export interface GeoFeature {
  type: "Feature";
  properties: { uf: string; name: string };
  geometry: { type: "MultiPolygon"; coordinates: number[][][][] };
}

export const geoStates = rawGeo as unknown as {
  type: "FeatureCollection";
  features: GeoFeature[];
};

/* ------------------------------------------------------------------ */
/* Partidos                                                            */
/* ------------------------------------------------------------------ */

export const PARTIES: Party[] = [
  { id: "PL", name: "Partido Liberal", color: "#1e3a8a" },
  { id: "PT", name: "Partido dos Trabalhadores", color: "#b91c1c" },
  { id: "NOVO", name: "Partido Novo", color: "#ea580c" },
  { id: "PV", name: "Partido Verde", color: "#15803d" },
  { id: "PSD", name: "Social Democrático", color: "#0f766e" },
  { id: "MDB", name: "Movimento Democrático", color: "#a16207" },
  { id: "PSOL", name: "Socialismo e Liberdade", color: "#7e22ce" },
  { id: "UNIAO", name: "União Brasil", color: "#475569" },
];

export const partyColor = (id: string) =>
  PARTIES.find((p) => p.id === id)?.color ?? "#71717a";

export const BRANCO_NULO = "__bn__";

/* ------------------------------------------------------------------ */
/* Estados                                                             */
/* ------------------------------------------------------------------ */

export interface UFInfo {
  uf: string;
  name: string;
  electorate: number;
}

export const UFS: UFInfo[] = [
  { uf: "AC", name: "Acre", electorate: 620000 },
  { uf: "AL", name: "Alagoas", electorate: 2280000 },
  { uf: "AM", name: "Amazonas", electorate: 2700000 },
  { uf: "AP", name: "Amapá", electorate: 610000 },
  { uf: "BA", name: "Bahia", electorate: 11200000 },
  { uf: "CE", name: "Ceará", electorate: 6800000 },
  { uf: "DF", name: "Distrito Federal", electorate: 2200000 },
  { uf: "ES", name: "Espírito Santo", electorate: 2900000 },
  { uf: "GO", name: "Goiás", electorate: 4900000 },
  { uf: "MA", name: "Maranhão", electorate: 4900000 },
  { uf: "MG", name: "Minas Gerais", electorate: 16300000 },
  { uf: "MS", name: "Mato Grosso do Sul", electorate: 1950000 },
  { uf: "MT", name: "Mato Grosso", electorate: 2600000 },
  { uf: "PA", name: "Pará", electorate: 5900000 },
  { uf: "PB", name: "Paraíba", electorate: 3000000 },
  { uf: "PE", name: "Pernambuco", electorate: 6900000 },
  { uf: "PI", name: "Piauí", electorate: 2500000 },
  { uf: "PR", name: "Paraná", electorate: 8500000 },
  { uf: "RJ", name: "Rio de Janeiro", electorate: 12800000 },
  { uf: "RN", name: "Rio Grande do Norte", electorate: 2600000 },
  { uf: "RO", name: "Rondônia", electorate: 1250000 },
  { uf: "RR", name: "Roraima", electorate: 400000 },
  { uf: "RS", name: "Rio Grande do Sul", electorate: 8600000 },
  { uf: "SC", name: "Santa Catarina", electorate: 5600000 },
  { uf: "SE", name: "Sergipe", electorate: 1650000 },
  { uf: "SP", name: "São Paulo", electorate: 34500000 },
  { uf: "TO", name: "Tocantins", electorate: 1100000 },
];

export const TOTAL_ELECTORATE = 150_000_000;
export const ufName = (uf: string) => UFS.find((u) => u.uf === uf)?.name ?? uf;
export const ufElectorate = (uf: string) =>
  UFS.find((u) => u.uf === uf)?.electorate ?? TOTAL_ELECTORATE;

/* ------------------------------------------------------------------ */
/* PRNG determinístico                                                 */
/* ------------------------------------------------------------------ */

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Candidatos                                                          */
/* ------------------------------------------------------------------ */

export const PRESIDENTES: Candidate[] = [
  { id: "P1", name: "Ricardo Bonfim", party: "PL" },
  { id: "P2", name: "Helena Vasques", party: "PT" },
  { id: "P3", name: "Tiago Andrade", party: "NOVO" },
  { id: "P4", name: "Marina Coelho", party: "PV" },
  { id: "P5", name: "Laura Menezes", party: "PSD" },
  { id: "P6", name: "Otávio Ribeiro", party: "MDB" },
  { id: "P7", name: "Célia Farias", party: "PSOL" },
  { id: "P8", name: "Bruno Tavares", party: "UNIAO" },
];

const FIRST = [
  "Adriana",
  "Beatriz",
  "Caio",
  "Daniel",
  "Eduarda",
  "Fábio",
  "Gustavo",
  "Heloísa",
  "Ivan",
  "Joana",
  "Kléber",
  "Letícia",
  "Marcelo",
  "Nádia",
  "Otávio",
  "Patrícia",
  "Rafael",
  "Sônia",
  "Tadeu",
  "Vera",
];

const LAST = [
  "Almeida",
  "Barreto",
  "Carvalho",
  "Duarte",
  "Esteves",
  "Fontoura",
  "Guimarães",
  "Horta",
  "Iglesias",
  "Junqueira",
  "Lacerda",
  "Macedo",
  "Nogueira",
  "Peixoto",
  "Queiroz",
  "Rezende",
  "Siqueira",
  "Teixeira",
  "Vasconcelos",
  "Xavier",
];

function makeName(rnd: () => number) {
  return `${FIRST[Math.floor(rnd() * FIRST.length)]!} ${
    LAST[Math.floor(rnd() * LAST.length)]!
  }`;
}

function pickParties(rnd: () => number, n: number) {
  const pool = PARTIES.map((p) => p.id);
  const out: string[] = [];
  while (out.length < n && pool.length) {
    out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]!);
  }
  return out;
}

export const GOVERNADORES: Record<string, Candidate[]> = {};
export const SENADORES: Record<string, Candidate[]> = {};

for (const { uf } of UFS) {
  const rg = mulberry32(hash("gov" + uf));
  GOVERNADORES[uf] = pickParties(rg, 4).map((party, i) => ({
    id: `G-${uf}-${i}`,
    name: makeName(rg),
    party,
    uf,
  }));
  const rs = mulberry32(hash("sen" + uf));
  SENADORES[uf] = pickParties(rs, 5).map((party, i) => ({
    id: `S-${uf}-${i}`,
    name: makeName(rs),
    party,
    uf,
  }));
}

export function candidatesFor(cargo: Cargo, uf: string | null): Candidate[] {
  if (cargo === "presidente") return PRESIDENTES;
  if (!uf) {
    return Object.values(cargo === "governador" ? GOVERNADORES : SENADORES).flat();
  }
  return (cargo === "governador" ? GOVERNADORES : SENADORES)[uf] ?? [];
}

const CANDIDATE_INDEX: Record<string, Candidate> = {};
for (const c of PRESIDENTES) CANDIDATE_INDEX[c.id] = c;
for (const uf of Object.keys(GOVERNADORES)) {
  for (const c of GOVERNADORES[uf]!) CANDIDATE_INDEX[c.id] = c;
  for (const c of SENADORES[uf]!) CANDIDATE_INDEX[c.id] = c;
}
export const candidateById = (id: string): Candidate | undefined =>
  CANDIDATE_INDEX[id];

/* ------------------------------------------------------------------ */
/* Municípios (scatter)                                                */
/* ------------------------------------------------------------------ */

export interface City {
  name: string;
  lon: number;
  lat: number;
}

const CITY_A = [
  "Santa",
  "São",
  "Vila",
  "Porto",
  "Campo",
  "Serra",
  "Monte",
  "Ribeira",
  "Lagoa",
  "Bela",
  "Alto",
  "Nova",
];
const CITY_B = [
  "Rita",
  "Bento",
  "Formosa",
  "Verde",
  "Grande",
  "Azul",
  "do Norte",
  "das Flores",
  "Alegre",
  "Clara",
  "Redonda",
  "do Sul",
];

function pointInRing(lon: number, lat: number, ring: number[][]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i] as [number, number];
    const [xj, yj] = ring[j] as [number, number];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi)
      inside = !inside;
  }
  return inside;
}

function pointInFeature(lon: number, lat: number, f: GeoFeature) {
  return f.geometry.coordinates.some((poly) => pointInRing(lon, lat, poly[0]!));
}

export const CITIES: Record<string, City[]> = {};

for (const f of geoStates.features) {
  const uf = f.properties.uf;
  const rnd = mulberry32(hash("city" + uf));
  let minX = 180,
    maxX = -180,
    minY = 90,
    maxY = -90;
  for (const poly of f.geometry.coordinates)
    for (const [x, y] of poly[0]! as [number, number][]) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  const list: City[] = [];
  let guard = 0;
  while (list.length < 14 && guard < 4000) {
    guard++;
    const lon = minX + rnd() * (maxX - minX);
    const lat = minY + rnd() * (maxY - minY);
    if (!pointInFeature(lon, lat, f)) continue;
    list.push({
      name: `${CITY_A[Math.floor(rnd() * CITY_A.length)]!} ${
        CITY_B[Math.floor(rnd() * CITY_B.length)]!
      }`,
      lon,
      lat,
    });
  }
  CITIES[uf] = list;
}

/* ------------------------------------------------------------------ */
/* Geração dos votos                                                   */
/* ------------------------------------------------------------------ */

function weightedPick(rnd: () => number, ids: string[], weights: number[]) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = rnd() * total;
  for (let i = 0; i < ids.length; i++) {
    r -= weights[i]!;
    if (r <= 0) return ids[i]!;
  }
  return ids[ids.length - 1]!;
}

const SAMPLE = 22000;
const TURNOUT = 0.79;

function buildVotes(): VoteRecord[] {
  const rows: VoteRecord[] = [];
  const totalElectorate = UFS.reduce((a, u) => a + u.electorate, 0);

  for (const { uf, electorate } of UFS) {
    const rnd = mulberry32(hash("votes" + uf));
    const n = Math.max(160, Math.round((electorate / totalElectorate) * SAMPLE));
    const weight = (electorate * TURNOUT) / n;

    // viés estadual por candidato presidencial
    const presBias = PRESIDENTES.map((_, i) => 0.25 + rnd() * (i < 3 ? 2.6 : 1.1));
    const govList = GOVERNADORES[uf]!;
    const govBias = govList.map((_, i) => 0.3 + rnd() * (i < 2 ? 2.2 : 1));
    const senList = SENADORES[uf]!;
    const senBias = senList.map(() => 0.3 + rnd() * 2);
    const cities = CITIES[uf]!;
    const cityBias = cities.map(() => Math.floor(rnd() * PRESIDENTES.length));

    for (let k = 0; k < n; k++) {
      const age = Math.min(
        95,
        Math.max(16, Math.round(16 + Math.pow(rnd(), 0.75) * 62 + rnd() * 8)),
      );
      const sex: Sexo = rnd() < 0.52 ? "F" : "M";
      const city = Math.floor(rnd() * cities.length);

      const presW = PRESIDENTES.map((c, i) => {
        let w = presBias[i]!;
        // tendência etária
        const young = age < 40;
        if (c.party === "PSOL" || c.party === "PV") w *= young ? 1.9 : 0.55;
        if (c.party === "PL" || c.party === "MDB") w *= young ? 0.65 : 1.7;
        if (c.party === "PT") w *= age > 55 ? 1.35 : 1;
        if (c.party === "NOVO") w *= age < 50 ? 1.35 : 0.7;
        // tendência por sexo
        if (sex === "F" && (c.party === "PT" || c.party === "PSOL" || c.party === "PV"))
          w *= 1.28;
        if (sex === "M" && (c.party === "PL" || c.party === "NOVO")) w *= 1.3;
        // tendência municipal
        if (cityBias[city] === i) w *= 2.4;
        return w;
      });

      const isBN = rnd() < 0.062;
      const pres1 = isBN
        ? BRANCO_NULO
        : weightedPick(
            rnd,
            PRESIDENTES.map((c) => c.id),
            presW,
          );
      const pres2 =
        isBN || rnd() < 0.34
          ? null
          : weightedPick(
              rnd,
              PRESIDENTES.map((c) => c.id),
              presW,
            );

      const govBN = rnd() < 0.07;
      const gov = govBN
        ? BRANCO_NULO
        : weightedPick(
            rnd,
            govList.map((c) => c.id),
            govBias.map((b, i) => {
              let w = b;
              if (sex === "F" && i % 2 === 0) w *= 1.2;
              if (age > 60 && i % 3 === 0) w *= 1.3;
              return w;
            }),
          );

      const senIds = senList.map((c) => c.id);
      const senWeights = senBias.map((b, i) => {
        let w = b;
        if (age < 35 && i % 2 === 1) w *= 1.5;
        if (sex === "M" && i % 3 === 0) w *= 1.25;
        return w;
      });
      const sen1BN = rnd() < 0.08;
      const sen1 = sen1BN ? BRANCO_NULO : weightedPick(rnd, senIds, senWeights);
      let sen2 = BRANCO_NULO;
      if (rnd() > 0.12) {
        const idx = senIds.indexOf(sen1);
        const ids2 = senIds.filter((_, i) => i !== idx);
        const w2 = senWeights.filter((_, i) => i !== idx);
        sen2 = weightedPick(rnd, ids2, w2);
      }

      rows.push({ uf, age, sex, city, pres1, pres2, gov, sen1, sen2, weight });
    }
  }
  return rows;
}

export const VOTES: VoteRecord[] = buildVotes();

/* ------------------------------------------------------------------ */
/* Agregações                                                          */
/* ------------------------------------------------------------------ */

export interface Filters {
  cargo: Cargo;
  uf: string | null;
  ageRange: [number, number];
  sex: "todos" | Sexo;
}

export function filterVotes(f: Filters) {
  return VOTES.filter(
    (v) =>
      (!f.uf || v.uf === f.uf) &&
      v.age >= f.ageRange[0] &&
      v.age <= f.ageRange[1] &&
      (f.sex === "todos" || v.sex === f.sex),
  );
}

/** Retorna contagem ponderada por candidato + brancos/nulos. */
export function tally(rows: VoteRecord[], cargo: Cargo) {
  const counts = new Map<string, number>();
  let bn = 0;
  for (const v of rows) {
    if (cargo === "presidente") {
      if (v.pres1 === BRANCO_NULO) bn += v.weight;
      else counts.set(v.pres1, (counts.get(v.pres1) ?? 0) + v.weight);
    } else if (cargo === "governador") {
      if (v.gov === BRANCO_NULO) bn += v.weight;
      else counts.set(v.gov, (counts.get(v.gov) ?? 0) + v.weight);
    } else {
      // Senado: votos de Senador 1 e Senador 2 unificados
      for (const id of [v.sen1, v.sen2]) {
        if (id === BRANCO_NULO) bn += v.weight;
        else counts.set(id, (counts.get(id) ?? 0) + v.weight);
      }
    }
  }
  const list = [...counts.entries()]
    .map(([id, votes]) => ({
      id,
      votes,
      candidate: candidateById(id)!,
    }))
    .filter((r) => r.candidate)
    .sort((a, b) => b.votes - a.votes);
  const valid = list.reduce((a, r) => a + r.votes, 0);
  return { list, valid, bn };
}

export function partyTally(rows: VoteRecord[], cargo: Cargo) {
  const { list, valid } = tally(rows, cargo);
  const byParty = new Map<string, number>();
  for (const r of list)
    byParty.set(r.candidate.party, (byParty.get(r.candidate.party) ?? 0) + r.votes);
  return [...byParty.entries()]
    .map(([party, votes]) => ({
      party,
      votes,
      pct: valid ? (votes / valid) * 100 : 0,
    }))
    .sort((a, b) => b.votes - a.votes);
}

/** Vencedor (partido) por estado, respeitando filtros de idade/sexo. */
export function winnersByState(f: Omit<Filters, "uf">) {
  const out: Record<string, { party: string; name: string; pct: number } | null> = {};
  for (const { uf } of UFS) {
    const rows = VOTES.filter(
      (v) =>
        v.uf === uf &&
        v.age >= f.ageRange[0] &&
        v.age <= f.ageRange[1] &&
        (f.sex === "todos" || v.sex === f.sex),
    );
    const { list, valid } = tally(rows, f.cargo);
    out[uf] = list.length
      ? {
          party: list[0]!.candidate.party,
          name: list[0]!.candidate.name,
          pct: valid ? (list[0]!.votes / valid) * 100 : 0,
        }
      : null;
  }
  return out;
}

/** Vencedor por município dentro de um estado. */
export function winnersByCity(uf: string, f: Omit<Filters, "uf">) {
  const cities = CITIES[uf] ?? [];
  return cities.map((c, i) => {
    const rows = VOTES.filter(
      (v) =>
        v.uf === uf &&
        v.city === i &&
        v.age >= f.ageRange[0] &&
        v.age <= f.ageRange[1] &&
        (f.sex === "todos" || v.sex === f.sex),
    );
    const { list, valid } = tally(rows, f.cargo);
    return {
      ...c,
      votes: valid,
      winner: list[0]?.candidate ?? null,
      pct: list[0] && valid ? (list[0].votes / valid) * 100 : 0,
    };
  });
}

export const fmtInt = (n: number) =>
  new Intl.NumberFormat("pt-BR").format(Math.round(n));

export const fmtPct = (n: number) =>
  `${new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n)}%`;
