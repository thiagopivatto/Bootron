# Bootron — Comandos: definição, regras e destino dos 156 comandos do Ultron

> Fonte do inventário: `thiagopivatto/Ultron`, `docs/COMANDOS.md`
> (gerado de `bot/comandos/comandos.js`), verificado em 29/12/2026:
> **156 comandos** em 8 categorias. Aliases reais encontrados no registro:
> `criarimagem→criarimg`, `resumopersona→personalidaderesumo`,
> `massacote→mascote`, `online|offline|manutencao→estado` (subargs),
> além de `comandos→menu` e `status→painel` documentados como alias.
> `!sgif` e `!infocompleta` aparecem só em exemplos de ajuda antigos e
> **não existem** no registro — não foram inventados aqui.
>
> Decisões do Thiago incorporadas: persona padrão grossa e customizável,
> WhatsApp só no MVP, ele hospeda e o cliente escaneia QR, freemium com
> limite de funções/comandos + adicional por grupo, painel admin total +
> painel do usuário, memória usuário+grupo, mensagens por 1 semana,
> IA free-first com chave própria opcional (BYOK), moderação opcional e
> configurável, escala alvo 100 mil usuários / 200 comandos simultâneos,
> e o comando novo **figurinha com som** (§7), que o Ultron não tem.

## 1. Princípio de simplicidade (a regra que manda em tudo)

1. **Um comando = um objeto de manifesto + uma função.** Nada de arquivo
   por comando, nada de switch gigante, nada de menu escrito à mão.
2. **Poucos arquivos por categoria**, não por comando:
   `commands/info.ts`, `stickers.ts`, `utils.ts`, `ai.ts`, `group.ts`,
   `fun.ts`, `admin.ts` — cada um exporta uma lista de comandos.
   Meta, menu, ajuda, docs e painel são **gerados** dessa lista.
3. **Template antes de motor novo.** `playlist`, `explica`, `spoiler`,
   `simulado` etc. são o mesmo motor de chat com um prompt diferente:
   declarar `prompt:` no manifesto, zero código novo.
4. **Alias e subcomando não são comando.** `comandos`, `status`, `votar`,
   `mm/mta/rt` são nomes/modos do comando pai, declarados no manifesto.
5. **Configuração mora no painel; chat só executa.** Tudo que é dump,
   lista longa, financeiro, tipo/plano ou dado pessoal sai do WhatsApp
   e vai para a web (é o destino de quase todo o admin do Ultron).
6. **Se precisa de exceção no core, o comando está errado.** Permissão,
   plano, custo, limite, entrada e saída são dados do manifesto; o core
   só lê e aplica. Comando novo não toca no core.
7. **Cortar é feature.** Comando destrutivo, que quebra consentimento ou
   que só existe por inércia não entra, mesmo sendo grátis de rodar.

Meta de tamanho: manifesto de um comando comum em **≤ 8 linhas**;
handler comum em **≤ 30 linhas**; categoria inteira legível numa sentada.

## 2. O manifesto único de comando

```ts
// commands/stickers.ts — exemplo completo
export const stickers = defineCategory('figurinhas', [
  {
    name: 's',
    aliases: ['sticker', 'fig'],
    help: 'Transforma imagem/vídeo em sticker',
    usage: '!s [1|circular] [2|proporção]  (envie ou responda a mídia)',
    scope: 'both',              // group | private | both
    who: 'member',              // member | groupAdmin | owner | operator
    plan: 'free',               // free | pro | byok
    cost: 'local',              // local | ai-free | ai-paid | api | cpu
    input: ['image', 'video', 'gif'],   // o que aceita (reply ou legenda)
    args: 'optional',           // none | optional | required | mention | number
    limit: { perUserDay: 50, cooldownSec: 5 },
    run: async (ctx) => ctx.reply.sticker(await toSticker(ctx.media)),
  },
])
```

### Campos obrigatórios (5 — o resto tem padrão)

| Campo | Para quê |
|---|---|
| `name` | nome canônico, sem prefixo, minúsculo, sem acento |
| `help` | 1 linha; alimenta menu, `!menu <comando>`, painel e docs |
| `usage` | como usa, com exemplo; é a ajuda completa |
| `who` | quem pode usar (ver §3) |
| `run` | a função; recebe `ctx` pronto e só faz a sua parte |

### Campos opcionais e seus padrões

| Campo | Padrão | Valores / observação |
|---|---|---|
| `aliases` | `[]` | outros nomes do mesmo comando |
| `category` | arquivo onde está | usado em menu e bloqueio por categoria |
| `scope` | `'both'` | `group`, `private`, `both` |
| `plan` | `'free'` | `free`, `pro`, `byok` (exige chave do usuário) |
| `cost` | `'local'` | `local`, `cpu`, `api`, `ai-free`, `ai-paid` — decide fila e cota |
| `input` | `['text']` | `text`, `image`, `video`, `gif`, `audio`, `sticker`, `mention`, `reply`, `link`, `number` |
| `args` | `'none'` | `none`, `optional`, `required` |
| `prompt` | — | se presente, é comando-template de IA: sem `run` próprio |
| `limit` | plano | `{ perUserDay, perGroupDay, cooldownSec, maxInputMB, maxDurationSec }` |
| `needsBotAdmin` | `false` | exige bot admin do grupo (ban, apagar, foto…) |
| `confirm` | `false` | pede confirmação antes (ação destrutiva/config) |
| `persona` | `false` | resposta passa pela persona do chat |
| `hidden` | `false` | fora do menu (operador/emergência) |
| `flag` | — | atrás de feature-flag por conta/grupo (ex.: statusgrupo) |

