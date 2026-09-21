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
/* Fonte: planilha oficial de candidaturas 2026 (nome de urna do titular e do vice). */

export const PRESIDENTES_2026: RawCandidate[] = [
{ numero: "13", nome: "LULA", party: "PT", vice: { nome: "GERALDO ALCKMIN", party: "PSB" } },
  { numero: "14", nome: "RENAN SANTOS", party: "MISSÃO", vice: { nome: "CORONEL MEDINA", party: "MISSÃO" } },
  { numero: "16", nome: "HERTZ DIAS", party: "PSTU", vice: { nome: "VANESSA PORTUGAL", party: "PSTU" } },
  { numero: "21", nome: "EDMILSON COSTA", party: "PCB", vice: { nome: "CLEUSA SANTOS", party: "PCB" } },
  { numero: "22", nome: "FLAVIO BOLSONARO", party: "PL", vice: { nome: "ALFREDO GASPAR", party: "PL" } },
  { numero: "27", nome: "CLARIANA BARAO", party: "DC", vice: { nome: "FABIANA TORQUATO", party: "DC" } },
  { numero: "28", nome: "LEONARDO AVALANCHE", party: "PRTB", vice: { nome: "SILVIA", party: "PRTB" } },
  { numero: "29", nome: "RUI COSTA PIMENTA", party: "PCO", vice: { nome: "ANTÔNIO CARLOS", party: "PCO" } },
  { numero: "30", nome: "ZEMA", party: "NOVO", vice: { nome: "EDUARDO GIRÃO", party: "NOVO" } },
  { numero: "35", nome: "VETERINÁRIO WILSON GRASSI", party: "DEMOCRATA", vice: { nome: "SUÊD HAIDAR", party: "DEMOCRATA" } },
  { numero: "55", nome: "RONALDO CAIADO", party: "PSD", vice: { nome: "GILBERTO KASSAB", party: "PSD" } },
  { numero: "70", nome: "ESCRITOR AUGUSTO CURY", party: "AVANTE", vice: { nome: "JÚLIO DELGADO", party: "AVANTE" } },
  { numero: "80", nome: "SAMARA", party: "UP", vice: { nome: "RAQUEL BRÍCIO", party: "UP" } }
].sort(byNumero);

/* ------------------------------ Governadores ---------------------------- */

