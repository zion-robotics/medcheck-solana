import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

const KEYWORDS = /alert|recall|fake|counterfeit|falsified|withdraw|substandard/i;

export async function POST(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const r = await fetch("https://api.firecrawl.dev/v1/scrape", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ url: process.env.FIRECRAWL_TARGET_URL, formats: ["markdown"], onlyMainContent: false, waitFor: 5000 }),
  });
  if (!r.ok) return NextResponse.json({ error: "Firecrawl request failed" }, { status: 502 });
  const md: string = (await r.json())?.data?.markdown ?? "";
  const rows: { title: string; url: string; source: string }[] = [];
  for (const m of md.matchAll(/\[([^\]]{12,200})\]\((https?:\/\/[^)\s]+)\)/g)) {
    if (m[1].length > 30 && KEYWORDS.test(m[1])) rows.push({ title: m[1].trim(), url: m[2], source: "firecrawl" });
  }
  const i = md.search(/Public Alert|Alert No/i);
return NextResponse.json({ saved: rows.length, mdLength: md.length, found: i, sample: i >= 0 ? md.slice(Math.max(0, i - 300), i + 900) : md.slice(8000, 9500) });;
}