### O `ctx` que o handler recebe (já resolvido pelo core)

`ctx.user`, `ctx.group`, `ctx.account`, `ctx.plan`, `ctx.args` (texto sem
comando), `ctx.mentions`, `ctx.quoted` (mensagem respondida), `ctx.media`
(mídia baixada e validada), `ctx.persona`, `ctx.memory` (usuário+grupo),
`ctx.ai` (gateway com cota já checada), `ctx.reply.text/sticker/audio/
image/poll/react(...)`, `ctx.log`. O handler **não** checa permissão,
plano, limite, prefixo nem baixa mídia: o core já fez.

### Como um comando novo nasce (checklist de 1 minuto)

1. Adicionar o objeto na lista da categoria (5 campos obrigatórios).
2. Escrever o `run` usando `ctx` — ou só `prompt:` se for template de IA.
3. Pronto: menu, ajuda, painel, bloqueio por grupo, limite, log e
   contagem de uso funcionam sem tocar em mais nada.
4. Teste: 1 teste de manifesto (nome único, help/usage presentes) roda
   para todos; handler com lógica ganha teste próprio.

## 3. Permissões — quem pode o quê

Quatro papéis, nesta ordem de poder. `who` no manifesto é o **mínimo**:

| Papel | Quem é | Exemplos |
|---|---|---|
| `member` | qualquer membro do grupo / qualquer um no PV | sticker, chat, diversão, enquete |
| `groupAdmin` | admin daquele grupo (ou dono da conta) | ban, painel, anti-link, personalidade |
| `owner` | dono da conta Bootron (quem escaneou o QR/paga) | prefixo, bloquear, foto/nome via painel |
| `operator` | Thiago/operação Bootron | kill-switch global, cotas, suporte |

Regras fixas, sem exceção por comando:

- **Bot admin é pré-requisito, não permissão do usuário.** Se
  `needsBotAdmin` e o bot não é admin, responde 1 vez pedindo admin e para.
- **Nunca** banir/rebaixar/silenciar: dono do grupo, o próprio bot,
  operador. Admin só é alvo de outro admin, com `confirm`.
- **Bloqueio por grupo** (`!bcmd`) pode desligar qualquer comando de
  membro; não pode desligar moderação essencial nem `!painel`.
- **Bloqueio por usuário** (lista negra do grupo, `!bloquear` da conta)
  vence qualquer permissão.
- **Opt-out pessoal:** quem não quer ser sorteado/marcado em diversão
  desliga no painel; comandos de sorteio respeitam sem discutir.
- **PV ≠ grupo:** no privado, o usuário é "admin do próprio chat"
  (personalidade, autosticker); comando de grupo no PV responde que é
  só em grupo, sem erro feio.
- Toda ação de moderação/config gera **log de auditoria** (quem, o quê,
  quando, alvo) visível no painel. Sem log, não executa.

## 4. Planos, custo e limites

| | Free | Pro (por grupo) | Comunidade/BYOK |
|---|---|---|---|
| Grupos | 1 | 1 + adicional por grupo | vários |
| Comandos locais (sticker, moderação, diversão, utilidade) | sim, com limite diário | sim, limite alto | sim |
| Chat/persona IA | cota diária dura por grupo | orçamento de IA incluído | chave do usuário |
| Resumo do grupo | texto, 1x/dia | áudio + texto, persona própria | idem, na chave dele |
| Imagem/visão/transcrição/busca | cota pequena | cota maior | chave do usuário |
| Voz premium, música gerada, upscale | não | limitado ou BYOK | BYOK |
| Downloads | **não** (hospedado) | limitado, sem cookies | self-host |
| Painel, QR, persona custom, memória | básico | completo | completo |

- **Custo declarado no manifesto manda na fila:** `local` responde na
  hora; `cpu` (sticker vídeo, efeitos) vai para worker de mídia;
  `ai-*`/`api` vai para fila com timeout e conta na cota **antes** de
  chamar o provedor. Sem cota, responde na persona e oferece upgrade —
  nunca chama IA "para ver".
- **Limite em 3 camadas:** cooldown por usuário (anti-flood de comando),
  teto diário por usuário, teto diário/mensal por grupo (o que protege
  a conta free compartilhada). Usuário define teto menor se quiser.
