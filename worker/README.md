# Worker (shared with Big Plans)

City Boi uses the same Cloudflare Worker as Big Plans for AI. `push.js` here is
the Big Plans Worker with two optional additions to `/ai`, which Big Plans
doesn't use and isn't affected by:

- `image`: one small photo (base64 JPEG, about 480 px), sent to Gemini only
- `search`: Google Search grounding, with the sources returned as `sources`

Gemini goes first (secret `GEMINI_KEY`), with Workers AI (binding `AI`) as the
backup for text only. The daily cap per device code is `AI_DAILY` (default 80).
No keys are stored in this repo.

It also adds `/ig/<code>` for City Boi's "My stats": your own Instagram numbers,
read with your token (secret `IG_TOKEN`) and only for the device codes in
`IG_CODE`. Stats are cached for 3 hours. The hourly cron renews the token every
6 days (kept in KV under `ig:tok`), so it doesn't expire after 60 days.
