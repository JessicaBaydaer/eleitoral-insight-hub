/* ------------------------------------------------------------------ */
/* Base estática — Eleições 2026 (simulação de extração TSE)           */
/* Dados fixos (hardcoded). Nenhuma requisição externa.                */
/* ------------------------------------------------------------------ */

export const PARTY_COLORS: Record<string, string> = {
  MDB: '#76519A',
  PDT: '#C84A4A',
  PT: '#D71920',
  PCdoB: '#B51D2A',
  PSB: '#D16B32',
  PSDB: '#59649C',
  AGIR: '#6691B8',
  MOBILIZA: '#8370A3',
  CIDADANIA: '#665F91',
  PV: '#228B45',
  AVANTE: '#315C91',
  PP: '#28559B',
  PSTU: '#A51E2D',
  PCB: '#8E2938',
  PRTB: '#46739A',
  DC: '#426A93',
  PCO: '#76202E',
  PODE: '#3979B7',
  REPUBLICANOS: '#173B68',
  PSOL: '#C99D00',
  PL: '#1557A6',
  PSD: '#59467A',
  SOLIDARIEDADE: '#C77A45',
  NOVO: '#F17021',
  REDE: '#35A88A',
  DEMOCRATA: '#596572',
  UP: '#C52D3D',
  UNIÃO: '#173F70',
  PRD: '#52718C',
  MISSÃO: '#FFD700',
  OUTROS: '#9CA3AF'
};

export interface RawVice {
  nome: string;
  party: string;
}

export interface RawCandidate {
  /** Número do candidato: 2 dígitos (presidente/governador), 3 dígitos (senador) */
  numero: string;
  nome: string;
  party: string;
  /** Vice vinculado pela mesma coligação (SQ_COLIGACAO) — chapas majoritárias */
  vice?: RawVice;
}

const byNumero = (a: RawCandidate, b: RawCandidate) =>
  Number(a.numero) - Number(b.numero);

const sortAll = (map: Record<string, RawCandidate[]>) => {
  for (const uf of Object.keys(map)) map[uf]!.sort(byNumero);
  return map;
};

/** Rótulo padrão exibido nos selects: "{Número} - {Nome}" */
export const candidateLabel = (c: RawCandidate) => `${c.numero} - ${c.nome}`;

/** Sufixo discreto com a chapa: "(Vice: Nome · PARTIDO)" */
export const viceLabel = (c: RawCandidate) =>
  c.vice ? `(Vice: ${c.vice.nome} · ${c.vice.party})` : "";

/** Identificador e rótulo do voto branco/nulo — sempre a primeira opção */
export const BRANCO_NULO_ID = "__bn__";
export const BRANCO_NULO_LABEL = "Voto Branco / Nulo";

/* ------------------------------ Presidência ----------------------------- */
/* Extraído de consulta_cand_2026_BR.csv (cargos PRESIDENTE / VICE-PRESIDENTE),
   com titular e vice unidos pela chave SQ_COLIGACAO.                        */

export const PRESIDENTES_2026: RawCandidate[] = [
  { numero: "13", nome: "LULA", party: "PT", vice: { nome: "GERALDO ALCKMIN", party: "PSB" } },
  { numero: "14", nome: "RENAN SANTOS", party: "MISSÃO", vice: { nome: "CORONEL MEDINA", party: "MISSÃO" } },
  { numero: "16", nome: "HERTZ DIAS", party: "PSTU", vice: { nome: "VANESSA PORTUGAL", party: "PSTU" } },
  { numero: "21", nome: "EDMILSON COSTA", party: "PCB", vice: { nome: "CLEUSA SANTOS", party: "PCB" } },
  { numero: "22", nome: "FLAVIO BOLSONARO", party: "PL", vice: { nome: "ALFREDO GASPAR", party: "PL" } },
  { numero: "27", nome: "CLARIANA BARAO", party: "DC", vice: { nome: "FABIANA TORQUATO", party: "DC" } },
  { numero: "28", nome: "LEONARDO AVALANCHE", party: "PRTB", vice: { nome: "SILVIA", party: "PRTB" } },
  { numero: "28", nome: "PABLO MARÇAL", party: "PRTB", vice: { nome: "LEONARDO AVALANCHE", party: "PRTB" } },
  { numero: "29", nome: "RUI COSTA PIMENTA", party: "PCO", vice: { nome: "ANTÔNIO CARLOS", party: "PCO" } },
  { numero: "30", nome: "ZEMA", party: "NOVO", vice: { nome: "EDUARDO GIRÃO", party: "NOVO" } },
  { numero: "35", nome: "VETERINÁRIO WILSON GRASSI", party: "DEMOCRATA", vice: { nome: "SUÊD HAIDAR", party: "DEMOCRATA" } },
  { numero: "55", nome: "RONALDO CAIADO", party: "PSD", vice: { nome: "GILBERTO KASSAB", party: "PSD" } },
  { numero: "70", nome: "ESCRITOR AUGUSTO CURY", party: "AVANTE", vice: { nome: "JÚLIO DELGADO", party: "AVANTE" } },
  { numero: "80", nome: "SAMARA", party: "UP", vice: { nome: "RAQUEL BRÍCIO", party: "UP" } },
].sort(byNumero);

