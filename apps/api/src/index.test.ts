import { describe, expect, it } from "vitest";
import { buildApp } from "./index.js";
describe("Bootron API", () => {
  it("health, setup forte, login, admin e simulação", async () => {
    process.env.BOOTRON_OWNER_EMAIL = "thiago.pivatto@outlook.com";
    const app = buildApp();
    expect((await app.inject({ url: "/health" })).json().ok).toBe(true);
    const weak = await app.inject({ method: "POST", url: "/auth/setup", payload: { email: "thiago.pivatto@outlook.com", password: "curta" } });
    expect(weak.statusCode).toBe(400);
    const setup = await app.inject({ method: "POST", url: "/auth/setup", payload: { email: "thiago.pivatto@outlook.com", password: "senha-forte-de-teste-123" } });
    expect(setup.statusCode).toBe(200);
    const token = setup.json().token;
    const admin = await app.inject({ url: "/admin/overview", headers: { authorization: `Bearer ${token}` } });
    expect(admin.json().ownerEmail).toBe("thiago.pivatto@outlook.com");
    const sim = await app.inject({ method: "POST", url: "/simulate", payload: { text: "!ssom 0:42-0:47" } });
    expect(sim.json().reply).toContain("Figurinha com som");
    await app.close();
  });
});
