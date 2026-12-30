# Bootron × principais bots de entretenimento WhatsApp no GitHub

> Pesquisa em 29/12/2026, somente leitura de READMEs/páginas públicas e
> resultados de busca. Nenhum código foi copiado. Estrelas/comandos são
> fotografia do dia e mudam rápido; servem para ordem de grandeza, não
> como prova de qualidade. Contexto: `BOOTRON.md` e `docs/COMANDOS.md`.
> **Cortes aprovados por Thiago ficam mantidos**: revelar/autorevelar,
> bantodos/ibanir/roletarussa/sairgrupos, downloads fb/ig/tw/tk no
> hospedado, bcgrupos, desligar por chat, alterarcont, tabela, comofaz
> e a família de tipos de usuário não voltam porque concorrente tem.

## 1. O que o mercado GitHub realmente é

Não existe um “líder” único. Existem quatro famílias:

1. **Script-base / menu gigante** — linhagem Hisoka-Morou/Alphabot-Md/
   neoxr: centenas de comandos, premium/VIP por lista, RPG/economia,
   download de tudo, dono manda por comando no chat. É a cultura que
   gerou a maioria dos forks.
2. **Bot “MD” moderno com IA** — Queen Riam, Atlas-MD, Optimus, XYLO,
   Phantom, Al-Jin: Baileys atual, 230–511 comandos, IA free/paga,
   sub-bot/aluguel, anti-delete/view-once como vitrine.
3. **Bot brasileiro de grupo** — VenoyBot, Jufufu, MiaBot, Boris, Iris:
   figurinha (inclusive com som), moderação em pt-BR, XP/rank,
   economia/jogos, VIP/loja, painel em alguns.
4. **Framework/gateway** — Baileys, whatsapp-web.js, Evolution API,
   WAHA, Bridger/LumaBot, meowsab, wa-gateway: não são entretenimento,
   são a infraestrutura que os outros usam. Bootron compete em produto
   com 1–3 e em engenharia com 4.

## 2. Projetos comparados

| Projeto | Sinal público | O que é | Destaques | Fraqueza típica |
|---|---:|---|---|---|
| Queen Riam | ~807★, 1.227 forks | MD Node/Baileys, plugins por link | IA Gemini/GPT/DeepSeek, sticker, grupo, auto-react/status, NSFW opcional | View-once recovery como feature; plugin por link = risco supply-chain |
| Alphabot-Md | ~391★, 806 forks | Base Hisoka-Morou | RPG completo, premium global, menu documento | Config global em código, números hardcoded, manutenção por fork |
| neoxr-bot | ~326★ | Base leve + script premium pago | Download, grupo; premium: chatbot, 30+ jogos, RPG, leveling, captcha | Melhor parte é paga/fechada; forks de Baileys como dependência |
| WhatsAppBotMultiDevice | ~254★ | Baileys 7/Bun + dashboard | Eva/Gemini resume grupo, rank/XP, toggles por grupo, admin dashboard | Um arquivo por comando; download IG/Twitter/Reddit no core |
| Atlas-MD | ~243★ | MD “feature packed” | 20 personagens, LID Baileys v7, plugins Economy/RPG por gist | Personagem é tema, não persona/memória; plugin por gist |
| Optimus-Bot | 230 comandos, 363 testes anunciados | Baileys, categorias | IA multi-provedor, jogos, anti-*, owner controls, stickers | Broadcast/anti-delete/OTA pelo chat; 51 comandos só de admin |
| XYLO-MD | 511 comandos | Economia/RPG + sub-bot rental | 60+ economia, jogos com aposta, `.rentbot` pairing, memória por usuário | Escopo enorme; aluguel de sub-bot sem produto/painel claro |
| Al-Jin | 437 comandos | Baileys 7.3.0 pinado, pairing code | Sound sticker, multi-session, botões nativos, anti-delete/edit, view-once DM | View-once/anti-delete como centro; um arquivo deploy vira monólito |
| Phantom-Bot | 343 comandos | Self-hosted Baileys | Economia 30, jogos 24, IA, download, moderação | Catálogo > produto; sem painel/monetização claros |
| VenoyBot (BR) | pt-BR ativo | Figurinha + moderação + painel | `/s`, `/som` até 30s, pack, IA/resumir, economia/daily/rank, VIP/loja, anti-palavrão offline, NSFW local | Download IG/YT; moderação sempre ativa pode irritar grupo |
| Jufufu (BR) | pt-BR ativo | Grupo only, JS | RPG, XP/rank, sticker com som, packs, anti-fake/trava, sugestão de comando, banco em lote | Fork `xpro-bail`; PV não responde; instalação individual |
| LumaBot/Bridger (BR) | TS, 28★ | Persona sobre framework | IA multimodelo, persona trocável, sticker com som 20s, transcrição, resumo, lembrete, dashboard | Depende de framework próprio pouco adotado; download yt-dlp |
| Iris (BR) | TS, 136 comandos | Kernel + plugins + painel | Painel com dashboard/logs/stats/config/API, XP, antispam, permissões, backup, agendador | Painel expõe terminal/shell/REPL: poder demais para cliente |
| Boris (BR) | source-available | IA + comunidade/economia | Contexto/resumo/memória, perfil/reputação/conquistas, loja/banco/cassino/pets, core×conector WebSocket | Licença não-comercial; número público como vitrine |
| whatsapp-figurinhas-com-som (BR) | TS, 124★ | Nicho sticker com som | Link YT/TikTok/IG/X com trecho exato, coleção do grupo, texto meme, fila justa, Termux, auto-update | Nicho único; download por link é o produto e o risco |
| Hisoka-Morou | linhagem 2021 | Script-base MD | Origem de Alphabot/Chika/etc., menu/RPG/premium | Velho, forks divergentes, “não venda” sem modelo de negócio |

