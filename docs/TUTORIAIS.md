# Tutoriais rápidos

## 1. Local custo 0
1. Instale Node 22 e pnpm. 2. `cp .env.example .env`. 3. Defina senha forte do
dono. 4. `pnpm install && pnpm test`. 5. Rode API e painel (README).

## 2. Primeiro acesso / troca de senha
O dono é `BOOTRON_OWNER_EMAIL`. Sem senha no `.env`, use `POST /auth/setup`
uma única vez com senha de 12+ caracteres. Senha temporária enviada em chat
não deve ser usada nem salva; troque imediatamente se algum dia for usada.

## 3. Simular grupo sem WhatsApp
`POST /simulate` com `{groupId,userId,userName,role,text}`. Ex.: `!ajuda`,
`!resumo`, `!lembrar apelido é Thi`, `!ssom 0:42-0:47`.

## 4. Contas/chaves
Veja `TUTORIAIS-CONTAS.md` e `CONTAS-E-CUSTOS.md`. Sem chaves, IA usa mock
local. BYOK: preencha variáveis OpenAI-compatível no `.env` (nunca no Git).

## 5. Deploy futuro
Hetzner + Docker Compose + GitHub Actions (`.github/workflows/ci.yml`).
Antes de produção: domínio, HTTPS, backup pg_dump→R2, Sentry, Asaas e revisão
LGPD/termos. WhatsApp real (Baileys) é fase separada, com risco de ban.
