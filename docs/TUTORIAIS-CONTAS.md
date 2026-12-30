# Bootron — Tutoriais de contas, APIs e chaves

> Objetivo: Thiago conseguir criar tudo sem travar, saber onde pegar cada dado/chave, onde colar, custo, quando fazer e o que é automático/manual.
> Regra de ouro: nunca cole senha, token ou chave no chat/WhatsApp. Chave vai no painel admin do Bootron ou em `.env` local/VPS, nunca no GitHub.

## Visão rápida

| Serviço | Para quê | Quando criar | Custo inicial | Automático? |
|---|---|---|---:|---|
| GitHub | Repo `bootron`, CI/CD | Agora | R$0 | Parcial: repo/CI por script após login |
| Hetzner | VPS 24/7 | Beta hospedado | Pago | Manual criar conta/servidor; deploy automático depois |
| Cloudflare | DNS, R2 mídia/backup, segurança | Beta | R$0 + uso | Parcial via API token |
| Domínio | Landing/painel | Nome fechado | ~R$40/ano `.com.br` | Manual compra |
| Gemini | IA free-first | Fundação | R$0 com cota | Manual pegar chave |
| OpenRouter | Fallback IA free/pago barato | Fundação | R$0 com cota | Manual pegar chave |
| Resend | E-mail transacional | Painel | R$0 até limite | Manual domínio/API |
| Sentry | Erros | Beta | R$0 até limite | Parcial DSN manual |
| Asaas | Pix/cartão recorrente | Primeiro cliente | Taxa por venda | Manual conta; webhook automático |
| Deepgram | Transcrição áudio | Opcional Pro | Crédito/uso | Manual chave |
| ElevenLabs | Voz premium/música | Opcional Pro/BYOK | Pago/uso | Manual chave |
| Tavily/Brave | Busca web IA | Opcional | Free limitado | Manual chave |
| INPI/handles | Marca/redes | Depois validar nome | Variável | Manual |

## Segurança antes de tudo

1. Use e-mail principal com 2FA em todas as contas.
2. Ative 2FA/autenticador em GitHub, Hetzner, Cloudflare, Google, Asaas.
3. Crie chaves com menor permissão possível.
4. Nunca commite `.env`, token, QR/session do WhatsApp ou backup com segredo.
5. No Bootron, chaves do cliente/BYOK ficam criptografadas no banco; chaves suas ficam em variáveis de ambiente da VPS/local.
6. Se vazar chave: revogue no provedor, gere outra, troque no painel/.env e reinicie serviço.

## Onde colar cada coisa

### Local custo 0
Arquivo `.env` na raiz do projeto local, fora do Git:

```env
DATABASE_URL=postgres://bootron:bootron@localhost:5432/bootron
REDIS_URL=redis://localhost:6379
BETTER_AUTH_SECRET=troque-por-segredo-longo
GEMINI_API_KEY=
OPENROUTER_API_KEY=
RESEND_API_KEY=
SENTRY_DSN=
ASAAS_API_KEY=
ASAAS_WEBHOOK_SECRET=
DEEPGRAM_API_KEY=
ELEVENLABS_API_KEY=
TAVILY_API_KEY=
BRAVE_SEARCH_API_KEY=
CLOUDFLARE_R2_ACCESS_KEY_ID=
CLOUDFLARE_R2_SECRET_ACCESS_KEY=
CLOUDFLARE_R2_BUCKET=bootron
CLOUDFLARE_R2_ENDPOINT=
```

### VPS/produção
Mesmas variáveis no painel da VPS/Docker Compose secrets ou arquivo `.env.production` somente no servidor, permissão restrita, nunca no repo.

### Painel admin Bootron
- Chaves globais suas: preferir `.env` do servidor, painel só mostra status mascarado.
- Chaves BYOK do cliente: cliente cola no painel dele; Bootron criptografa e nunca mostra inteira de novo.
- Webhooks Asaas/Resend: URL gerada pelo Bootron, você cola no provedor.

## 1. GitHub
**Para quê:** repo público `bootron`, issues, Actions CI/CD, releases.
**Quando:** agora. Thiago já tem conta.
**Custo:** R$0.
**Automático:** depois do login, Muse pode criar repo/arquivos via GitHub conectado se autorizado; login/2FA é manual.

Passos:
1. Entrar em github.com com 2FA.
2. Criar repo `bootron`, público, sem README inicial se formos subir arquivos prontos.
3. Em Settings > Actions > General, permitir workflows.
4. Em Settings > Secrets and variables > Actions, adicionar segredos de deploy quando houver VPS: `HETZNER_HOST`, `HETZNER_USER`, `HETZNER_SSH_KEY`.
5. Nunca colocar chave de IA/Asaas em secret se não for necessária no CI.