- **Inadimplência:** aviso no painel + 1 aviso no grupo do dono →
  rebaixa para Free (não corta o bot de uma vez). O próprio bot checa
  e avisa, como o Thiago pediu.
- Números exatos de cota/preço: decisão pendente (§9). A estrutura
  acima não muda com os números.

## 5. Entrada e saída no WhatsApp — as formas de uso

Um comando pode ser chamado de **4 formas**, e o manifesto diz quais valem:

1. **Prefixo:** `!s`, `!clima São Paulo` (prefixo configurável por conta).
2. **Legenda de mídia:** enviar imagem com legenda `!s`.
3. **Reply:** responder a mensagem alvo com `!ouvir`, `!ban`, `!resuma`.
4. **Menção/linguagem natural:** `@Bootron oi` e reply ao bot = `chat`;
   é o único comando sem prefixo. Automsg/ofensa são gatilhos, não comandos.

Entrada aceita é validada pelo core (`input`): tipo errado → resposta
curta de como usar (`usage`), sem stack trace e sem gastar cota.
Menção (`@membro`) e número são resolvidos para usuário real antes do
handler; alvo inexistente não executa ação de moderação.

Saída padrão: **responder citando** a mensagem que chamou, mencionando
quem precisa ser mencionado, e nada além disso. Reação de "processando"
só em comando lento (`cpu`/`ai-*`); erro sempre em 1 frase útil na
persona (se `persona: true`) ou neutro (moderação/config). Mensagem
longa vira texto único bem formatado — nunca 10 mensagens seguidas.

## 6. Regras padrão de todo comando (premissas)

1. Não trava o grupo: timeout por comando, fila por chat, cancelamento
   se o usuário repetir; 200 simultâneos viram fila, não queda.
2. Não vaza entre grupos/contas: memória, config e cota são isoladas
   por conta+grupo+usuário.
3. Não gasta sem checar: plano, cota e limite antes de IA/API/mídia pesada.
4. Não destrói sem permissão + confirmação + log.
5. Não guarda além do necessário: mensagens 1 semana; memória longa é
   fato resumido, apagável/exportável pelo usuário (`!meusdados`/painel).
6. Não promete o que provedor free não garante: erro honesto, fallback
   na cascade, cache onde der (clima, moeda, filmes, emojimix).
7. Persona grossa é estilo, não licença: limites de segurança
   (assédio direcionado, conteúdo ilegal, dado pessoal) valem em
   qualquer persona, inclusive custom.
8. Comando desligado no grupo/plano responde 1 vez, curto, e some —
   não fica repetindo propaganda a cada tentativa.

## 7. Comando novo: figurinha com som (`!ssom`)

Não existe no Ultron; entra no Bootron como cidadão de primeira classe
do mesmo manifesto:

```ts
{
  name: 'ssom', aliases: ['stickersom', 'figsom'],
  help: 'Figurinha animada com som',
  usage: '!ssom  (responda um vídeo curto)  |  !ssom texto  (responda imagem + áudio vira som)',
  who: 'member', plan: 'free', cost: 'cpu',
  input: ['video', 'image', 'audio'], limit: { perUserDay: 20, maxDurationSec: 10 },
  run: async (ctx) => ctx.reply.stickerWithSound(await toSoundSticker(ctx)),
}
```

Regras: vídeo curto (≤10s) vira sticker animado mantendo o áudio;
imagem + áudio respondido combina os dois; saída no formato que o
WhatsApp aceita para sticker com som na época do lançamento (validar
no beta — se o cliente não suportar, degrada para vídeo curto em loop
com legenda, sem quebrar o comando). Mesmo limite de tamanho do `!s`,
fila de mídia, pack/autor do grupo. **Free**, porque é CPU local.

## 8. Destino dos 156 comandos do Ultron

Vereditos: **Levar** = entra como comando no Bootron. **Repensar** = a
capacidade fica, mas muda de forma: alias/subcomando/modo, funde com
outro, vai para o painel web, nasce desligado, ou só Pro/BYOK/self-host.
**Excluir** = não entra no produto (nem escondido).

Quem: **T** todos/membro · **A** admin do grupo · **D** dono da conta ·
**O** operador Bootron · **M** membro (votação).

**Contagem: 76 levar · 59 repensar · 21 excluir** (156 no total).
O corte grande não é de função, é de forma: 28 dos 42 comandos de
"admin do dono" viram painel web, e aliases/subcomandos deixam de
contar como comando. Capacidade que some de verdade: 21, listadas no §9.


### Info (6 — 5 levar, 1 repensar, 0 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!menu` | **Levar** | Free | T | `!menu [categoria]` → lista filtrada por plano/permissão | Local | Porta de entrada; gerar do manifesto, sem texto manual |
| `!comandos` | Repensar | Free | T | alias de `!menu` | Local | Alias no manifesto, não é comando separado |
| `!reportar` | **Levar** | Free | T | `!reportar texto` ou reply → ticket no painel | Local | Suporte/abuso; rate-limit anti-spam |
| `!sugerir` | **Levar** | Free | T | `!sugerir texto` → fila no painel | Local | Produto; rate-limit |
| `!meusdados` | **Levar** | Free | T | `!meusdados` → uso, plano, memória; botões exportar/apagar no painel | Local | LGPD: só dados do próprio usuário |
| `!info` | **Levar** | Free | T | `!info` → versão, plano, privacidade, suporte | Local | Transparência |