export const GOVERNADORES_2026: Record<string, RawCandidate[]> = sortAll({
AC: [
    { numero: "10", nome: "ALAN RICK", party: "REPUBLICANOS", vice: { nome: "RICARDO LEITE", party: "REPUBLICANOS" } },
    { numero: "11", nome: "MAILZA ASSIS", party: "PP", vice: { nome: "JESSICA SALES", party: "MDB" } },
    { numero: "21", nome: "EUDO RAFFAEL", party: "PCB", vice: { nome: "POETA CESINHA", party: "PCB" } },
    { numero: "36", nome: "DR.LUISINHO", party: "AGIR", vice: { nome: "DANIELA PAIVA", party: "AGIR" } },
    { numero: "40", nome: "THOR DANTAS", party: "PSB", vice: { nome: "SOCORRO RODRIGUES", party: "PODE" } },
    { numero: "45", nome: "TIÃO BOCALOM", party: "PSDB", vice: { nome: "SARGENTO ADONIS", party: "PSDB" } }
  ],
  AL: [
    { numero: "15", nome: "RENAN FILHO", party: "MDB", vice: { nome: "YALE BARBOSA", party: "MDB" } },
    { numero: "35", nome: "MÁRCIO JAMBO", party: "DEMOCRATA", vice: { nome: "JAUDINETE PONTES", party: "DEMOCRATA" } },
    { numero: "45", nome: "JHC", party: "PSDB", vice: { nome: "CÉLIA ROCHA", party: "PSDB" } },
    { numero: "80", nome: "LENILDA LUNA", party: "UP", vice: { nome: "JARDEL QUEIROZ", party: "UP" } }
  ],
  AM: [
    { numero: "16", nome: "GILBERTO VASCONCELOS", party: "PSTU", vice: { nome: "JULIANA FROTA", party: "PSTU" } },
    { numero: "18", nome: "ISAEL MUNDURUKU", party: "REDE", vice: { nome: "LEO BALBI", party: "PSOL" } },
    { numero: "22", nome: "PROFESSORA MARIA DO CARMO", party: "PL", vice: { nome: "CORONEL ANIBAL", party: "PL" } },
    { numero: "33", nome: "CABO DACIOLO", party: "MOBILIZA", vice: { nome: "PROFESSOR IGOR OLIVEIRA", party: "MOBILIZA" } },
    { numero: "44", nome: "ROBERTO CIDADE", party: "UNIÃO", vice: { nome: "SERAFIM", party: "PSB" } },
    { numero: "55", nome: "OMAR AZIZ", party: "PSD", vice: { nome: "ALESSANDRA CAMPELO", party: "PSD" } },
    { numero: "70", nome: "DAVID ALMEIDA", party: "AVANTE", vice: { nome: "DRA. SHÁDIA", party: "AVANTE" } }
  ],
  AP: [
    { numero: "16", nome: "CARLOS CLEY", party: "PSTU", vice: { nome: "ANA PAULA PINHEIRO", party: "PSTU" } },
    { numero: "27", nome: "DELEGADO MARCOS", party: "DC", vice: { nome: "CRISTINA ARAÚJO", party: "DC" } },
    { numero: "29", nome: "JAIRO PALHETA", party: "PCO", vice: { nome: "IRACIELY", party: "PCO" } },
    { numero: "44", nome: "CLÉCIO", party: "UNIÃO", vice: { nome: "TELES JR.", party: "PDT" } },
    { numero: "55", nome: "DR. FURLAN", party: "PSD", vice: { nome: "LUCIANA GURGEL", party: "PL" } }
  ],
  BA: [
    { numero: "13", nome: "JERÔNIMO RODRIGUES", party: "PT", vice: { nome: "GERALDO JÚNIOR", party: "MDB" } },
    { numero: "27", nome: "ARIEL CAPISTRANO", party: "DC", vice: { nome: "ZÉ AUGUSTO", party: "DC" } },
    { numero: "29", nome: "MARIA BONA", party: "PCO", vice: { nome: "ZÉ RICARDO", party: "PCO" } },
    { numero: "44", nome: "ACM NETO", party: "UNIÃO", vice: { nome: "ZÉ COCÁ", party: "PP" } },
    { numero: "50", nome: "RONALDO MANSUR", party: "PSOL", vice: { nome: "PROF. MEIRE REIS", party: "PSOL" } },
    { numero: "80", nome: "AROLDO FELIX", party: "UP", vice: { nome: "MARILIA DO MLB", party: "UP" } }
  ],
  CE: [
    { numero: "13", nome: "ELMANO DE FREITAS", party: "PT", vice: { nome: "GABRIELLA AGUIAR", party: "PSD" } },
    { numero: "14", nome: "DELEGADO HUGGO", party: "MISSÃO", vice: { nome: "FELIPE MOREIRA", party: "MISSÃO" } },
    { numero: "16", nome: "ZÉ BATISTA", party: "PSTU", vice: { nome: "IVONETE", party: "PSTU" } },
    { numero: "29", nome: "IERI BRAGA", party: "PCO", vice: { nome: "LAERTE SILVA", party: "PCO" } },
    { numero: "30", nome: "VERA LÚCIA", party: "NOVO", vice: { nome: "CAP. AMILTON GOMES", party: "NOVO" } },
    { numero: "35", nome: "DANILO SOARES", party: "DEMOCRATA", vice: { nome: "ERYCK VELOSO", party: "DEMOCRATA" } },
    { numero: "45", nome: "CIRO GOMES", party: "PSDB", vice: { nome: "ROBERTO CLAUDIO", party: "UNIÃO" } },
    { numero: "80", nome: "SERLEY LEAL", party: "UP", vice: { nome: "CATHERINE TELES", party: "UP" } }
  ],
  DF: [
    { numero: "11", nome: "CELINA LEÃO", party: "PP", vice: { nome: "GUSTAVO ROCHA", party: "REPUBLICANOS" } },
    { numero: "13", nome: "LEANDRO GRASS", party: "PT", vice: { nome: "DORA GOMES", party: "PV" } },
    { numero: "16", nome: "PROFESSOR ROBSON", party: "PSTU", vice: { nome: "GUILLEN", party: "PSTU" } },
    { numero: "28", nome: "RICO PINHEIRO", party: "PRTB", vice: { nome: "CRISTIANE BARROS", party: "PRTB" } },
    { numero: "29", nome: "EXPEDITO MENDONÇA", party: "PCO", vice: { nome: "VALMIR BARBOSA", party: "PCO" } },
    { numero: "30", nome: "KIKO CAPUTO", party: "NOVO", vice: { nome: "DELEGADO RAFAEL SAMPAIO", party: "NOVO" } },
    { numero: "36", nome: "ELISSON", party: "AGIR", vice: { nome: "SUBTENENTE SERGIO PRADO", party: "AGIR" } },
    { numero: "40", nome: "CAPPELLI", party: "PSB", vice: { nome: "SOFIA CARVALHO", party: "PSB" } },
    { numero: "45", nome: "PAULA BELMONTE", party: "PSDB", vice: { nome: "JUIZ EVERARDO RIBEIRO", party: "PSDB" } },
    { numero: "55", nome: "ARRUDA", party: "PSD", vice: { nome: "LUIZ PITIMAN", party: "PSD" } },
    { numero: "80", nome: "PROFESSORA SAMARA MINEIRO", party: "UP", vice: { nome: "THAÍS OLIVEIRA", party: "UP" } }
  ],
  ES: [
    { numero: "10", nome: "LORENZO PAZOLINI", party: "REPUBLICANOS", vice: { nome: "ELIANE LEAL", party: "PL" } },
    { numero: "13", nome: "HELDER SALOMÃO", party: "PT", vice: { nome: "PROFESSORA VALDIRENE", party: "PT" } },
    { numero: "14", nome: "BRENO BARCELOS", party: "MISSÃO", vice: { nome: "VICTOR OLIVEIRA", party: "MISSÃO" } },
    { numero: "15", nome: "RICARDO FERRAÇO", party: "MDB", vice: { nome: "CAMILLO NEVES", party: "PP" } },
    { numero: "80", nome: "RAFAEL DEMUNER", party: "UP", vice: { nome: "DIONARY SARMENTO", party: "UP" } }
  ],
  GO: [
    { numero: "13", nome: "LUIS CESAR BUENO", party: "PT", vice: { nome: "CARLOS MUNDIM", party: "PDT" } },
    { numero: "15", nome: "DANIEL VILELA", party: "MDB", vice: { nome: "LUIZ DO CARMO", party: "PSD" } },
    { numero: "22", nome: "WILDER MORAIS", party: "PL", vice: { nome: "ANA PAULA REZENDE", party: "PL" } },
    { numero: "29", nome: "DANILO DA SILVA", party: "PCO", vice: { nome: "MARIA JOANA", party: "PCO" } },
    { numero: "45", nome: "MARCONI PERILLO", party: "PSDB", vice: { nome: "JACQUELINE ZAIDEN", party: "PSDB" } },
    { numero: "80", nome: "LUCIANA AMORIM", party: "UP", vice: { nome: "CAYMMI HENRIQUE", party: "UP" } }
  ],
  MA: [
    { numero: "13", nome: "FELIPE CAMARÃO", party: "PT", vice: { nome: "RICARDO RODRIGUES", party: "PT" } },
    { numero: "14", nome: "ANDRÉ LUIS", party: "MISSÃO", vice: { nome: "PROF. CADU", party: "MISSÃO" } },
    { numero: "15", nome: "ORLEANS BRANDÃO", party: "MDB", vice: { nome: "EDIVALDO HOLANDA JUNIOR", party: "REPUBLICANOS" } },
    { numero: "16", nome: "SAULO ARCANGELI", party: "PSTU", vice: { nome: "PRETA LU", party: "PSTU" } },
    { numero: "21", nome: "REGINALDO LIMA", party: "PCB", vice: { nome: "GATO FELIX", party: "PCB" } },
    { numero: "28", nome: "ROBERTO ROCHA", party: "PRTB", vice: { nome: "PASTOR JOSIAS", party: "PRTB" } },
    { numero: "29", nome: "DIMAS CASSIMIRO", party: "PCO", vice: { nome: "CHARLIETH VIANA", party: "PCO" } },
    { numero: "55", nome: "EDUARDO BRAIDE", party: "PSD", vice: { nome: "ELAINE CARNEIRO", party: "PSD" } }
  ],
  MG: [
    { numero: "10", nome: "CLEITINHO AZEVEDO", party: "REPUBLICANOS", vice: { nome: "FALCÃO", party: "REPUBLICANOS" } },
    { numero: "12", nome: "ALEXANDRE KALIL", party: "PDT", vice: { nome: "CARLOS MOSCONI", party: "PSDB" } },
    { numero: "13", nome: "PATRUS ANANIAS", party: "PT", vice: { nome: "JARBAS SOARES", party: "PSB" } },
    { numero: "14", nome: "BEN MENDES", party: "MISSÃO", vice: { nome: "CABO DAVID SOUZA", party: "MISSÃO" } },
    { numero: "15", nome: "GABRIEL", party: "MDB", vice: { nome: "MARIA HELENA", party: "MDB" } },
    { numero: "16", nome: "RAFAEL DUDA", party: "PSTU", vice: { nome: "PROF. DIANA DE CÁSSIA", party: "PSTU" } },
    { numero: "21", nome: "PROFESSOR TÚLIO LOPES", party: "PCB", vice: { nome: "WARLEN NUNES", party: "PCB" } },
    { numero: "22", nome: "FLÁVIO ROSCOE", party: "PL", vice: { nome: "ELLEN MIZIARA", party: "PL" } },
    { numero: "29", nome: "HENRIQUE ÁREAS", party: "PCO", vice: { nome: "ESTEVÃO GOMES", party: "PCO" } },
    { numero: "55", nome: "MATEUS SIMÕES", party: "PSD", vice: { nome: "DANILO DE CASTRO", party: "UNIÃO" } },
    { numero: "80", nome: "INDIRA XAVIER", party: "UP", vice: { nome: "RENATO CAMPOS", party: "UP" } }
  ],
  MS: [
    { numero: "11", nome: "EDUARDO RIEDEL", party: "PP", vice: { nome: "BARBOSINHA", party: "REPUBLICANOS" } },
    { numero: "13", nome: "FÁBIO TRAD", party: "PT", vice: { nome: "DONA GILDA", party: "PT" } },
    { numero: "25", nome: "DELCIDIO AMARAL", party: "PRD", vice: { nome: "MARILIANA SANTOS", party: "SOLIDARIEDADE" } },
    { numero: "27", nome: "ECONOMISTA RENATO GOMES", party: "DC", vice: { nome: "ROBERTO PATZLAFF", party: "DC" } },
    { numero: "29", nome: "DANIEL LEMES", party: "PCO", vice: { nome: "SILVIA BENITES", party: "PCO" } },
    { numero: "30", nome: "JOÃO HENRIQUE CATAN", party: "NOVO", vice: { nome: "ANTÔNIO JOÃO JACINTO", party: "NOVO" } },
    { numero: "36", nome: "JEFERSON BEZERRA", party: "AGIR", vice: { nome: "VALDENIR DUARTE", party: "AGIR" } },
    { numero: "50", nome: "LUCIEN REZENDE", party: "PSOL", vice: { nome: "PROF. ENFERMEIRA KAELLY", party: "PSOL" } }
  ],
  MT: [
    { numero: "10", nome: "OTAVIANO PIVETTA", party: "REPUBLICANOS", vice: { nome: "GISELA SIMONA", party: "UNIÃO" } },
    { numero: "14", nome: "RAFAELL MILAS", party: "MISSÃO", vice: { nome: "THALES SARTORELO", party: "MISSÃO" } },
    { numero: "22", nome: "WELLINGTON FAGUNDES", party: "PL", vice: { nome: "REINALDO GOMES DE MORAIS", party: "NOVO" } },
    { numero: "33", nome: "MAURICIO COELHO", party: "MOBILIZA", vice: { nome: "DR. WAGNER MALHEIROS", party: "MOBILIZA" } },
    { numero: "36", nome: "SARGENTO LAUDICÉRIO", party: "AGIR", vice: { nome: "SARGENTO KAREN FORTES", party: "AGIR" } },
    { numero: "55", nome: "DOUTORA NATASHA", party: "PSD", vice: { nome: "DIOGO BOTELHO", party: "PDT" } }
  ],
  PA: [
    { numero: "15", nome: "HANA GHASSAN", party: "MDB", vice: { nome: "DIRCEU TEN CATEN", party: "PT" } },
    { numero: "16", nome: "WELL MACEDO", party: "PSTU", vice: { nome: "SEU ALEX", party: "PSTU" } },
    { numero: "20", nome: "DR. DANIEL", party: "PODE", vice: { nome: "ELLAYNE D ALMEIDA", party: "PL" } },
    { numero: "35", nome: "RUTH REIS", party: "DEMOCRATA", vice: { nome: "MARCIA CARVALHO", party: "DEMOCRATA" } },
    { numero: "50", nome: "ARACELI", party: "PSOL", vice: { nome: "FATIMA SANTANA", party: "PSOL" } },
    { numero: "80", nome: "GAL LEITE", party: "UP", vice: { nome: "KAREN SUELLEN", party: "UP" } }
  ],
  PB: [
    { numero: "11", nome: "LUCAS RIBEIRO", party: "PP", vice: { nome: "LIGIA FELICIANO", party: "UNIÃO" } },
    { numero: "15", nome: "CÍCERO LUCENA", party: "MDB", vice: { nome: "DIOGO CUNHA LIMA", party: "PSD" } },
    { numero: "22", nome: "EFRAIM FILHO", party: "PL", vice: { nome: "NAYANA PONTES", party: "PL" } },
    { numero: "27", nome: "PEDRO COUTINHO", party: "DC", vice: { nome: "LENILDA PEREIRA", party: "DC" } },
    { numero: "29", nome: "CAMILO DUARTE", party: "PCO", vice: { nome: "MARCOS LIMA", party: "PCO" } },
    { numero: "80", nome: "YURI EZEQUIEL", party: "UP", vice: { nome: "CARMINHA LOURENÇO", party: "UP" } }
  ],
  PE: [
    { numero: "14", nome: "RENAN", party: "MISSÃO", vice: { nome: "LUCAS XAVIER", party: "MISSÃO" } },
    { numero: "16", nome: "GUILHERME FONSECA", party: "PSTU", vice: { nome: "VALÉRIA FÉLIX", party: "PSTU" } },
    { numero: "29", nome: "VICTOR ASSIS", party: "PCO", vice: { nome: "ROBERTA RITA", party: "PCO" } },
    { numero: "35", nome: "PROFESSOR JEREMIAS DO BANCO", party: "DEMOCRATA", vice: { nome: "CARLOS ALBERTO", party: "DEMOCRATA" } },
    { numero: "40", nome: "JOÃO CAMPOS", party: "PSB", vice: { nome: "CARLOS COSTA", party: "REPUBLICANOS" } },
    { numero: "50", nome: "IVAN MORAES", party: "PSOL", vice: { nome: "ALICE GABINO", party: "REDE" } },
    { numero: "55", nome: "RAQUEL LYRA", party: "PSD", vice: { nome: "PRISCILA KRAUSE", party: "PSD" } },
    { numero: "80", nome: "PROFESSORA CAMILA", party: "UP", vice: { nome: "MARCELO PESSOA", party: "UP" } }
  ],
  PI: [
    { numero: "11", nome: "JOEL RODRIGUES", party: "PP", vice: { nome: "JEOVÁ ALENCAR", party: "UNIÃO" } },
    { numero: "13", nome: "RAFAEL FONTELES", party: "PT", vice: { nome: "WASHINGTON BANDEIRA", party: "PT" } },
    { numero: "16", nome: "GERALDO CARVALHO", party: "PSTU", vice: { nome: "GERVÁSIO SANTOS", party: "PSTU" } },
    { numero: "27", nome: "PROFESSOR JURITY", party: "DC", vice: { nome: "PEDRO PEREIRA", party: "DC" } },
    { numero: "29", nome: "LOURDES MELO", party: "PCO", vice: { nome: "ZEFERINO DA SILVA BRASIL", party: "PCO" } },
    { numero: "30", nome: "ELIZEU AGUIAR", party: "NOVO", vice: { nome: "ISMAR MARQUES", party: "NOVO" } },
    { numero: "35", nome: "RAVENNA DA INCLUSÃO", party: "DEMOCRATA", vice: { nome: "JOÃO RICARDO", party: "DEMOCRATA" } },
    { numero: "45", nome: "DRA. LÚCIA SANTOS", party: "PSDB", vice: { nome: "DR. PAULO EUDES", party: "PSDB" } },
    { numero: "50", nome: "PROFESSOR GISVALDO", party: "PSOL", vice: { nome: "EDILENE PINHO", party: "PSOL" } },
    { numero: "70", nome: "GUSTAVO PELO PIAUÍ OU GUSTAVO", party: "AVANTE", vice: { nome: "LUCAS VERAS DE MORAES", party: "AVANTE" } },
    { numero: "80", nome: "SANTIAGO BELIZÁRIO", party: "UP", vice: { nome: "THAYS DIAS", party: "UP" } }
  ],
  PR: [
    { numero: "12", nome: "REQUIÃO FILHO", party: "PDT", vice: { nome: "MICHELE CAPUTO", party: "SOLIDARIEDADE" } },
    { numero: "14", nome: "LUIZ FRANÇA", party: "MISSÃO", vice: { nome: "JOÃO ADOLFO", party: "MISSÃO" } },
    { numero: "16", nome: "SAMUEL DE MATTOS", party: "PSTU", vice: { nome: "HELENA FIGUEIREDO", party: "PSTU" } },
    { numero: "22", nome: "SERGIO MORO", party: "PL", vice: { nome: "EDSON VASCONCELOS", party: "PL" } },
    { numero: "29", nome: "ADRIANO FUNILEIRO", party: "PCO", vice: { nome: "ZÉ CARLOS", party: "PCO" } },
    { numero: "33", nome: "DOUTOR ALEXANDRE SALOMÃO", party: "MOBILIZA", vice: { nome: "DAIANA CRIMINACIO", party: "MOBILIZA" } },
    { numero: "55", nome: "SANDRO ALEX", party: "PSD", vice: { nome: "RAFAEL GRECA", party: "MDB" } },
    { numero: "80", nome: "TAYNÁ MIESSA", party: "UP", vice: { nome: "WILLIAN ARAKI", party: "UP" } }
  ],
  RJ: [
    { numero: "10", nome: "GAROTINHO", party: "REPUBLICANOS", vice: { nome: "ANDRÉ MONTEIRO", party: "DEMOCRATA" } },
    { numero: "14", nome: "CORONEL BUSNELLO", party: "MISSÃO", vice: { nome: "RAFA LUZ", party: "MISSÃO" } },
    { numero: "16", nome: "CYRO GARCIA", party: "PSTU", vice: { nome: "PERCILIANA", party: "PSTU" } },
    { numero: "22", nome: "DOUGLAS RUAS", party: "PL", vice: { nome: "FERNANDA LOUBACK", party: "PL" } },
    { numero: "29", nome: "LUAN MONTEIRO", party: "PCO", vice: { nome: "CAETANO ALBUQUERQUE", party: "PCO" } },
    { numero: "30", nome: "ANDRÉ MARINHO", party: "NOVO", vice: { nome: "TENENTE CORONEL ERIGREYCE", party: "NOVO" } },
    { numero: "50", nome: "WILLIAM SIRI", party: "PSOL", vice: { nome: "JULIANA CARVALHO", party: "PSOL" } },
    { numero: "55", nome: "EDUARDO PAES", party: "PSD", vice: { nome: "JANE REIS", party: "MDB" } },
    { numero: "80", nome: "JULIETE", party: "UP", vice: { nome: "BIA MARTINS", party: "UP" } }
  ],
  RN: [
    { numero: "13", nome: "CADU DE LULA", party: "PT", vice: { nome: "LARISSA", party: "PSB" } },
    { numero: "16", nome: "DÁRIO BARBOSA", party: "PSTU", vice: { nome: "FERNANDA SOARES", party: "PSTU" } },
    { numero: "22", nome: "ÁLVARO DIAS", party: "PL", vice: { nome: "BABÁ", party: "PL" } },
    { numero: "27", nome: "GODEIRO LINHARESS", party: "DC", vice: { nome: "PASTOR JÚLIO", party: "DC" } },
    { numero: "29", nome: "HENRIQUE LYRA", party: "PCO", vice: { nome: "MAVIAEL RIBEIRO", party: "PCO" } },
    { numero: "36", nome: "RODRIGO DE BOLSONARO", party: "AGIR", vice: { nome: "SOCORRO BATISTA", party: "AGIR" } },
    { numero: "44", nome: "ALLYSON", party: "UNIÃO", vice: { nome: "HERMANO", party: "MDB" } },
    { numero: "50", nome: "PROFESSOR ROBERIO PAULINO", party: "PSOL", vice: { nome: "LENNY GRILO", party: "PSOL" } },
    { numero: "80", nome: "ARINALDA DO MLB", party: "UP", vice: { nome: "FRANCISCO DIAS", party: "UP" } }
  ],
  RO: [
    { numero: "13", nome: "EXPEDITO NETTO", party: "PT", vice: { nome: "DR, LUIZ TEODORO", party: "PSOL" } },
    { numero: "15", nome: "PEDRO ABIB", party: "MDB", vice: { nome: "MAURO SANTOS", party: "MDB" } },
    { numero: "22", nome: "MARCOS ROGÉRIO", party: "PL", vice: { nome: "DELEGADO CAMARGO", party: "PODE" } },
    { numero: "40", nome: "SAMUEL COSTA", party: "PSB", vice: { nome: "SARGENTO MACHADO", party: "PSB" } },
    { numero: "44", nome: "HILDON CHAVES", party: "UNIÃO", vice: { nome: "CIRONE DEIRÓ", party: "UNIÃO" } },
    { numero: "55", nome: "ADAILTON FURIA", party: "PSD", vice: { nome: "EVERTON LEONI", party: "PSD" } }
  ],
  RR: [
    { numero: "10", nome: "SOLDADO SAMPAIO", party: "REPUBLICANOS", vice: { nome: "SHÉRIDAN", party: "PODE" } },
    { numero: "22", nome: "ARTHUR HENRIQUE", party: "PL", vice: { nome: "HAROLDO CATHEDRAL", party: "NOVO" } },
    { numero: "29", nome: "CLÉBIO GENUÍNO", party: "PCO", vice: { nome: "JOTA RODRIGUES", party: "PCO" } },
    { numero: "50", nome: "ROSI AIRES", party: "PSOL", vice: { nome: "LÚCIA PATAMONA", party: "PSOL" } },
    { numero: "77", nome: "FARAH MESQUITA", party: "SOLIDARIEDADE", vice: { nome: "NATÁLIA WAKIRI", party: "SOLIDARIEDADE" } }
  ],
  RS: [
    { numero: "12", nome: "JULIANA BRIZOLA", party: "PDT", vice: { nome: "EDEGAR PRETTO", party: "PT" } },
    { numero: "15", nome: "GABRIEL SOUZA", party: "MDB", vice: { nome: "ERNANI POLO", party: "PSD" } },
    { numero: "16", nome: "REJANE DE OLIVEIRA", party: "PSTU", vice: { nome: "ADÃO LIMA", party: "PSTU" } },
    { numero: "22", nome: "ZUCCO", party: "PL", vice: { nome: "SILVANA COVATTI", party: "PP" } },
    { numero: "29", nome: "CESAR PONTES", party: "PCO", vice: { nome: "TIAGO NILO", party: "PCO" } },
    { numero: "45", nome: "MARCELO MARANATA", party: "PSDB", vice: { nome: "CLAUDIO DIAZ", party: "PSDB" } },
    { numero: "80", nome: "PRISCILA VOIGT", party: "UP", vice: { nome: "NAF NASCIMENTO", party: "UP" } }
  ],
  SC: [
    { numero: "14", nome: "MARCELO BRIGADEIRO", party: "MISSÃO", vice: { nome: "CORONEL RODRIGUES", party: "MISSÃO" } },
    { numero: "16", nome: "PROFESSOR MARCUS SODRÉ", party: "PSTU", vice: { nome: "PROFESSORA TATY", party: "PSTU" } },
    { numero: "22", nome: "JORGINHO MELLO", party: "PL", vice: { nome: "ADRIANO SILVA", party: "NOVO" } },
    { numero: "25", nome: "RALF ZIMMER", party: "PRD", vice: { nome: "CARLOS BORDIN", party: "SOLIDARIEDADE" } },
    { numero: "29", nome: "BRUNO PEDREIRO DO PCO", party: "PCO", vice: { nome: "FLÁVIO AMARAL", party: "PCO" } },
    { numero: "40", nome: "GELSON MERÍSIO", party: "PSB", vice: { nome: "ANGELA ALBINO", party: "PDT" } },
    { numero: "55", nome: "JOÃO RODRIGUES", party: "PSD", vice: { nome: "CARLOS CHIODINI", party: "MDB" } },
    { numero: "80", nome: "LAÍS CHAUD", party: "UP", vice: { nome: "NATHÁLIA MELO", party: "UP" } }
  ],
  SE: [
    { numero: "10", nome: "VALMIR DE FRANCISQUINHO", party: "REPUBLICANOS", vice: { nome: "PRISCILA FELIZOLA", party: "REPUBLICANOS" } },
    { numero: "22", nome: "RICARDO MARQUES", party: "PL", vice: { nome: "ERICO MENEZES", party: "PL" } },
    { numero: "27", nome: "TATY  CRISTINA DE JESUS", party: "DC", vice: { nome: "SIMEÃO BARBOSA", party: "DC" } },
    { numero: "45", nome: "EMANUEL CACHO", party: "PSDB", vice: { nome: "DR. FABRÍCIO MENEZES", party: "CIDADANIA" } },
    { numero: "50", nome: "DR. HELTON", party: "PSOL", vice: { nome: "IZALTINA QUILOMBOLA", party: "PSOL" } },
    { numero: "55", nome: "FÁBIO", party: "PSD", vice: { nome: "JEFERSON ANDRADE", party: "PSD" } }
  ],
  SP: [
    { numero: "10", nome: "TARCÍSIO", party: "REPUBLICANOS", vice: { nome: "FELICIO RAMUTH", party: "MDB" } },
    { numero: "13", nome: "FERNANDO HADDAD", party: "PT", vice: { nome: "MÁRCIO FRANÇA", party: "PSB" } },
    { numero: "16", nome: "VERA LÚCIA", party: "PSTU", vice: { nome: "FABIO BOSCO", party: "PSTU" } },
    { numero: "21", nome: "CARLOS MACHADO", party: "PCB", vice: { nome: "FELIPE QUEIROZ", party: "PCB" } },
    { numero: "29", nome: "IZADORA DIAS", party: "PCO", vice: { nome: "NIVALDO ORLANDI", party: "PCO" } },
    { numero: "36", nome: "POLICIAL EDJANE", party: "AGIR", vice: { nome: "PROFESSORA NAYR DUARTE", party: "AGIR" } },
    { numero: "80", nome: "VIVIAN MENDES", party: "UP", vice: { nome: "CRIS DAMASIO", party: "UP" } }
  ],
  TO: [
    { numero: "27", nome: "DU PEREIRA", party: "DC", vice: { nome: "SILVINO VITOR", party: "DC" } },
    { numero: "30", nome: "ATAIDES DE OLIVEIRA", party: "NOVO", vice: { nome: "ROSILEIA DIAS CARNEIRO", party: "NOVO" } },
    { numero: "35", nome: "SIQUEIRA CAMPOS JR", party: "DEMOCRATA", vice: { nome: "CAPITÃO OSMAR", party: "DEMOCRATA" } },
    { numero: "44", nome: "PROFESSORA DORINHA", party: "UNIÃO", vice: { nome: "ATOS GOMES", party: "REPUBLICANOS" } },
    { numero: "45", nome: "VICENTINHO JÚNIOR", party: "PSDB", vice: { nome: "AMÉLIO CAYRES", party: "MDB" } },
    { numero: "50", nome: "PROF WITER NAVES", party: "PSOL", vice: { nome: "LÚCIA VIANA", party: "PSOL" } },
    { numero: "55", nome: "LAUREZ MOREIRA", party: "PSD", vice: { nome: "CORONEL SILVA NETO", party: "PSD" } }
  ]
});

