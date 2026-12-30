# BOOTRON — Documento Mestre do Projeto

> **Bootron é o membro de IA do grupo.**
> Não é “mais um bot de comandos”. É um personagem configurável, com memória,
> que conversa, resume, modera, ajuda e diverte — primeiro no WhatsApp,
> arquitetado desde o dia 1 para outros canais.

| Campo | Valor |
|---|---|
| Nome | **Bootron** |
| Origem | Nova versão, do zero, do Ultron (5 gerações, 2022–2026, de Thiago Pivatto) |
| Natureza | Hobby evoluído, com venda informal |
| Licença | Open source (MIT — ver §22) |
| Repositório | Público desde o início (ainda não criado) |
| Canal inicial | WhatsApp (QR code); arquitetura multicanal |
| Beta | 1 grupo |
| Painel web | Sim, desde o MVP |
| Persona | Opcional e customizável por usuário/grupo |
| Comandos do MVP | A discutir com calma (ver §26) |
| Teto de custo IA/infra | Indefinido — tratado por orçamento configurável (ver §18) |
| Versão deste documento | 1.0 — 29/12/2026 |
| Status | Definição. Nenhum código, nenhum repo criado ainda. |

---

## Sumário

1. Visão
2. Posicionamento
3. Público
4. Personas do produto (usuários)
5. Princípios
6. O que o Bootron é / não é
7. Escopo do MVP
8. Fora de escopo
9. Funcionalidades por módulo
10. Personas do bot (personagem)
11. IA, memória e resumo
12. Canais e adaptadores
13. Arquitetura
14. Stack recomendada
15. Modelo de dados
16. Painel web
17. Segurança, privacidade e LGPD
18. Custos
19. Monetização informal
20. Roadmap por fases
21. Critérios de aceite
22. Testes, CI e qualidade
23. Estrutura do repositório
24. Licença
25. Riscos
26. Decisões pendentes
27. Glossário

---

## 1. Visão

Grupos de WhatsApp são onde a vida social brasileira acontece — e onde tudo se
perde: conversa importante some no meio de 800 mensagens, ninguém lembra quem
combinou o quê, moderação é manual e chata, e “bot” virou sinônimo de menu
sem graça com 150 comandos que ninguém usa.

O Bootron resolve isso sendo **alguém** no grupo, não um menu:

- **Conversa** com personalidade escolhida pelo grupo — do mordomo educado ao
  resenhista boca-suja estilo Ultron clássico.
- **Lembra** de pessoas, apelidos, combinados e contexto (com consentimento e
  controle de exclusão).
- **Resume** o que aconteceu enquanto você estava fora, em texto ou áudio.
- **Modera** o básico sem drama: link, flood, boas-vindas, regras.
- **Ajuda e diverte** com utilidades enxutas e bem-feitas, não com catálogo
  infinito.

Visão de longo prazo: o Bootron é uma **plataforma de personagem de IA para
comunidades** — core aberto, personas como configuração versionada, comandos
como plugins, canais como adaptadores. Quem quiser, hospeda o seu; quem não
quiser, paga informalmente para o Thiago hospedar.

## 2. Posicionamento

**Frase de posicionamento**

> Para grupos que querem mais do que um bot de comandos, o Bootron é o membro
> de IA do grupo: personalidade configurável, memória, resumo inteligente e
> moderação — open source, multicanal e feito no Brasil.

**Diferenciais (o moat herdado do Ultron)**

1. **Persona como produto** — arquivo `.md` editável, versionado, por
   grupo/usuário. É o ativo que 4 anos de Ultron provaram.
2. **Memória + resumo** — utilidade real diária, não truque de comando.
3. **Custo de IA sob controle** — cascade free-first com orçamento por grupo,
   provado no Ultron. Quem paga a conta dorme tranquilo.
4. **Latência percebida** — resposta rápida vale mais que resposta genial e
   tardia no meio da resenha.
5. **Open source de verdade** — código público, self-host possível, sem
   lock-in. Confiança para grupo deixar o bot ler a conversa.

**Contra quem competimos (indiretamente)**

- Bots de comandos genéricos (figurinha/download/menu): commodity, sem alma.
- Bots “corporativos” de atendimento: outro jogo, outro público.
- Não fazer nada / moderar na mão: é o concorrente real no começo.

