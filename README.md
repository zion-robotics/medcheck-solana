# MedCheck

Counterfeit drug verification on Solana, with voice verdicts in Nigerian languages.

A manufacturer registers a drug batch on-chain. Anyone can check a batch code and get a verdict on screen, spoken aloud by the browser's built-in voice. Public NAFDAC alerts are scraped so fakes are flagged even when a batch was never registered.

Built for the Dev3Pack Global Hackathon (27-29 Nov 2026). Open source, MIT licensed.

## Stack
- Solana (Anchor program, devnet): tamper-proof batch registry
- Next.js on Vercel: app and API routes
- Supabase: scan history, alerts, suspicious-pack reports
- Firecrawl: scrapes NAFDAC alerts

## Repo
- `program/` Anchor program (`register_batch`, `recall_batch`)
- `web/` Next.js app
- `supabase/schema.sql` database
- `BUILD.md` setup and deploy steps. Start there.
- `PRD.md`, `ARCHITECTURE.md`, `SCHEMA.md`, `DESIGN.md`, `SUBMISSION.md`

## Run
See `BUILD.md`.

## Where each sponsor is used
- **Solana:** `program/programs/medcheck/src/lib.rs` is the Anchor program. Batches are PDAs, and verification reads them on chain.
- **Firecrawl:** `web/app/api/scrape/route.ts` scrapes NAFDAC recalls and safety alerts into the alerts table.
- **Supabase:** `supabase/schema.sql` and `web/lib/supabase.ts` store scans, alerts and reports and power the dashboard.

**Program ID (devnet):** `4Y6YWxqFZWV3WVjBLmVbgTdTYU2EHdgVUY2sf4eeUj4t`

**Live app:** https://medcheck-solana.vercel.app
