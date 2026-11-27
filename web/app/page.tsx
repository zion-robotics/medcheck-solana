"use client";
import { useRef, useState } from "react";
import { LANGS, Lang } from "@/lib/messages";

const SEAL: Record<string, string> = {
  genuine: "Genuine", recalled: "Recalled", expired: "Expired", unregistered: "Not registered", flagged: "Flagged",
};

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
    const r = await fetch("/api/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, product, lang }) });
    const j = await r.json();
    setBusy(false);
    if (!r.ok) return setErr(j.error || "Something went wrong. Try again.");
    setRes(j);
    speak(j.message);
  }

  return (
    <>
      <h1>Is this drug batch real?</h1>
      <p className="lead">Enter the batch code from the pack. You get a verdict on screen and spoken aloud.</p>
      <label htmlFor="code">Batch code</label>
      <input id="code" value={code} onChange={(e) => setCode(e.target.value)} placeholder="MC-DEMO-001" />
      <label htmlFor="product">Product name (optional)</label>
      <input id="product" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="Paracetamol 500mg" />
      <label htmlFor="lang">Voice language</label>
      <select id="lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
        {Object.entries(LANGS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      <button onClick={verify} disabled={busy || !code.trim()}>{busy ? "Checking..." : "Verify batch"}</button>
      {err && <p className="err" role="alert">{err}</p>}
      {res && (
        <section aria-live="polite">
          <div className={`seal ${res.status}`}>{SEAL[res.status]}</div>
          <p className="verdict">{res.message}</p>
          {res.product && <p className="meta">Product: {res.product}</p>}
          {res.expiry && <p className="meta">Expires: {new Date(res.expiry * 1000).toLocaleDateString()}</p>}
          {res.alerts?.map((a: any) => <p key={a.url} className="meta">Alert: <a href={a.url}>{a.title}</a></p>)}
          <button className="alt" onClick={() => speak(res.message)}>Play again</button>
        </section>
      )}
      <audio ref={audio} />
    </>
  );
}