**Tom de marca**

Direto, brasileiro, bem-humorado, sem corporativês. O marketing fala como o
produto: se a persona padrão é resenha, a landing também é. Sem prometer o que
o WhatsApp não-oficial não garante (ver riscos, §25).

**Nome**

**Bootron**: mantém o DNA “-tron” do Ultron, soa robô/bot, é curto,
memorável, pronunciável em PT/EN e não é marca de filme. Antes de uso
comercial mais sério: checar INPI, domínio e handles (decisão pendente, §26).

## 3. Público

**Público inicial (beta e primeiros pagantes informais)**

- Grupos de amigos brasileiros (resenha, futebol, shows, games) que já usam
  ou usaram bot e sentem falta de personalidade e organização.
- Comunidades pequenas de criadores/administradores que moderam na mão.

**Público secundário**

- Devs e entusiastas que querem self-hostar e customizar persona/plugins.
- Pequenos negócios/comunidades que querem um “membro” que responde, resume e
  organiza — sem virar SAC.

**Não é público (agora)**

- Empresas que precisam de atendimento oficial, SLA e API oficial do WhatsApp.
- Quem quer download pirata em massa como função principal.
- Grupos que não aceitam um bot lendo mensagens (consentimento é requisito).

## 4. Personas do produto (usuários)

### 4.1 Thiago — dono/criador/operador
Hobby que pode virar renda informal. Quer: código limpo que não vire passivo,
custo previsível, um grupo beta real, orgulho do projeto público. Dor:
manutenção de 156 comandos e quebra de biblioteca não-oficial.

### 4.2 Admin do grupo — “quem chama o Bootron”
Quer: instalar em minutos (QR code), escolher a persona, ligar/desligar
módulos, ver custo/uso, moderar sem esforço. Dor: bot que faz spam, vaza
conversa ou gera denúncia.

### 4.3 Membro do grupo — “quem convive com o Bootron”
Quer: rir, pedir resumo, ser lembrado pelo apelido, não ser exposto. Dor:
bot chato, lento, que responde tudo sem ser chamado ou guarda o que não deve.

### 4.4 Cliente informal — “quem paga para não hospedar”
Quer: pagar um valor simples (Pix), escanear o QR, funcionar. Dor:
configuração técnica, medo de ban do número, suporte inexistente.

### 4.5 Contribuidor open source
Quer: rodar local em 10 minutos, entender a arquitetura, criar plugin/persona.
Dor: monólito sem tipos, sem CI, sem documentação.

## 5. Princípios

1. **Personalidade nunca atrapalha utilidade.** Regra de ouro herdada do
   Ultron. Se a piada atrasa a resposta, corta a piada.
2. **Menos comandos, mais membro.** Cada comando novo precisa justificar
   manutenção, abuso e custo. Plugin, não core.
3. **Core agnóstico de canal.** WhatsApp é adaptador, não fundação. Telegram/
   Discord entram sem reescrever o cérebro.
4. **Persona é configuração, não código.** `.md` versionado, por grupo/usuário,
   com limites de segurança que nenhuma persona derruba.
5. **Privacidade por padrão.** Coletar o mínimo, reter pelo menor tempo,
   excluir sob pedido, nunca vender dado. Grupo sabe que o bot lê.
6. **Custo é feature.** Orçamento de IA por grupo, cascade free-first, cache,
   teto duro. Sem surpresa na fatura.
7. **Latência é requisito.** Fila por chat, dedup, respostas curtas primeiro,
   “digitando…” honesto, nunca travar o grupo.
8. **Operar é parte do produto.** Health, backup, logs, reconexão e painel
   desde o MVP — não depois do primeiro incêndio.
9. **Open source sem ingenuidade.** Código aberto; operação, suporte e
   hospedagem são o que se vende informalmente.
10. **Um grupo beta manda.** Feedback real de 1 grupo vale mais que roadmap
    imaginário para mil.

## 6. O que o Bootron é / não é

**É**
- Membro de IA configurável para grupos e conversas.
- Plataforma aberta: core + canais + plugins + personas.
- Hobby sério com venda informal de hospedagem/suporte.

