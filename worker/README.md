# City Boi's own Worker

`cityboi.js` is City Boi's own Cloudflare Worker. It is separate from Big Plans:
nothing is shared, and Big Plans' Worker is never changed.

It does two things:
- `POST /ai/<device code>`: the AI helper. Gemini first (secret `GEMINI_KEY`); Cloudflare
  Workers AI as a backup for plain text (binding `AI`). It can take one small photo and
  use Google Search with sources. Daily cap per device: `AI_DAILY` (default 80).
- `GET /ig/<code>`: My stats from Instagram. It needs the secrets `IG_TOKEN` and `IG_CODE`
  (your device code from City Boi). The token is renewed by the cron trigger and kept in KV.

## Set up (Cloudflare dashboard, free plan)
1. Workers & Pages → Create → Worker → name it `cityboi` → Deploy.
2. Edit code → delete everything → paste `cityboi.js` → Deploy.
3. Storage & Databases → KV → Create a namespace called `cityboi`.
4. Your Worker → Settings → Bindings → Add → KV namespace → variable name `SUBS` → pick `cityboi`.
5. (Optional backup AI) Bindings → Add → Workers AI → variable name `AI`.
6. Settings → Variables and Secrets → Add → type Secret → `GEMINI_KEY` (from Google AI Studio).
7. (For My stats, later) add the secrets `IG_TOKEN` and `IG_CODE`, and
   Settings → Triggers → Cron → `0 3 * * *`.
8. In City Boi: ⚙️ → AI helper → paste `https://cityboi.<your-subdomain>.workers.dev` → Save → Test it.

Never put keys in this repo. They only go in Cloudflare's Variables and Secrets.
