# City Boi

Faisal's content, style and PR app: a Home Screen web app in plain HTML, CSS and JavaScript,
hosted on GitHub Pages. It works offline, in Arabic and English, light and dark.

## Rules it follows
- Works without Claude or any paid AI plan. Everything runs on accounts Faisal owns.
- Data is never lost: saved on the phone, backed up to a hidden Google Drive folder, daily versions,
  merge instead of replace, undo, and export / import of a backup file.
- Free tiers only. No secrets in this public code.
- Reminders stay quiet from 15 minutes before each prayer until 30 minutes after (Riyadh).

## Files
- `index.html`: the page and its styles
- `js/i18n.js`: every word in English and Arabic
- `js/core.js`: saved data, screens and settings
- `js/drive.js`: Google Drive backup, backup files, merge and undo (adapted from Big Plans)
- `sw.js`: offline cache (only ever touches caches named `cityboi-…`)
- `glass/dist`: the liquid glass tab bar, toasts and dialogs, built in the Big Plans repo
  from Liquid Glass UI (MIT, see `glass/liquid-glass.LICENSE`)
- `fonts`: Inter, Instrument Serif and IBM Plex Sans Arabic (SIL Open Font License, see the OFL files)

City Boi shares its web address with Big Plans, so everything it stores starts with `cityboi`.

Help for the owner (update the Worker, new phone, AI problems): https://5v4s5ys2hh-crypto.github.io/city-boi/worker/

## Releasing a new version
Edit the files directly; there is no build step. Change `APP_VERSION` in `js/core.js` and `V` in `sw.js` together.