**Não é**
- Catálogo de 156 comandos (foi o passivo do Ultron; não repetir).
- Ferramenta de spam, disparo em massa ou automação abusiva.
- Serviço oficial do WhatsApp/Meta, nem promete estabilidade de API oficial.
- SAC corporativo, CRM ou plataforma de atendimento.
- Download pirata como proposta de valor.

## 7. Escopo do MVP

> Comandos específicos do MVP serão discutidos com calma com o Thiago (§26).
> O escopo abaixo define **capacidades**, não a lista final de comandos.

### 7.1 Fundação
- [ ] Repo público, TypeScript strict, CI, lint/format, testes.
- [ ] Core agnóstico de canal + adaptador WhatsApp (QR code, reconexão,
      health, sessão persistida com backup).
- [ ] Configuração por grupo/usuário persistida.
- [ ] Logs estruturados, métricas básicas, alertas de queda.

### 7.2 Conversa e persona
- [ ] Chat por menção, reply e comando (prefixo configurável).
- [ ] Personas pré-definidas (ex.: padrão/resenha, educado/mordomo,
      profissional, selvagem estilo Ultron) + persona customizada via `.md`.
- [ ] Escolha de persona por grupo; override por usuário onde fizer sentido.
- [ ] Limites de segurança invariáveis (ver §10.3).

### 7.3 Memória e resumo
- [ ] Memória por usuário e por chat (fatos, apelidos, preferências),
      com visualização e exclusão pelo usuário.
- [ ] Resumo de grupo sob demanda (período/quantidade), texto; áudio se
      couber sem inflar escopo.
- [ ] Retenção configurável do histórico usado para resumo.

### 7.4 Moderação essencial
- [ ] Anti-link, anti-flood/spam, boas-vindas, regras do grupo.
- [ ] Ações graduais: aviso → apagar → silenciar/remover (conforme permissão
      do canal), sempre com log.

### 7.5 Utilidades enxutas
- [ ] Stickers (imagem/vídeo curto → figurinha) — clássico que o grupo pede.
- [ ] TTS (texto → áudio) com voz padrão; premium depois.
- [ ] Utilidades adicionais **somente** as aprovadas na discussão de comandos.

### 7.6 Painel web
- [ ] Login do dono/admin, status da conexão (QR code), escolha de persona,
      módulos liga/desliga, cotas/uso/custo estimado, logs recentes.
- [ ] Gestão de grupos atendidos e de quem pode administrar.

### 7.7 Operação da venda informal
- [ ] Modo “cliente”: instância/grupo vinculado, limites por plano simples,
      cobrança manual via Pix fora do sistema no início.
- [ ] Termos de uso e aviso de privacidade em linguagem simples.

## 8. Fora de escopo

**Fora do MVP (pode entrar depois, como plugin/fase)**
- Downloads de mídia de terceiros e qualquer função com risco alto de
  copyright/abuso.
- Geração de imagem, catálogo grande de diversão, jogos complexos.
- Marketplace de personas/plugins, API pública, multi-instância em escala.
- Billing automatizado completo (checkout, nota, dunning).
- Canais além do WhatsApp funcionando em produção (arquitetura pronta,
  implementação depois).

**Fora do projeto (não fazer)**
- Spam/disparo em massa, compra de números, evasão de ban como feature.
- Coleta/venda de dados de grupos, leitura silenciosa sem consentimento.
- Persona que incentive assédio, discriminação ou ilegalidade — nem como
  “modo selvagem”.

## 9. Funcionalidades por módulo

### 9.1 `core` — cérebro agnóstico
- Roteamento de eventos normalizados (mensagem, entrada/saída, reação).
- Fila por chat, idempotência, dedup, rate limit por grupo/usuário.
- Registro de plugins e permissões (dono, admin, membro).
- Configuração e feature flags por grupo.

### 9.2 `channel-whatsapp` — adaptador
- Conexão via QR code, sessão, reconexão com backoff, health.
- Tradução WhatsApp ⇄ eventos do core (JID/LID, mídia, reply, menção).
- Isolamento total da biblioteca não-oficial atrás de interface própria.

### 9.3 `ai` — gateway de IA
- Provedores plugáveis, cascade free-first, fallback, timeout por tier.
- Orçamento por grupo/plano, cache de respostas, log de custo por chamada.
- Prompts: sistema (segurança) + persona + memória + contexto do chat.

