# Eleitoral Insight Hub

Você é um Engenheiro Front-end Sênior. Crie uma aplicação web Full-Stack moderna e de alta performance usando Next.js (App Router), React, Tailwind CSS, TypeScript, Lucide Icons, Recharts e uma biblioteca de mapas compatível com React (como react-simple-maps ou ECharts) para o mapa do Brasil.

O projeto é uma **Plataforma de Inteligência e Pesquisa Eleitoral em Tempo Real**. 

O design DEVE ser extremamente minimalista, sóbrio, limpo e profissional (fundo cinza quase branco `bg-zinc-50`, tipografia sem serifa elegante, bordas sutis `border-zinc-200`, sem poluição visual).

A tela é dividida em duas grandes seções:

1. Sidebar Esquerda (Fixa/Sticky, largura aprox. 320px).

2. Painel Analítico Principal (Centro/Direita, ocupando o restante da tela).

### 1. SIDEBAR (MENU LATERAL E FORMULÁRIO)

A Sidebar deve conter os seguintes blocos, de cima para baixo:

**A. Cabeçalho da Sidebar:**

- Logotipo/Título limpo da plataforma.

**B. Links de Recomendação (Monetização Oculta):**

- Links sutis com texto puro e um ícone discreto de link externo (Lucide `ExternalLink`). 

- Rótulos EXATOS (sem explicações ou nomes de lojas): "Moda", "Acessórios", "Livros".

- Comportamento: Todos devem ter `target="_blank"`.

**C. Formulário de Pesquisa (Ação Principal):**

- **Dados Demográficos:**

  - Data de Nascimento (Nota de lógica: o sistema deve calcular a idade estática da pessoa no momento do `onSubmit` e salvar o número inteiro, não a data).

  - Sexo (Select: Masculino / Feminino).

  - Estado (Select com as UFs do Brasil) e Cidade (Input de texto ou Select).

  - Contato (Input de texto: E-mail ou Telefone).

- **Votação:**

  - Presidente - 1ª Opção (Select).

  - Presidente - 2ª Opção (Select, OBRIGATÓRIO incluir a opção: "Não tenho 2ª opção").

  - Governador (Select).

  - Senador 1 (Select).

  - Senador 2 (Select, com lógica para desativar a opção já escolhida no Senador 1).

- **Botão Enviar:** Após envio bem-sucedido, o formulário desaparece e dá lugar a uma mensagem curta de agradecimento.

**D. Rodapé da Sidebar:**

- **Apoio ao Projeto:** Bloco com texto "Apoie o projeto e ajude a manter a plataforma no ar", acompanhado de uma Chave PIX (Mockada).

- **Mensagem de Segurança (Técnica e Sóbria):** "Para garantir a integridade estatística, nosso sistema utiliza verificação por sessão e impressão digital do dispositivo (fingerprint). Votos duplos e tráfego automatizado são ativamente descartados e invalidados."

### 2. PAINEL ANALÍTICO (CONTEÚDO PRINCIPAL)

Esta área reage instantaneamente aos filtros do usuário (Cross-filtering global).

**A. Barra de Controle Superior:**

- Status à direita: "Atualizado em: [Data e Hora Atual Mockada]".

- Filtro de Cargo (Tabs): `[ Presidente ]` `[ Governador ]` `[ Senado ]`.

- Filtro de Idade: Um Slider (Range) com duas alças ajustáveis (ex: de 16 a 100+ anos).

- Filtro de Sexo: Select `[ Todos, Masculino, Feminino ]`.

**B. Cartões de KPI (Top level, devem reagir aos filtros):**

- **Votos Válidos (Absoluto):** Ex: 2.145.890.

- **Representatividade (%):** Calcula o percentual dos votos baseado num colégio eleitoral oficial de 150 milhões (se a visão for Brasil) ou proporcional ao eleitorado do estado (se houver um estado filtrado).

- **Brancos e Nulos:** Número absoluto e percentual (%).

**C. O Mapa do Brasil Interativo (Centro das atenções):**

- Renderize um mapa vetorial do Brasil.

- **Cores por Partido:** O mapa deve ser preenchido logicamente. Crie uma paleta de cores para os partidos (ex: PL = Azul escuro, PT = Vermelho, Novo = Laranja, PV = Verde). O estado recebe a cor do candidato que está vencendo ali.

- **Interatividade (Crucial):** Ao clicar em um Estado, duas coisas acontecem:

  1. O mapa foca/dá zoom no estado, exibindo uma representação em pontos (scatter) das cidades (simulando quem ganha nas cidades).

  2. O clique atualiza o ESTADO GLOBAL da aplicação. Todos os gráficos, tabelas e KPIs da página passam a mostrar APENAS os dados daquele Estado. Clicar novamente limpa o filtro.

**D. Gráficos de Resultados (Abaixo do Mapa):**

- **Tabela Top 5:** Nome e foto (mock) dos 5 candidatos mais votados com seu respectivo %. (Regra: se a Tab for "Governador" e nenhum estado estiver selecionado no mapa, oculte esta tabela. Mostre apenas quando um estado for clicado).

- **Gráfico de Barras Horizontais (Candidatos):** Votos em números absolutos do maior para o menor.

- **Gráfico de Barras Empilhadas (Partidos):** Mostra a força total dos partidos agregando todos os votos de todos os candidatos daquela legenda.

- **Regra do Senado:** Quando a Tab ativa for "Senado", os votos de Senador 1 e Senador 2 devem ser matematicamente unificados (somados) antes de serem exibidos nos gráficos.

### 3. LÓGICA DE ESTADO E DADOS MOCKADOS

- Implemente um gerenciamento de estado robusto (React Context, Zustand ou elevação de estado no componente pai) para guardar: `activeTab`, `selectedState`, `ageRange`, `selectedSex`.

- Crie um arquivo de dados mockados altamente detalhado (um array de milhares de votos hipotéticos ou agregações prontas) que permita que **TODOS** os filtros (Idade, Sexo, Mapa) funcionem em tempo real no frontend logo após a geração. O visual deve ser rico em dados imediatamente.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e7a7b1d2-0875-4697-bfac-78350fcea452).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
