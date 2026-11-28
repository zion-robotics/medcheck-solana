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
    }
    setBusy(false);
  }

  const ready = code.trim() && product.trim() && expiry;
  return (
    <>
      <h1>Register or recall a batch</h1>
      <p className="lead">Connect Phantom on devnet. Only the wallet that registered a batch can recall it.</p>
      <label htmlFor="c">Batch code</label>
      <input id="c" value={code} onChange={(e) => setCode(e.target.value)} />
      <label htmlFor="p">Product name</label>
      <input id="p" value={product} onChange={(e) => setProduct(e.target.value)} maxLength={64} />
      <label htmlFor="e">Expiry date</label>
      <input id="e" type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
      <button disabled={busy || !ready} onClick={() => send((m) => registerIx(m, code, product.trim(), Math.floor(new Date(expiry).getTime() / 1000)))}>Register batch</button>
      <button className="alt" disabled={busy || !code.trim()} onClick={() => send((m) => recallIx(m, code))}>Recall batch</button>
      {err && <p className="err" role="alert">{err}</p>}
      {msg && <p className="meta">Confirmed. <a href={`https://explorer.solana.com/tx/${msg}?cluster=devnet`}>View transaction</a></p>}
    </>
  );
}