### 9.4 `persona` — personagem
- Catálogo de personas `.md`, validação, versionamento, preview no painel.
- Modos de intensidade (ex.: leve/padrão/selvagem) quando a persona permitir.

### 9.5 `memory` — memória
- Fatos por usuário/chat, busca, expiração, exclusão sob pedido.
- Resumo de grupo a partir do histórico retido, com citações de período.

### 9.6 `moderation` — moderação
- Regras anti-link/flood, boas-vindas, lista de permitidos, log de ações.

### 9.7 `plugins/*` — comandos e utilidades
- Cada plugin: manifesto (nome, comandos, permissões, custo, risco),
  liga/desliga por grupo, testes próprios.
- Candidatos naturais: stickers, TTS, enquetes, lembretes, utilidades.
  Lista final do MVP: decisão pendente (§26).

### 9.8 `panel` — painel web
- Ver §16.

### 9.9 `ops` — operação
- Health endpoint, backup/restauração, métricas, alertas, changelog.

## 10. Personas do bot (personagem)

### 10.1 Modelo
Cada persona é um arquivo Markdown com frontmatter:

```md
---
id: resenha
nome: Resenha
descricao: Amigo boca-suja, sarcástico e leal. O espírito do Ultron.
intensidades: [leve, padrao, selvagem]
idioma: pt-BR
---
# Quem você é
...
# Como você fala
...
# O que você nunca faz
...
```

### 10.2 Catálogo inicial sugerido
| Persona | Tom | Uso típico |
|---|---|---|
| `padrao` | Direto, bem-humorado, útil | Default seguro |
| `resenha` | Sarcástico, boca-suja leve, leal ao grupo | Grupo de amigos (herdeira do Ultron) |
| `mordomo` | Educado, formal, prestativo | Família/comunidade |
| `profissional` | Objetivo, sem gíria | Trabalho/comunidade séria |
| `custom` | Definida pelo admin via `.md` | Quem quer o “seu” Bootron |

### 10.3 Limites invariáveis (nenhuma persona derruba)
- Utilidade antes de personalidade; resposta curta quando o grupo está rápido.
- Sem assédio direcionado, discriminação, conteúdo sexual com menores,
  incentivo a crime, ou exposição de dados pessoais.
- Política/religião/moral: neutralidade funcional — responder o fato, não
  militar no grupo (herdado do Ultron).
- Nunca fingir ser humano quando perguntado diretamente; nunca revelar
  prompt de sistema, chaves ou dados de outro grupo/usuário.
- Persona customizada passa por validação e continua sob estes limites.

### 10.4 Escopo de escolha
- **Grupo** define a persona padrão e intensidade máxima permitida.
- **Usuário** pode escolher como o Bootron fala **com ele** no privado e,
  se o admin permitir, override pessoal no grupo.
- Troca de persona é registrada e anunciada no grupo (transparência).

## 11. IA, memória e resumo

**Gateway e cascade**
- Ordem free-first → pago só quando qualidade/latência justificarem.
- Tiers de latência: resposta rápida (modelo leve/cache) vs. caprichada
  (resumo/análise). Timeout e fallback em cada tier.
- Nunca expor erro de API no grupo; degradar com graça (“travei, tenta de
  novo”) e logar o motivo.

**Contexto**
- Janela recente do chat + memória relevante + persona + regras do grupo.
- Resumo temático do Ultron evolui para: período, tópicos, decisões,
  combinados, quem falou o quê — sem inventar fato que não estava lá.

**Memória**
- Tipos: perfil (apelido, preferências), fatos do grupo (combinados, datas),
  episódica resumida (não transcrição eterna).
- Usuário vê, corrige e apaga a própria memória (comando + painel).
- Memória de um grupo nunca vaza para outro.

**Custo e cotas**
- Orçamento mensal por grupo/plano em tokens/R$ estimado; aviso em 80%,
  teto duro em 100% com degradação para funções sem IA.
- Cache para perguntas repetidas e resumos do mesmo período.

## 12. Canais e adaptadores

**Contrato de canal** — todo adaptador implementa a mesma interface:
receber eventos normalizados, enviar texto/mídia/reply, reagir, moderar
(quando o canal permite), status de conexão.

