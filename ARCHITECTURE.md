# Architecture

```
Browser (Next.js)
  /            verify page
  /manufacturer register / recall (Phantom signs)
  /report, /dashboard
      |
      v
Next.js API routes (Vercel, server-side keys)
  /api/verify  -> Solana RPC (read PDA) + Supabase (alerts, log scan)
  /api/speak   -> ElevenLabs text-to-speech
  /api/scrape  -> Firecrawl -> Supabase alerts
  /api/report  -> Supabase reports
      |
      v
Solana devnet: medcheck program      Supabase Postgres
```

## On-chain
- Account: `Batch` PDA, seeds `["batch", sha256(code)]`. The raw code is never stored on chain.
- Fields: manufacturer, batch_hash, product (max 64), expiry (unix), recalled, registered_at, bump.
- Instructions: `register_batch(batch_hash, product, expiry)`, `recall_batch()`. Only the registering manufacturer can recall.
- Verification is a plain account read, so scanners need no wallet and pay no fee.

## Verdict logic
1. Batch account exists: recalled, else expired if expiry passed, else genuine.
2. No account: if the product name matches a scraped alert, flagged. Otherwise unregistered.

## Client without IDL
The web app builds instructions and decodes accounts by hand (Anchor discriminator = first 8 bytes of sha256("global:<name>")), so no IDL copy step is needed.

## Security notes
- Service role key and API keys live only in server routes.
- Tables use RLS with no public policies; only the server writes and reads.
- `/api/scrape` requires a bearer secret.