Infraestrutura de referência: Baileys ~12k★ (WebSocket, sem browser,
MIT), whatsapp-web.js ~23k★ (Chromium/Puppeteer por sessão, Apache-2.0),
Evolution API ~10k★ e WAHA ~8k★ (servidores REST multi-sessão),
whatsmeow/Go ~7,8k★. Todos não-oficiais; nenhum elimina risco de ban.

## 3. Comparativo por dimensão

| Dimensão | Mercado GitHub | Bootron definido | Veredito |
|---|---|---|---|
| Comandos | 230–511, menu como marketing | 76 levar + 59 repensar + `!ssom`; manifesto gera menu/painel | **Ganha em manutenção**, perde em “número na vitrine” |
| Persona/IA | Personagem/tema ou chatbot genérico; poucos com memória+resumo bons | Persona `.md` grossa padrão, custom por grupo/usuário, memória usuário+grupo, resumo texto/áudio, cascade free-first/BYOK | **Ganha** se entregar memória/resumo de verdade |
| Arquitetura | JS solto, 1 arquivo/comando, config global, fork de Baileys | TS strict, monorepo, core agnóstico, Baileys isolado, plugins/manifesto, Postgres/Redis | **Ganha**, desde que não vire overengineering |
| Painel | Raro; quando há, dashboard do dono ou terminal perigoso | Admin total + usuário QR/config, financeiro, uso/custo, memória, moderação | **Ganha forte**; é diferencial vendável |
| Multi-sessão | Sub-bot/rentbot por pairing, auth em disco, dono com override | Tenant por cliente, QR próprio, sessão isolada/criptografada, plano/limite, sharding futuro p/ 100k | **Ganha em produto**, perde em simplicidade inicial |
| Moderação | Anti-link/palavrão/sticker/tag, warn/ban, boas-vindas; às vezes sempre ativa | Opcional/configurável, gradual, log/auditoria, opt-out, sem ban em massa | **Ganha em confiança** |
| Stickers | Forte em todos; com som já existe em Venoy/Jufufu/Luma/Al-Jin/nicho BR | `!s`, `!ssom`, pack/autor, emojimix, sem fundo Pro | **Empata**; precisa trecho/coleção/texto para não ficar atrás |
| Downloads | YT/IG/TikTok/FB/X como chamariz | Fora do Free hospedado; play/yt repensar Pro/self-host; fb/ig/tw/tk excluídos | **Perde aquisição**, ganha legal/ban/custo. Corte mantido |
| Jogos/economia/RPG | Daily, saldo, loja, cassino, pesca/caça, pet, clan, XP/level, rank | Só diversão determinística + topativos/atividade; sem economia/RPG definidos | **Perde retenção**; maior lacuna de entretenimento |
| Monetização | Premium/VIP manual, script pago, rentbot, loja interna | Freemium por grupo, Pix/cartão recorrente, adicional por grupo, bot checa/avisa, BYOK | **Ganha** se cobrança/limite funcionarem sem suporte manual |
| Manutenção | Forks, APIs scrapers, plugin por link/gist, sem CI/teste na maioria | CI, testes, manifesto único, poucos arquivos/categoria, template IA | **Ganha**, se resistir a inflar comando |
| Risco Baileys/ban | Broadcast, anti-delete, view-once, add em massa, fork modificado | Sem broadcast/revelar/ban massa; rate limit, fila, termos claros, número por cliente | **Ganha**, mas risco não-oficial continua alto |
| Simplicidade | Instalar e rodar rápido; entender/operar depois é o caos | Self-host ~10 min é meta; produto hospedado é mais complexo por tenant/painel/billing | **Perde no dia 1**, ganha no mês 6 |

