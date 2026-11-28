"use client";
import { useState } from "react";
import { PublicKey, Transaction, TransactionInstruction } from "@solana/web3.js";
import { connection, registerIx, recallIx } from "@/lib/solana";

export default function Manufacturer() {
  const [code, setCode] = useState("");
  const [product, setProduct] = useState("");
  const [expiry, setExpiry] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(build: (m: PublicKey) => TransactionInstruction) {
    setBusy(true); setErr(""); setMsg("");
    try {
      const sol = (window as any).solana;
      if (!sol?.isPhantom) throw new Error("Install Phantom and switch it to devnet.");
      const { publicKey } = await sol.connect();
      const m = new PublicKey(publicKey.toString());
      const tx = new Transaction().add(build(m));
      tx.feePayer = m;
      const bh = await connection.getLatestBlockhash();
      tx.recentBlockhash = bh.blockhash;
      const sim = await connection.simulateTransaction(tx);
      if (sim.value.err) throw new Error("Simulation failed: " + JSON.stringify(sim.value.err) + " | " + (sim.value.logs || []).slice(-4).join(" | "));
      const signed = await sol.signTransaction(tx);
      const signature = await connection.sendRawTransaction(signed.serialize(), { skipPreflight: true, maxRetries: 5 });
      await connection.confirmTransaction({ signature, blockhash: bh.blockhash, lastValidBlockHeight: bh.lastValidBlockHeight }, "confirmed");
      setMsg(signature);
    } catch (e: any) {
      setErr(e?.message || "Transaction failed. Check your devnet balance and the batch code.");
    } finally { setBusy(false); }
  }

  const ready = code.trim() && product.trim() && expiry;
  return <div className="page-shell subpage">
    <div className="eyebrow">For trusted suppliers</div>
    <h1 className="page-title">Keep every batch accountable.</h1>
    <p className="lead">Register a product batch on the shared record, or flag one for recall. You&apos;ll review and approve each action with your Phantom wallet on devnet.</p>
    <section className="form-card" aria-label="Batch registration and recall">
      <div className="card-heading"><div><h2>Batch controls</h2><p>Batch records are permanent once confirmed.</p></div><span className="secure-tag">Solana devnet</span></div>
      <div className="form-grid">
        <div className="full"><label htmlFor="c">Batch code</label><input id="c" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter batch code" autoComplete="off"/></div>
        <div><label htmlFor="p">Product name</label><input id="p" value={product} onChange={(e) => setProduct(e.target.value)} maxLength={64} placeholder="Product name"/></div>
        <div><label htmlFor="e">Expiry date</label><input id="e" type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)}/></div>
      </div>
      <div className="action-row">
        <button disabled={Boolean(busy || !ready)} onClick={() => send((m) => registerIx(m, code, product.trim(), Math.floor(new Date(expiry).getTime() / 1000)))}>{busy ? <><span className="loading-mark" aria-hidden="true"/>Confirming…</> : "Register batch"}</button>
        <button className="alt" disabled={busy || !code.trim()} onClick={() => send((m) => recallIx(m, code))}>Recall batch</button>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      {msg && <p className="notice" role="status">Batch action confirmed. <a href={`https://explorer.solana.com/tx/${msg}?cluster=devnet`} target="_blank" rel="noreferrer">View transaction ↗</a></p>}
    </section>
  </div>;
}
