# Bootron — Contas, APIs e custos

> Relação preparada em 29/12/2026 a partir de `BOOTRON.md`, `DECISOES.md`,
> `MARCA.md`, `COMANDOS.md` e `CUSTOS-IA-E-GRATIS.md`.
> **Nenhuma conta foi criada e nada foi comprado.**
>
> Preços de terceiros mudam, têm imposto/câmbio e devem ser reconfirmados na
> tela oficial antes de pagar. Conversão usada só para estimativa:
> **US$ 1 ≈ R$ 5,70** e **€ 1 ≈ R$ 6,50**. Cartão internacional pode somar IOF
> e spread do banco.

## 1. Resumo executivo

Você **não precisa criar todas as contas agora**. Para começar o Bootron de
verdade, o mínimo é:

1. **GitHub** — você já tem; repo público `bootron`, CI e deploy.
2. **Hetzner** — VPS onde bot, painel, API, Postgres, Redis e workers rodam 24/7.
3. **Cloudflare** — DNS, domínio opcional, R2 para mídia/backup e proteção.
4. **Google AI Studio/Gemini** — IA free-first.
5. **OpenRouter** — fallback free e modelos pagos baratos/BYOK.
6. **Resend** — e-mail de cadastro, recuperação de senha e avisos.
7. **Sentry** — erros do painel/API/workers.
8. **Asaas** — só quando for cobrar o primeiro cliente.

**Uptime Kuma, Better Auth, Baileys, Postgres, Redis, Docker, Playwright,
Tailwind/shadcn e Fastify não exigem conta paga**: são software instalado na
sua VPS ou no repo.

### Total mensal provável

| Cenário | Custo mensal provável | Leitura |
|---|---:|---|
| Desenvolvimento local, sem VPS | **R$ 0–5** | Só domínio rateado, se comprar; IA free |
| Beta hospedado, 3 pessoas/1 grupo | **R$ 50–70** | Quase tudo é a VPS Hetzner |
| Primeiro cliente pagante | **R$ 60–100** | VPS + domínio + pequena reserva de IA paga + taxa da cobrança |
| 100 clientes/grupos pagantes | **R$ 500–1.500** | Infra maior, IA e taxas começam a pesar |
| 1.000 clientes/grupos pagantes | **R$ 4.000–12.000** | IA, suporte, banco/filas e taxas; BYOK reduz muito |
| 100 mil usuários | **R$ 15.000–60.000+** | Depende de quantos grupos/sessões e de quanto é BYOK; IA e suporte dominam |

> Atenção ao preço: **1 cliente Pro de R$ 9,90 não paga a operação**. Com custo
> fixo de R$ 60–100/mês, o ponto de equilíbrio fica em torno de **7–12 clientes
> Pro**, antes de contar seu tempo de suporte e impostos. O beta é investimento
> de validação, não lucro.

## 2. Contas por fase

### 2.1 Criar/usar agora — fundação

| Conta/serviço | Para quê | Custo | Quando |
|---|---|---:|---|
| **GitHub** | Repo público `bootron`, issues, Actions CI/CD, releases | Grátis no uso previsto | Agora; você já tem conta |
| **Hetzner Cloud** | VPS 24/7: bot WhatsApp, Fastify, Next.js, Postgres, Redis/BullMQ, Uptime Kuma | Pago, ver §4 | Quando sair do local para beta |
| **Cloudflare** | DNS do painel, HTTPS/proxy, R2, regras de segurança | Grátis + R2 por uso | Junto da VPS/domínio |
| **Google AI Studio / Gemini API** | Chat/persona/resumo/visão/transcrição free-first | Grátis com cota; pago se ativar billing | Fundação |
| **OpenRouter** | Modelos `:free`, fallback e modelos pagos baratos numa API só | Grátis com cota; créditos opcionais | Fundação |
| **Resend** | E-mail transacional: confirmar conta, resetar senha, cobrança/aviso | Grátis até 3.000/mês, máx. 100/dia | Painel com login |
| **Sentry** | Capturar erro com stack trace no painel, API e workers | Grátis Developer: 1 usuário, 5 mil erros/mês | Fundação/beta |
| **Registro.br ou Cloudflare Registrar** | Domínio do painel/landing, ex. nome ainda provisório | `.com.br` cerca de R$ 40/ano | Só quando fechar nome/domínio |

Observações:

- **Cloudflare você já tem conectado** segundo o contexto do projeto; confirme
  se é a conta que quer usar para o Bootron ou se prefere separar por produto.