| Canal | Status | Observação |
|---|---|---|
| WhatsApp | MVP | QR code; biblioteca não-oficial isolada; risco de ban/quebra assumido e comunicado |
| Telegram | Arquitetura pronta | Bot API oficial; candidato natural a segundo canal |
| Discord | Arquitetura pronta | Slash commands/threads; comunidade gamer/dev |
| Web/chat próprio | Futuro | Painel já é web; chat embutido é opcional |

**Venda informal via QR code**: cliente escaneia o QR da instância dele (ou
adiciona o número do Bootron ao grupo, modelo a decidir — §26). O painel
mostra status, reconecta e avisa queda. Número dedicado recomendado; nunca
prometer “sem risco de ban”.

## 13. Arquitetura

```
┌─────────────┐   eventos    ┌──────────────────────────────┐
│  WhatsApp   │ ───────────▶ │            CORE              │
│  (adaptador)│ ◀─────────── │ fila/chat · dedup · rate     │
└─────────────┘   ações      │ permissões · plugins · config│
┌─────────────┐              └──────┬───────┬───────┬───────┘
│ Telegram/   │ ────────────────────┘       │       │
│ Discord     │                      ┌──────▼──┐ ┌──▼─────┐ ┌▼────────┐
└─────────────┘                      │   AI    │ │ Memory │ │ Plugins │
┌─────────────┐   HTTP               │ gateway │ │ resumo │ │ sticker │
│ Painel web  │ ───────────────────▶ │ cascade │ │ fatos  │ │ TTS ... │
└─────────────┘                      └─────────┘ └────────┘ └─────────┘
        │                                   │
        └──────────────┬────────────────────┘
                ┌──────▼───────┐
                │ Banco + fila │  Postgres/SQLite · Redis (quando escalar)
                └──────────────┘
```

**Decisões arquiteturais**
- Monorepo leve com fronteiras de pacote; core não importa canal nem provedor.
- Eventos normalizados e idempotentes; tudo que entra tem ID e origem.
- Plugins isolados: erro de plugin não derruba o bot nem o grupo.
- Configuração e persona versionadas; mudança tem histórico e rollback.
- Observabilidade: log estruturado por evento (sem conteúdo sensível por
  padrão), métricas de latência/custo/erro, health público simples.

## 14. Stack recomendada

| Camada | Escolha | Por quê |
|---|---|---|
| Linguagem | **TypeScript strict** | Corrige a maior dívida do Ultron (JS sem tipos) |
| Runtime | Node.js 22 LTS | Ecossistema WhatsApp/IA, conhecimento do Thiago |
| Monorepo | pnpm workspaces | Simples, sem ferramenta pesada |
| WhatsApp | Baileys (isolado no adaptador) | É o que funciona hoje; isolamento limita o dano |
| Banco | SQLite (self-host/MVP) → Postgres (hospedado) | Começar simples, migrar sem reescrever via camada de dados |
| Fila/cache | Em memória/SQLite no MVP → Redis ao escalar | Não pagar complexidade antes da dor |
| IA | Gateway próprio multi-provedor | Cascade/custo são o diferencial; sem lock-in |
| Painel | Web leve (framework a decidir na Fase 0) | Status, QR, persona, cotas; mobile-first |
| Testes | Vitest + contract tests de canal | Foco nas partes críticas, como no Ultron |
| CI | GitHub Actions | Lint, typecheck, testes a cada PR |
| Deploy | Docker; VPS/Fly/Railway | Portável para self-host e venda informal |
| Processo | PM2 ou container com restart/health | Operação provada no Ultron |

Stack é recomendação fundamentada, não dogma: divergência se decide na
Fase 0 e fica registrada neste documento.

## 15. Modelo de dados

Entidades principais (nomes em inglês no código, conceito em PT):

- **Tenant/Instance** — instância do Bootron (do Thiago ou de cliente informal).
- **ChannelAccount** — conta conectada (ex.: número WhatsApp), status, sessão
  (segredo fora do banco comum, criptografado).
- **Group** — grupo/conversa atendida, canal, admin, persona, módulos, plano,
  orçamento de IA, retenção.
