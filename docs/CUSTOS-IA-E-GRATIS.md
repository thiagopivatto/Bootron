# Bootron — Custos: grátis local, IA gratuita, IA paga e infraestrutura

> Comparativo a partir do **Ultron atual público** (`thiagopivatto/Ultron`, v1.1.11,
> 156 comandos documentados em `docs/COMANDOS.md` e chaves em `docs/CHAVESAPI.md`),
> verificado em 29/12/2026. Preços/limites de terceiros mudam sem aviso: os números
> abaixo são referência de dezembro/2026 e devem ser reconfirmados no console de
> cada provedor antes de fechar preço de plano.
>
> Decisões do Thiago já incorporadas: Bootron é hobby vendido informalmente,
> persona padrão grossa e customizável por usuário/grupo, WhatsApp somente no MVP,
> Thiago hospeda e o cliente escaneia QR, freemium com limite de funções/comandos,
> cobrança recorrente Pix/cartão com adicional por grupo e checagem/avisos pelo bot,
> painel admin total + painel do usuário, memória por usuário e por grupo, mensagens
> retidas por 1 semana, IA free-first com opção de chaves próprias do usuário,
> limite de uso definido pelo usuário, moderação opcional/configurável, beta com
> 3 pessoas, repo público `bootron`, licença MIT, escala alvo de 100 mil usuários e
> 200 comandos simultâneos.

## 1. Resposta curta

**Dá para fazer sozinho, de graça e local/open source, a maior parte do esqueleto
do Bootron**: conexão WhatsApp via Baileys, comandos, menus, permissões, moderação
por regra, enquetes, sorteios/jogos determinísticos, stickers com ffmpeg/sharp,
efeitos de áudio, cálculo/conversões, painel web, cobrança/limites/avisos,
memória estruturada, retenção de 1 semana, filas, cache, backup e observabilidade.

**Não dá para fazer de graça, com qualidade e em escala, o “cérebro”**: conversa
natural com persona, resumo inteligente, memória semântica boa, visão, transcrição
rápida/precisa, voz premium, imagem/música geradas e busca web atual. Isso depende
de **IA gratuita com limite** (Gemini free, OpenRouter `:free`, Pollinations classic,
AI Horde, Cloudflare Workers AI, Edge TTS, Deepgram com crédito inicial) ou de
**IA paga/chave do usuário** quando o limite acaba, quando precisa de qualidade/
latência, ou quando o uso é comercial em volume.

**Infraestrutura nunca é zero para quem hospeda**: VPS, Postgres, Redis, storage,
backup, domínio, monitoramento e taxas de pagamento. Self-host transfere esse custo
para o usuário; venda informal coloca esse custo no Thiago e precisa estar no preço.

Regra prática para o Bootron:

| Camada | Custo marginal | Onde entra |
|---|---:|---|
| Código local/open source | R$ 0 por comando | Free e Pro |
| API gratuita com cota | R$ 0 até acabar a cota | Free, com limite duro |
| IA paga barata | centavos por uso | Pro, com orçamento por grupo |
| Chave do usuário (BYOK) | R$ 0 para o Thiago | Pro/Comunidade, usuário paga o provedor |
| Infra hospedada | fixo mensal + uso | Embutido no plano pago |
| Pagamento | taxa por transação | Embutido no preço |

## 2. O que o Ultron usa hoje

Cascade atual documentada no Ultron:

- Texto geral: **Gemini → OpenRouter free → RapidAPI → OpenRouter pago → Pollinations**.
- Chat: **OpenRouter `:free` → OpenRouter pago barato → Pollinations → Gemini**,
  com busca web Tavily/Brave/DuckDuckGo/Wikipedia em corrida.
- Imagem: **Pollinations → Hugging Face Flux → DeepAI → AI Horde → Gemini → Rapid Flux**.
- Voz: **Edge TTS grátis para todos**; **ElevenLabs só para o dono**.
- Transcrição: **Deepgram** (`dg_secret_key`).
- Música gerada: **ElevenLabs, só dono**.
- Reconhecer música: **ACRCloud**.
- Downloads: **yt-dlp** local, cookies opcionais, Cobalt opcional.
- Tradução: biblioteca Google Translate não-oficial.
- Utilidades externas: filmes/séries, letra, rastreio, moeda, clima, cotação,
  encurtador, upload de imagem, emojimix, remover fundo/upscale via APIs/scrapers
  do vendor `lbot-api-comandos`.