- **Não compre domínio ainda se o nome pode mudar.** Para beta dá para usar
  subdomínio de um domínio seu ou endereço temporário; domínio próprio entra
  quando nome e landing forem fechados.
- Ative **2FA** em GitHub, Hetzner, Cloudflare, Google, OpenRouter, Resend,
  Sentry e Asaas. Guarde chaves em cofre de segredos/variáveis da VPS, nunca no
  repo.

### 2.2 Criar no beta — operação

| Conta/serviço | Para quê | Custo | Quando |
|---|---|---:|---|
| **Número WhatsApp de teste** | Testar QR/pairing sem arriscar seu número principal | Chip/plano existente ou novo | Beta |
| **Uptime Kuma** | Monitorar painel/API/bot e alertar queda | R$ 0, self-host na VPS | Beta |
| **Better Auth** | Login/senha, sessão e recuperação no painel | R$ 0, biblioteca self-host | Painel |
| **Postgres + Redis** | Dados, memória, planos, filas BullMQ, cache | R$ 0 de licença; custo é a VPS | Fundação |
| **Docker Compose** | Subir/atualizar todos os serviços igual em dev e produção | R$ 0 | Fundação |
| **Playwright** | Testes E2E do painel/onboarding | R$ 0; roda no CI/local | Fundação |

O cliente usa **o número dele** e escaneia QR/pairing. Você não precisa comprar
número para cada cliente no modelo atual. Número fornecido pelo Bootron é
release futura e vira custo/risco próprio: chip/eSIM, plano, reposição por ban,
suporte e controle de sessões.

### 2.3 Criar para vender — primeiro cliente

| Conta/serviço | Para quê | Custo | Quando |
|---|---|---:|---|
| **Asaas** | Assinatura recorrente Pix/cartão, cobrança, webhook, inadimplência | Sem mensalidade; taxa por recebimento | Antes do primeiro cliente |
| **Conta bancária/empresa** | Receber do Asaas e separar dinheiro do Bootron | Depende do banco | Antes de vender |
| **Contabilidade/impostos** | Definir se vende pela sua LTDA atual, CNAE, NF e imposto | Já pode estar no custo atual; confirmar | Antes de vender |
| **Termos/privacidade** | Regras de uso, LGPD, memória, exclusão/exportação | R$ 0 se fizer modelo próprio; advogado é opcional | Antes de vender |

Taxas Asaas de referência em dez/2026, reconfirmar na conta:

- **Pix:** cerca de **R$ 1,59–2,15 por cobrança recebida**.
- **Cartão à vista/recorrente:** **R$ 0,49 + 2,99%**.
- **Nota fiscal pelo Asaas:** cerca de **R$ 0,49/nota**, se usar.
- Notificações do Asaas por WhatsApp/e-mail/SMS são pagas à parte; a ideia é o
  próprio Bootron avisar, sem comprar notificação do gateway.

Exemplo no Pro de **R$ 9,90**:

| Meio | Taxa estimada | Você recebe antes de imposto/infra |
|---|---:|---:|
| Pix Asaas | R$ 2,15 | R$ 7,75 |
| Cartão Asaas | R$ 0,49 + R$ 0,30 = R$ 0,79 | R$ 9,11 |

Por isso, em ticket baixo, **cartão recorrente é muito melhor que Pix mensal**.
Pix faz sentido em plano anual, pacote de grupos ou valor maior. Grupo
adicional de R$ 4,90 deve ser somado na mesma cobrança, nunca cobrado separado.

### 2.4 Opcionais — só se a função entrar

| Conta/API | Função | Grátis/pago | Recomendação |
|---|---|---|---|
| **Deepgram** | Transcrever áudio rápido/preciso | Crédito inicial de US$ 200 citado em dez/2026; depois por minuto | Opcional Pro; Gemini free pode bastar no beta |
| **ElevenLabs** | Voz premium e música gerada | Free pequeno para teste; pago por caracteres/créditos | Só Pro/BYOK, nunca ilimitado |
| **Tavily** | Busca web para IA responder fato atual | 1.000 créditos/mês grátis; depois cerca de US$ 0,008/crédito | Criar se busca entrar no MVP |
| **Brave Search API** | Alternativa de busca web | Crédito mensal citado de US$ 5; depois por mil buscas | Alternativa ao Tavily, não os dois no começo |
| **ACRCloud** | Reconhecer música por áudio | Cota/plano próprio | Só se `qualmusica` for prioridade |
| **Pollinations/AI Horde** | Imagem/texto free com fila/limite | Grátis com limite | Fallback, sem conta crítica no começo |
| **Cloudflare Workers AI** | IA/imagem na conta Cloudflare | Cota diária free citada de 10 mil neurons | Opcional, já fica na Cloudflare |
| **TMDB/filmes, clima, moeda** | Utilidades com cache | APIs free com termos/limites | Criar chave só do que for lançado |
| **Google OAuth** | Login “Entrar com Google” no painel | Grátis | Opcional; login/senha já resolve |
| **Redes sociais/handles** | Instagram, TikTok, X, YouTube do Bootron | Grátis | Depois de fechar nome |
| **INPI** | Registro de marca no Brasil | Pedido por classe; referência R$ 440 com desconto ou R$ 880 cheio, fora outras taxas | Depois; nome ainda pode mudar |