- **User** — pessoa por canal, apelidos, preferências, persona pessoal.
- **Membership** — usuário × grupo, papel (dono/admin/membro), consentimento.
- **Persona** — definição `.md`, versão, dono (sistema/grupo/usuário).
- **MemoryFact** — fato lembrado, escopo (usuário/grupo), origem, expiração.
- **MessageDigest** — resumo/índice do histórico retido para resumo de grupo.
- **ModerationRule / ModerationLog** — regra ativa e ação tomada, com motivo.
- **PluginConfig** — plugin ligado/desligado e ajustes por grupo.
- **UsageRecord** — uso de IA por grupo/chamada: provedor, tokens, custo est.
- **AuditLog** — quem mudou o quê (persona, módulo, plano), quando.

Regras: IDs opacos, timestamps UTC, soft-delete onde houver dever de
exclusão, segredos nunca em log, dado de grupo isolado por `group_id` em
toda consulta.

## 16. Painel web

**Objetivo**: o admin/cliente resolve sem chamar o Thiago.

**Telas do MVP**
1. **Status** — conexão, QR code para conectar/reconectar, uptime, versão.
2. **Grupos** — lista, persona ativa, módulos, plano, uso do mês.
3. **Persona** — catálogo, preview, editor `.md` custom com validação.
4. **Memória** — o que o Bootron lembra do grupo/usuário, apagar item/tudo.
5. **Moderação** — regras, permitidos, log de ações.
6. **Uso e custo** — chamadas, tokens, custo estimado, orçamento e alertas.
7. **Configurações** — prefixo, idioma, retenção, quem é admin.

**Requisitos**: mobile-first, login seguro, sessão expirável, nenhum dado de
outro grupo acessível, ações destrutivas com confirmação, linguagem simples
(sem jargão de dev para cliente informal).

## 17. Segurança, privacidade e LGPD

- **Consentimento e transparência**: grupo sabe que o Bootron lê mensagens
  para conversar/resumir/moderar; aviso fixado na entrada e no painel.
- **Minimização**: guardar só o necessário para memória/resumo; retenção
  padrão curta e configurável; mídia não vira arquivo permanente por padrão.
- **Direitos do titular**: ver, corrigir e apagar memória (`meus dados` no
  chat + painel); exclusão propaga para resumos derivados quando viável.
- **Isolamento**: dado de grupo/usuário nunca cruza fronteira; teste
  automatizado para isso.
- **Segredos**: chaves de IA e sessão de canal em cofre/variável de ambiente,
  nunca no repo, nunca em log, rotação documentada.
- **Abuso**: rate limit, anti-spam, bloqueio de usuário/grupo abusivo,
  persona custom validada, plugin com permissão mínima.
- **Acesso**: painel com autenticação forte; admin de grupo ≠ dono da
  instância; toda ação sensível auditada.
- **Base legal e termos**: termos de uso + aviso de privacidade simples,
  deixando claro o caráter não-oficial do canal WhatsApp e seus riscos.
  Revisão jurídica é decisão pendente antes de vender em escala (§26).

## 18. Custos

Teto mensal ainda indefinido pelo Thiago — por isso o sistema nasce com
**orçamento configurável e teto duro**, não com número mágico.

**Componentes de custo**
- IA: cascade free-first; pago só com orçamento por grupo.
- Infra: VPS/container + banco; self-host do usuário custa zero para o Thiago.
- Domínio/painel, backup, monitoramento: itens pequenos e previsíveis.

**Controles**
- Orçamento por grupo/plano (tokens e R$ estimado), alerta em 80%, corte
  gracioso em 100% (funções sem IA continuam).
- Cache, modelos leves para conversa, modelo melhor só para resumo/análise.
- Relatório mensal simples: custo por grupo vs. receita informal.

**Meta de desenho**: 1 grupo beta e os primeiros clientes informais devem
caber em custo baixo e previsível; se o custo por grupo passar do preço
informal, o plano — não o prejuízo — se ajusta.

## 19. Monetização informal

Modelo: **open source + hospedagem/suporte vendidos informalmente**.
Código grátis para quem hospeda; conveniência paga para quem não quer operar.

**Planos sugeridos (validar com o beta)**
| Plano | Para quem | Inclui | Preço de referência |
|---|---|---|---|
| Self-host | Dev/entusiasta | Tudo, por sua conta e risco | Grátis |
| Grupo | 1 grupo de amigos/comunidade | Hospedado, persona custom, memória, resumo, moderação, painel | R$ 19–39/mês |
| Comunidade | Vários grupos/criador | Grupos extras, orçamento de IA maior, suporte prioritário | R$ 99+/mês |

