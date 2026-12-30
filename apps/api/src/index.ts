/**
 * API Fastify do Bootron. Estado em memória no MVP sem WhatsApp;
 * Postgres/Redis sobem no Compose e o schema está em db/schema.sql.
 * Auth simples documentada (scrypt + token assinado) até Better Auth entrar.
 */
import Fastify from "fastify";
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { AiGateway, COMMANDS, MemoryStore, PERSONAS, PLANS, handleMessage, newGroup, type GroupState, type Plan, type Role } from "@bootron/core";

const ownerEmail = process.env.BOOTRON_OWNER_EMAIL ?? "thiago.pivatto@outlook.com";
const secret = process.env.BOOTRON_SESSION_SECRET ?? "dev-only-change-me-32-chars-minimum";
const hash = (pw: string, salt = randomBytes(16).toString("hex")) => `${salt}:${scryptSync(pw, salt, 64).toString("hex")}`;
const verify = (pw: string, stored: string) => { const [salt, h] = stored.split(":"); return !!h && timingSafeEqual(Buffer.from(h, "hex"), scryptSync(pw, salt, 64)); };
const sign = (email: string) => { const body = Buffer.from(JSON.stringify({ email, exp: Date.now() + 864e5 })).toString("base64url");
  return `${body}.${createHmac("sha256", secret).update(body).digest("base64url")}`; };
const authEmail = (req: any) => { const t = String(req.headers.authorization ?? "").replace("Bearer ", "");
  const [body, sig] = t.split("."); if (!body || sig !== createHmac("sha256", secret).update(body).digest("base64url")) return null;
  const data = JSON.parse(Buffer.from(body, "base64url").toString()); return data.exp > Date.now() ? data.email as string : null; };

export function buildApp() {
  const app = Fastify({ logger: false });
  const memory = new MemoryStore();
  const groups = new Map<string, GroupState>([["grupo-beta", newGroup()]]);
  const users = new Map<string, { passwordHash: string; role: Role }>();
  if (process.env.BOOTRON_OWNER_PASSWORD) users.set(ownerEmail, { passwordHash: hash(process.env.BOOTRON_OWNER_PASSWORD), role: "operator" });
  const ai = new AiGateway(process.env);
  app.addHook("onRequest", async (_req, reply) => { reply.header("access-control-allow-origin", "*");
    reply.header("access-control-allow-headers", "content-type,authorization"); reply.header("access-control-allow-methods", "GET,POST,PATCH,DELETE,OPTIONS"); });
  app.options("*", async (_req, reply) => reply.code(204).send());
  app.get("/health", async () => ({ ok: true, service: "bootron-api", whatsapp: "simulated", ai: ai.mode }));
  app.get("/personas", async () => PERSONAS);
  app.get("/plans", async () => PLANS);
  app.get("/commands", async () => COMMANDS.map(({ run, ...c }) => c));
  app.post("/auth/setup", async (req: any, reply) => {
    if (users.size) return reply.code(409).send({ error: "Setup já feito. Faça login e troque a senha se necessário." });
    const { email, password } = req.body ?? {};
    if (email !== ownerEmail) return reply.code(403).send({ error: "Setup só para o e-mail dono configurado." });
    if (!password || String(password).length < 12) return reply.code(400).send({ error: "Senha precisa de 12+ caracteres. Não reutilize senha de chat." });
    users.set(email, { passwordHash: hash(password), role: "operator" });
    return { token: sign(email), email, role: "operator", mustChangePassword: false };
  });
  app.post("/auth/login", async (req: any, reply) => {
    const { email, password } = req.body ?? {}; const user = users.get(email);
    if (!user || !verify(String(password ?? ""), user.passwordHash)) return reply.code(401).send({ error: "Credenciais inválidas." });
    return { token: sign(email), email, role: user.role };
  });
  app.post("/auth/change-password", async (req: any, reply) => {
    const email = authEmail(req); if (!email) return reply.code(401).send({ error: "Login necessário." });
    const { currentPassword, newPassword } = req.body ?? {}; const user = users.get(email)!;
    if (!verify(String(currentPassword ?? ""), user.passwordHash)) return reply.code(401).send({ error: "Senha atual inválida." });
    if (!newPassword || String(newPassword).length < 12) return reply.code(400).send({ error: "Nova senha precisa de 12+ caracteres." });
    user.passwordHash = hash(newPassword); return { ok: true };
  });
  app.get("/admin/overview", async (req: any, reply) => {
    if (authEmail(req) !== ownerEmail) return reply.code(401).send({ error: "Somente dono/operador." });
    return { ownerEmail, groups: [...groups.values()].map(g => ({ id: g.id, name: g.name, plan: g.plan, personaId: g.personaId, aiUsedToday: g.aiUsedToday, messages: g.messages.length })),
      sessions: [{ id: "simulada", channel: "whatsapp", status: "not-connected", pairing: "mock" }], ai: ai.mode };
  });
  app.post("/simulate", async (req: any) => {
    const b = req.body ?? {}; const group = groups.get(b.groupId ?? "grupo-beta") ?? newGroup(b.groupId ?? "grupo-beta");
    groups.set(group.id, group);
    const result = await handleMessage({ group, memory, userId: b.userId ?? "u1", userName: b.userName ?? "Thiago", role: b.role ?? "member", text: String(b.text ?? "!ajuda"), ai });
    return { ...result, group: { id: group.id, plan: group.plan, personaId: group.personaId, aiUsedToday: group.aiUsedToday } };
  });
  app.patch("/groups/:id", async (req: any, reply) => {
    if (!authEmail(req)) return reply.code(401).send({ error: "Login necessário." });
    const group = groups.get(req.params.id); if (!group) return reply.code(404).send({ error: "Grupo não encontrado." });
    Object.assign(group, { personaId: req.body?.personaId ?? group.personaId, plan: (req.body?.plan as Plan) ?? group.plan,
      disabledCommands: req.body?.disabledCommands ?? group.disabledCommands, moderation: { ...group.moderation, ...(req.body?.moderation ?? {}) } });
    return group;
  });
  app.get("/memory", async (req: any) => memory.list(req.query?.ownerId));
  app.delete("/memory/:id", async (req: any) => ({ ok: memory.remove(req.params.id) }));
  app.post("/support", async (req: any) => ({ reply: `Boot Ajuda: ${req.body?.question ? `sobre “${req.body.question}”, comece por docs/TUTORIAIS.md; sem WhatsApp real nesta fase.` : "pergunte algo."}` }));
  app.post("/sessions/pairing", async () => ({ status: "mock", pairingCode: "BOOT-RON1", note: "QR/pairing real entra com Baileys isolado; nenhum WhatsApp conectado agora." }));
  return app;
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.API_PORT ?? 3333);
  buildApp().listen({ port, host: "0.0.0.0" }).then(() => console.log(`Bootron API em http://localhost:${port}`));
}
