# Agency CRM Pro

CRM operacional completo para agências de serviço, cobrindo prospecção, pipeline comercial, onboarding, projetos, cronogramas, tarefas, faturamento e gamificação de produtividade.

## Visão geral

O projeto entrega uma aplicação visual premium em React + TypeScript com módulos integrados:
- Login e sessão local demo
- Dashboard executivo
- Leads/Prospecção
- Pipeline Kanban com drag-and-drop
- Clientes e projetos automáticos pós-fechamento
- Tarefas operacionais com pontuação
- Faturamento com atualização de recebimentos
- Painel de recompensas

## Arquitetura

### Frontend (implementado)
- Vite + React + TypeScript
- Tailwind + shadcn/ui + lucide-react
- Estrutura modular por domínio (`types`, `data`, `lib`, `pages`)
- Camada de armazenamento local (`localStorage`) simulando backend com regras de negócio.

### Backend/DB (preparado)
- `prisma/schema.prisma` com entidades principais
- `docker-compose.yml` com PostgreSQL
- `.env.example` com variáveis esperadas

> Observação: neste ambiente o registro npm bloqueou instalação de dependências adicionais para Prisma/Node API, então a execução funcional atual usa store local persistente no browser e deixa a base de dados pronta para evolução.

## Estrutura de pastas

```bash
src/
  data/demo.ts           # seed demo da aplicação
  lib/storage.ts         # regras de negócio + persistência
  types/crm.ts           # entidades principais do domínio
  pages/Login.tsx        # autenticação demo
  pages/crm/CrmApp.tsx   # shell principal e módulos
prisma/schema.prisma     # modelagem relacional preparada
```

## Como rodar em localhost

```bash
npm install
npm run dev
```

Aplicação: `http://localhost:5173`

Credenciais demo:
- `admin@agencycrm.local`
- `admin123`

## Fluxos implementados

1. Cadastro de lead manual
2. Lead entra no pipeline
3. Drag-and-drop muda etapa
4. Ao mover para `GANHO`, sistema cria:
   - Cliente
   - Projeto
   - Tarefa de onboarding
   - Evento de pontuação
5. Concluir tarefa gera pontos
6. Marcar recebimento como pago gera pontos financeiros
7. Dashboard e score refletem os eventos

## Docker (banco preparado)

```bash
docker compose up -d
```

## Próximos passos (roadmap)

1. Integrar API REST real (Auth.js + Prisma)
2. Substituir store local por camada repository com PostgreSQL
3. Adicionar RBAC completo por módulo
4. Relatórios com exportação CSV
5. Adapters externos (WhatsApp, e-mail, IA, webhooks)
6. Filas para automações recorrentes (Redis/BullMQ)

