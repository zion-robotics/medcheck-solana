export async function POST(req: Request) {
  const { text } = await req.json();
  if (!text || text.length > 300) return new Response("Bad text", { status: 400 });
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVENLABS_VOICE_ID}`, {
    method: "POST",
    headers: {
      "xi-api-key": process.env.ELEVENLABS_API_KEY!,
      "Content-Type": "application/json",
      Accept: "audio/mpeg",
    },
    body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_MODEL || "eleven_multilingual_v2" }),
  });
if (!r.ok) return new Response(`ElevenLabs ${r.status}: ${await r.text()}`, { status: 502 });
  return new Response(r.body, { headers: { "Content-Type": "audio/mpeg" } });
}