Leitura de custo: o Ultron já é **free-first de verdade**, mas depende de muitas
cotas gratuitas, APIs instáveis e do vendor de comandos. Para o Bootron, o certo é
manter a cascade e **reduzir dependência**: cada capacidade precisa declarar, no
manifesto do plugin, se é local, free-limitado, pago ou BYOK, qual o custo estimado,
qual o risco legal/abuso e em qual plano entra.

## 3. Matriz por categoria

Legenda: **Zero** = local/open source sem API paga. **Free-limite** = gratuito até
cota/rate-limit/fila. **Pago/BYOK** = precisa crédito, plano ou chave do usuário
para qualidade, volume ou uso comercial. **Infra/API** = custo externo fora de IA.

### 3.1 Chat, persona e automsg

Comandos/capacidades do Ultron: `!chat`, menção/reply, `!personalidade`,
`!automsg`, `!ofensa`, comandos de texto IA (`!explica`, `!spoiler`, `!argumentos`,
`!proscons`, `!comparar`, `!simulado`, `!roteiro`, `!resuma`, `!playlist`,
`!comofaz`, diversão gerada como `!crime`, `!tribunal`, `!horoscopo`).

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Persona em `.md`, prompt, regras de segurança, roteamento | Zero | Só código/config | Free e Pro |
| Respostas determinísticas, templates, comandos sem IA | Zero | Sem inteligência | Free |
| Gemini free (modelos Flash/Flash-Lite selecionados) | Free-limite | Cota por projeto, RPM/TPM/RPD; no free, conteúdo pode ser usado para melhorar produtos | Free com teto; não prometer privacidade total |
| OpenRouter `:free` | Free-limite | 20 req/min; 50 req/dia, ou 1.000/dia após comprar US$ 10 em créditos uma vez | Free/backup |
| Pollinations classic texto | Free-limite | 1 por vez, intervalo de 45s/IP, até 100 respostas/dia | Último fallback |
| Modelo local pequeno (Ollama/llama.cpp) | Zero de API, custo de CPU/GPU | Qualidade/latência ruins em VPS barata; inviável para 100k sem GPU | Self-host opcional, não base do hospedado |
| OpenRouter pago/Gemini pago/modelo barato | Pago | Centavos por conversa se contexto curto; custo explode com histórico longo | Pro com orçamento por grupo |
| Chave do usuário | BYOK | Usuário paga e assume cota/termos | Pro/Comunidade |

**Veredito:** persona é grátis; conversa boa não é. Free deve ter mensagens de IA
limitadas por dia/grupo. Pro paga modelo barato ou usa BYOK. Automsg/ofensa devem
ser configuráveis e contar no orçamento, porque geram custo sem comando explícito.

### 3.2 Memória por usuário/grupo e resumo

Capacidades: memória de usuário/chat, histórico de grupo por ~7 dias,
`!resumodogrupo` em áudio de 3–5 min, `!resumoportema` de ~1.000 mensagens,
anti-repetição do resumo, `!meusdados`.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Guardar mensagens 1 semana, fatos estruturados, apelidos, combinados | Zero de API; custo de banco/storage | LGPD, consentimento, exclusão | Free e Pro |
| Busca textual simples na memória | Zero | Pouco inteligente | Free |
| Embeddings locais pequenos | Zero de API, custo CPU | Qualidade variável | Self-host/Pro se houver CPU |
| Embeddings via API free/paga | Free-limite/pago | Cota e privacidade | Pro/BYOK |
| Resumo extrativo local (frequência, links, menções) | Zero | Resumo feio, sem narrativa | Free degradado |
| Resumo com LLM free | Free-limite | Contexto grande consome cota rápido | Free 1x/dia por grupo, se couber |
| Resumo com LLM pago barato | Pago | É um dos usos mais caros por chamada | Pro |
| Resumo em áudio | LLM + TTS | Soma custo de texto e voz | Pro; Free só texto curto |

**Veredito:** memória estruturada é barata e deve ser diferencial. Resumo narrativo
é IA paga disfarçada de comando. No Free, limite forte. No Pro, orçamento por grupo
e cache por período. Mensagens por 1 semana ajudam custo e LGPD; memória longa deve
ser fato resumido, não transcrição eterna.

### 3.3 Moderação, grupo e administração