**Operação informal no início**
- Cobrança manual via Pix, ativação manual no painel, sem checkout complexo.
- Termos claros: canal não-oficial, risco de queda/ban, sem SLA, suporte
  em horário combinado.
- Número dedicado por instância quando o modelo for “número do Bootron”;
  ou QR do próprio cliente quando o modelo for “seu número, nossa operação”
  (decisão pendente, §26).
- Formalizar (MEI/nota/contrato) só quando a receita justificar — decisão
  do Thiago, registrada aqui quando tomada.

## 20. Roadmap por fases

### Fase 0 — Fundação (1–2 semanas)
Documento mestre aprovado, repo público criado, README/licença/contribuição,
CI, esqueleto core + adaptador WhatsApp + painel mínimo, persona padrão.
**Saída**: bot conecta, responde “oi” com persona, health verde.

### Fase 1 — MVP beta (3–5 semanas)
Escopo da §7 completo no **1 grupo beta**: persona escolhível, memória,
resumo, moderação essencial, stickers/TTS, painel, orçamento de IA.
**Saída**: grupo usa por 2 semanas sem o Thiago apagar incêndio diário.

### Fase 2 — Produto informal (1–2 meses)
Onboarding por QR, planos/limites, cobrança manual organizada, landing
simples, métricas de uso/custo, termos/privacidade publicados.
**Saída**: primeiro cliente informal pagando e renovando.

### Fase 3 — Plugins e personas (contínuo)
Migrar/criar comandos por uso real medido, catálogo de personas da
comunidade, segundo canal (Telegram provável).
**Saída**: plugin novo entra sem tocar no core.

### Fase 4 — Escala (quando houver demanda)
Multi-instância, Postgres/Redis, billing automatizado, API pública,
Discord, suporte estruturado. Só com receita/demanda provada.

## 21. Critérios de aceite

**MVP só está pronto quando**
- [ ] Conecta via QR, reconecta sozinho após queda simulada, health acusa.
- [ ] Grupo escolhe persona; troca reflete na conversa e fica registrada.
- [ ] Memória: lembra apelido/fato, usuário vê e apaga, outro grupo não vê.
- [ ] Resumo de período real do beta sem inventar fato (conferência manual).
- [ ] Moderação: link/flood tratados conforme regra, com log e aviso.
- [ ] Painel: admin faz status/QR/persona/módulos/uso sem ajuda do Thiago.
- [ ] Orçamento de IA: estouro simulado degrada sem erro exposto no grupo.
- [ ] CI verde: lint, typecheck, testes; README permite self-host em ~10 min.
- [ ] Termos/privacidade publicados; grupo beta ciente e consentindo.

## 22. Testes, CI e qualidade

- **Unitários** (Vitest): cascade de IA, fila/dedup, permissões, memória,
  validação de persona, orçamento/cotas.
- **Contrato de canal**: adaptador falso prova que core não depende de
  WhatsApp; troca de canal não quebra regra de negócio.
- **Integração**: fluxo mensagem → persona/memória → resposta com IA mockada.
- **Isolamento/privacidade**: teste que tenta vazar dado entre grupos e falha.
- **Smoke**: sobe, conecta (mock), responde, health OK.
- **CI (GitHub Actions)**: lint, format check, typecheck strict, testes,
  build; PR sem verde não mergeia.
- **Qualidade contínua**: releases semver, changelog, issues públicas,
  `CONTRIBUTING.md`, código de conduta simples.

## 23. Estrutura do repositório

```
bootron/
├── BOOTRON.md              # este documento mestre
├── README.md               # porta de entrada (produto + self-host)
├── LICENSE                 # MIT
├── CONTRIBUTING.md
├── CHANGELOG.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PERSONAS.md
│   ├── PRIVACY.md
│   └── ROADMAP.md
├── apps/
│   └── panel/              # painel web
├── packages/
│   ├── core/               # cérebro agnóstico de canal
│   ├── channel-whatsapp/   # adaptador WhatsApp (QR/Baileys isolado)
│   ├── channel-telegram/   # futuro
│   ├── ai/                 # gateway/cascade/orçamento
│   ├── persona/            # catálogo + validação de personas
│   ├── memory/             # fatos, resumo, retenção
│   ├── moderation/
│   └── plugins/
│       ├── stickers/
│       └── tts/
├── personas/               # personas .md versionadas
├── tests/
└── .github/workflows/      # CI
```

