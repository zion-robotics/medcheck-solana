import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

const DATE = /\b\d{1,2}-[A-Za-z]{3}-\d{2}\b/;

export async function POST(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const target = process.env.FIRECRAWL_TARGET_URL!;
  const r = await fetch("https://api.firecrawl.dev/v1/scrape", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ url: target, formats: ["markdown"], onlyMainContent: false, waitFor: 5000 }),
  });
  if (!r.ok) return NextResponse.json({ error: "Firecrawl request failed" }, { status: 502 });
  const md: string = (await r.json())?.data?.markdown ?? "";

  const found = new Map<string, { title: string; url: string; source: string }>();
  for (const line of md.split("\n")) {
    if (!line.startsWith("|") || !DATE.test(line)) continue;
    const cells = line.split("|").map((c) => c.trim()).filter(Boolean);
    const cell = cells.find((c) => c.length > 30 && /Alert|Recall|Blacklist|Notice/i.test(c));
    if (!cell) continue;
    const link = cell.match(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)(?:\s+"[^"]*")?\)/);
    const title = (link ? link[1] : cell).replace(/<br>/g, " ").replace(/\s+/g, " ").trim();
    const url = link ? link[2] : `${target}#${encodeURIComponent(title.slice(0, 80))}`;
    found.set(url, { title, url, source: "firecrawl" });
  }
  const rows = Array.from(found.values());
  if (rows.length) {
    const { error } = await db().from("alerts").upsert(rows, { onConflict: "url" });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({
    saved: rows.length,
    mdLength: md.length,
    sampleRows: md.split("\n").filter((l) => DATE.test(l)).slice(0, 2).map((l) => l.slice(0, 300)),
  });
}