### Figurinhas (5 — 4 levar, 1 repensar, 0 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!s` | **Levar** | Free | T | imagem/vídeo/gif enviado ou reply + `!s [1|2]` → sticker | CPU local | Core; limite tamanho/duração; pack/autor padrão do grupo |
| `!simg` | **Levar** | Free | T | reply sticker estático + `!simg` → imagem | CPU local | Simples |
| `!emojimix` | **Levar** | Free | T | `!emojimix 😀+💩` → sticker | API/cache | Cache de combinações; fonte externa pode falhar |
| `!ssf` | Repensar | Pro | T | reply imagem + `!ssf` → sticker sem fundo | CPU/API | Fundir em `!s semfundo`; remover fundo pesa |
| `!snome` | **Levar** | Free | T | reply sticker + `!snome pack, autor` → sticker renomeado | Local | Validar tamanho do texto |

### Utilidades (21 — 14 levar, 6 repensar, 1 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!encurtar` | Repensar | Pro | T | `!encurtar url` → link curto próprio | Infra | Spam/phishing: domínio próprio, blocklist, expiração, auditoria |
| `!upimg` | Repensar | Pro | T | imagem + `!upimg` → link temporário | Storage | Privacidade/abuso: TTL curto, link não-listado, apagar pelo painel |
| `!filmes` | **Levar** | Free | T | `!filmes [busca]` → tendências/detalhe | API/cache | Cache diário; atribuição da fonte |
| `!series` | **Levar** | Free | T | `!series [busca]` → tendências/detalhe | API/cache | Mesmo plugin de filmes, dois nomes |
| `!chat` | **Levar** | Free/Pro | T | menção, reply ao bot ou `!chat texto` (+imagem) → resposta na persona | IA free/paga | Coração do produto; cota por grupo, busca web só se fato atual |
| `!personalidade` | **Levar** | Free/Pro | A no grupo; T no PV | `!personalidade texto|ver|padrão` → persona do chat | Local+IA no uso | Catálogo + custom no Pro; limites de segurança invariáveis |
| `!oquetemaqui` | **Levar** | Free/Pro | T | imagem + `!oquetemaqui [pergunta]` → descrição | IA visão | Não identificar pessoa; cota de visão |
| `!tabela` | Excluir | — | — | tabela de letras p/ nick | Local | Sem valor de produto; fora |
| `!rbg` | Repensar | Pro | T | imagem + `!rbg` → PNG transparente | CPU/API | Mesmo motor do `!ssf`; fila lenta ou API/BYOK |
| `!ouvir` | **Levar** | Free/Pro | T | reply áudio + `!ouvir` → transcrição | IA free/paga | Limite de duração; privacidade do áudio |
| `!audio` | **Levar** | Free | T | reply áudio + `!audio grave|agudo|estourar|volume|x2|reverso` → áudio | CPU local | ffmpeg; limite duração |
| `!traduz` | **Levar** | Free | T | `!traduz pt|en|... texto` ou reply → tradução | API/IA | Cache; provedor não-oficial pode quebrar |
| `!voz` | **Levar** | Free/Pro | T | `!voz [idioma] texto` ou reply → nota de voz | TTS free/pago | Free Edge/Piper; Pro/BYOK voz premium; limite caracteres |
| `!letra` | Repensar | Pro | T | `!letra música` → trecho + link | API | Copyright: não entregar letra completa por padrão |
| `!rastreio` | Repensar | Free | T | `!rastreio código` → status Correios | API/scraper | Instável; cache e erro honesto; plugin opcional |
| `!calc` | **Levar** | Free | T | `!calc expressão|conversão` → resultado | Local | Parser seguro, nunca eval |
| `!pesquisa` | **Levar** | Free/Pro | T | `!pesquisa tema` → resposta com fontes | Busca/IA | Cota de busca; citar fontes; cache |
| `!moeda` | **Levar** | Free | T | `!moeda real|dolar|euro valor` → conversões | API/cache | Cache horário; mostrar data da cotação |
| `!clima` | **Levar** | Free | T | `!clima cidade` → atual + próximos dias | API/cache | Licença comercial da fonte ao vender; cache |
| `!ddd` | **Levar** | Free | T | `!ddd 21` ou reply → estado/região | Local | Tabela local; não expor número de ninguém |
| `!qualmusica` | Repensar | Pro | T | áudio/vídeo + `!qualmusica` → música/artista | API | ACRCloud custa; cota baixa |