Não crie conta de tudo de uma vez. Cada API nova é chave para proteger, cota
para monitorar, termo para respeitar e ponto de falha para suportar.

## 3. O que é grátis, pago, opcional e BYOK

### Grátis de verdade no desenho atual

- GitHub público e Actions no volume inicial.
- Código open source: TypeScript, Fastify, Next.js, Tailwind/shadcn, Better
  Auth, Baileys, Postgres, Redis/BullMQ, Docker, Uptime Kuma, Playwright.
- Comandos locais: moderação por regra, sticker com ffmpeg/sharp, jogos,
  enquetes, utilidades, memória estruturada, painel, limites e avisos.
- Cloudflare DNS/proxy básico e R2 dentro da cota free.
- Resend até 3.000 e-mails/mês e 100/dia.
- Sentry Developer até 5 mil erros/mês e 1 usuário.
- Gemini/OpenRouter dentro das cotas free.

“Grátis” aqui significa **sem fatura daquele fornecedor**. Ainda consome VPS,
banda, storage e seu tempo.

### Pago desde o beta hospedado

- **VPS Hetzner**: principal custo fixo.
- **Domínio**: pequeno, anual.
- **Backup/snapshot**: pode usar R2 free no começo; snapshot Hetzner é opcional.
- **IA paga**: só se você colocar crédito/teto para não depender só de cota free.

### Pago por uso quando vender/escalar

- Asaas por cobrança recebida.
- R2 acima de 10 GB/mês ou milhões de operações.
- Resend acima da cota free: Pro citado a partir de US$ 20/mês.
- Sentry Team se passar da cota ou precisar de mais usuários: citado
  US$ 26/mês no anual ou US$ 29/mês mensal.
- Deepgram, ElevenLabs, Tavily/Brave e modelos pagos conforme uso.
- VPS adicionais, banco maior, storage, banda e suporte.

### BYOK — Bring Your Own Key

BYOK é o cliente colocar **as chaves de API dele** no painel: Gemini,
OpenRouter, ElevenLabs, Deepgram, Tavily etc. Ele paga o provedor direto; você
cobra hospedagem, painel, filas, limites e suporte.

Use BYOK para:

- grupo que usa IA demais;
- voz premium/música;
- resumo muito frequente ou contexto longo;
- cliente que quer modelo específico;
- Comunidade/uso pesado sem estourar seu custo.

Chave BYOK precisa ser **criptografada**, nunca aparecer de volta no painel,
ter botão de apagar/testar e log de uso sem expor a chave.

## 4. Custo detalhado por cenário

### 4.1 Beta hospedado — 3 pessoas, 1 grupo

Premissa: 1 VPS pequena roda tudo; IA free-first; sem cliente pagante; R2,
Resend e Sentry no free.

| Item | Estimativa mensal | Descrição |
|---|---:|---|
| Hetzner VPS pequena | R$ 35–50 | Classe 2 vCPU/4 GB; preço varia por geração/região/IPv4/imposto |
| Backup/snapshot ou margem | R$ 0–10 | `pg_dump` diário para R2 pode ficar no free; snapshot Hetzner é extra |
| Domínio rateado | R$ 0–4 | R$ 40/ano se `.com.br`; zero se usar subdomínio temporário |
| Cloudflare R2 | R$ 0 | Free: 10 GB-mês, 1 mi operações A, 10 mi B, egress grátis |
| Resend | R$ 0 | Free até 3.000/mês, 100/dia |
| Sentry | R$ 0 | Developer free |
| Gemini/OpenRouter | R$ 0 | Cotas free; sem billing ou com teto zero |
| Asaas | R$ 0 | Sem venda, sem taxa |
| **Total beta** | **R$ 50–70/mês** | Faixa segura para orçar |