## 4. Onde o Bootron ganha

1. **Produto, não script**: tenant, QR do cliente, painel admin/usuário,
   plano, cobrança, limite e aviso pelo próprio bot. Quase ninguém no
   GitHub junta isso; rentbot/VIP costuma ser comando + lista manual.
2. **Persona + memória + resumo** como centro, com persona grossa
   padrão e customizável. Atlas tem personagens, Luma tem persona,
   Eva/WhatsAppBotMultiDevice resume; poucos têm os três com custo
   controlado e memória apagável/exportável.
3. **Confiança**: cortes mantidos removem justamente as features que
   geram denúncia/ban/vergonha — revelar view-once, broadcast, ban em
   massa, download social hospedado, desligar por chat.
4. **Manutenibilidade**: manifesto de 5 campos obrigatórios, menu/
   painel/docs gerados, template de IA por `prompt:`, TS strict e CI.
   O mercado prova que 300+ comandos viram passivo, não moat.
5. **Custo sob controle**: free-first, cota antes de chamar IA, BYOK,
   limite por usuário/grupo/plano. Bots gratuitos escondem esse custo
   até a conta free acabar ou o número cair.

## 5. Onde o Bootron perde (hoje, no papel)

1. **Retenção diária**: sem economia/RPG/XP/daily/loja/pet/rank de
   verdade, grupo volta só quando precisa de sticker/resumo. Venoy,
   Jufufu, XYLO, Phantom e a linhagem Hisoka vivem disso.
2. **Chamariz de download**: play/yt e links sociais são o que muita
   gente procura primeiro. Corte é certo para hospedado, mas precisa
   de substituto de aquisição: sticker com som excelente, resumo,
   persona e jogos leves.
3. **Sticker com som não é novidade**: já é commodity BR. Sem trecho
   exato, coleção do grupo (`!salvar risada` → `!risada`), texto meme
   e fila justa, `!ssom` nasce atrás do nicho.
4. **Prova social**: concorrente tem estrela, fork, canal, grupo de
   suporte e “já funciona”. Bootron tem documento. Beta de 3 pessoas
   precisa virar demonstração pública rápido.
5. **Complexidade inicial**: painel + tenant + billing + fila + 100k
   no escopo pode atrasar o MVP. Mercado ganha por rodar hoje, mesmo
   feio.

## 6. Copiar como ideia (sem copiar código)

- **Coleção de stickers do grupo** e comando dinâmico por apelido;
  texto meme na figurinha; trecho exato `!ssom 0:42-0:47`.