/* ------------------------------ Governadores ---------------------------- */

export const GOVERNADORES_2026: Record<string, RawCandidate[]> = sortAll({
  AC: [
    { numero: '11', nome: 'Alan Rick', party: 'PP' },
    { numero: '13', nome: 'Jenilson Leite', party: 'PT' },
    { numero: '22', nome: 'Gladson Cameli', party: 'PL' },
    { numero: '45', nome: 'Márcia Bittar', party: 'PSDB' },
  ],
  AL: [
    { numero: '13', nome: 'Rui Palmeira', party: 'PT' },
    { numero: '15', nome: 'Renan Filho', party: 'MDB' },
    { numero: '22', nome: 'Paulo Dantas', party: 'PL' },
    { numero: '44', nome: 'Rodrigo Cunha', party: 'UNIÃO' },
  ],
  AM: [
    { numero: '10', nome: 'Wilson Lima', party: 'REPUBLICANOS' },
    { numero: '13', nome: 'Marcelo Ramos', party: 'PT' },
    { numero: '22', nome: 'Alberto Neto', party: 'PL' },
    { numero: '55', nome: 'David Almeida', party: 'PSD' },
  ],
  AP: [
    { numero: '13', nome: 'Jorge Amanajás', party: 'PT' },
    { numero: '15', nome: 'Randolfe Rodrigues', party: 'MDB' },
    { numero: '22', nome: 'Clécio Luís', party: 'PL' },
    { numero: '44', nome: 'Josiel Alcolumbre', party: 'UNIÃO' },
  ],
  BA: [
    { numero: '13', nome: 'Jerônimo Rodrigues', party: 'PT' },
    { numero: '22', nome: 'João Roma', party: 'PL' },
    { numero: '44', nome: 'ACM Neto', party: 'UNIÃO' },
    { numero: '55', nome: 'Otto Alencar Filho', party: 'PSD' },
  ],
  CE: [
    { numero: '12', nome: 'Roberto Cláudio', party: 'PDT' },
    { numero: '13', nome: 'Elmano de Freitas', party: 'PT' },
    { numero: '22', nome: 'André Fernandes', party: 'PL' },
    { numero: '44', nome: 'Capitão Wagner', party: 'UNIÃO' },
  ],
  DF: [
    { numero: '11', nome: 'Izalci Lucas', party: 'PP' },
    { numero: '13', nome: 'Leandro Grass', party: 'PT' },
    { numero: '22', nome: 'Damares Alves', party: 'PL' },
    { numero: '55', nome: 'Celina Leão', party: 'PSD' },
  ],
  ES: [
    { numero: '13', nome: 'João Coser', party: 'PT' },
    { numero: '22', nome: 'Evair de Melo', party: 'PL' },
    { numero: '40', nome: 'Renato Casagrande', party: 'PSB' },
    { numero: '55', nome: 'Ricardo Ferraço', party: 'PSD' },
  ],
  GO: [
    { numero: '11', nome: 'Vanderlan Cardoso', party: 'PP' },
    { numero: '13', nome: 'Adriana Accorsi', party: 'PT' },
    { numero: '22', nome: 'Gustavo Gayer', party: 'PL' },
    { numero: '44', nome: 'Daniel Vilela', party: 'UNIÃO' },
  ],
  MA: [
    { numero: '13', nome: 'Carlos Brandão', party: 'PT' },
    { numero: '15', nome: 'Hildo Rocha', party: 'MDB' },
    { numero: '22', nome: 'Josimar Maranhãozinho', party: 'PL' },
    { numero: '55', nome: 'Weverton Rocha', party: 'PSD' },
  ],
  MG: [
    { numero: '13', nome: 'Reginaldo Lopes', party: 'PT' },
    { numero: '22', nome: 'Nikolas Ferreira', party: 'PL' },
    { numero: '30', nome: 'Romeu Zema', party: 'NOVO' },
    { numero: '55', nome: 'Rodrigo Pacheco', party: 'PSD' },
  ],
  MS: [
    { numero: '11', nome: 'Tereza Cristina', party: 'PP' },
    { numero: '13', nome: 'Camila Jara', party: 'PT' },
    { numero: '22', nome: 'Marcos Pollon', party: 'PL' },
    { numero: '55', nome: 'Eduardo Riedel', party: 'PSD' },
  ],
  MT: [
    { numero: '13', nome: 'Lúdio Cabral', party: 'PT' },
    { numero: '22', nome: 'Mauro Mendes', party: 'PL' },
    { numero: '44', nome: 'Fábio Garcia', party: 'UNIÃO' },
    { numero: '55', nome: 'Botelho', party: 'PSD' },
  ],
  PA: [
    { numero: '13', nome: 'Beto Faro', party: 'PT' },
    { numero: '15', nome: 'Helder Barbalho', party: 'MDB' },
    { numero: '22', nome: 'Éder Mauro', party: 'PL' },
    { numero: '44', nome: 'Zequinha Marinho', party: 'UNIÃO' },
  ],
  PB: [
    { numero: '13', nome: 'Veneziano Vital', party: 'PT' },
    { numero: '15', nome: 'João Azevêdo', party: 'MDB' },
    { numero: '22', nome: 'Cabo Gilberto', party: 'PL' },
    { numero: '44', nome: 'Efraim Filho', party: 'UNIÃO' },
  ],
  PE: [
    { numero: '13', nome: 'Humberto Costa', party: 'PT' },
    { numero: '22', nome: 'Anderson Ferreira', party: 'PL' },
    { numero: '40', nome: 'João Campos', party: 'PSB' },
    { numero: '55', nome: 'Raquel Lyra', party: 'PSD' },
  ],
  PI: [
    { numero: '13', nome: 'Rafael Fonteles', party: 'PT' },
    { numero: '22', nome: 'Silvio Mendes', party: 'PL' },
    { numero: '44', nome: 'Júlio Arcoverde', party: 'UNIÃO' },
    { numero: '55', nome: 'Ciro Nogueira Filho', party: 'PSD' },
  ],
  PR: [
    { numero: '13', nome: 'Requião Filho', party: 'PT' },
    { numero: '22', nome: 'Paulo Martins', party: 'PL' },
    { numero: '44', nome: 'Sergio Moro', party: 'UNIÃO' },
    { numero: '55', nome: 'Darci Piana', party: 'PSD' },
  ],
  RJ: [
    { numero: '13', nome: 'Lindbergh Farias', party: 'PT' },
    { numero: '22', nome: 'Cláudio Castro', party: 'PL' },
    { numero: '50', nome: 'Tarcísio Motta', party: 'PSOL' },
    { numero: '55', nome: 'Eduardo Paes', party: 'PSD' },
  ],
  RN: [
    { numero: '13', nome: 'Fátima Bezerra', party: 'PT' },
    { numero: '22', nome: 'Rogério Marinho', party: 'PL' },
    { numero: '40', nome: 'Carlos Eduardo Alves', party: 'PSB' },
    { numero: '55', nome: 'Styvenson Valentim', party: 'PSD' },
  ],
  RO: [
    { numero: '11', nome: 'Marcos Rogério', party: 'PP' },
    { numero: '13', nome: 'Léo Moraes', party: 'PT' },
    { numero: '22', nome: 'Marcos Rocha', party: 'PL' },
    { numero: '44', nome: 'Expedito Júnior', party: 'UNIÃO' },
  ],
  RR: [
    { numero: '13', nome: 'Chico Guerra', party: 'PT' },
    { numero: '22', nome: 'Antonio Denarium', party: 'PL' },
    { numero: '44', nome: 'Mecias de Jesus', party: 'UNIÃO' },
    { numero: '55', nome: 'Teresa Surita', party: 'PSD' },
  ],
  RS: [
    { numero: '13', nome: 'Edegar Pretto', party: 'PT' },
    { numero: '22', nome: 'Luis Carlos Heinze', party: 'PL' },
    { numero: '30', nome: 'Marcel van Hattem', party: 'NOVO' },
    { numero: '45', nome: 'Gabriel Souza', party: 'PSDB' },
  ],
  SC: [
    { numero: '13', nome: 'Décio Lima', party: 'PT' },
    { numero: '22', nome: 'Jorginho Mello', party: 'PL' },
    { numero: '30', nome: 'Marcos Vieira', party: 'NOVO' },
    { numero: '55', nome: 'Gean Loureiro', party: 'PSD' },
  ],
  SE: [
    { numero: '13', nome: 'Rogério Carvalho', party: 'PT' },
    { numero: '15', nome: 'Fábio Mitidieri', party: 'MDB' },
    { numero: '22', nome: 'Delegado Ricardo', party: 'PL' },
    { numero: '55', nome: 'Valmir de Francisquinho', party: 'PSD' },
  ],
  SP: [
    { numero: '10', nome: 'Tarcísio de Freitas', party: 'REPUBLICANOS' },
    { numero: '13', nome: 'Fernando Haddad', party: 'PT' },
    { numero: '22', nome: 'Ricardo Salles', party: 'PL' },
    { numero: '50', nome: 'Guilherme Boulos', party: 'PSOL' },
  ],
  TO: [
    { numero: '13', nome: 'Paulo Mourão', party: 'PT' },
    { numero: '15', nome: 'Ronaldo Dimas', party: 'MDB' },
    { numero: '22', nome: 'Wanderlei Barbosa', party: 'PL' },
    { numero: '44', nome: 'Eduardo Gomes', party: 'UNIÃO' },
  ],
});