### IA / Geração (17 — 10 levar, 6 repensar, 1 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!comofaz` | Excluir | — | — | tutorial aleatório WikiHow | API | Aleatório sem demanda; chat já responde 'como faz X' |
| `!playlist` | **Levar** | Free/Pro | T | `!playlist vibe` → lista curada | IA | Template de prompt sobre o chat; não é motor novo |
| `!explica` | **Levar** | Free/Pro | T | `!explica tema` ou reply → explicação | IA | Template de prompt |
| `!spoiler` | **Levar** | Free/Pro | T | `!spoiler obra` → enredo completo | IA/busca | Avisar spoiler; fato atual via busca |
| `!argumentos` | Repensar | Free/Pro | T | `!argumentos tema` → pró/contra/veredito | IA | Fundir com proscons/comparar num template `debate` |
| `!proscons` | Repensar | Free/Pro | T | `!proscons item` → prós/contras | IA | Idem: um motor, três nomes/aliases |
| `!comparar` | Repensar | Free/Pro | T | `!comparar A vs B` → tabela + recomendação | IA | Idem |
| `!cotacao` | **Levar** | Free | T | `!cotacao PETR4|BTC|AAPL` → preço | API/cache | Atraso declarado; não é recomendação de investimento |
| `!simulado` | **Levar** | Free/Pro | T | `!simulado tema` → 10 questões + gabarito | IA | Template de prompt |
| `!roteiro` | **Levar** | Pro | T | `!roteiro tema` → roteiro de vídeo | IA | Template; valor criador, Pro |
| `!resuma` | **Levar** | Free/Pro | T | reply texto ou `!resuma texto` → bullets | IA | Limite de tamanho de entrada |
| `!upscale` | Repensar | Pro/BYOK | T | imagem + `!upscale` → imagem ampliada | API/CPU | Caro/lento; fila Pro ou chave do usuário |
| `!criarimg` | **Levar** | Free/Pro | T | `!criarimg prompt` → imagem (alias `!criarimagem`) | IA imagem | Free cota dura; filtro de conteúdo; fila |
| `!musica` | Repensar | BYOK | D | `!musica prompt` → música gerada | IA paga | Só com chave do usuário; fora do Free/Pro hospedado |
| `!resumodogrupo` | **Levar** | Pro | T | `!resumodogrupo` → nota de voz 3–5 min do que rolou | IA+TTS | Diferencial; anti-repetição; cota 1/dia grupo Free degradado texto |
| `!resumoportema` | **Levar** | Free/Pro | T | `!resumoportema` → resumo texto por temas (~1000 msgs) | IA | Mesmo motor do resumo, saída texto |
| `!personalidaderesumo` | Repensar | Pro | A | `!personalidaderesumo texto|ver|reset` (alias `!resumopersona`) | Local | Fundir em `!personalidade resumo ...`; um conceito só |

### Downloads (7 — 0 levar, 3 repensar, 4 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!play` | Repensar | Pro/self-host | T | `!play música` → áudio | CPU/banda | Copyright/ToS/ban: fora do Free hospedado; limite duração/tamanho |
| `!yt` | Repensar | Pro/self-host | T | `!yt termo|link` → vídeo | CPU/banda | Idem; teto de resolução/duração |
| `!fb` | Excluir | — | — | download Facebook por link | CPU/banda | Fora do produto hospedado; só plugin self-host de terceiro |
| `!ig` | Excluir | — | — | download Instagram por link | CPU/banda | Idem; cookies pessoais proibidos no hospedado |
| `!tw` | Excluir | — | — | download Twitter/X por link | CPU/banda | Idem |
| `!tk` | Excluir | — | — | download TikTok por link | CPU/banda | Idem |
| `!img` | Repensar | Free | T | `!img tema` → imagem da web | Busca | Direito de imagem + filtro seguro; cache; talvez fundir em pesquisa |

