# Build and deploy

Windows notes: run the web app in CMD or PowerShell. Build and deploy the Anchor program inside WSL (Ubuntu).

## 1. Push to GitHub
```
git init
git add .
git commit -m "MedCheck initial"
git branch -M main
git remote add origin https://github.com/<you>/medcheck.git
git push -u origin main
```
Keep the repo public.

## 2. Supabase
Create a project, open the SQL editor, run `supabase/schema.sql`. Copy the project URL and the service role key.

## 3. Solana program (WSL)
Install Rust, Solana CLI and Anchor 0.30.1 (anchor-lang.com/docs/installation).
```
cd program
solana config set --url devnet
solana-keygen new          # skip if you already have a dev keypair
solana airdrop 2           # or use faucet.solana.com
anchor keys sync           # writes the real program id into lib.rs and Anchor.toml
anchor build
anchor deploy
```
Copy the program id. Deploy needs a few SOL; fund from the faucet if it fails.

## 4. Environment
Copy `.env.example` to `web/.env.local` and fill it in. Set `NEXT_PUBLIC_PROGRAM_ID` to the deployed id.

## 5. Run locally (CMD)
```
cd web
npm install
npm run dev
```
Open http://localhost:3000. In Phantom, switch to devnet and use the dev wallet.

## 6. Seed a demo batch
Open `/manufacturer`, register code `MC-DEMO-001`, product `Paracetamol 500mg`, any future expiry. Register another and recall it. Verify all three cases on `/`.

## 7. Load alerts
Set `FIRECRAWL_TARGET_URL` to the NAFDAC alerts page, then:
```
curl.exe -X POST http://localhost:3000/api/scrape -H "Authorization: Bearer <CRON_SECRET>"
```
If scraping fails, the seeded demo alerts from `schema.sql` still work.

## 8. Vercel
Import the GitHub repo. Set Root Directory to `web`. Add every variable from `.env.example`. Deploy, then re-run step 7 against the live URL.

## 9. Voices
Default model is `eleven_multilingual_v2`. Test each language. If Yoruba, Hausa or Igbo sound wrong, try `ELEVENLABS_MODEL=eleven_v3` or remove that language from `web/lib/messages.ts`. Have a native speaker check the translated sentences in that file.