Coletar: URL do repo, usuário/org, secrets de deploy depois.

## 2. Hetzner
**Para quê:** VPS 24/7 rodando bot, painel, API, Postgres, Redis, workers.
**Quando:** beta hospedado; local custo 0 não precisa.
**Custo:** pago mensal conforme tamanho/região.
**Automático:** conta, pagamento e criação inicial manuais; depois deploy via GitHub Actions + Docker Compose.

Passos:
1. Criar conta Hetzner Cloud, confirmar e-mail, ativar 2FA, cadastrar pagamento.
2. Criar projeto `bootron`.
3. Criar servidor Ubuntu LTS, tamanho inicial pequeno/médio, região mais perto do Brasil disponível.
4. Adicionar chave SSH pública sua; nunca senha root fraca.
5. Anotar IP público.
6. Firewall: liberar 22 SSH só seu IP se possível, 80/443 público.
7. Instalar Docker/Compose via script de setup do Bootron quando existir.

Coletar: IP, usuário SSH, chave SSH, região, tamanho/custo mensal.

## 3. Cloudflare, R2 e domínio
**Para quê:** DNS, HTTPS/proxy, R2 para mídia/backup, proteção básica.
**Quando:** beta hospedado ou quando fechar domínio.
**Custo:** DNS grátis; R2 por uso; domínio anual.
**Automático:** DNS/R2 podem ser criados via API token depois; compra de domínio manual.

Passos Cloudflare:
1. Criar conta, ativar 2FA.
2. Adicionar domínio quando comprar.
3. Trocar nameservers no registrador para os da Cloudflare.
4. Criar registros: `@` landing, `app` painel, `api` API, apontando para VPS.
5. SSL/TLS em modo Full/Strict quando certificado estiver ok.

Passos R2:
1. Cloudflare > R2 > Create bucket `bootron-prod` e `bootron-backups`.
2. Manage R2 API Tokens > criar token com acesso só aos buckets necessários.
3. Coletar Access Key ID, Secret Access Key, Endpoint S3.
4. Colar no `.env`/servidor, nunca no GitHub.

Domínio:
1. Só comprar quando nome Bootron for confirmado.
2. Preferir `.com.br` barato ou `.app/.io` se marca exigir.
3. Ativar renovação automática e privacidade WHOIS se disponível.

Coletar: domínio, zona Cloudflare, bucket, endpoint, chaves R2.

## 4. Gemini / Google AI Studio
**Para quê:** IA free-first para chat, resumo, visão.
**Quando:** fundação.
**Custo:** grátis com cota; pago se passar.
**Automático:** manual pegar chave.

Passos:
1. Entrar no Google AI Studio com conta Google.
2. Criar projeto/chave de API.
3. Restringir chave se a opção aparecer.
4. Copiar chave uma vez e colar em `GEMINI_API_KEY`.
5. Testar no painel admin: status IA > Gemini.

Coletar: `GEMINI_API_KEY`, projeto, cota observada.

## 5. OpenRouter
**Para quê:** fallback IA, modelos free e pagos baratos, BYOK.
**Quando:** fundação.
**Custo:** grátis com limite; crédito opcional.
**Automático:** manual chave; uso medido pelo Bootron.

Passos:
1. Criar conta OpenRouter.
2. Keys > Create key, nome `bootron-prod` ou `bootron-local`.
3. Definir limite de gasto se disponível.
4. Colar em `OPENROUTER_API_KEY`.
5. Não comprar crédito até beta precisar.

Coletar: `OPENROUTER_API_KEY`, limite, saldo.

## 6. Resend
**Para quê:** e-mail de cadastro, confirmação, recuperação de senha, avisos.
**Quando:** painel com login.
**Custo:** grátis até limite mensal.
**Automático:** manual domínio/API; envio automático pelo Bootron.

Passos:
1. Criar conta Resend.
2. Adicionar domínio de envio quando tiver domínio.
3. Copiar registros DNS SPF/DKIM para Cloudflare.
4. Aguardar verificação.
5. API Keys > criar chave `bootron`.
6. Colar em `RESEND_API_KEY` e remetente em `EMAIL_FROM`.

Coletar: `RESEND_API_KEY`, domínio verificado, remetente.

## 7. Sentry
**Para quê:** capturar erros painel/API/workers.
**Quando:** beta.
**Custo:** grátis até limite.
**Automático:** DSN manual; erros automáticos depois.

