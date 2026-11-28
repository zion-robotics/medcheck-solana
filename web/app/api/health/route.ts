import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

export async function GET() {
  const url = process.env.SUPABASE_URL || "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const r = await db().from("alerts").select("title").limit(2);
  return NextResponse.json({
    urlSeen: url.slice(0, 40),
    urlLength: url.length,
    keyLength: key.length,
    keyStart: key.slice(0, 6),
    error: r.error,
    rows: r.data,
  });
}
