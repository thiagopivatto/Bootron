# Bootron — Decisões

## Decididas por Thiago (29/12/2026)

1. Hobby, mas vendido informalmente.
2. Nome: **Bootron**.
3. Persona opcional, customizável por usuário/grupo.
4. Multicanal; venda provavelmente via QR code.
5. Open source a princípio.
6. Comandos do MVP: discutir depois, com calma.
7. Teto de custo IA/infra: ainda não sabe → orçamento configurável com teto duro.
8. Beta: somente um grupo.
9. Painel web: sim.
10. Repo público a princípio. Ainda não criado.

## Pendentes

Ver BOOTRON.md §26: comandos do MVP, teto de custo, modelo de número
(Bootron vs. QR do cliente), licença final (MIT sugerida), preços informais,
persona padrão do beta, stack/hospedagem do painel, checagem de marca
(INPI/domínio/handles), revisão jurídica de termos/privacidade, segundo canal.

## Respostas Thiago 29/12/2026
1. Usuário principal: amigos.
2. Deve agir igual Muse.
3. Persona padrão grossa.
4. Personas: Ultron, Suporte, Amigo Grosso; ajuda e responde tudo.
5. WhatsApp somente no MVP.
6. Thiago hospeda, cliente escaneia QR.
7. Grátis com limitação funções/comandos, cobrança recorrente Pix/cartão, adicional por grupo, bot checa e avisa.
8. Painel admin controla tudo; usuário escaneia QR e configura bot.
9. Memória usuário e grupo.
10. Comandos depois, princípio mesmos do Ultron.
11. Free-first, usuário pode usar próprias chaves API.
12. Limite uso definido pelo usuário.
13. Moderação sim, opcional/configurável.
14. Mensagens 1 semana, memória usuário/grupo mantida.
15. Repo bootron.
16. Licença Muse escolhe: MIT sugerida.
17. Beta 3 pessoas.
18. Sucesso 30 dias indefinido.
Stack aprovada: TypeScript, monorepo pnpm, Baileys isolado, Postgres, Redis+BullMQ, Next.js painel, gateway IA free-first, memória fatos+resumo, pagamento recorrente gateway, VPS Docker, Vitest+Actions, comandos plugins.
Thiago decidiu manter os cortes de comandos recomendados em 29/12/2026.
Recomendados aceitos com ressalvas: Pro R$9,90/mês + R$4,90/grupo adicional; número cliente no início, Bootron fornecer número como release futura; domínio/painel próprio com login/senha e tutorial; chatbot IA+memória de suporte/ensino no painel/produto.

## Decisões técnicas Thiago 29/12/2026
Fastify separado; Better Auth self-hosted; Tailwind+shadcn/ui; Hetzner; Cloudflare R2; GitHub Actions+Compose; pg_dump diário R2; Resend; Sentry+Uptime Kuma; Playwright desde já; pnpm workspaces puro; métricas próprias painel.
50 perguntas CTO/PM/PO: todos recomendados aceitos por Thiago em 29/12/2026.
Thiago quer funções tipo Muse no Bootron: memória, resumo, persona, comandos curtos, alertas, busca web fontes, análise mídia/documento, transcrição/TTS, imagem/sticker/ssom, dashboards grupo, tarefas/backlog, lembretes/aniversários/eventos, moderação, suporte IA, cotas/custo, BYOK, aprovação destrutiva, histórico decisões, proatividade silenciosa.
Posicionamento Bootron escolhido por Thiago: "Seu grupo, com um cérebro a mais". Rejeitado "Ele não é um menu. Ele é da turma" por brega.
