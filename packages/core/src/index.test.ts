import { describe, expect, it } from "vitest";
import { handleMessage, MemoryStore, newGroup } from "./index.js";
const setup = () => ({ group: newGroup(), memory: new MemoryStore() });
describe("Bootron core", () => {
  it("ajuda lista comandos e ping responde", async () => {
    const s = setup();
    expect((await handleMessage({ ...s, userId: "u1", text: "!ping" })).reply).toContain("pong");
    expect((await handleMessage({ ...s, userId: "u1", text: "!ajuda" })).reply).toContain("ssom");
  });
  it("memória, resumo, xp e pendências", async () => {
    const s = setup();
    await handleMessage({ ...s, userId: "u1", userName: "Thi", text: "!lembrar apelido é Thi" });
    expect((await handleMessage({ ...s, userId: "u1", text: "!memoria" })).reply).toContain("Thi");
    expect((await handleMessage({ ...s, userId: "u1", text: "!resumo" })).reply).toContain("Resumo");
    expect((await handleMessage({ ...s, userId: "u1", text: "!xp" })).reply).toContain("XP");
  });
  it("permissão, plano, moderação e ssom", async () => {
    const s = setup();
    expect((await handleMessage({ ...s, userId: "u1", text: "!persona suporte" })).reply).toContain("Sem permissão");
    expect((await handleMessage({ ...s, userId: "u1", text: "!tts oi" })).reply).toContain("plano pro");
    expect((await handleMessage({ ...s, userId: "u1", text: "veja https://spam.example" })).moderated).toBe(true);
    expect((await handleMessage({ ...s, userId: "u1", text: "!ssom 0:42-0:47" })).reply).toContain("0:42");
  });
});