Se desenvolver só local e ligar a VPS depois, o custo antes do beta pode ser
**R$ 0**. Não faz sentido pagar VPS meses antes de ter o que rodar nela.

### 4.2 Primeiro cliente pagante

Premissa: mesmo beta, 1 cliente Pro de R$ 9,90, talvez 1 grupo adicional,
pequena reserva de IA paga para qualidade.

| Item | Estimativa mensal | Descrição |
|---|---:|---|
| Infra beta acima | R$ 50–70 | VPS, domínio, free tiers |
| IA paga de reserva | R$ 0–20 | Teto duro; pode começar em zero e medir |
| Taxa Asaas do cliente | R$ 0,79 cartão ou até R$ 2,15 Pix | Por cobrança recebida |
| NF/imposto | Variável | Depende de LTDA/regime; não é taxa do Bootron |
| **Total operacional** | **R$ 60–100/mês** | Antes do seu tempo |

Receita de 1 cliente: R$ 9,90 bruto. **Prejuízo esperado no começo.** O
primeiro cliente valida cobrança, onboarding e suporte; lucro vem com volume,
grupos adicionais, plano anual ou preço maior depois de provar valor.

### 4.3 100 clientes/grupos pagantes

Premissa ilustrativa: 100 cobranças Pro, uso moderado, parte da IA ainda free
ou barata, sem número fornecido pelo Bootron.

| Item | Estimativa mensal |
|---|---:|
| VPS/workers/banco/Redis | R$ 150–350 |
| R2/storage/backup | R$ 0–50 |
| Resend/Sentry | R$ 0–150 |
| IA paga incluída | R$ 100–600 |
| Taxas Asaas | R$ 79 cartão a R$ 215 Pix |
| Domínio/ferramentas | R$ 10–50 |
| **Total** | **R$ 500–1.500/mês** |

Receita bruta ilustrativa: 100 × R$ 9,90 = **R$ 990**, mais grupos adicionais.
Ou seja: a 100 clientes, preço atual só fecha se IA for muito controlada,
BYOK entrar nos pesados, cartão for padrão e suporte for self-service.

### 4.4 1.000 clientes/grupos pagantes

| Item | Estimativa mensal |
|---|---:|
| Infra multi-worker, banco, Redis, storage | R$ 800–2.500 |
| IA paga incluída | R$ 1.000–6.000 |
| E-mail, Sentry, monitoramento | R$ 150–600 |
| Taxas Asaas | R$ 790 cartão a R$ 2.150 Pix |
| Suporte/ferramentas/backup | R$ 200–800 |
| **Total** | **R$ 4.000–12.000/mês** |

Receita bruta ilustrativa: **R$ 9.900/mês** só do Pro base. Escala exige uma
combinação de: grupos adicionais, anual, preço maior, BYOK, IA barata com teto
e automação de suporte. Sem isso, crescer aumenta prejuízo.

### 4.5 100 mil usuários

100 mil **usuários** não é igual a 100 mil clientes pagantes. Eles podem estar
em poucos milhares de grupos. O custo depende de:

- número de sessões/números WhatsApp conectados;
- mensagens e comandos por dia;
- quantos comandos chamam IA, imagem, TTS ou transcrição;
- mídia armazenada e banda;
- suporte e incidentes de ban/reconexão;
- percentual BYOK.

Faixa de planejamento: **R$ 15.000–60.000+/mês** de operação técnica se houver
IA incluída relevante. Com BYOK forte e maioria de comandos locais, cai muito;
com chat/resumo/imagem ilimitados na sua chave, passa fácil.

Arquitetura para isso já está no escopo: sessões por cliente, workers
stateless, filas Redis/BullMQ, sharding, rate limit por grupo/plano, cache,
Postgres indexado, mídia no R2, backpressure e orçamento de IA por grupo.

## 5. APIs e chaves que você vai guardar

