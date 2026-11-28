"use client";
import { useRef, useState } from "react";
import { LANGS, Lang } from "@/lib/messages";

const SEAL: Record<string, string> = { genuine: "Genuine", recalled: "Recalled", expired: "Expired", unregistered: "Unregistered", flagged: "Flagged" };

function ShieldIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 20 6v6.2c0 4.8-3.2 8.4-8 10.8-4.8-2.4-8-6-8-10.8V6l8-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m8 12 2.5 2.5L16 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function Verify() {
  const [code, setCode] = useState("");
  const [product, setProduct] = useState("");
  const [lang, setLang] = useState<Lang>("en");
  const [res, setRes] = useState<any>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  async function speak(text: string) {
    try {
      const r = await fetch("/api/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      if (!r.ok) throw new Error();
      audio.current!.src = URL.createObjectURL(await r.blob());
      await audio.current!.play();
    } catch {
      speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  }

  async function verify() {
    setBusy(true); setErr(""); setRes(null);
    try {
      const r = await fetch("/api/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, product, lang }) });
      const j = await r.json();
      if (!r.ok) { setErr(j.error || "Something went wrong. Try again."); return; }
      setRes(j);
      speak(j.message);
    } catch {
      setErr("We couldn’t reach the verification service. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="page-shell">
      <section className="home-grid" aria-labelledby="home-title">
        <div className="hero-copy">
          <div className="eyebrow">Medicine you can trust</div>
          <h1 id="home-title">Know what&apos;s in your <span>medicine.</span></h1>
          <p className="lead">One quick check can make all the difference. Verify a batch against its secure record and get a clear answer, read or spoken aloud.</p>
          <div className="hero-kicker"><span className="pulse-dot" aria-hidden="true"/>A safer way to check what matters</div>
        </div>
        <section className="verify-card" aria-label="Verify a medicine batch">
          <div className="card-heading">
            <div><h2>Check a medicine</h2><p>Enter the batch details from the pack.</p></div>
            <span className="secure-tag"><ShieldIcon/> Secure check</span>
          </div>
          <label htmlFor="code">Batch code</label>
          <input id="code" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229 && code.trim() && !busy) verify(); }} placeholder="e.g. MC-DEMO-001" autoComplete="off" />
          <label htmlFor="product">Product name <span className="meta">(optional)</span></label>
          <input id="product" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. Paracetamol 500mg" />
          <label htmlFor="lang">Spoken result language</label>
          <select id="lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {Object.entries(LANGS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button onClick={verify} disabled={busy || !code.trim()} aria-live="polite">
            {busy ? <><span className="loading-mark" aria-hidden="true"/>Checking batch…</> : <>Verify this batch <span className="button-arrow" aria-hidden="true">→</span></>}
          </button>
          {err && <p className="err" role="alert">{err}</p>}
          {res && <section className="result-card" aria-live="polite" aria-label="Verification result">
            <div className={`seal ${res.status}`}>{SEAL[res.status] || "Review"}</div>
            <p className="verdict">{res.message}</p>
            {res.product && <p className="meta">Product: {res.product}</p>}
            {res.expiry && <p className="meta">Expires: {new Date(res.expiry * 1000).toLocaleDateString()}</p>}
            {res.alerts?.map((a: any) => <p className="meta" key={a.url}>Alert: <a href={a.url} target="_blank" rel="noreferrer">{a.title}</a></p>)}
            <button className="alt" onClick={() => speak(res.message)}>Play result again</button>
          </section>}
          <audio ref={audio} />
        </section>
      </section>
      <div className="trust-strip" aria-label="About MedCheck">
        <div className="trust-item"><span className="trust-icon"><ShieldIcon/></span>Tamper-resistant records</div>
        <div className="trust-item"><span className="trust-icon" aria-hidden="true">◎</span>Easy-to-understand results</div>
        <div className="trust-item"><span className="trust-icon" aria-hidden="true">◖</span>Hear it in your language</div>
      </div>
      <section className="proof-section"><h2>Confidence, from pack to <span>patient.</span></h2><p>MedCheck helps people make informed choices by checking medicine batches against their registration and recall status. If something doesn&apos;t look right, report it so the community can stay informed.</p></section>
    </div>
  );
}
