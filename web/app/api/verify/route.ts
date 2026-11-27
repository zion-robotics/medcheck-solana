import { NextResponse } from "next/server";
import { connection, batchPda, batchHashHex, decodeBatch } from "@/lib/solana";
import { db } from "@/lib/supabase";
import { MESSAGES, Lang, Status } from "@/lib/messages";

export async function POST(req: Request) {
  const { code, product, lang } = await req.json();
  if (!code || typeof code !== "string") {
    return NextResponse.json({ error: "Enter a batch code." }, { status: 400 });
  }
  const l: Lang = lang in MESSAGES ? lang : "en";
  try {
    const info = await connection.getAccountInfo(batchPda(code));
    let status: Status;
    let name = String(product || "").trim();
    let batch: ReturnType<typeof decodeBatch> | null = null;
    if (info) {
      batch = decodeBatch(info.data);
      name = batch.product;
      status = batch.recalled ? "recalled" : batch.expiry < Date.now() / 1000 ? "expired" : "genuine";
    } else {
      status = "unregistered";
    }
    const word = name.split(" ")[0];
    const { data } = word
      ? await db().from("alerts").select("title,url").ilike("title", `%${word}%`).limit(3)
      : { data: [] };
    const alerts = data ?? [];
    if (status === "unregistered" && alerts.length) status = "flagged";
    await db().from("scans").insert({ code_hash: batchHashHex(code), status, product: name || null, lang: l });
    return NextResponse.json({
      status, product: name, message: MESSAGES[l][status], alerts,
      expiry: batch?.expiry ?? null, manufacturer: batch?.manufacturer ?? null,
    });
  } catch (e) {
    return NextResponse.json({ error: "Could not reach the registry. Try again." }, { status: 502 });
  }
}
