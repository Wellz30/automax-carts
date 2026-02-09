# Automax Carts Panel (Fullstack)

Aplicação fullstack que consome carrinhos de um e-commerce externo (Fake Store API), armazena localmente em SQLite e disponibiliza consulta via API REST e interface web.

## Visão geral

- **Fonte externa:** Fake Store API (https://fakestoreapi.com/carts)
- **Backend:** Node.js + Express + TypeScript
- **Persistência:** SQLite com Prisma ORM
- **Frontend:** React + Vite + TypeScript
- **Objetivo:** sincronizar carrinhos no banco local e permitir consulta/listagem via UI.

---

## Arquitetura (decisões técnicas)

Sincronização idempotente:
- Carrinhos salvos via upsert (por `id`)
- Itens atualizados por replace (deleteMany + createMany)
- Mantém o banco consistente ao executar sync múltiplas vezes

Backend em camadas:
- routes → definição de endpoints
- controllers → camada HTTP (req/res)
- services → regras e orquestração (sync e casos de uso)
- repositories → acesso ao banco (Prisma)
- middlewares → erros/validação

DTO:
- Respostas incluem `totalQuantity` (soma das quantidades dos itens)

---

## Execução (resumo)

### Backend

Instalar dependências:
  cd backend
  npm install

Criar backend/.env:
  DATABASE_URL="file:./dev.db"

Gerar Prisma Client e aplicar migrations:
  npx prisma generate
  npx prisma migrate dev --name init

Subir a API:
  npm run dev

A API sobe por padrão em:
  http://localhost:3333

Testes rápidos:
  GET http://localhost:3333/health
  GET http://localhost:3333/carts


### Frontend

Em outro terminal, instalar dependências:
  cd frontend
  npm install

Criar frontend/.env:
  VITE_API_URL=http://localhost:3333

Subir o frontend:
  npm run dev

O Vite abre por padrão em:
  http://localhost:5173


---

## Endpoints (Backend)

GET /health → healthcheck

GET /carts → lista carrinhos armazenados localmente (inclui totalQuantity)
  filtros (opcionais): userId, dateFrom, dateTo (ISO datetime)

GET /carts/:id → detalhes de um carrinho (inclui items)

POST /carts/sync → sincroniza manualmente com a Fake Store API

Exemplos:
  GET  http://localhost:3333/carts
  GET  http://localhost:3333/carts?userId=2
  GET  http://localhost:3333/carts?dateFrom=2020-01-01T00:00:00.000Z&dateTo=2020-12-31T23:59:59.999Z
  GET  http://localhost:3333/carts/1
  POST http://localhost:3333/carts/sync


---

## O que o frontend exibe

- Lista de carrinhos mostrando:
  - id do carrinho
  - data
  - id do usuário
  - quantidade total de produtos
- Tela de detalhes com os itens do carrinho


---

## Requisitos atendidos

Backend
- Consumo dos dados de carrinhos da Fake Store API (GET https://fakestoreapi.com/carts)
- Persistência local em SQLite
- Endpoints RESTful:
  - GET /carts
  - GET /carts/:id
- Sincronização inicial ao iniciar a API e endpoint manual de sync (POST /carts/sync)

Frontend
- Consumo do backend e listagem dos carrinhos armazenados localmente
- Cada item da listagem exibe: id, data, userId, quantidade total
- Tela de detalhes do carrinho com itens


---

## Referências

- Fake Store API: https://fakestoreapi.com/