Comandos: `!painel`, `!status`, anti-link, anti-flood, boas-vindas, regras,
lista negra, `!add`, `!ban`, `!voteban`, promover/rebaixar, marcar todos/admins,
enquete, mutar, `!shh`, link/rlink, restrito, contador/top ativos/atividade,
bloquear/desbloquear comandos, revelar visualização única, foto/nome do grupo,
status do grupo, admin do dono, tipos de usuário, limite diário, taxa de comandos,
bloqueios globais, sair/entrar grupo, broadcast para grupos, ping/limpar/cotas.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Regras determinísticas, permissões, contador, enquete, toggles | Zero | Precisa bot admin para algumas ações | Free e Pro |
| Anti-link/anti-flood por regex/janela | Zero | Falso positivo configurável | Free e Pro |
| Moderação semântica por IA | Free-limite/pago | Custo por mensagem se analisar tudo | Pro opcional, só em gatilhos |
| Broadcast para muitos grupos | Zero de API | Alto risco de spam/ban | Admin, com limite e auditoria |
| Revelar visualização única | Zero | Privacidade/consentimento; pode quebrar confiança | Desligado por padrão; talvez fora do produto vendido |
| Banir todos, roleta russa, marcar todos | Zero | Abuso, denúncia, ban | Configurável, admin, log; alguns fora do Free |

**Veredito:** moderação essencial é o melhor custo-benefício do Bootron: zero de IA,
valor diário, entra no Free. IA moderadora só como extra pago e nunca lendo tudo
sem necessidade.

### 3.4 Stickers, imagem e edição

Comandos: `!s`, `!simg`, `!emojimix`, `!ssf`, `!snome`, autosticker, `!rbg`,
`!upscale`, `!criarimg`, `!img`, `!oquetemaqui`, foto do grupo/bot.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Sticker imagem/vídeo/gif com ffmpeg/sharp | Zero | CPU/banda; vídeo longo pesa | Free com limite de tamanho/duração |
| Sticker para imagem, renomear pack/autor | Zero | Metadados | Free |
| Emojimix via assets/API pública | Free-limite | Depende de fonte externa | Free com cache |
| Remover fundo local com `rembg`/modelo aberto | Zero de API, custo CPU | Lento em VPS fraca; qualidade variável | Pro ou fila lenta |
| Remover fundo/upscale via API | Free-limite/pago | RapidAPI/DeepAI/etc.; cota e termos | Pro/BYOK |
| Gerar imagem Pollinations classic | Free-limite | 1 imagem/45s/IP, até 768×768, logo, sem garantia | Free bem limitado |
| AI Horde | Free-limite | Fila crowdsourced, anônimo por último, pode demorar/expirar; licença por modelo | Fallback Free |
| Cloudflare Workers AI imagem | Free-limite | 10.000 neurons/dia; FLUX schnell ~170 imagens 1024²/dia na conta | Bom free-limitado se usar Cloudflare |
| Hugging Face Inference | Pago na prática | Conta free sem crédito mensal de inferência em dez/2026 | Não contar como grátis |
| Gemini imagem/Nano Banana, Rapid Flux, DeepAI | Pago/BYOK | Qualidade e velocidade | Pro/BYOK |
| Descrever imagem/visão | Free-limite/pago | Gemini free com cota; privacidade da imagem | Free limitado, Pro/BYOK |

**Veredito:** sticker é Free. Imagem gerada é vitrine, mas não pode ser ilimitada no
Free. Visão entra com cota. Remover fundo/upscale: local se houver CPU, senão Pro.

### 3.5 TTS, transcrição, áudio e música