- **XP/rank leve** a partir de atividade que já existe (`topativos`),
  sem economia completa no MVP: nível, título bobo, rank semanal.
- **Daily/resumo automático opt-in** com horário do grupo, desligado
  por padrão e contando na cota.
- **Sugestão de comando** quando digita errado (`!stiker` → `!s`) e
  menu por categoria filtrado por plano/permissão — já previsto,
  reforçar como requisito.
- **Anti-trava/anti-spam de mídia** e filtro NSFW local opcional por
  grupo, nunca sempre ativo sem o admin saber.
- **Pairing code além do QR** para cliente sem segundo aparelho;
  status de sessão e reconexão visíveis no painel.
- **Plugin com manifesto assinado/versionado** no futuro; nunca
  instalar comando por link/gist como Queen Riam/Atlas.
- **Personagens prontos como personas `.md`** (mordomo, suporte,
  amigo grosso) com preview no painel, sem virar catálogo de anime.

## 7. Evitar

- View-once recovery, anti-delete como feature, broadcast, add/ban em
  massa, roleta russa, revelar, desligar/OTA/terminal pelo chat/painel
  do cliente. Cortes mantidos, sem reabrir.
- Fork modificado de Baileys como dependência central; pinar versão
  oficial, isolar adaptador e testar upgrade em staging.
- Config global com número do dono/premium hardcoded; tudo por tenant.
- Economia com aposta/cassino/loja antes de provar retenção; vira
  suporte, fraude e discussão no grupo.
- NSFW, download social e letra completa como crescimento. Atrai o
  usuário errado e o risco certo.
- Prometer 20ms, anti-ban ou 100k usuários como garantia. Escopo de
  escala é arquitetura, não SLA.

## 8. O que ainda falta discutir/decidir

1. **Economia/RPG entra?** Recomendação: não no MVP; XP/rank leve sim.
   Se entrar depois, é plugin Pro com moeda sem valor real e sem aposta.
2. **Sticker com som completo**: trecho exato, coleção do grupo, texto
   meme e limite de duração entram no MVP ou fase 2?
3. **Preços e cotas numéricas** Free/Pro/Comunidade, adicional por
   grupo, limite IA/sticker/resumo e regra de inadimplência.
4. **`play/yt`**: Pro hospedado limitado ou só self-host? Recomendado
   continua self-host no lançamento.
5. **`ofensa/automsg`**: MVP desligado/opt-in ou fora até beta provar
   demanda? Recomendado: fora do MVP, persona já cobre.
6. **Onboarding**: QR + pairing code, número do cliente vs. número
   Bootron, quantos grupos por sessão e troca de número.
7. **Painel**: stack final, domínio, login Google/e-mail, quem vê o quê
   entre operador/dono/admin do grupo e auditoria.
8. **IA**: provedores da cascade, ordem, modelo por tier, busca web,
   visão/transcrição/imagem e teto de custo por grupo.
9. **Beta e prova**: grupo de 3 pessoas vira vídeo/landing? Critério
   de sucesso em 30 dias ainda está indefinido.
10. **Repo/marca**: criar `bootron`, licença MIT confirmada, INPI/
    domínio/handles, README com demo e limites honestos do Baileys.
11. **Operação**: VPS, backup/restore testado, alerta de queda/ban,
    suporte informal e horário, termos/privacidade/LGPD.
12. **Segundo canal**: Telegram depois do MVP ou só arquitetura pronta.

## 9. Conclusão

Bootron não deve tentar vencer Queen Riam/XYLO/Al-Jin em quantidade de
comando, nem Venoy/Jufufu em RPG/download. Ele vence se for o bot que
um admin instala sem medo: persona com alma, memória/resumo úteis,
sticker com som bem feito, moderação configurável, painel claro,
preço/limite previsíveis e nenhum truque que queime o número do
cliente. O buraco a fechar antes de codar é retenção leve — XP/rank,
coleção de stickers e resumo opt-in — sem reabrir os cortes.
