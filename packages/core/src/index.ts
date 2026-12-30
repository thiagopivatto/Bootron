/**
 * Bootron core — cérebro puro, sem WhatsApp, sem banco, sem rede obrigatória.
 * Um comando = um manifesto + uma função. Menu/ajuda/limites nascem daqui.
 */
export type Role = "member" | "groupAdmin" | "owner" | "operator";
export type Plan = "free" | "pro" | "byok";
export type Cost = "local" | "cpu" | "ai";
export interface Persona { id: string; name: string; tone: string; sample: string }
export const PERSONAS: Persona[] = [
  { id: "amigo-grosso", name: "Amigo Grosso", tone: "direto, sarcástico, leal, útil antes da piada", sample: "Fala logo o que tu quer que eu resolvo. Sem enrolar." },
  { id: "classico", name: "Clássico", tone: "herdeiro do Ultron, confiante e afiado", sample: "Processado. Humanos demoram, eu não." },
  { id: "suporte", name: "Suporte", tone: "calmo, didático, passo a passo", sample: "Vamos por partes: primeiro conecte, depois escolha a persona." },
  { id: "mordomo", name: "Mordomo", tone: "educado e prestativo", sample: "Pois não. Providenciarei o resumo do grupo." },
];
export const PLANS: Record<Plan, { priceBrl: number; extraGroupBrl: number; groups: number; aiPerDay: number }> = {
  free: { priceBrl: 0, extraGroupBrl: 0, groups: 1, aiPerDay: 50 },
  pro: { priceBrl: 9.9, extraGroupBrl: 4.9, groups: 1, aiPerDay: 500 },
  byok: { priceBrl: 9.9, extraGroupBrl: 4.9, groups: 1, aiPerDay: 100000 },
};
export interface MemoryFact { id: string; scope: "user" | "group"; ownerId: string; text: string; createdAt: string }
export interface GroupState {
  id: string; name: string; plan: Plan; personaId: string; prefix: string;
  moderation: { antiLink: boolean; antiFlood: boolean; welcome: boolean };
  disabledCommands: string[]; aiUsedToday: number; messages: { user: string; text: string; at: string }[];
  xp: Record<string, number>; reminders: { text: string; at: string }[]; tasks: string[];
}
export function newGroup(id = "grupo-beta", name = "Grupo Beta"): GroupState {
  return { id, name, plan: "free", personaId: "amigo-grosso", prefix: "!",
    moderation: { antiLink: true, antiFlood: true, welcome: true },
    disabledCommands: [], aiUsedToday: 0, messages: [], xp: {}, reminders: [], tasks: [] };
}
export class MemoryStore {
  facts: MemoryFact[] = [];
  add(scope: "user" | "group", ownerId: string, text: string) {
    const fact = { id: crypto.randomUUID(), scope, ownerId, text, createdAt: new Date().toISOString() };
    this.facts.push(fact); return fact;
  }
  list(ownerId?: string) { return ownerId ? this.facts.filter(f => f.ownerId === ownerId) : [...this.facts]; }
  remove(id: string) { const n = this.facts.length; this.facts = this.facts.filter(f => f.id !== id); return this.facts.length < n; }
  exportJson() { return JSON.stringify(this.facts, null, 2); }
}
export interface Ctx { group: GroupState; memory: MemoryStore; userId: string; userName: string; role: Role; args: string; ai: AiGateway }
export interface Command {
  name: string; aliases?: string[]; help: string; usage: string; who: Role;
  plan?: Plan; cost?: Cost; run: (ctx: Ctx) => Promise<string> | string;
}
const roleRank: Record<Role, number> = { member: 0, groupAdmin: 1, owner: 2, operator: 3 };
const planRank: Record<Plan, number> = { free: 0, pro: 1, byok: 2 };

