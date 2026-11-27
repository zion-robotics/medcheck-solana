"use client";
import { useState } from "react";

export default function Report() {
  const [f, setF] = useState({ product: "", description: "", location: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });

  async function submit() {
    setErr(""); setMsg("");
    const r = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
    const j = await r.json();
    if (!r.ok) return setErr(j.error);
    setMsg("Report sent. Thank you."); setF({ product: "", description: "", location: "" });
  }

  return (
    <>
      <h1>Report a suspicious pack</h1>
      <p className="lead">Tell us what you saw. Reports appear on the dashboard.</p>
      <label htmlFor="rp">Product name</label>
      <input id="rp" value={f.product} onChange={set("product")} />
      <label htmlFor="rd">What looked wrong</label>
      <textarea id="rd" rows={4} value={f.description} onChange={set("description")} />
      <label htmlFor="rl">Where you found it</label>
      <input id="rl" value={f.location} onChange={set("location")} />
      <button onClick={submit}>Send report</button>
      {err && <p className="err" role="alert">{err}</p>}
      {msg && <p className="meta">{msg}</p>}
    </>
  );
}
