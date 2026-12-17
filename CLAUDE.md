# Frizerescu Barber Shop
Site for Frizerescu Barber Shop, frizerescu.ro (four locations, MERO booking). A favour for friends and family: the owner decides content; put questions as 2-4 concrete options.
Knowledge: `~/Desktop/Developer/brain/wiki/web.md` §4 "frizerescu" and "How these differ" (read first).

## Commands
- Dev: `npm run dev` (port 3003)
- Before done: `npm run typecheck && npm run test:unit && npm run test:e2e`
- Preview: `npm run preview`
- Deploy: `npm run deploy` (manual; predeploy runs typecheck, unit, e2e, Lighthouse)
- Worker smoke: `npm run test:worker`

## Hard rules for this repo
- Location facts live only in `src/data/locations.ts`; never hard-code review counts, phones or booking URLs.
- Both locales, always: `messages/ro.json` and `messages/en.json`, identical keys, comma-below diacritics.
- Design tokens from `docs/design/DESIGN-SYSTEM.md` only.
- Never migrate `middleware.ts` to `proxy.ts`; no GitHub Actions.
- `main` is production.
