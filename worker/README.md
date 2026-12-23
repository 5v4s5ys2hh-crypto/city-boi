# City Boi's own Worker

`cityboi.js` is City Boi's own Cloudflare Worker. It is separate from Big Plans:
nothing is shared, and Big Plans' Worker is never changed.

It does two things:
- `POST /ai/<device code>`: the AI helper, free AIs only. Tries the app's pick first, then
  Gemini (secret `GEMINI_KEY`), Groq (`GROQ_KEY`), OpenRouter free models (`OPENROUTER_KEY`)
  and Cloudflare Workers AI (binding `AI`). Photos and Google Search use Gemini only.
  Daily cap per device:
  `AI_DAILY` (default 80).
- `/ig/<code>`: My stats and Watchlist from Instagram, read-only (no posting, replies or DMs).
  It needs the secrets `META_TOKEN` (a system-user token from Meta Business Suite with only
  instagram_basic, instagram_manage_insights, pages_read_engagement, pages_show_list) and
  `IG_CODE` (your device code from City Boi). Routes: `?part=profile|posts|audience|stories`,
  `/user/<name>`, `/tag/<tag>`, `/tags`, `POST /watch`. Results are kept in KV.

## Set up (Cloudflare dashboard, free plan)
1. Workers & Pages → Create → Worker → name it `cityboi` → Deploy.
2. Edit code → delete everything → paste `cityboi.js` → Deploy.
3. Storage & Databases → KV → Create a namespace called `cityboi`.
4. Your Worker → Settings → Bindings → Add → KV namespace → variable name `SUBS` → pick `cityboi`.
5. (Optional backup AI) Bindings → Add → Workers AI → variable name `AI`.
6. Settings → Variables and Secrets → Add → type Secret → `GEMINI_KEY` (from Google AI Studio).
   Optional free backups, each its own Secret: `GROQ_KEY` (console.groq.com → API Keys) and
   `OPENROUTER_KEY` (openrouter.ai → Keys). Use keys made only for City Boi.
7. (For My stats) add the secrets `META_TOKEN` and `IG_CODE`, and
   Settings → Trigger events → Cron → `0 * * * *` (every hour: saves story stats before they
   vanish; refreshes profile and posts at 03:00, audience 04:00, watchlist 05:00, hashtags 06:00 Riyadh).
8. In City Boi: ⚙️ → AI helper → paste `https://cityboi.<your-subdomain>.workers.dev` → Save → Test it.

Never put keys in this repo. They only go in Cloudflare's Variables and Secrets.

## Free AI models change
Companies retire free models every few months. Version 3 of this Worker copes by itself: it tries the usual names, and when they
are gone it asks each company which models exist today and uses a free one (OpenRouter: only ids ending in `:free`).
To force a model, add a Text variable: `GEMINI_MODEL`, `GROQ_MODELS`, `OR_MODELS` or `CF_MODEL` (comma lists).
To update the code later, open the help page (`worker/` in the app's address), which has a copy button.