### Grupo (43 — 26 levar, 13 repensar, 4 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!statusgrupo` | Repensar | Pro | A | reply texto/imagem + `!statusgrupo` → status do grupo | Local | Recurso não-oficial frágil; atrás de flag, pode quebrar |
| `!painel` | **Levar** | Free | A | `!painel [toggle on|off]` → configs do grupo | Local | Espelho enxuto do painel web; sem dump gigante |
| `!status` | Repensar | Free | A | alias de `!painel` | Local | Alias no manifesto |
| `!fotogrupo` | **Levar** | Free | A | imagem + `!fotogrupo` → foto do grupo | Local | Bot precisa ser admin; confirmar antes |
| `!regras` | **Levar** | Free | T | `!regras` → descrição/regras | Local | Texto configurável no painel |
| `!addlista` | **Levar** | Free | A | reply/menção/número + `!addlista` → lista negra + ban | Local | Auditoria; não banir admin/dono/bot |
| `!remlista` | **Levar** | Free | A | `!remlista número` → sai da lista negra | Local | Auditoria |
| `!listanegra` | **Levar** | Free | A | `!listanegra` → lista | Local | Não expor números a membros comuns |
| `!add` | Repensar | Pro | A | `!add número[,número]` → adiciona ao grupo | Local | Consentimento/spam/ban: limite, só admin, log |
| `!ban` | **Levar** | Free | A | menção/reply + `!ban` → remove | Local | Confirmação se alvo for admin; nunca dono/bot |
| `!voteban` | **Levar** | Free | M | `!voteban @membro` abre; votos em 2 min; 3–5 votos | Local | Não votar admin/bot; cooldown por alvo |
| `!votar` | Repensar | Free | M | `!votar` → voto na voteban aberta | Local | Subcomando do voteban, não comando solto |
| `!promover` | **Levar** | Free | A | menção/reply + `!promover` → admin | Local | Bot admin; log |
| `!rebaixar` | **Levar** | Free | A | menção/reply + `!rebaixar` → membro | Local | Nunca o dono do grupo |
| `!mt` | **Levar** | Free | A | `!mt [msg]` → marca todos | Local | Cooldown forte; abuso = denúncia/ban |
| `!mm` | Repensar | Free | A | marca só membros | Local | Modo do `!mt membros`, não comando novo |
| `!mta` | Repensar | Free | A | marca todos anonimamente | Local | Modo do `!mt anonimo` |
| `!rt` | Repensar | Free | A | marca todos (reply usa texto citado) | Local | Alias/modo do `!mt` |
| `!adms` | **Levar** | Free | T | `!adms [msg]` ou reply → marca admins | Local | Cooldown; útil p/ chamar moderação |
| `!enquete` | **Levar** | Free | T | `!enquete tema,op1,op2` → enquete nativa | Local | Validar 2–12 opções |
| `!dono` | Repensar | Free | T | mostra/marca dono do grupo | Local | Info dentro de `!painel`/`!regras`; comando solto é ruído |
| `!mutar` | **Levar** | Free | A | `!mutar` → liga/desliga comandos de membros | Local | Admins continuam; estado visível no painel |
| `!shh` | **Levar** | Free | A | `!shh @membro [min|off]` → apaga msgs do alvo no período | Local | Bot admin; prazo máximo; log; nunca dono |
| `!link` | **Levar** | Free | A | `!link` → convite do grupo | Local | Só admin: link vazado = spam |
| `!rlink` | **Levar** | Free | A | `!rlink` → redefine convite | Local | Confirmar; log |
| `!restrito` | **Levar** | Free | A | `!restrito` → só admins falam / abre | Local | Estado no painel |
| `!alink` | **Levar** | Free | A | `!alink` → anti-link on/off (apaga link de membro) | Local | Allowlist de domínios no painel |
| `!autosticker` | **Levar** | Free | A | `!autosticker` → mídia vira sticker automático | CPU | Só mídia do grupo; limite por usuário |
| `!ofensa` | Repensar | Free | A | `!ofensa on|off` → rebate xingamento | IA/template | Padrão DESLIGADO no Bootron vendido; persona grossa já cobre; risco assédio |
| `!automsg` | Repensar | Pro | A | `!automsg on|off` → bot comenta sozinho | IA | Padrão DESLIGADO; intervalo longo, sem madrugada, conta na cota |
| `!bv` | **Levar** | Free | A | `!bv [mensagem]` → boas-vindas on/off + texto | Local | Template com {nome}; anti-flood de entrada |
| `!aflood` | **Levar** | Free | A | `!aflood [máx] [seg]` → anti-flood | Local | Ação configurável: apagar/avisar/shh |
| `!apg` | **Levar** | Free | A | reply + `!apg` → apaga a mensagem | Local | Bot admin; log de quem apagou |
| `!bantodos` | Excluir | — | — | bane todos os membros | Local | Destrutivo sem volta; fora do produto |
| `!topativos` | **Levar** | Free | T | `!topativos [n]` → ranking de mensagens | Local | Depende do contador; privacidade: só ranking, sem conteúdo |
| `!contador` | Repensar | Free | A | liga/desliga contagem | Local | Toggle no `!painel`, não comando solto |
| `!atividade` | **Levar** | Free | T | `!atividade @membro`/reply → nº mensagens | Local | Só contagem agregada |
| `!imarcar` | Repensar | Free | A | marca quem tem < N mensagens | Local | Vergonha pública: virar relatório privado ao admin no painel |
| `!alterarcont` | Excluir | — | — | altera contagem de um membro | Local | Fraude de métrica; fora (correção só via suporte auditado) |
| `!ibanir` | Excluir | — | — | bane todos com < N mensagens | Local | Ban em massa por inatividade; fora |
| `!bcmd` | **Levar** | Free | A | `!bcmd !s categoria...` → bloqueia comandos no grupo | Local | Nunca bloquear painel/moderação essencial |
| `!dcmd` | Repensar | Free | A | desbloqueia comandos | Local | Fundir: `!bcmd` lista, `!bcmd off !s` desbloqueia |
| `!revelar` | Excluir | — | — | reenvia visualização única como mídia normal | Local | Quebra consentimento de quem enviou; fora do produto vendido |