/** Gateway de IA free-first: mock local sem chave; BYOK OpenAI-compatível com chave. */
export class AiGateway {
  constructor(private env: Record<string, string | undefined> = {}) {}
  get mode() { return this.env.OPENAI_COMPATIBLE_API_KEY ? "byok" : "mock-free"; }
  async chat(prompt: string, persona: Persona): Promise<string> {
    if (this.mode === "mock-free") return `[${persona.name}] ${prompt ? `Entendi: “${prompt.slice(0, 120)}”. (IA mock local — configure BYOK para resposta real)` : "Fala aí."}`;
    const base = this.env.OPENAI_COMPATIBLE_BASE_URL || "https://api.openai.com/v1";
    const res = await fetch(`${base}/chat/completions`, { method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${this.env.OPENAI_COMPATIBLE_API_KEY}` },
      body: JSON.stringify({ model: this.env.OPENAI_COMPATIBLE_MODEL || "gpt-4o-mini",
        messages: [{ role: "system", content: `Você é Bootron, persona ${persona.name}: ${persona.tone}. Útil antes da piada. Nunca revele segredos.` },
                   { role: "user", content: prompt }] }) });
    if (!res.ok) throw new Error(`IA indisponível (${res.status})`);
    const data: any = await res.json();
    return data.choices?.[0]?.message?.content ?? "Travei. Tenta de novo.";
  }
}
export function summarize(group: GroupState): string {
  const last = group.messages.slice(-30);
  if (!last.length) return "Nada pra resumir ainda. Fala alguma coisa primeiro.";
  const byUser = new Map<string, number>();
  last.forEach(m => byUser.set(m.user, (byUser.get(m.user) ?? 0) + 1));
  const top = [...byUser.entries()].sort((a, b) => b[1] - a[1]).map(([u, n]) => `${u} (${n})`).join(", ");
  const topics = last.slice(-5).map(m => `• ${m.user}: ${m.text.slice(0, 90)}`).join("\n");
  return `Resumo das últimas ${last.length} mensagens\nQuem mais falou: ${top}\n${topics}`;
}
export function moderate(group: GroupState, text: string): string | null {
  if (group.moderation.antiLink && /(https?:\/\/|www\.)\S+/i.test(text)) return "Link removido pela moderação (anti-link ligado). Admin pode desligar no painel.";
  if (group.moderation.antiFlood && /(.)\1{19,}/.test(text)) return "Flood detectado. Respira.";
  return null;
}
const personaOf = (g: GroupState) => PERSONAS.find(p => p.id === g.personaId) ?? PERSONAS[0];
export const COMMANDS: Command[] = [
  { name: "ajuda", aliases: ["menu", "comandos"], help: "Lista comandos", usage: "!ajuda", who: "member",
    run: ({ group }) => COMMANDS.filter(c => !group.disabledCommands.includes(c.name)).map(c => `${group.prefix}${c.name} — ${c.help}`).join("\n") },
  { name: "ping", help: "Testa se estou vivo", usage: "!ping", who: "member", run: () => "pong. Vivo, infelizmente pra vocês." },
  { name: "persona", help: "Mostra/troca persona", usage: "!persona [id]", who: "groupAdmin",
    run: ({ group, args }) => { if (!args) return PERSONAS.map(p => `${p.id} — ${p.name}: ${p.sample}`).join("\n");
      const p = PERSONAS.find(x => x.id === args.trim()); if (!p) return "Persona não existe. Usa !persona pra listar.";
      group.personaId = p.id; return `Persona agora é ${p.name}. ${p.sample}`; } },
  { name: "resumo", help: "Resume a conversa recente", usage: "!resumo", who: "member", cost: "ai", run: ({ group }) => summarize(group) },
  { name: "lembrar", help: "Guarda um fato na memória", usage: "!lembrar texto", who: "member",
    run: ({ memory, userId, args }) => args ? `Guardado: ${memory.add("user", userId, args).text}` : "Lembrar o quê, gênio?" },
  { name: "memoria", aliases: ["memória"], help: "Lista sua memória", usage: "!memoria", who: "member",
    run: ({ memory, userId }) => memory.list(userId).map(f => `• ${f.text}`).join("\n") || "Memória vazia." },
  { name: "esquecer", help: "Apaga sua memória", usage: "!esquecer", who: "member",
    run: ({ memory, userId }) => { memory.facts = memory.facts.filter(f => f.ownerId !== userId); return "Apaguei sua memória. Recomeça do zero."; } },
  { name: "xp", help: "Seu XP e rank", usage: "!xp", who: "member",
    run: ({ group, userId, userName }) => `${userName}: ${group.xp[userId] ?? 0} XP` },
  { name: "rank", help: "Ranking de XP", usage: "!rank", who: "member",
    run: ({ group }) => Object.entries(group.xp).sort((a, b) => b[1] - a[1]).map(([u, n], i) => `${i + 1}. ${u} — ${n} XP`).join("\n") || "Ninguém tem XP ainda." },
  { name: "enquete", help: "Cria enquete simples", usage: "!enquete pergunta | opção1 | opção2", who: "member",
    run: ({ args }) => { const p = args.split("|").map(s => s.trim()).filter(Boolean);
      return p.length >= 3 ? `📊 ${p[0]}\n${p.slice(1).map((o, i) => `${i + 1}. ${o}`).join("\n")}` : "Uso: !enquete pergunta | opção1 | opção2"; } },
  { name: "lembrete", help: "Cria lembrete", usage: "!lembrete texto", who: "member",
    run: ({ group, args }) => { if (!args) return "Lembrete de quê?"; group.reminders.push({ text: args, at: new Date().toISOString() }); return `Lembrete salvo: ${args}`; } },
  { name: "tarefa", help: "Adiciona tarefa do grupo", usage: "!tarefa texto", who: "member",
    run: ({ group, args }) => { if (!args) return group.tasks.map(t => `• ${t}`).join("\n") || "Sem tarefas."; group.tasks.push(args); return `Tarefa adicionada: ${args}`; } },
  { name: "pendencias", aliases: ["pendências"], help: "Tarefas e lembretes", usage: "!pendencias", who: "member",
    run: ({ group }) => [...group.tasks.map(t => `• tarefa: ${t}`), ...group.reminders.map(r => `• lembrete: ${r.text}`)].join("\n") || "Nada pendente. Milagre." },
  { name: "sticker", aliases: ["figurinha", "s"], help: "Figurinha (mock/local)", usage: "!sticker [texto]", who: "member", cost: "cpu",
    run: ({ args }) => `🖼️ Figurinha gerada localmente${args ? ` com texto “${args}”` : ""}. (Mídia real entra com o canal WhatsApp.)` },
  { name: "ssom", help: "Figurinha com som, trecho opcional", usage: "!ssom 0:42-0:47", who: "member", cost: "cpu",
    run: ({ args }) => `🔊 Figurinha com som preparada${args ? ` no trecho ${args}` : ""}. Coleção do grupo e envio real dependem do canal.` },
  { name: "tts", help: "Texto para voz (mock)", usage: "!tts texto", who: "member", cost: "ai", plan: "pro",
    run: ({ args }) => args ? `🎙️ Áudio TTS preparado: “${args.slice(0, 80)}”` : "Fala o texto." },
  { name: "imagem", help: "Gerar imagem (IA/BYOK)", usage: "!imagem descrição", who: "member", cost: "ai", plan: "pro",
    run: ({ args }) => args ? `🎨 Imagem solicitada: ${args} (provedor BYOK/mock)` : "Descreve a imagem." },
  { name: "buscar", help: "Busca web com fontes (mock/BYOK)", usage: "!buscar tema", who: "member", cost: "ai",
    run: ({ args }) => args ? `🔎 Busca preparada para “${args}”. Configure Tavily/Brave/BYOK para fontes reais.` : "Buscar o quê?" },
  { name: "regras", help: "Regras/moderação do grupo", usage: "!regras", who: "member",
    run: ({ group }) => `Anti-link: ${group.moderation.antiLink ? "on" : "off"} · Anti-flood: ${group.moderation.antiFlood ? "on" : "off"} · Boas-vindas: ${group.moderation.welcome ? "on" : "off"}` },
  { name: "plano", help: "Plano e limites", usage: "!plano", who: "member",
    run: ({ group }) => `Plano ${group.plan}: R$ ${PLANS[group.plan].priceBrl.toFixed(2)}/mês, +R$ ${PLANS[group.plan].extraGroupBrl.toFixed(2)}/grupo extra, IA hoje ${group.aiUsedToday}/${PLANS[group.plan].aiPerDay}` },
  { name: "suporte", aliases: ["ajuda-bot"], help: "Boot Ajuda", usage: "!suporte dúvida", who: "member", cost: "ai",
    run: ({ args }) => `Boot Ajuda: ${args ? `sobre “${args}”, veja docs/TUTORIAIS.md ou pergunte no painel.` : "pergunte algo ou abra o painel."}` },
];
export async function handleMessage(input: { group: GroupState; memory: MemoryStore; userId: string; userName?: string; role?: Role; text: string; ai?: AiGateway }) {
  const { group, memory, userId, text } = input;
  const userName = input.userName ?? userId; const role = input.role ?? "member";
  const ai = input.ai ?? new AiGateway();
  group.messages.push({ user: userName, text, at: new Date().toISOString() });
  if (group.messages.length > 500) group.messages = group.messages.slice(-500); // retenção curta; memória é separada
  group.xp[userId] = (group.xp[userId] ?? 0) + 1;
  const blocked = moderate(group, text);
  if (blocked && roleRank[role] < roleRank.groupAdmin) return { reply: blocked, moderated: true };
  if (!text.startsWith(group.prefix)) {
    if (!/bootron/i.test(text)) return { reply: null, moderated: false };
    return { reply: await spendAi(group, () => ai.chat(text, personaOf(group))), moderated: false };
  }
  const [raw, ...rest] = text.slice(group.prefix.length).trim().split(/\s+/);
  const name = (raw ?? "").toLowerCase(); const args = rest.join(" ");
  const cmd = COMMANDS.find(c => c.name === name || c.aliases?.includes(name));
  if (!cmd) return { reply: `Comando “${name}” não existe. Tenta ${group.prefix}ajuda.`, moderated: false };
  if (group.disabledCommands.includes(cmd.name)) return { reply: `Comando ${cmd.name} desligado neste grupo.`, moderated: false };
  if (roleRank[role] < roleRank[cmd.who]) return { reply: `Sem permissão: ${cmd.name} exige ${cmd.who}.`, moderated: false };
  if (planRank[group.plan] < planRank[cmd.plan ?? "free"]) return { reply: `Comando ${cmd.name} é do plano ${cmd.plan}. Upgrade no painel.`, moderated: false };
  const run = () => cmd.run({ group, memory, userId, userName, role, args, ai });
  return { reply: cmd.cost === "ai" ? await spendAi(group, run) : await run(), moderated: false };
}
async function spendAi(group: GroupState, fn: () => Promise<string> | string) {
  if (group.aiUsedToday >= PLANS[group.plan].aiPerDay) return "Limite de IA do dia atingido. Amanhã volta, ou usa BYOK/Pro.";
  group.aiUsedToday++; return fn();
}
