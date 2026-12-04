# 🚗 Simulador de Viagens — Front-end

Interface web do projeto Simulador de Viagens de Carro no Brasil, desenvolvida com React, TypeScript e Vite.

O front-end consome uma API REST desenvolvida com Python, Django REST Framework e PostgreSQL.

## Tecnologias

- React
- TypeScript
- Vite
- React Router
- Axios
- Leaflet e React Leaflet
- OpenStreetMap
- Vitest e Testing Library

## Funcionalidades

- Cadastro e consulta de veículos.
- Criação de simulações de viagens.
- Estimativa de distância, combustível, duração e custos.
- Visualização da geometria da rota em mapa.
- Histórico das simulações.
- Formatação de valores no padrão brasileiro.
- Layout responsivo.

## Pré-requisitos

- Node.js LTS compatível com a versão do Vite utilizada.
- npm.
- Backend Django executando localmente ou em um ambiente acessível.

## Instalação

Clone o repositório:

```bash
git clone https://github.com/Dagmar87/simulador-viagens-frontend.git
cd simulador-viagens-frontend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env.local` na raiz:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra o endereço apresentado pelo Vite no terminal.

## Backend

O backend está em um repositório separado:

https://github.com/Dagmar87/simulador-viagens

O backend precisa estar em execução e configurado para permitir requisições CORS da origem utilizada pelo front-end.

## Comandos úteis

```bash
npm run dev
npm run lint
npm run test
npx vitest run
npm run build
npm run preview
```

## Observações

- O front-end não acessa diretamente o PostgreSQL.
- Os cálculos e a persistência são responsabilidade do backend.
- O cálculo automático dos pedágios ainda não está implementado no fluxo atual do backend.
- O mapa utiliza a geometria retornada pela API.
- Os serviços públicos de geocodificação e roteamento dependem de disponibilidade externa.

## Autor

Dagmar87

GitHub: https://github.com/Dagmar87