/* -------------------------------- Senado -------------------------------- */

export const SENADORES_2026: Record<string, RawCandidate[]> = sortAll({
AC: [
    { numero: "100", nome: "MARA ROCHA", party: "REPUBLICANOS" },
    { numero: "111", nome: "GLADSON CAMELÍ", party: "PP" },
    { numero: "131", nome: "JORGE VIANA", party: "PT" },
    { numero: "222", nome: "MARCIO BITTAR", party: "PL" },
    { numero: "277", nome: "DR. JUNIOR FEITOSA", party: "DC" },
    { numero: "500", nome: "PROFESSOR INACIO MOREIRA", party: "PSOL" },
    { numero: "555", nome: "PETECÃO", party: "PSD" },
    { numero: "777", nome: "EDUARDO VELLOSO", party: "SOLIDARIEDADE" }
  ],
  AL: [
    { numero: "100", nome: "DAVI DAVINO FILHO", party: "REPUBLICANOS" },
    { numero: "111", nome: "ARTHUR LIRA", party: "PP" },
    { numero: "151", nome: "RENAN", party: "MDB" },
    { numero: "156", nome: "DR. WANDERLEY", party: "MDB" },
    { numero: "355", nome: "MARIEDSON", party: "DEMOCRATA" },
    { numero: "456", nome: "MARINA JHC", party: "PSDB" },
    { numero: "800", nome: "ALEXANDRE FLEMING", party: "UP" }
  ],
  AM: [
    { numero: "155", nome: "EDUARDO BRAGA", party: "MDB" },
    { numero: "161", nome: "EVANDRO DE OLIVEIRA", party: "PSTU" },
    { numero: "181", nome: "ISMAEL MUNDURUKU", party: "REDE" },
    { numero: "222", nome: "CAPITÃO ALBERTO NETO", party: "PL" },
    { numero: "277", nome: "DAILSON CORRÊA", party: "DC" },
    { numero: "333", nome: "XUXA DO AMAZONAS", party: "MOBILIZA" },
    { numero: "444", nome: "WILSON LIMA", party: "UNIÃO" },
    { numero: "455", nome: "PLINIO VALÉRIO", party: "PSDB" },
    { numero: "500", nome: "PROFESSORA EVANY", party: "PSOL" }
  ],
  AP: [
    { numero: "130", nome: "RANDOLFE", party: "PT" },
    { numero: "151", nome: "ACÁCIO FAVACHO", party: "MDB" },
    { numero: "200", nome: "RAYSSA FURLAN", party: "PODE" },
    { numero: "272", nome: "PROFESSOR UZIAN PINTO", party: "DC" },
    { numero: "277", nome: "JUÍZA JÔ", party: "DC" },
    { numero: "290", nome: "HELIO SILVA", party: "PCO" },
    { numero: "401", nome: "CAPI", party: "PSB" },
    { numero: "444", nome: "ALLINY SERRÃO", party: "UNIÃO" },
    { numero: "555", nome: "LUCAS BARRETO", party: "PSD" }
  ],
  BA: [
    { numero: "100", nome: "ANGELO CORONEL", party: "REPUBLICANOS" },
    { numero: "130", nome: "JAQUES WAGNER", party: "PT" },
    { numero: "133", nome: "RUI COSTA", party: "PT" },
    { numero: "180", nome: "MARCELO CARVALHO", party: "REDE" },
    { numero: "222", nome: "JOÃO ROMA", party: "PL" },
    { numero: "277", nome: "MARCELO SANTTANA", party: "DC" },
    { numero: "290", nome: "MARCELO MILLET", party: "PCO" },
    { numero: "333", nome: "CARLOS SODRÉ", party: "MOBILIZA" },
    { numero: "500", nome: "PROFESSORA DELLIANA", party: "PSOL" },
    { numero: "800", nome: "GREGORIO GOULD", party: "UP" }
  ],
  CE: [
    { numero: "162", nome: "REGINALDO", party: "PSTU" },
    { numero: "180", nome: "LUIZIANNE", party: "REDE" },
    { numero: "222", nome: "ALCIDES FERNANDES", party: "PL" },
    { numero: "290", nome: "LINO ALVES", party: "PCO" },
    { numero: "300", nome: "GUILHERME THEOPHILO", party: "NOVO" },
    { numero: "400", nome: "CID GOMES", party: "PSB" },
    { numero: "445", nome: "CAPITÃO WAGNER", party: "UNIÃO" },
    { numero: "800", nome: "CATARINA MATOS", party: "UP" }
  ],
  DF: [
    { numero: "123", nome: "LEILA DO VÔLEI", party: "PDT" },
    { numero: "131", nome: "ERIKA KOKAY", party: "PT" },
    { numero: "161", nome: "ZANATA", party: "PSTU" },
    { numero: "222", nome: "MICHELLE BOLSONARO", party: "PL" },
    { numero: "223", nome: "BIA KICIS", party: "PL" },
    { numero: "290", nome: "DAVID HORN", party: "PCO" },
    { numero: "300", nome: "SEBASTIÃO COELHO", party: "NOVO" },
    { numero: "355", nome: "AVENIR ROSA", party: "DEMOCRATA" },
    { numero: "360", nome: "TIAGO", party: "AGIR" },
    { numero: "456", nome: "GUTO FELÍCIO DOS SANTOS", party: "PSDB" },
    { numero: "555", nome: "RONALDO FONSECA", party: "PSD" },
    { numero: "700", nome: "MARLEY", party: "AVANTE" },
    { numero: "800", nome: "PROFESSOR GUILHERME AMORIM", party: "UP" }
  ],
  ES: [
    { numero: "100", nome: "EVAIR DE MELO", party: "REPUBLICANOS" },
    { numero: "133", nome: "FABIANO CONTARATO", party: "PT" },
    { numero: "156", nome: "ROSE DE FREITAS", party: "MDB" },
    { numero: "222", nome: "MAGUINHA MALTA", party: "PL" },
    { numero: "277", nome: "CALLEGARI", party: "DC" },
    { numero: "280", nome: "RODNEY MIRANDA", party: "PRTB" },
    { numero: "300", nome: "LEONARDO MONJARDIM", party: "NOVO" },
    { numero: "400", nome: "RENATO CASAGRANDE", party: "PSB" },
    { numero: "500", nome: "PROFESSOR FABIAN", party: "PSOL" },
    { numero: "556", nome: "SERGIO MENEGUELLI", party: "PSD" },
    { numero: "700", nome: "MARCOS DO VAL", party: "AVANTE" }
  ],
  GO: [
    { numero: "155", nome: "DR. ZACHARIAS CALIL", party: "MDB" },
    { numero: "222", nome: "GUSTAVO GAYER", party: "PL" },
    { numero: "227", nome: "OSÉIAS VARÃO", party: "PL" },
    { numero: "234", nome: "IURE CASTRO", party: "CIDADANIA" },
    { numero: "251", nome: "GUSTAVO MENDANHA", party: "PRD" },
    { numero: "400", nome: "ISAURA LEMOS", party: "PSB" },
    { numero: "444", nome: "GRACINHA CAIADO", party: "UNIÃO" },
    { numero: "456", nome: "ERNESTO ROLLER", party: "PSDB" },
    { numero: "500", nome: "CINTIA DIAS", party: "PSOL" },
    { numero: "555", nome: "VANDERLAN CARDOSO", party: "PSD" },
    { numero: "800", nome: "GUILHERME DARQUES", party: "UP" }
  ],
  MA: [
    { numero: "111", nome: "FUFUCA", party: "PP" },
    { numero: "123", nome: "WEVERTON ROCHA", party: "PDT" },
    { numero: "133", nome: "ELIZIANE GAMA", party: "PT" },
    { numero: "151", nome: "ROSEANA SARNEY", party: "MDB" },
    { numero: "160", nome: "WILSON LEITE", party: "PSTU" },
    { numero: "212", nome: "RAIMUNDO MOREIRA", party: "PCB" },
    { numero: "222", nome: "CIDÔNIO GONÇALVES", party: "PL" },
    { numero: "277", nome: "SIMPLÍCIO ARAÚJO", party: "DC" },
    { numero: "300", nome: "LAHESIO BONFIM", party: "NOVO" },
    { numero: "333", nome: "DR.HILTON GONÇALO", party: "MOBILIZA" },
    { numero: "500", nome: "ENILTON RODRIGUES", party: "PSOL" }
  ],
  MG: [
    { numero: "111", nome: "MARCELO ARO", party: "PP" },
    { numero: "131", nome: "MARÍLIA CAMPOS", party: "PT" },
    { numero: "150", nome: "MANOEL CARVALHO", party: "MDB" },
    { numero: "155", nome: "ARCANJO PIMENTA", party: "MDB" },
    { numero: "160", nome: "JORDANO METALÚRGICO", party: "PSTU" },
    { numero: "161", nome: "VICTÓRIA MELLO VIC", party: "PSTU" },
    { numero: "222", nome: "DOMINGOS SÁVIO", party: "PL" },
    { numero: "277", nome: "JUÍZ RAMON MOREIRA", party: "DC" },
    { numero: "290", nome: "TIÃO PESSOA", party: "PCO" },
    { numero: "300", nome: "MARCO ANTÔNIO SUPERMAN", party: "NOVO" },
    { numero: "456", nome: "AÉCIO NEVES", party: "PSDB" },
    { numero: "500", nome: "ÁUREA CAROLINA", party: "PSOL" },
    { numero: "555", nome: "CARLOS VIANA", party: "PSD" },
    { numero: "700", nome: "CARLIN MOURA", party: "AVANTE" },
    { numero: "800", nome: "FIDÉLIS ALCÂNTARA", party: "UP" },
    { numero: "808", nome: "ANA LUIZA DO MLB", party: "UP" }
  ],
  MS: [
    { numero: "133", nome: "VANDER LOUBET", party: "PT" },
    { numero: "221", nome: "CAPITÃO CONTAR", party: "PL" },
    { numero: "222", nome: "REINALDO AZAMBUJA", party: "PL" },
    { numero: "258", nome: "VALTER DA COMAGRAN", party: "PRD" },
    { numero: "277", nome: "LUIZ LEMES", party: "DC" },
    { numero: "290", nome: "VALDERI GARCIA", party: "PCO" },
    { numero: "300", nome: "ROBERTO OSHIRO", party: "NOVO" },
    { numero: "365", nome: "DANIEL JUNIOR", party: "AGIR" },
    { numero: "400", nome: "SORAYA", party: "PSB" },
    { numero: "500", nome: "BETO DO MOVIMENTO", party: "PSOL" }
  ],
  MT: [
    { numero: "111", nome: "MARGARETH BUZETTI", party: "PP" },
    { numero: "150", nome: "JANAINA RIVA", party: "MDB" },
    { numero: "222", nome: "ZÉ MEDEIROS", party: "PL" },
    { numero: "351", nome: "CORONEL DARWIN", party: "DEMOCRATA" },
    { numero: "360", nome: "PROFESSOR NELSON FERREIRA", party: "AGIR" },
    { numero: "365", nome: "BENY GODOY", party: "AGIR" },
    { numero: "400", nome: "PEDRO TAQUES", party: "PSB" },
    { numero: "444", nome: "MAURO MENDES", party: "UNIÃO" },
    { numero: "555", nome: "FÁVARO", party: "PSD" },
    { numero: "700", nome: "GALVAN", party: "AVANTE" }
  ],
  PA: [
    { numero: "123", nome: "CELSO SABINO", party: "PDT" },
    { numero: "151", nome: "HELDER", party: "MDB" },
    { numero: "200", nome: "ZEQUINHA MARINHO", party: "PODE" },
    { numero: "222", nome: "DELEGADO ÉDER MAURO", party: "PL" },
    { numero: "277", nome: "CORONEL JONILDO", party: "DC" },
    { numero: "333", nome: "BRENO GUIMARÃES", party: "MOBILIZA" },
    { numero: "355", nome: "EDLAINE RODRIGUES", party: "DEMOCRATA" },
    { numero: "444", nome: "CHICÃO", party: "UNIÃO" },
    { numero: "500", nome: "CONTI", party: "PSOL" },
    { numero: "505", nome: "GIZELLE FREITAS", party: "PSOL" },
    { numero: "777", nome: "LIVIA NORONHA", party: "SOLIDARIEDADE" },
    { numero: "800", nome: "FERNANDA LOPES", party: "UP" }
  ],
  PB: [
    { numero: "100", nome: "NABOR", party: "REPUBLICANOS" },
    { numero: "151", nome: "ANDRÉ GADELHA", party: "MDB" },
    { numero: "155", nome: "VENEZIANO", party: "MDB" },
    { numero: "222", nome: "DR. MARCELO QUEIROGA", party: "PL" },
    { numero: "272", nome: "RINALDO JÚNIOR", party: "DC" },
    { numero: "290", nome: "ADRIANO TRAJANO", party: "PCO" },
    { numero: "300", nome: "MAJOR FÁBIO", party: "NOVO" },
    { numero: "400", nome: "JOAO AZEVÊDO", party: "PSB" },
    { numero: "800", nome: "ROSILENE SANTANA", party: "UP" },
    { numero: "801", nome: "JOÃO BATISTA", party: "UP" }
  ],
  PE: [
    { numero: "111", nome: "EDUARDO DA FONTE", party: "PP" },
    { numero: "123", nome: "MARÍLIA ARRAES", party: "PDT" },
    { numero: "130", nome: "HUMBERTO COSTA", party: "PT" },
    { numero: "161", nome: "MARIANO MACEDO", party: "PSTU" },
    { numero: "180", nome: "PAULO RUBEM SANTIAGO", party: "REDE" },
    { numero: "222", nome: "MENDONÇA FILHO", party: "PL" },
    { numero: "290", nome: "MAILSON DA SILVA NETO", party: "PCO" },
    { numero: "300", nome: "CARLOS SANT ANNA", party: "NOVO" },
    { numero: "355", nome: "PASTOR GILVAN COSTA", party: "DEMOCRATA" },
    { numero: "555", nome: "TÚLIO GADÊLHA", party: "PSD" },
    { numero: "800", nome: "SAMUEL TIMOTEO", party: "UP" },
    { numero: "801", nome: "GORETT BITU", party: "UP" }
  ],
  PI: [
    { numero: "111", nome: "CIRO NOGUEIRA", party: "PP" },
    { numero: "151", nome: "MARCELO CASTRO", party: "MDB" },
    { numero: "166", nome: "DANNIEL ROCHA", party: "PSTU" },
    { numero: "222", nome: "TIAGO JUNQUEIRA", party: "PL" },
    { numero: "277", nome: "DIONISIO CARVALHO", party: "DC" },
    { numero: "278", nome: "IRMÃO EVANDRO MARQUES", party: "DC" },
    { numero: "291", nome: "CLOVES JOSÉ", party: "PCO" },
    { numero: "300", nome: "ANTÔNIO BARROS", party: "NOVO" },
    { numero: "333", nome: "MAJOR PAULO ROBERTO", party: "MOBILIZA" },
    { numero: "338", nome: "TOINHO DUFRANGO", party: "MOBILIZA" },
    { numero: "350", nome: "MISSIONÁRIO EVANDRO CRAVEIRO", party: "DEMOCRATA" },
    { numero: "355", nome: "JARDENYA BEZERRA", party: "DEMOCRATA" },
    { numero: "456", nome: "JORGE LOPES", party: "PSDB" },
    { numero: "500", nome: "FRANCINALDO LEÃO", party: "PSOL" },
    { numero: "505", nome: "MARIA MADALENA NUNES", party: "PSOL" },
    { numero: "555", nome: "JÚLIO CÉSAR O JULIM DO LULA", party: "PSD" },
    { numero: "700", nome: "ANTÔNIO JOSÉ LIRA", party: "AVANTE" },
    { numero: "800", nome: "PEDRO LAURENTINO", party: "UP" }
  ],
  PR: [
    { numero: "100", nome: "ALEXANDRE CURI", party: "REPUBLICANOS" },
    { numero: "131", nome: "GLEISI", party: "PT" },
    { numero: "132", nome: "DR ROSINHA", party: "PT" },
    { numero: "144", nome: "KAREN GUERREIRO", party: "MISSÃO" },
    { numero: "222", nome: "FILIPE BARROS", party: "PL" },
    { numero: "290", nome: "MARCELO MARCELINO", party: "PCO" },
    { numero: "300", nome: "DELTAN DALLAGNOL", party: "NOVO" },
    { numero: "555", nome: "CRISTINA GRAEML", party: "PSD" },
    { numero: "800", nome: "JOAQUIM DO MLB", party: "UP" }
  ],
  RJ: [
    { numero: "100", nome: "MARCELO CRIVELLA", party: "REPUBLICANOS" },
    { numero: "101", nome: "WAGUINHO", party: "REPUBLICANOS" },
    { numero: "131", nome: "BENEDITA DA SILVA", party: "PT" },
    { numero: "144", nome: "HELIO SECCO", party: "MISSÃO" },
    { numero: "160", nome: "PAULA FALCÃO", party: "PSTU" },
    { numero: "200", nome: "MARCOS DIAS", party: "PODE" },
    { numero: "221", nome: "CARLOS JORDY", party: "PL" },
    { numero: "222", nome: "CARLOS PORTINHO", party: "PL" },
    { numero: "280", nome: "LUCIANO MATTOS", party: "PRTB" },
    { numero: "290", nome: "LUIZ EUGENIO", party: "PCO" },
    { numero: "355", nome: "Ó CLEMENTE", party: "DEMOCRATA" },
    { numero: "500", nome: "MONICA BENICIO", party: "PSOL" },
    { numero: "555", nome: "PEDRO PAULO", party: "PSD" },
    { numero: "800", nome: "MICHELLY XAVIER", party: "UP" },
    { numero: "808", nome: "VINICIUS BENEVIDES", party: "UP" }
  ],
  RN: [
    { numero: "123", nome: "RAFAEL MOTTA", party: "PDT" },
    { numero: "131", nome: "SAMANDA DE LULA", party: "PT" },
    { numero: "161", nome: "LUCIANA MANDU", party: "PSTU" },
    { numero: "166", nome: "ROSÁLIA FERNANDES", party: "PSTU" },
    { numero: "200", nome: "STYVENSON VALENTIM", party: "PODE" },
    { numero: "222", nome: "CORONEL HÉLIO", party: "PL" },
    { numero: "360", nome: "GARI WENDELL BATISTA", party: "AGIR" },
    { numero: "369", nome: "CLÓVIS COSTA DO COLETIVO NÓS", party: "AGIR" },
    { numero: "444", nome: "TÉRCIO TINÔCO", party: "UNIÃO" },
    { numero: "500", nome: "SANDRO PIMENTEL", party: "PSOL" },
    { numero: "501", nome: "SONIA GODEIRO", party: "PSOL" },
    { numero: "555", nome: "ZENAIDE MAIA", party: "PSD" },
    { numero: "800", nome: "PROFESSOR GUILHERME", party: "UP" }
  ],
  RO: [
    { numero: "100", nome: "MARIANA CARVALHO", party: "REPUBLICANOS" },
    { numero: "111", nome: "SÍLVIA CRISTINA", party: "PP" },
    { numero: "123", nome: "ACIR GURGACZ", party: "PDT" },
    { numero: "133", nome: "LUCIANA OLIVEIRA", party: "PT" },
    { numero: "144", nome: "ENGENHEIRO THULIO", party: "MISSÃO" },
    { numero: "221", nome: "DR. FERNANDO MÁXIMO", party: "PL" },
    { numero: "222", nome: "BRUNO SCHEID", party: "PL" },
    { numero: "400", nome: "NEIDINHA", party: "PSB" },
    { numero: "432", nome: "AIRES MOTA", party: "PV" },
    { numero: "555", nome: "LUIS FERNANDO", party: "PSD" }
  ],
  RR: [
    { numero: "155", nome: "TERESA SURITA", party: "MDB" },
    { numero: "222", nome: "HELIO FERNANDO BARBOSA LOPES", party: "PL" },
    { numero: "227", nome: "NICOLETTI", party: "PL" },
    { numero: "277", nome: "ROGÉRIO MIRANDA", party: "DC" },
    { numero: "300", nome: "REGINA TIO IVO", party: "NOVO" },
    { numero: "400", nome: "CHICO RODRIGUES", party: "PSB" },
    { numero: "433", nome: "HIPERION DE OLIVEIRA", party: "PV" },
    { numero: "444", nome: "PASTOR ISAMAR", party: "UNIÃO" },
    { numero: "456", nome: "MÁRCIO JUNQUEIRA", party: "PSDB" },
    { numero: "500", nome: "BARTÔ MACUXI", party: "PSOL" },
    { numero: "505", nome: "MARIO ROCHA", party: "PSOL" },
    { numero: "555", nome: "HELENA DA ASATUR", party: "PSD" },
    { numero: "700", nome: "HILTON XAVIER", party: "AVANTE" }
  ],
  RS: [
    { numero: "131", nome: "PIMENTA", party: "PT" },
    { numero: "151", nome: "RIGOTTO", party: "MDB" },
    { numero: "160", nome: "DANIELA MULHERES SOCIALISTAS", party: "PSTU" },
    { numero: "161", nome: "REGIS ETHUR", party: "PSTU" },
    { numero: "222", nome: "SANDERSON", party: "PL" },
    { numero: "234", nome: "RENATO JAGUARÃO", party: "CIDADANIA" },
    { numero: "290", nome: "RIC JONES", party: "PCO" },
    { numero: "300", nome: "MARCEL VAN HATTEM", party: "NOVO" },
    { numero: "455", nome: "MILTON CARDOSO", party: "PSDB" },
    { numero: "500", nome: "MANUELA D ÁVILA", party: "PSOL" },
    { numero: "555", nome: "FREDERICO ANTUNES", party: "PSD" },
    { numero: "800", nome: "LUCIANO DO MLB", party: "UP" },
    { numero: "808", nome: "TANIA PERES", party: "UP" }
  ],
  SC: [
    { numero: "111", nome: "ESPERIDIÃO AMIN", party: "PP" },
    { numero: "133", nome: "DÉCIO LIMA", party: "PT" },
    { numero: "144", nome: "TÚLIO DE AMORIM PFUETZENREITER", party: "MISSÃO" },
    { numero: "155", nome: "LUNELLI", party: "MDB" },
    { numero: "160", nome: "JOANINHA DE OLIVEIRA", party: "PSTU" },
    { numero: "161", nome: "MARCOS DORVAL", party: "PSTU" },
    { numero: "221", nome: "CAROL DE TONI", party: "PL" },
    { numero: "222", nome: "CARLOS BOLSONARO", party: "PL" },
    { numero: "250", nome: "JEFERSON ROCHA", party: "PRD" },
    { numero: "290", nome: "CAROL", party: "PCO" },
    { numero: "500", nome: "AFRÂNIO BOPPRÉ", party: "PSOL" },
    { numero: "800", nome: "ANA LUCIA DA SILVEIRA MACHADO", party: "UP" },
    { numero: "808", nome: "MARLENE SOCCAS", party: "UP" }
  ],
  SE: [
    { numero: "100", nome: "EDUARDO AMORIM", party: "REPUBLICANOS" },
    { numero: "101", nome: "DELEGADO ANDRÉ DAVID", party: "REPUBLICANOS" },
    { numero: "123", nome: "EDVALDO", party: "PDT" },
    { numero: "131", nome: "ROGERIO CARVALHO", party: "PT" },
    { numero: "155", nome: "DELEGADO ALESSANDRO", party: "MDB" },
    { numero: "221", nome: "CORONEL ROCHA", party: "PL" },
    { numero: "222", nome: "RODRIGO VALADARES", party: "PL" },
    { numero: "270", nome: "PAULINHO DA UNIÃO TUR", party: "DC" },
    { numero: "277", nome: "RENATINHA", party: "DC" },
    { numero: "444", nome: "ANDRÉ MOURA", party: "UNIÃO" },
    { numero: "500", nome: "IRAN BARBOSA", party: "PSOL" }
  ],
  SP: [
    { numero: "111", nome: "GUILHERME DERRITE", party: "PP" },
    { numero: "144", nome: "GUTO SCHIAVETTO", party: "MISSÃO" },
    { numero: "160", nome: "WELLER GONÇALVES", party: "PSTU" },
    { numero: "161", nome: "DRA ELIANA FERREIRA", party: "PSTU" },
    { numero: "180", nome: "MARINA SILVA", party: "REDE" },
    { numero: "200", nome: "GERALDO RUFINO", party: "PODE" },
    { numero: "211", nome: "PETTER MAAHS", party: "PCB" },
    { numero: "222", nome: "ANDRÉ DO PRADO", party: "PL" },
    { numero: "232", nome: "SONINHA FRANCINE", party: "CIDADANIA" },
    { numero: "290", nome: "EDNELSON CESARETTI", party: "PCO" },
    { numero: "300", nome: "SALLES", party: "NOVO" },
    { numero: "360", nome: "WILLIAM TEIXEIRA", party: "AGIR" },
    { numero: "400", nome: "SIMONE TEBET", party: "PSB" },
    { numero: "800", nome: "MARCIO ALVES", party: "UP" },
    { numero: "808", nome: "MAÍRA DE SOUZA", party: "UP" }
  ],
  TO: [
    { numero: "100", nome: "ELI BORGES", party: "REPUBLICANOS" },
    { numero: "133", nome: "PAULO MOURÃO", party: "PT" },
    { numero: "153", nome: "ALEXANDRE GUIMARÃES", party: "MDB" },
    { numero: "180", nome: "FÁBIO RIBEIRO", party: "REDE" },
    { numero: "200", nome: "VANDERLEI LUXEMBURGO", party: "PODE" },
    { numero: "202", nome: "RONALDO DIMAS", party: "PODE" },
    { numero: "222", nome: "EDUARDO GOMES", party: "PL" },
    { numero: "277", nome: "APÓSTOLO FLAVIO BRAGA", party: "DC" },
    { numero: "303", nome: "CORONEL NILTON SANTOS", party: "NOVO" },
    { numero: "351", nome: "HELIO RODRIGUES BOLSONARO", party: "DEMOCRATA" },
    { numero: "355", nome: "OSVANY LUZ", party: "DEMOCRATA" },
    { numero: "444", nome: "GAGUIM", party: "UNIÃO" },
    { numero: "500", nome: "PROFESSOR OSVALDO", party: "PSOL" }
  ]
});