### Diversão (15 — 13 levar, 1 repensar, 1 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!mascote` | Repensar | Free | T | `!mascote` → imagem do mascote | Local | Trocar 'WhatsApp Jr' por mascote Bootron; asset próprio |
| `!detector` | **Levar** | Free | T | reply + `!detector` → 'máquina da verdade' aleatória | Local | Template; deixar claro que é brincadeira |
| `!roletarussa` | Excluir | — | — | bane membro aleatório | Local | Ban aleatório destrói confiança; fora |
| `!casal` | **Levar** | Free | T | `!casal` → sorteia 2 membros | Local | Opt-out no painel p/ quem não quer ser sorteado |
| `!caracoroa` | **Levar** | Free | T | `!caracoroa cara|coroa` → moeda | Local | — |
| `!ppt` | **Levar** | Free | T | `!ppt pedra|papel|tesoura` → joga contra o bot | Local | — |
| `!top` | **Levar** | Free | T | `!top 5 tema` → ranking aleatório de membros | Local | Opt-out; temas ofensivos filtrados |
| `!sortear` | **Levar** | Free | T | `!sortear` → membro aleatório | Local | Opt-out |
| `!par` | **Levar** | Free | T | `!par @a @b` → compatibilidade % | Local | Fórmula determinística por par/dia |
| `!chance` | **Levar** | Free | T | `!chance de X` → % aleatória | Local | Template |
| `!trisal` | **Levar** | Free | T | `!trisal` → sorteia 3 membros | Local | Opt-out |
| `!crime` | **Levar** | Free/Pro | T | `!crime [@membro]` → crime cômico inventado | IA/template | Template no Free, IA na cota; sem acusação real |
| `!tribunal` | **Levar** | Free/Pro | T | `!tribunal [@membro]` → julgamento humorístico | IA/template | Idem |
| `!cancelado` | **Levar** | Free/Pro | T | `!cancelado [@membro]` → texto + voz | IA+TTS | Voz premium só Pro/BYOK |
| `!horoscopo` | **Levar** | Free/Pro | T | `!horoscopo [@membro|signo]` → horóscopo engraçado | IA/template | Deixar claro entretenimento |

### Admin (dono) → painel (42 — 4 levar, 28 repensar, 10 excluir)

| Comando | Veredito | Plano | Quem | Como usa (entrada → saída) | Custo | Motivo / risco |
|---|---|---|---|---|---|---|
| `!sair` | Repensar | Painel | D | bot sai do grupo atual/selecionado | Local | Ação no painel com confirmação; comando só emergência do operador |
| `!pvliberado` | Repensar | Painel | D | liga/desliga comandos no privado | Local | Config da conta no painel |
| `!bcmdglobal` | Repensar | Painel | O | bloqueia comando em todos os grupos | Local | Kill-switch do operador no painel admin |
| `!dcmdglobal` | Repensar | Painel | O | desbloqueia global | Local | Idem |
| `!sairgrupos` | Excluir | — | — | sai de todos os grupos | Local | Destrutivo; fora — painel faz um a um com confirmação |
| `!painelbot` | Repensar | Painel | O/D | dump global + grupos + cotas | Local | É o painel web; sem dump em chat |
| `!infobot` | Repensar | Painel | O/D | alias de painelbot | Local | Alias |
| `!entrargrupo` | Repensar | Painel | D | entra por link de convite | Local | Onboarding é QR no painel; link manual é exceção auditada |
| `!bcgrupos` | Excluir | — | — | mensagem p/ todos os grupos | Local | Broadcast = spam/ban; fora. Aviso de manutenção vai pelo painel/e-mail |
| `!aviso` | Repensar | Painel | O | aviso geral aos grupos | Local | Só manutenção/incidente, com limite e log; não marketing |
| `!fotobot` | Repensar | Painel | D | troca foto do bot | Local | Upload no painel |
| `!nomebot` | Repensar | Painel | D | troca nome do bot | Local | Painel; menus leem da config |
| `!nomesticker` | Repensar | Painel | D | nome do pack padrão | Local | Config por conta/grupo no painel |
| `!nomeadm` | Repensar | Painel | D | nome do administrador nos menus | Local | Painel |
| `!prefixo` | **Levar** | Free | D/A | `!prefixo .` → troca prefixo do chat/conta | Local | Manter comando + painel; validar 1 caractere da lista |
| `!autostickerpv` | Repensar | Painel | D | autosticker no privado | Local | Config no painel |
| `!autorevelar` | Excluir | — | — | revela visualização única automaticamente no PV | Local | Privacidade; fora, igual ao revelar |
| `!listablock` | Repensar | Painel | O/D | lista usuários bloqueados | Local | Painel, sem expor números em grupo |
| `!bloquear` | **Levar** | Free | O/D | menção/número/reply + `!bloquear` → bot ignora usuário | Local | Manter comando de emergência + painel; log |
| `!usuarios` | Repensar | Painel | O | lista usuários por tipo | Local | Painel com busca/paginação |
| `!novotipo` | Excluir | — | — | cria tipo de usuário com limite diário | Local | Tipos viram planos Free/Pro/Comunidade fixos no código |
| `!deltipo` | Excluir | — | — | deleta tipo | Local | Idem |
| `!tipotitulo` | Excluir | — | — | renomeia título do tipo | Local | Idem |
| `!limpartipo` | Excluir | — | — | reseta usuários do tipo | Local | Idem |
| `!limitediario` | Repensar | Painel | O/D | liga/desliga limite diário | Local | Limite é do plano; config no painel |
| `!taxacomandos` | Repensar | Painel | O/D | rate-limit comandos/min + castigo | Local | Padrão do sistema; ajuste fino no painel admin |
| `!desbloquear` | **Levar** | Free | O/D | menção/número/reply + `!desbloquear` | Local | Par do bloquear |
| `!estado` | Repensar | Painel | O | online|offline|manutenção (aliases online/offline/manutencao) | Local | Status no painel; manutenção avisa grupos 1x |
| `!admin` | Repensar | Painel | O/D | menu de administração | Local | Menu gerado do manifesto; admin de verdade é web |
| `!tipocomandos` | Excluir | — | — | limite diário por tipo | Local | Limite definido no plano, não editável por chat |
| `!usuariotipo` | Repensar | Painel | O | muda tipo/plano de um usuário | Local | Vira 'mudar plano' no painel com auditoria financeira |
| `!grupos` | Repensar | Painel | D | lista grupos do bot | Local | Painel |
| `!linkgrupo` | Repensar | Painel | D | link de um grupo da lista | Local | Painel; link é segredo |
| `!tipos` | Excluir | — | — | lista tipos e limites | Local | Planos são fixos e públicos na página de preços |
| `!rtodos` | Repensar | Painel | O | reseta uso diário de todos | Local | Suporte no painel, auditado |
| `!r` | Repensar | Painel | O | reseta uso diário de um usuário | Local | Suporte no painel |
| `!verdados` | Repensar | Painel | O | dados de um usuário | Local | Painel com minimização LGPD; nunca em grupo |
| `!desligar` | Excluir | — | — | desliga o bot por comando | Local | Infra se desliga na infra; comando em chat é risco |
| `!ping` | **Levar** | Free | O/D | `!ping` → latência, fila, versão, uptime | Local | Diagnóstico rápido; sem dados sensíveis |
| `!limpar` | Repensar | Painel | O | limpeza cache/temp/histórico | Local | Job automático + botão no painel; wipe com confirmação dupla |
| `!sugestoes` | Repensar | Painel | O | lista/limpa sugestões | Local | Fila no painel |
| `!cotasia` | Repensar | Painel | O/D | cotas/saldo das IAs | Local | Painel admin/usuário BYOK; nunca expor chave |

