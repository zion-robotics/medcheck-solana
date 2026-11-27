import { Connection, PublicKey, SystemProgram, TransactionInstruction } from "@solana/web3.js";
import { sha256 } from "@noble/hashes/sha256";
import { Buffer } from "buffer";

const enc = new TextEncoder();
export const PROGRAM_ID = new PublicKey(process.env.NEXT_PUBLIC_PROGRAM_ID || "11111111111111111111111111111111");
export const connection = new Connection(process.env.NEXT_PUBLIC_RPC_URL || "https://api.devnet.solana.com", "confirmed");

export const normalize = (code: string) => code.trim().toUpperCase();
export const batchHash = (code: string) => sha256(enc.encode(normalize(code)));
export const batchHashHex = (code: string) =>
  Array.from(batchHash(code)).map((b) => b.toString(16).padStart(2, "0")).join("");
export const batchPda = (code: string) =>
  PublicKey.findProgramAddressSync([enc.encode("batch"), batchHash(code)], PROGRAM_ID)[0];
const disc = (name: string) => sha256(enc.encode("global:" + name)).slice(0, 8);

export function registerIx(m: PublicKey, code: string, product: string, expiry: number) {
  const p = enc.encode(product);
  const len = new Uint8Array(4);
  new DataView(len.buffer).setUint32(0, p.length, true);
  const exp = new Uint8Array(8);
  new DataView(exp.buffer).setBigInt64(0, BigInt(expiry), true);
  const data = Buffer.concat([disc("register_batch"), batchHash(code), len, p, exp].map((x) => Buffer.from(x)));
  return new TransactionInstruction({
    programId: PROGRAM_ID,
    keys: [
      { pubkey: batchPda(code), isSigner: false, isWritable: true },
      { pubkey: m, isSigner: true, isWritable: true },
      { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
    ],
    data,
  });
}

export function recallIx(m: PublicKey, code: string) {
  return new TransactionInstruction({
    programId: PROGRAM_ID,
    keys: [
      { pubkey: batchPda(code), isSigner: false, isWritable: true },
      { pubkey: m, isSigner: true, isWritable: false },
    ],
    data: Buffer.from(disc("recall_batch")),
  });
}

export function decodeBatch(data: Uint8Array) {
  const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let o = 8;
  const manufacturer = new PublicKey(data.slice(o, o + 32)).toBase58();
  o += 64; // manufacturer + batch_hash
  const len = dv.getUint32(o, true);
  o += 4;
  const product = new TextDecoder().decode(data.slice(o, o + len));
  o += len;
  const expiry = Number(dv.getBigInt64(o, true));
  o += 8;
  const recalled = data[o] === 1;
  o += 1;
  const registeredAt = Number(dv.getBigInt64(o, true));
  return { manufacturer, product, expiry, recalled, registeredAt };
}
