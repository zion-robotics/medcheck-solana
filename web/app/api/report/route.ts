import { NextResponse } from "next/server";
import { db } from "@/lib/supabase";

export async function POST(req: Request) {
  const { product, description, location } = await req.json();
  if (!product) return NextResponse.json({ error: "Enter the product name." }, { status: 400 });
  const { error } = await db().from("reports").insert({
    product: String(product).slice(0, 120),
    description: String(description || "").slice(0, 1000),
    location: String(location || "").slice(0, 120),
  });
  if (error) return NextResponse.json({ error: "Could not save the report." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