Comandos: `!voz`, resumo em áudio, `!cancelado` em áudio, `!ouvir`, `!audio`
efeitos, `!qualmusica`, `!musica`, `!letra`, `!play`.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Efeitos de áudio com ffmpeg | Zero | CPU | Free |
| Edge TTS | Free-limite/não-oficial | Serviço da Microsoft sem contrato; pode quebrar/limitar | Free padrão, com fallback |
| Piper TTS local | Zero de API | Voz menos natural; CPU | Self-host/fallback |
| ElevenLabs TTS | Pago | Free 10k créditos/mês; API a partir de US$ 0,04/1k caracteres nos modelos rápidos e US$ 0,08/1k nos melhores | Pro/BYOK; no Ultron, só dono |
| Transcrição local whisper.cpp/faster-whisper | Zero de API, custo CPU/GPU | Lento em VPS barata; modelo pequeno erra mais | Self-host ou fila Pro |
| Gemini Transcribe free | Free-limite | Referência dez/2026: 30 RPM, 100k TPM, 300 req/dia no free | Free limitado |
| Deepgram | Crédito inicial + pago | US$ 200 de crédito inicial; Nova-3 pré-gravado ~US$ 0,0043/min promocional | Pro barato |
| ElevenLabs Scribe | Pago | ~US$ 0,20/hora batch | Pro/BYOK |
| Reconhecer música ACRCloud | Free-limite/pago | Conta/cota; base de músicas é o produto | Free limitado ou Pro |
| Letra de música | API/scraper | Copyright da letra | Cuidado; talvez trecho/link |
| Gerar música ElevenLabs | Pago | Crédito caro, só dono no Ultron | Pro/BYOK ou fora do MVP |
| Baixar áudio YouTube com yt-dlp | Zero de API | Copyright, banda, bloqueio, cookies | Ver downloads |

**Veredito:** voz padrão grátis com Edge/Piper. Voz premium e música gerada são Pro/
BYOK. Transcrição pode ser free-limitada, mas em escala vira custo de CPU ou API.

### 3.6 Downloads e busca de mídia

Comandos: `!play`, `!yt`, `!fb`, `!ig`, `!tw`, `!tk`, `!img`.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| yt-dlp local | Zero de licença | Copyright, ToS das plataformas, banda/storage, IP bloqueado, cookies pessoais | Não vender como função principal; plugin opcional self-host |
| Cobalt self-host | Zero de licença, custo infra | Mesmo risco de conteúdo/ToS | Self-host |
| APIs Rapid/scrapers de download | Free-limite/pago | Instável, cota, termos | Evitar no core |
| Busca de imagem | Free-limite/pago | Direito de imagem, resultado inadequado | Free limitado com filtro |

**Veredito:** tecnicamente grátis, juridicamente caro. Para hobby/self-host, plugin
opcional com limites. Para venda informal hospedada pelo Thiago, downloads de
YouTube/Instagram/TikTok/Facebook/Twitter são o maior risco de copyright, abuso,
banda e ban. Recomendação: fora do Free hospedado; no máximo Pro com limite baixo,
sem cookies do Thiago, sem prometer disponibilidade, ou só self-host.

### 3.7 Busca web, clima, finanças e utilidades externas

Comandos: `!pesquisa`, chat com fatos atuais, `!clima`, `!moeda`, `!cotacao`,
`!filmes`, `!series`, `!rastreio`, `!encurtar`, `!upimg`, `!traduz`, `!ddd`,
`!calc`, `!tabela`, `!letra`.

| Capacidade | Zero/local | Free-limite | Pago/BYOK | Recomendação |
|---|---|---|---|---|
| Calculadora, conversões, DDD, tabela, datas | Sim | — | — | Free |
| Clima Open-Meteo | Self-host | Free só não-comercial: 600/min, 5k/h, 10k/dia, 300k/mês | Plano comercial se vender | Free hobby; Pro precisa licença/cache |
| Moeda/câmbio | Cache local | APIs públicas com limite | API financeira estável | Free com cache |
| Cotação ação/cripto | Cache | Yahoo/scraper instável | API de mercado | Free atrasado; Pro se tempo real |
| Busca web DuckDuckGo/Wikipedia | Scraping/API pública | Rate-limit, qualidade | — | Fallback Free |
| Tavily | — | 1.000 créditos/mês sem cartão; busca básica 1 crédito | US$ 0,008/crédito pay-as-you-go | Free limitado; Pro paga |
| Brave Search | — | US$ 5 de crédito/mês com cartão, ~1.000 buscas | US$ 5/1.000 requisições | Pro/BYOK |
| Perplexity/Rapid | — | Cota por API assinada | Pago | Evitar dependência |
| Filmes/séries | Cache | TMDB/outras APIs com chave e termos | — | Free com cache/atribuição |
| Rastreio Correios | Scraping | Instável/termos | API logística | Free limitado ou fora |
| Encurtar link | Próprio domínio | Serviço terceiro | Domínio/infra | Fazer próprio no painel |
| Upload imagem | Storage próprio | Host gratuito instável | S3/R2 | Storage com TTL, Pro se volume |
| Tradução | Modelo local pequeno | Google Translate não-oficial | API oficial de tradução | Free limitado; Pro/BYOK para qualidade |