| Chave/segredo | Onde nasce | Quem paga | Cuidado |
|---|---|---|---|
| `GEMINI_API_KEY` | Google AI Studio | Você ou cliente BYOK | Cota free tem condição de uso de dados; não prometer privacidade total |
| `OPENROUTER_API_KEY` | OpenRouter | Você ou cliente BYOK | Comprar US$ 10 uma vez sobe `:free` de 50 para 1.000 req/dia, segundo referência atual |
| `CLOUDFLARE_API_TOKEN` / R2 keys | Cloudflare | Você | Token com menor permissão possível |
| `RESEND_API_KEY` | Resend | Você | Domínio verificado SPF/DKIM/DMARC |
| `SENTRY_DSN` | Sentry | Você | Não enviar mensagem privada/memória no erro |
| `ASAAS_API_KEY` + webhook secret | Asaas | Você, taxa por venda | Sandbox primeiro; webhook assinado/idempotente |
| `DEEPGRAM_API_KEY` | Deepgram | Você ou BYOK | Opcional |
| `ELEVENLABS_API_KEY` | ElevenLabs | Você ou BYOK | Opcional, caro se liberar geral |
| `TAVILY_API_KEY` ou Brave | Busca web | Você ou BYOK | Opcional, contar por busca |
| Segredos internos | Gerados por você | — | Auth secret, criptografia BYOK, sessão WhatsApp |

Regra: chave sua de produção nunca vai para GitHub, print, WhatsApp ou painel
do cliente. Cliente só vê status da própria chave BYOK, nunca a chave salva.

## 6. Impostos, empresa e riscos de custo

- **Sua LTDA atual:** confirmar com a Contabilizei se o Bootron pode vender por
  ela, CNAE adequado, emissão de NF, ISS e regime. Não misturar sem orientação.
- **MEI/limite:** se um dia usar MEI, receita e atividade precisam caber; com
  LTDA e outros contratos, a conta muda. Decisão contábil, não de código.
- **Câmbio/IOF:** Hetzner, Cloudflare, Resend, Sentry e IA cobram em euro/dólar.
  Orce com margem de câmbio.
- **WhatsApp/Baileys:** é integração não-oficial. Risco de quebra, logout e ban
  existe. Não prometer anti-ban, 20ms ou disponibilidade oficial.
- **Número do cliente:** reduz seu custo e risco de chip, mas o cliente precisa
  entender que o bot opera no número dele.
- **Privacidade/LGPD:** memória por usuário/grupo, mensagens por 1 semana,
  apagar/exportar e consentimento precisam estar no produto e nos termos.
- **Suporte:** em plano de R$ 9,90, suporte manual ilimitado destrói a margem.
  Tutorial, Boot Ajuda, status no painel e limites claros são parte do custo.

## 7. Ordem prática para você criar

1. **Agora:** nada novo obrigatório além do GitHub que você já tem.
2. **Ao criar repo:** GitHub `bootron`, CI, segredos vazios de exemplo.
3. **Ao rodar painel local:** Resend e Sentry free; Gemini/OpenRouter free.
4. **Ao subir beta:** Hetzner, Cloudflare/DNS/R2, domínio se nome fechar.
5. **Antes de cobrar:** Asaas sandbox → produção, termos/privacidade,
   contabilidade/NF, teste de webhook e inadimplência.
6. **Só com função aprovada:** Deepgram, ElevenLabs, Tavily/Brave, ACRCloud.
7. **Depois de validar nome/receita:** handles sociais, domínio definitivo,
   INPI e número fornecido pelo Bootron.

## 8. Fontes e referências de preço

Referências conferidas para esta relação em dezembro/2026; reconfirmar antes
de pagar:

- Hetzner: classe de entrada 2 vCPU/4 GB com preços recentes divergentes por
  geração/região, aproximadamente € 4,49–6,59/mês antes de extras/impostos.
- Cloudflare R2: free 10 GB-mês, 1 milhão de operações Classe A e 10 milhões
  Classe B por mês, egress grátis; acima disso, storage por GB-mês e operações
  por milhão.
- Resend: free 3.000 e-mails/mês, máximo 100/dia; Pro a partir de US$ 20/mês.
- Sentry: Developer free com 1 usuário e 5.000 erros/mês; Team citado a
  US$ 26/mês no anual ou US$ 29/mês mensal.
- Asaas: sem mensalidade; Pix cerca de R$ 1,59–2,15 por recebimento e cartão
  R$ 0,49 + 2,99% à vista/recorrente na referência consultada.
- OpenRouter `:free`: 20 req/min; 50 req/dia, ou 1.000/dia após comprar
  US$ 10 em créditos uma vez, segundo referência atual.
- Registro.br: `.com.br` cerca de R$ 40 por 1 ano.
- INPI: pedido de marca por classe com referência de R$ 440 com desconto ou
  R$ 880 no valor cheio, fora outras taxas do processo.

Documentos internos usados: `BOOTRON.md`, `docs/DECISOES.md`, `docs/MARCA.md`,
`docs/COMANDOS.md` e `docs/CUSTOS-IA-E-GRATIS.md`.