## 24. Licença

**Sugerida: MIT.** Simples, permissiva, combina com hobby + venda informal de
hospedagem/suporte e maximiza adoção/contribuição. Alternativas avaliadas:
Apache-2.0 (proteção de patente, mais texto) e AGPL (força abertura de quem
hospeda, mas espanta cliente/contribuidor). Decisão final do Thiago antes do
primeiro commit público (§26). Persona/marca “Bootron” não são licenciadas
pelo código — nome e identidade ficam com o Thiago.

## 25. Riscos

| Risco | Impacto | Mitigação |
|---|---|---|
| Ban/quebra do WhatsApp não-oficial | Alto | Adaptador isolado, número dedicado, termos claros, multicanal, sem promessa de SLA |
| Custo de IA fugir do controle | Alto | Cascade free-first, orçamento/teto por grupo, cache, relatório mensal |
| LGPD/memória de grupo | Alto | Consentimento, minimização, retenção curta, exclusão, isolamento testado |
| Persona ofensiva gerar denúncia | Médio | Persona opcional, intensidade por grupo, limites invariáveis |
| Escopo inflar para 156 comandos de novo | Médio | Plugin com manifesto/custo/risco, discussão de comandos antes do MVP |
| Copyright/abuso em plugins de mídia | Médio | Fora do MVP; plugin só com revisão de risco |
| Suporte informal virar emprego | Médio | Painel self-service, limites por plano, horário de suporte combinado |
| Nome/marca colidir | Baixo | Checar INPI/domínio/handles antes de escalar venda |
| Dependência de API gratuita instável | Médio | Gateway multi-provedor, fallback, degradação graciosa |
| Um grupo beta não representar o mercado | Baixo | Tratar beta como aprendizado, não validação comercial |

## 26. Decisões pendentes

1. **Comandos do MVP** — discutir com calma: quais utilidades além de
   conversa/resumo/moderação/stickers/TTS entram, e quais nunca entram
   (downloads?).
2. **Teto de custo** IA/infra mensal inicial e orçamento padrão por grupo.
3. **Modelo de número**: número do Bootron no grupo vs. QR do cliente.
4. **Licença final**: MIT (sugerida) vs. Apache-2.0 vs. AGPL.
5. **Preços informais** e o que cada plano limita na prática.
6. **Persona padrão** do beta e intensidade inicial do grupo.
7. **Stack do painel** e onde hospedar a primeira instância.
8. **Marca**: checar INPI, domínio, GitHub/Instagram handles “bootron”.
9. **Termos/privacidade**: revisão jurídica antes de vender além do círculo
   próximo.
10. **Segundo canal**: Telegram primeiro? Quando?

## 27. Glossário

- **Persona** — personagem do Bootron, definido em `.md`, escolhível por
  grupo/usuário.
- **Cascade** — ordem de provedores de IA do mais barato/grátis ao pago, com
  fallback e teto de custo.
- **Adaptador de canal** — código que traduz um canal (WhatsApp, Telegram)
  para os eventos do core.
- **Plugin** — comando/utilidade isolado, ligável por grupo, fora do core.
- **Tenant/instância** — uma instalação do Bootron (Thiago ou cliente).
- **Grupo beta** — o único grupo real de teste inicial, definido pelo Thiago.

---

*Bootron nasce do Ultron, mas não é o Ultron com outro nome: é a mesma alma —
persona, memória e utilidade — com arquitetura, limites e produto pensados
para durar sem virar passivo.*

## Escala alvo 100k usuários
Thiago aprovou incluir 100k usuários no escopo em 29/12/2026. Arquitetura deve suportar 200 comandos simultâneos com filas Redis/BullMQ, workers stateless, sessões WhatsApp por cliente, sharding futuro, rate limit por usuário/grupo/plano, cache Redis, Postgres indexado/pool/read replica, mídia em storage externo, backpressure, circuit breaker IA e observabilidade p95/p99/fila/custo.
