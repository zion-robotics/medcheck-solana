# MedCheck

Counterfeit drug verification on Solana, with voice verdicts in Nigerian languages.

A manufacturer registers a drug batch on-chain. Anyone can check a batch code and hear the result spoken in English, Pidgin, Yoruba, Hausa or Igbo. Public NAFDAC alerts are scraped so fakes are flagged even when a batch was never registered.

Built for the Dev3Pack Global Hackathon (27-29 Nov 2026). Open source, MIT licensed.

## Stack
- Solana (Anchor program, devnet): tamper-proof batch registry
- Next.js on Vercel: app and API routes
- Supabase: scan history, alerts, suspicious-pack reports
- Firecrawl: scrapes NAFDAC alerts
- ElevenLabs: spoken verdicts

## Repo
- `program/` Anchor program (`register_batch`, `recall_batch`)
- `web/` Next.js app
- `supabase/schema.sql` database
- `BUILD.md` setup and deploy steps. Start there.
- `PRD.md`, `ARCHITECTURE.md`, `SCHEMA.md`, `DESIGN.md`, `SUBMISSION.md`

## Run
See `BUILD.md`.
