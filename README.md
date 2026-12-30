# Bootron

**Seu grupo, com um cérebro a mais.**

Bootron é um bot de grupos (WhatsApp primeiro, arquitetura multicanal) com persona
customizável, memória por usuário/grupo, resumo, moderação, XP, figurinhas,
figurinha com som (`!ssom`), planos/limites, painel do dono e do cliente e
Boot Ajuda. Open source (MIT), hobby com venda informal.

> Estado: MVP sem WhatsApp real. O canal é simulado/testável; Baileys fica
> isolado para a próxima fase. Não conecte número real sem revisar riscos.

## Rodar local (custo 0)

Pré-requisitos: Node 22+, pnpm 10+ (`npm i -g pnpm`) e, opcionalmente, Docker.

```bash
cp .env.example .env   # defina BOOTRON_OWNER_PASSWORD forte (12+ caracteres)
pnpm install
pnpm test
pnpm build
pnpm --filter @bootron/api dev      # http://localhost:3333/health
pnpm --filter @bootron/panel dev    # http://localhost:3000
```

Com Docker (Postgres + Redis + API + painel):

```bash
docker compose up --build
```

Primeiro acesso: se `BOOTRON_OWNER_PASSWORD` não estiver definida, o painel/API
oferece setup inicial para o e-mail dono configurado. Troque qualquer senha
temporária imediatamente; nunca reutilize senha enviada em chat.

## Estrutura (poucos arquivos, fácil de manter)

- `packages/core` — cérebro puro e testável: comandos-manifesto, persona,
  memória, resumo, moderação, XP, planos/limites, IA gateway mock/BYOK.
- `apps/api` — Fastify: auth, simulação de mensagens, admin/cliente, suporte.
- `apps/panel` — Next.js + Tailwind + componentes estilo shadcn/ui.
- `docs/` — escopo, comandos, custos, tutoriais, marca e marketing.

## Testes

```bash
pnpm test        # Vitest (core + API)
pnpm typecheck
pnpm build
pnpm e2e         # Playwright (requer painel/API rodando; ver docs/TUTORIAIS.md)
```

## Documentação

Comece por `docs/TUTORIAIS.md`, depois `docs/BOOTRON.md` (escopo completo),
`docs/COMANDOS.md`, `docs/CONTAS-E-CUSTOS.md` e `docs/DECISOES.md`.

## Licença

MIT. Veja `LICENSE`.
