"use client";
import { useState } from "react";

export default function Report() {
  const [f, setF] = useState({ product: "", description: "", location: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });

  async function submit() {
    setErr(""); setMsg(""); setBusy(true);
    try {
      const r = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const j = await r.json();
      if (!r.ok) { setErr(j.error || "Your report couldn’t be sent. Please try again."); return; }
      setMsg("Report sent. Thank you for helping keep our community safe."); setF({ product: "", description: "", location: "" });
    } catch {
      setErr("We couldn’t reach the reporting service. Please try again.");
    } finally { setBusy(false); }
  }

  return <div className="page-shell subpage">
    <div className="eyebrow">Your report matters</div>
    <h1 className="page-title">Something doesn&apos;t look right?</h1>
    <p className="lead">A suspicious pack is worth reporting. Share what you noticed so it can be reviewed and help others make informed choices.</p>
    <section className="form-card" aria-label="Report a suspicious medicine pack">
      <div className="card-heading"><div><h2>Tell us what happened</h2><p>Include as much detail as you feel comfortable sharing.</p></div></div>
      <label htmlFor="rp">Product name</label><input id="rp" value={f.product} onChange={set("product")} placeholder="Name on the packaging"/>
      <label htmlFor="rd">What looked wrong?</label><textarea id="rd" rows={4} value={f.description} onChange={set("description")} placeholder="Describe the packaging, seal, or other concern"/>
      <label htmlFor="rl">Where did you find it?</label><input id="rl" value={f.location} onChange={set("location")} placeholder="City, shop, or region (optional)"/>
      <button onClick={submit} disabled={busy || !f.product.trim() || !f.description.trim()}>{busy ? <><span className="loading-mark" aria-hidden="true"/>Sending report…</> : <>Send report <span className="button-arrow" aria-hidden="true">→</span></>}</button>
      {err && <p className="err" role="alert">{err}</p>}
      {msg && <p className="notice" role="status">{msg}</p>}
    </section>
  </div>;
}