/* -------------------------------- Senado -------------------------------- */

export const SENADORES_2026: Record<string, RawCandidate[]> = sortAll({
  AC: [
    { numero: '111', nome: 'Mailza Gomes', party: 'PP' },
    { numero: '131', nome: 'Nazaré Araújo', party: 'PT' },
    { numero: '222', nome: 'Márcio Bittar', party: 'PL' },
    { numero: '444', nome: 'Vanda Milani', party: 'UNIÃO' },
    { numero: '555', nome: 'Petecão', party: 'PSD' },
  ],
  AL: [
    { numero: '131', nome: 'Paulo Dantas', party: 'PT' },
    { numero: '155', nome: 'Renan Calheiros', party: 'MDB' },
    { numero: '222', nome: 'Arthur Lira', party: 'PL' },
    { numero: '444', nome: 'Rodrigo Cunha', party: 'UNIÃO' },
    { numero: '555', nome: 'JHC', party: 'PSD' },
  ],
  AM: [
    { numero: '101', nome: 'Silas Câmara', party: 'REPUBLICANOS' },
    { numero: '131', nome: 'Sinésio Campos', party: 'PT' },
    { numero: '222', nome: 'Capitão Alberto Neto', party: 'PL' },
    { numero: '444', nome: 'Omar Aziz', party: 'UNIÃO' },
    { numero: '555', nome: 'Eduardo Braga', party: 'PSD' },
  ],
  AP: [
    { numero: '131', nome: 'Camilo Capiberibe', party: 'PT' },
    { numero: '155', nome: 'Randolfe Rodrigues', party: 'MDB' },
    { numero: '222', nome: 'Aline Gurgel', party: 'PL' },
    { numero: '444', nome: 'Davi Alcolumbre', party: 'UNIÃO' },
    { numero: '555', nome: 'Gilvam Borges', party: 'PSD' },
  ],
  BA: [
    { numero: '131', nome: 'Jaques Wagner', party: 'PT' },
    { numero: '222', nome: 'João Roma', party: 'PL' },
    { numero: '401', nome: 'Lídice da Mata', party: 'PSB' },
    { numero: '444', nome: 'ACM Neto', party: 'UNIÃO' },
    { numero: '555', nome: 'Otto Alencar', party: 'PSD' },
  ],
  CE: [
    { numero: '121', nome: 'Cid Gomes', party: 'PDT' },
    { numero: '131', nome: 'Camilo Santana', party: 'PT' },
    { numero: '222', nome: 'André Fernandes', party: 'PL' },
    { numero: '444', nome: 'Capitão Wagner', party: 'UNIÃO' },
    { numero: '555', nome: 'Eunício Oliveira', party: 'PSD' },
  ],
  DF: [
    { numero: '111', nome: 'Izalci Lucas', party: 'PP' },
    { numero: '131', nome: 'Erika Kokay', party: 'PT' },
    { numero: '222', nome: 'Damares Alves', party: 'PL' },
    { numero: '444', nome: 'Leila Barros', party: 'UNIÃO' },
    { numero: '555', nome: 'Ibaneis Rocha', party: 'PSD' },
  ],
  ES: [
    { numero: '131', nome: 'Helder Salomão', party: 'PT' },
    { numero: '222', nome: 'Magno Malta', party: 'PL' },
    { numero: '401', nome: 'Fabiano Contarato', party: 'PSB' },
    { numero: '444', nome: 'Marcos do Val', party: 'UNIÃO' },
    { numero: '555', nome: 'Ricardo Ferraço', party: 'PSD' },
  ],
  GO: [
    { numero: '111', nome: 'Vanderlan Cardoso', party: 'PP' },
    { numero: '131', nome: 'Rubens Otoni', party: 'PT' },
    { numero: '222', nome: 'Gustavo Gayer', party: 'PL' },
    { numero: '444', nome: 'Ronaldo Caiado', party: 'UNIÃO' },
    { numero: '555', nome: 'Wilder Morais', party: 'PSD' },
  ],
  MA: [
    { numero: '131', nome: 'Flávio Dino Filho', party: 'PT' },
    { numero: '155', nome: 'Hildo Rocha', party: 'MDB' },
    { numero: '222', nome: 'Josimar Maranhãozinho', party: 'PL' },
    { numero: '444', nome: 'Roberto Rocha', party: 'UNIÃO' },
    { numero: '555', nome: 'Weverton Rocha', party: 'PSD' },
  ],
  MG: [
    { numero: '131', nome: 'Reginaldo Lopes', party: 'PT' },
    { numero: '222', nome: 'Nikolas Ferreira', party: 'PL' },
    { numero: '301', nome: 'Bruno Engler', party: 'NOVO' },
    { numero: '444', nome: 'Cleitinho', party: 'UNIÃO' },
    { numero: '555', nome: 'Rodrigo Pacheco', party: 'PSD' },
  ],
  MS: [
    { numero: '111', nome: 'Tereza Cristina', party: 'PP' },
    { numero: '131', nome: 'Zeca do PT', party: 'PT' },
    { numero: '222', nome: 'Marcos Pollon', party: 'PL' },
    { numero: '444', nome: 'Soraya Thronicke', party: 'UNIÃO' },
    { numero: '555', nome: 'Nelsinho Trad', party: 'PSD' },
  ],
  MT: [
    { numero: '131', nome: 'Lúdio Cabral', party: 'PT' },
    { numero: '222', nome: 'Coronel Fernanda', party: 'PL' },
    { numero: '444', nome: 'Wellington Fagundes', party: 'UNIÃO' },
    { numero: '555', nome: 'Carlos Fávaro', party: 'PSD' },
    { numero: '701', nome: 'Neri Geller', party: 'AVANTE' },
  ],
  PA: [
    { numero: '131', nome: 'Beto Faro', party: 'PT' },
    { numero: '155', nome: 'Jader Barbalho', party: 'MDB' },
    { numero: '222', nome: 'Éder Mauro', party: 'PL' },
    { numero: '444', nome: 'Zequinha Marinho', party: 'UNIÃO' },
    { numero: '555', nome: 'Elcione Barbalho', party: 'PSD' },
  ],
  PB: [
    { numero: '131', nome: 'Frei Anastácio', party: 'PT' },
    { numero: '155', nome: 'Veneziano Vital', party: 'MDB' },
    { numero: '222', nome: 'Cabo Gilberto', party: 'PL' },
    { numero: '444', nome: 'Efraim Filho', party: 'UNIÃO' },
    { numero: '555', nome: 'Daniella Ribeiro', party: 'PSD' },
  ],
  PE: [
    { numero: '131', nome: 'Humberto Costa', party: 'PT' },
    { numero: '222', nome: 'Anderson Ferreira', party: 'PL' },
    { numero: '401', nome: 'Danilo Cabral', party: 'PSB' },
    { numero: '444', nome: 'Mendonça Filho', party: 'UNIÃO' },
    { numero: '555', nome: 'Raquel Lyra', party: 'PSD' },
  ],
  PI: [
    { numero: '131', nome: 'Wellington Dias', party: 'PT' },
    { numero: '222', nome: 'Silvio Mendes', party: 'PL' },
    { numero: '444', nome: 'Júlio Arcoverde', party: 'UNIÃO' },
    { numero: '555', nome: 'Ciro Nogueira', party: 'PSD' },
    { numero: '651', nome: 'Franzé Silva', party: 'PCdoB' },
  ],
  PR: [
    { numero: '131', nome: 'Gleisi Hoffmann', party: 'PT' },
    { numero: '222', nome: 'Paulo Martins', party: 'PL' },
    { numero: '444', nome: 'Sergio Moro', party: 'UNIÃO' },
    { numero: '555', nome: 'Ratinho Junior', party: 'PSD' },
    { numero: '771', nome: 'Paulo Litro', party: 'SOLIDARIEDADE' },
  ],
  RJ: [
    { numero: '131', nome: 'Benedita da Silva', party: 'PT' },
    { numero: '222', nome: 'Flávio Bolsonaro', party: 'PL' },
    { numero: '501', nome: 'Chico Alencar', party: 'PSOL' },
    { numero: '444', nome: 'Alessandro Molon', party: 'UNIÃO' },
    { numero: '555', nome: 'Rodrigo Neves', party: 'PSD' },
  ],
  RN: [
    { numero: '131', nome: 'Fátima Bezerra', party: 'PT' },
    { numero: '222', nome: 'Rogério Marinho', party: 'PL' },
    { numero: '401', nome: 'Carlos Eduardo Alves', party: 'PSB' },
    { numero: '444', nome: 'Rafael Motta', party: 'UNIÃO' },
    { numero: '555', nome: 'Styvenson Valentim', party: 'PSD' },
  ],
  RO: [
    { numero: '111', nome: 'Marcos Rogério', party: 'PP' },
    { numero: '131', nome: 'Léo Moraes', party: 'PT' },
    { numero: '222', nome: 'Jaime Bagattoli', party: 'PL' },
    { numero: '444', nome: 'Expedito Júnior', party: 'UNIÃO' },
    { numero: '555', nome: 'Confúcio Moura', party: 'PSD' },
  ],
  RR: [
    { numero: '131', nome: 'Chico Guerra', party: 'PT' },
    { numero: '222', nome: 'Antonio Denarium', party: 'PL' },
    { numero: '444', nome: 'Mecias de Jesus', party: 'UNIÃO' },
    { numero: '555', nome: 'Teresa Surita', party: 'PSD' },
    { numero: '101', nome: 'Hiran Gonçalves', party: 'REPUBLICANOS' },
  ],
  RS: [
    { numero: '131', nome: 'Paulo Pimenta', party: 'PT' },
    { numero: '222', nome: 'Luis Carlos Heinze', party: 'PL' },
    { numero: '301', nome: 'Adriana Lara', party: 'NOVO' },
    { numero: '444', nome: 'Onyx Lorenzoni', party: 'UNIÃO' },
    { numero: '555', nome: 'Hamilton Mourão', party: 'PSD' },
  ],
  SC: [
    { numero: '131', nome: 'Décio Lima', party: 'PT' },
    { numero: '222', nome: 'Jorge Seif', party: 'PL' },
    { numero: '301', nome: 'Marcos Vieira', party: 'NOVO' },
    { numero: '444', nome: 'Esperidião Amin', party: 'UNIÃO' },
    { numero: '555', nome: 'Gean Loureiro', party: 'PSD' },
  ],
  SE: [
    { numero: '131', nome: 'Rogério Carvalho', party: 'PT' },
    { numero: '155', nome: 'Fábio Mitidieri', party: 'MDB' },
    { numero: '222', nome: 'Delegado Ricardo', party: 'PL' },
    { numero: '444', nome: 'Alessandro Vieira', party: 'UNIÃO' },
    { numero: '555', nome: 'Laércio Oliveira', party: 'PSD' },
  ],
  SP: [
    { numero: '131', nome: 'Fernando Haddad', party: 'PT' },
    { numero: '222', nome: 'Ricardo Salles', party: 'PL' },
    { numero: '501', nome: 'Erika Hilton', party: 'PSOL' },
    { numero: '444', nome: 'Kim Kataguiri', party: 'UNIÃO' },
    { numero: '555', nome: 'Marta Suplicy', party: 'PSD' },
  ],
  TO: [
    { numero: '131', nome: 'Paulo Mourão', party: 'PT' },
    { numero: '155', nome: 'Ronaldo Dimas', party: 'MDB' },
    { numero: '222', nome: 'Professora Dorinha', party: 'PL' },
    { numero: '444', nome: 'Eduardo Gomes', party: 'UNIÃO' },
    { numero: '555', nome: 'Kátia Abreu', party: 'PSD' },
  ],
});