**Veredito:** utilidade com cache é quase grátis. Busca web boa e atual é custo por
consulta. Chat só deve buscar quando a pergunta exige fato atual, como o Ultron já
faz, e cada busca deve contar no orçamento do grupo.

### 3.8 Jogos, diversão e sorteios

Comandos: mascote, detector, casal, cara/coroa, pedra-papel-tesoura, top, sortear,
par, chance, trisal, crime/tribunal/cancelado/horóscopo, voteban, enquete.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Aleatoriedade, ranking, votação, compatibilidade por fórmula | Zero | Abuso se marcar todos | Free |
| Texto engraçado por template | Zero | Repetitivo | Free |
| Texto engraçado por LLM | Free-limite/pago | Custo pequeno por uso, mas soma | Free limitado/Pro |
| Áudio do cancelamento | TTS free/pago | Voz premium custa | Free Edge, Pro ElevenLabs |

**Veredito:** diversão determinística é Free e ajuda retenção. Diversão com IA entra
na cota de IA, não em cota separada infinita.

### 3.9 Painel, planos, pagamento e operação

Capacidades novas do Bootron: painel admin, painel do usuário, QR code, configurar
persona/módulos, financeiro, testes, limites Free/Pro, adicional por grupo,
cobrança recorrente Pix/cartão, checagem e avisos pelo bot, BYOK, logs, backup.

| Opção | Custo | Limite/risco | Recomendação |
|---|---|---|---|
| Painel Next.js, auth, RBAC, QR, config, logs | Zero de licença | Hospedagem/domínio | Free e Pro |
| Postgres + Redis + filas | Open source | VPS/storage/backup | Infra do hospedado |
| Storage mídia S3/R2 | Pago por uso | Download/sticker/imagem geram volume | TTL curto, limite por plano |
| E-mail transacional | Free-limite/pago | Recuperação de senha/avisos | Começar mínimo |
| Monitoramento/logs | Self-host ou free-limite | Sentry/logs pagos em escala | Self-host/free no início |
| Asaas Pix/cartão recorrente | Taxa por transação | Referência dez/2026: Pix ~R$ 1,59–2,15 por cobrança recebida; cartão à vista R$ 0,49 + 2,99%; sem mensalidade | Embutir no preço; Pix manual no beta |
| Nota fiscal/impostos | Custo contábil/fiscal | Venda informal tem limite | Formalizar quando receita justificar |
| Número WhatsApp dedicado | Chip/plano e risco ban | Baileys não-oficial | Custo operacional por instância |
| Suporte | Tempo do Thiago | Vira emprego se não limitar | Painel self-service + horário |

**Veredito:** painel e billing são código próprio, mas operação hospedada custa.
Em ticket baixo, taxa fixa do Pix pesa: num plano de R$ 19,90, R$ 2,15 é ~10,8%
antes de infra/IA. Preço precisa considerar isso ou empurrar cartão/anual/Pix manual
no começo.

## 4. Classificação final dos 156 comandos por custo

Sem listar ruído comando a comando, a divisão prática é:

### Custo zero local/open source — pode ser Free

- Info/menu/ajuda/reportar/sugerir/meus dados básicos.
- Stickers imagem/vídeo curto, sticker→imagem, renomear pack, autosticker.
- Efeitos de áudio, calculadora, conversões, DDD, tabela, datas.
- Moderação por regra, painel do grupo, permissões, contador, enquete, voteban.
- Jogos/sorteios determinísticos e diversão por template.
- Admin do dono, tipos/limites/taxa de comandos, bloqueios, ping, limpeza.
- Persona configurável, memória estruturada, retenção/exclusão, cache.
- Painel web, QR, planos, limites, avisos, auditoria, backup.

Condição: “zero” significa zero de API. Ainda consome CPU, RAM, banda, storage e
tempo de suporte de quem hospeda.

### Grátis com limite — Free com teto duro

- Chat/persona/resumo curto via Gemini free/OpenRouter `:free`/Pollinations.
- Busca web via DuckDuckGo/Wikipedia/Tavily free/Brave crédito mensal.
- Imagem via Pollinations classic/AI Horde/Cloudflare Workers AI.
- Visão e transcrição via Gemini free, com cota.
- TTS Edge, tradução não-oficial, clima não-comercial, moeda/cotação com cache.
- Filmes/séries/letra/rastreio/emojimix via APIs públicas/scrapers com cache.
- Deepgram enquanto durar crédito inicial; ElevenLabs free só para teste/dono.

