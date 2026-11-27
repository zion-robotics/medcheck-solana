# Schema

Run `supabase/schema.sql` in the Supabase SQL editor.

## scans
| column | type | note |
|---|---|---|
| id | uuid | primary key |
| code_hash | text | sha256 hex of the batch code |
| status | text | genuine, recalled, expired, unregistered, flagged |
| product | text | nullable |
| lang | text | en, pcm, yo, ha, ig |
| created_at | timestamptz | default now() |

## alerts
| column | type | note |
|---|---|---|
| id | uuid | primary key |
| title | text | alert headline |
| url | text | unique |
| source | text | firecrawl or seed |
| scraped_at | timestamptz | default now() |

## reports
| column | type | note |
|---|---|---|
| id | uuid | primary key |
| product | text | |
| description | text | |
| location | text | |
| created_at | timestamptz | default now() |

## On-chain account: Batch
manufacturer (32), batch_hash (32), product (4 + up to 64), expiry i64, recalled bool, registered_at i64, bump u8. Plus the 8 byte Anchor discriminator.