Passos:
1. Criar conta Sentry.
2. Criar projetos: `bootron-panel`, `bootron-api`, `bootron-worker` ou um só `bootron`.
3. Copiar DSN de cada projeto.
4. Colar `SENTRY_DSN` no `.env`/servidor.
5. Ativar alertas por e-mail só para erro novo/fatal.

Coletar: DSN, organização, projetos.

## 8. Asaas
**Para quê:** Pix/cartão recorrente, adicional por grupo, avisos de inadimplência.
**Quando:** primeiro cliente pagante; beta pode ser manual/grátis.
**Custo:** sem mensalidade típica, taxa por cobrança.
**Automático:** conta/documentos manual; cobrança/webhook automáticos depois.

Passos:
1. Criar conta Asaas com dados corretos da empresa/PF conforme decisão fiscal.
2. Ativar 2FA.
3. Configurar Pix e cartão.
4. Integrações/API > gerar chave de API.
5. Webhooks > adicionar URL do Bootron, eventos de pagamento confirmado, vencido, cancelado, estorno.
6. Colar `ASAAS_API_KEY` e segredo do webhook no servidor.
7. Testar em sandbox antes de produção.

Coletar: `ASAAS_API_KEY`, webhook secret, ambiente sandbox/produção, taxas vigentes.

## 9. Deepgram
**Para quê:** transcrição de áudio.
**Quando:** opcional Pro.
**Custo:** crédito inicial/uso.
**Automático:** manual chave.

Passos: criar conta, projeto, API key, colar `DEEPGRAM_API_KEY`, definir limite/alerta de gasto.

## 10. ElevenLabs
**Para quê:** voz premium, TTS melhor, música/efeitos se liberar.
**Quando:** opcional Pro/BYOK.
**Custo:** pago/uso.
**Automático:** manual chave; preferir BYOK do cliente.

Passos: criar conta, API key, colar `ELEVENLABS_API_KEY` ou cliente cola BYOK no painel, definir limite por grupo.

## 11. Tavily ou Brave Search
**Para quê:** busca web atual para IA.
**Quando:** opcional, quando resumo/chat precisar fato atual.
**Custo:** free limitado, depois uso.
**Automático:** manual chave.

Passos Tavily: criar conta, API key, colar `TAVILY_API_KEY`.
Passos Brave: criar conta developer, assinar plano free, gerar key, colar `BRAVE_SEARCH_API_KEY`.
Recomendação: começar Tavily pela simplicidade; Brave se custo/qualidade compensar.

## 12. INPI e handles
**Para quê:** proteger marca e redes sociais.
**Quando:** depois validar nome Bootron e primeiros usuários.
**Custo:** INPI variável; handles grátis.
**Automático:** manual.

Passos:
1. Pesquisar INPI por Bootron e variações.
2. Verificar domínio, Instagram, TikTok, X, YouTube, GitHub org.
3. Reservar handles iguais se nome fechar.
4. Só protocolar INPI com classe correta e orientação se necessário.

## Checklist por fase

### Local custo 0
- GitHub repo
- `.env` local
- Gemini e/ou OpenRouter free
- Docker local Postgres/Redis
- Sem Hetzner, Asaas, domínio, Resend pago

### Beta hospedado 3 pessoas
- Hetzner VPS
- Cloudflare DNS/R2 backup
- Domínio ou subdomínio temporário
- Resend, Sentry, Uptime Kuma self-host
- Gemini/OpenRouter com teto
- Asaas sandbox ou cobrança manual

### Primeiro cliente pagante
- Asaas produção + webhook testado
- Termos/privacidade publicados
- Backup restore testado
- Alertas Sentry/Uptime
- Suporte Boot Ajuda ativo

### Escala
- Separar workers/sessões
- R2 mídia, Postgres maior/replica, Redis maior
- BYOK para uso pesado
- INPI/handles/domínio definitivo

## O que Muse pode automatizar depois
- Criar repo/arquivos GitHub com autorização.
- Gerar `.env.example`, scripts Docker, setup VPS, CI/CD.
- Criar buckets/DNS via Cloudflare API se token for fornecido no ambiente seguro.
- Configurar webhooks via API quando provedor permitir.
- Testar chaves sem expor valores, mostrando só status.

## O que continua manual
- Criar contas, aceitar termos, cadastrar cartão/documento, ativar 2FA.
- Comprar domínio/VPS.
- Aprovar pagamento, INPI e dados fiscais.
- Escanear QR/pairing do WhatsApp.