Condição: cota é compartilhada. Se o Thiago usa uma chave free para todos os
clientes, um grupo pode consumir a cota de todos. Free precisa de limite por grupo,
fila, degradação graciosa e mensagem clara quando acabar.

### Pago ou chave do usuário — Pro/Comunidade/BYOK

- Chat/resumo com qualidade, contexto longo, automsg frequente, memória semântica.
- Busca web frequente/atual via Tavily/Brave/Perplexity pagos.
- Voz ElevenLabs, música gerada, TTS premium, transcrição em volume.
- Imagem premium, upscale/rembg por API, visão em volume.
- Reconhecer música em volume, tradução oficial, cotação tempo real.
- Downloads hospedados em volume, storage/banda, número dedicado, suporte.
- BYOK: usuário coloca Gemini/OpenRouter/ElevenLabs/Deepgram/Tavily próprios e
  paga o provedor; Bootron cobra hospedagem/painel/suporte, não a IA.

### Não recomendado vender hospedado, mesmo sendo tecnicamente grátis

- Downloads piratas/de plataformas como função principal.
- Revelar visualização única por padrão.
- Broadcast em massa, banir todos, roleta russa sem trava.
- Persona ofensiva sem opt-in do grupo e sem limite de intensidade.
- Cookies pessoais do Thiago para Instagram/YouTube de cliente.
- Scrapers que violam termos como base de função paga.

## 5. Estimativa de custo por uso

Valores ilustrativos para desenhar limite, não promessa de preço:

| Uso | Custo aproximado | Observação |
|---|---:|---|
| Comando local simples | R$ 0 de API | Só infra compartilhada |
| Chat curto LLM barato | fração de centavo a poucos centavos | Depende de contexto/persona/memória |
| Resumo de 1.000 mensagens | centavos a dezenas de centavos | Contexto grande; cache por período é obrigatório |
| Busca Tavily básica | US$ 0,008 após free | 1 crédito; avançada 2 créditos |
| Busca Brave | US$ 0,005 após crédito mensal | US$ 5/1.000 |
| Transcrição Deepgram | ~US$ 0,0043/min pré-gravado promocional | Áudio de 1 min é barato; volume soma |
| TTS ElevenLabs rápido | US$ 0,04/1k caracteres | Resumo falado longo custa mais que texto |
| TTS ElevenLabs melhor | US$ 0,08/1k caracteres | Voz premium é feature Pro |
| Imagem free | R$ 0 até cota/fila | Latência e qualidade são o preço |
| Pix Asaas | ~R$ 1,59–2,15 por recebimento | Pesa em plano barato |
| Cartão Asaas à vista | R$ 0,49 + 2,99% | Recorrência reduz esquecimento |

Exemplo: se um grupo Pro faz 300 chats curtos, 30 resumos, 100 buscas e 20 áudios
TTS no mês, o custo variável tende a ficar em poucos reais se usar modelo barato,
cache e contexto curto. Se fizer automsg o dia todo, resumo de hora em hora, imagem
ilimitada e download pesado, o custo vira infra/banda/IA e o plano barato quebra.
Por isso limite precisa ser por **capacidade cara**, não só por comando total.

## 6. Recomendação Free / Pro / BYOK

### Free hospedado pelo Thiago

Objetivo: provar valor sem virar prejuízo.

- 1 grupo, persona padrão/custom simples, moderação essencial, stickers, jogos,
  utilidades com cache, painel básico.
- IA com cota diária/mensal por grupo usando free tiers; quando acabar, degrada
  para comandos locais e avisa.
- Resumo texto limitado, sem áudio premium, sem imagem premium, sem download
  hospedado, sem automsg frequente.
- BYOK opcional já no Free? Só se não complicar suporte; melhor liberar no Pro.

### Pro por grupo

Objetivo: pagar infra, IA barata, taxa de pagamento e suporte.

- Mais grupos conforme adicional por grupo, memória completa, resumo texto/áudio,
  persona custom, moderação configurável, painel completo.
- Orçamento de IA incluído com teto; estourou, reduz modelo, pausa IA ou cobra
  adicional/BYOK.
