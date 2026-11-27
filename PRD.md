# Product requirements

## Problem
Fake and substandard drugs are common in Nigeria. Buyers and pharmacists have no quick way to confirm a batch is real, and many prefer to hear information in a local language.

## Users
- Pharmacist or patient: checks a batch before selling or taking it.
- Manufacturer or distributor: registers batches and recalls bad ones.
- Regulator or community: reports suspicious packs.

## Core flows
1. Verify: enter a batch code, get a verdict (genuine, recalled, expired, unregistered, flagged), hear it in the chosen language.
2. Register: connect Phantom, register a batch (product, expiry). Recall it later.
3. Report: submit a suspicious pack with product, description, location.
4. Dashboard: scans by verdict, latest alerts, latest reports.

## Success for the hackathon
- Deployed devnet program, live app, public repo.
- Each sponsor does visible work: Firecrawl (alerts), ElevenLabs (voice), Supabase (data).
- 3 minute demo covers a genuine, a recalled and an unregistered batch.

## Out of scope for now
Camera QR scanning, photo uploads, mainnet, regulator accounts, mobile app.