## 9. Os cortes, em resumo

**Excluir (21) — não entra no Bootron vendido:**
`tabela` e `comofaz` (sem valor), downloads `fb/ig/tw/tk` no hospedado
(copyright/ToS/cookies), `bantodos`, `ibanir`, `roletarussa`,
`sairgrupos` (destrutivos), `alterarcont` (fraude de métrica),
`revelar` e `autorevelar` (quebra consentimento da visualização única),
`bcgrupos` (broadcast = spam/ban), `desligar` por chat, e a família
de tipos de usuário `novotipo/deltipo/tipotitulo/limpartipo/
tipocomandos/tipos` — substituída por planos fixos Free/Pro/Comunidade
definidos no código e cobrados de verdade.

**Repensar (59) — capacidade fica, forma muda:**
aliases e subcomandos (`comandos`, `status`, `votar`, `mm/mta/rt`,
`dcmd`, `contador`, `dono`, `personalidaderesumo`, `argumentos/
proscons/comparar`, `ssf`); admin do dono virando painel web (28
comandos: dump, listas, config, cotas, suporte); nasce desligado e
opt-in (`ofensa`, `automsg`); só Pro/BYOK/self-host (`musica`,
`upscale`, `rbg`, `qualmusica`, `play`, `yt`, `encurtar`, `upimg`,
`letra` só trecho); frágil atrás de flag (`statusgrupo`, `rastreio`,
`img`, `add`, `mascote` novo, `imarcar` vira relatório privado).

**Levar (76)** é o produto: info, figurinhas (+ `!ssom` novo), chat/
persona, templates de IA, resumo do grupo, utilidades com cache,
moderação completa, diversão determinística e os poucos comandos de
operador que precisam existir no chat (`prefixo`, `bloquear`,
`desbloquear`, `ping`).

## 10. Decisões pendentes (não travam a estrutura)

1. Números: preço Free/Pro/Comunidade, adicional por grupo, cotas
   diárias de IA/imagem/busca e limites por comando.
2. `play/yt` no Pro hospedado ou só self-host? (recomendado: self-host
   no lançamento, rever com demanda e risco medido)
3. `ofensa`/`automsg` entram no MVP desligados ou ficam para depois?
4. Formato final do sticker com som validado no beta de 3 pessoas.
5. Provedores da cascade IA free-first e ordem de fallback.

