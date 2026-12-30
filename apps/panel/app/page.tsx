"use client";
import { useEffect, useState } from "react";
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333";
const personas = ["amigo-grosso", "classico", "suporte", "mordomo"];
export default function Page() {
  const [email, setEmail] = useState("thiago.pivatto@outlook.com");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [persona, setPersona] = useState(personas[0]);
  const [text, setText] = useState("!ajuda");
  const [out, setOut] = useState("Simule um comando sem WhatsApp real.");
  const [support, setSupport] = useState("");
  useEffect(() => { setToken(localStorage.getItem("bootron-token") ?? ""); }, []);
  async function call(path: string, body?: unknown, method = "POST") {
    const res = await fetch(`${API}${path}`, { method, headers: { "content-type": "application/json", authorization: token ? `Bearer ${token}` : "" },
      body: body ? JSON.stringify(body) : undefined });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? `Erro ${res.status}`);
    return data;
  }
  async function auth(path: string) {
    try { const d = await call(path, { email, password }); setToken(d.token); localStorage.setItem("bootron-token", d.token); setOut(`Logado como ${d.email} (${d.role}).`); }
    catch (e: any) { setOut(e.message); }
  }
  return <main className="mx-auto max-w-6xl p-5 md:p-10">
    <header className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-3xl bg-volt text-4xl font-black text-void">B</div>
      <div><h1 className="text-4xl font-black">Bootron</h1><p className="text-slate-300">Seu grupo, com um cérebro a mais.</p></div></header>
    <section className="mt-8 grid gap-5 md:grid-cols-3">
      <div className="card"><h2 className="text-xl font-bold">Dono / cliente</h2>
        <input className="input mt-3" value={email} onChange={e => setEmail(e.target.value)} aria-label="E-mail" />
        <input className="input mt-2" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Senha forte (12+)" aria-label="Senha" />
        <div className="mt-3 flex gap-2"><button className="btn" onClick={() => auth("/auth/setup")}>Primeiro acesso</button>
        <button className="btn" onClick={() => auth("/auth/login")}>Entrar</button></div>
        <p className="mt-3 text-sm text-slate-400">Troque qualquer senha temporária. Nunca reutilize senha enviada em chat.</p></div>
      <div className="card"><h2 className="text-xl font-bold">Persona</h2>
        <select className="input mt-3" value={persona} onChange={e => setPersona(e.target.value)}>{personas.map(p => <option key={p}>{p}</option>)}</select>
        <button className="btn mt-3" onClick={async () => { try { await call("/groups/grupo-beta", { personaId: persona }, "PATCH"); setOut(`Persona ${persona} salva.`); } catch (e: any) { setOut(e.message); } }}>Salvar persona</button>
        <p className="mt-3 text-sm text-slate-400">Planos: Free · Pro R$ 9,90/mês · +R$ 4,90/grupo · BYOK.</p></div>
      <div className="card"><h2 className="text-xl font-bold">Conexão</h2>
        <p className="mt-2 text-slate-300">WhatsApp simulado nesta fase. QR/pairing real entra com Baileys isolado.</p>
        <button className="btn mt-3" onClick={async () => setOut(JSON.stringify(await call("/sessions/pairing", {})))}>Gerar pairing mock</button></div>
    </section>
    <section className="card mt-5"><h2 className="text-xl font-bold">Simulador do grupo</h2>
      <div className="mt-3 flex flex-col gap-2 md:flex-row"><input className="input" value={text} onChange={e => setText(e.target.value)} />
      <button className="btn" onClick={async () => { const d = await call("/simulate", { text, role: "owner" }); setOut(d.reply ?? "Sem resposta."); }}>Enviar</button></div>
      <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-black/40 p-4 text-sm">{out}</pre></section>
    <section className="card mt-5"><h2 className="text-xl font-bold">Boot Ajuda</h2>
      <div className="mt-3 flex flex-col gap-2 md:flex-row"><input className="input" value={support} onChange={e => setSupport(e.target.value)} placeholder="Como conecto meu grupo?" />
      <button className="btn" onClick={async () => setOut((await call("/support", { question: support })).reply)}>Perguntar</button></div></section>
  </main>;
}