- Voz premium limitada, imagem limitada, busca web incluída com cota.
- Downloads, se existirem, com limite baixo e risco assumido; preferência é fora.

### Comunidade / BYOK

Objetivo: quem usa muito paga a própria IA.

- Usuário conecta chaves próprias de Gemini/OpenRouter/ElevenLabs/Deepgram/Tavily.
- Bootron cobra hospedagem, painel, filas, suporte e operação.
- Limites passam a ser de infra/abuso, não de cota de IA do Thiago.
- Ideal para grupo grande, criador, comunidade e cliente que quer modelo melhor.

### Self-host open source

- Código MIT, usuário hospeda, usa suas chaves, assume ban/custo/suporte.
- Documentar claramente: sem chave, IA/TTS/download avançado ficam limitados,
  igual ao README do Ultron já avisa.

## 7. Arquitetura de custo no Bootron

Cada plugin/comando deve declarar manifesto:

```yaml
id: resumo-grupo
custo: ia-paga-ou-free-limitado
unidade: tokens+tts
estimativa: media
plano_minimo: free-limitado
byok: [gemini, openrouter, elevenlabs]
risco: privacidade
limite_padrao: 1/dia free, orçamento pro
fallback: resumo extrativo local
```

Gateway de IA precisa registrar por chamada: tenant, grupo, usuário, plugin,
provedor, modelo, tokens, custo estimado, latência, cache hit, chave própria ou
do Thiago. Sem isso, não dá para precificar, limitar nem provar onde o dinheiro foi.

Ordem recomendada da cascade no Bootron:

1. Cache/resposta local quando possível.
2. Chave do usuário, se ele configurou e quer qualidade.
3. Free tiers com cota por grupo.
4. Modelo pago barato dentro do orçamento do plano.
5. Degradação graciosa: texto curto, resumo extrativo, TTS Edge, imagem na fila,
   ou aviso de limite atingido.

Nunca: usar chave paga do Thiago sem teto, compartilhar cota free sem limite por
grupo, expor erro de API no grupo, ou prometer ilimitado em função que depende de
terceiro.

## 8. Escala 100k usuários e 200 comandos simultâneos

- Comandos locais escalam com workers stateless, Redis/BullMQ, cache e Postgres.
- IA não escala grátis: 200 comandos simultâneos de chat/resumo viram 200 chamadas
  externas, fila, rate-limit e custo. Precisa backpressure, prioridade por plano,
  timeout, circuit breaker e resposta “processando”.
- Sessões WhatsApp são o gargalo operacional: número por cliente/instância,
  sharding, reconexão, risco de ban e suporte.
- Mídia/download/imagem/TTS devem ir para filas separadas, com concorrência menor.
- Free em 100k só funciona com cota agressiva e maioria dos comandos locais.
  Pro/BYOK financia a parte cara.

## 9. Decisões que faltam fechar

1. Limites numéricos do Free: chats/dia, resumos/dia, imagens/dia, buscas/dia,
   stickers/dia, grupos incluídos.
2. Preço Pro e adicional por grupo já embutindo Asaas, infra e IA barata.
3. Downloads ficam fora do hospedado, só self-host, ou Pro limitado?
4. Voz premium entra no Pro incluída ou só BYOK?
5. Busca web padrão: Tavily free/pago, Brave, ou só DuckDuckGo/Wikipedia no Free?
6. Modelo pago padrão barato e teto mensal por grupo.
7. BYOK já no MVP ou só depois do beta?
8. Clima/filmes/cotação com licença comercial ou cache/fonte alternativa?
9. Revelar visualização única e comandos destrutivos entram no produto vendido?
10. Número dedicado por cliente ou QR do número do cliente no modelo hospedado?

## 10. Fontes e base

- Ultron público: README, `docs/COMANDOS.md` com 156 comandos e
  `docs/CHAVESAPI.md` com cascade/chaves, lidos em 29/12/2026.
- Bootron: `BOOTRON.md` e decisões do Thiago registradas no projeto.
- Referências de preço/limite conferidas em dezembro/2026 para Gemini free,
  OpenRouter `:free`, Tavily/Brave, ElevenLabs/Deepgram, Pollinations/AI Horde/
  Cloudflare Workers AI, Open-Meteo e Asaas. Valores devem ser reconfirmados nos
  consoles oficiais antes de publicar preço.
