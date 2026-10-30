# Kaufland Otopeni: from "coming soon" to open shop, with local SEO

**Capability spec:** override (owner-supplied shop facts and copy; no new capability)

**Goal:** the shop opened with the new Kaufland (2026-10-29). Show it as a real, bookable location and make the page rank for Otopeni searches. Keep the URL `/kaufland-otopeni`, which is already live and in the sitemap.

**Facts and sources:** MERO `frizerescu-kaufland-otopeni` (hours, booking URL, pin, 1 review, no phone). Owner's Google link is the Kaufland store's listing (`/g/11zd98fgsm`, phone 0800 080 888), NOT the barbershop's, so it must not go in `sameAs`. Search Console 2026-10-30: `/kaufland-otopeni` is "URL is unknown to Google" although live and in the sitemap; `/pipera` is indexed.

- [x] **Step 1: Move Otopeni into `src/data/locations.ts`**, with the real photo as `public/images/locations/kaufland-otopeni.jpg`. Only one shop is "new": Otopeni, and the Mega Mall "newest" wording goes. No review count or rating is published until MERO has enough reviews to show an average.
- [x] **Step 2: Remove the coming-soon code:** `upcoming-locations.ts`, `ComingSoonCard`, `upcoming-schema.ts`, the static `kaufland-otopeni` route, the `upcoming` copy, the construction stock photo and the coming-soon tests.
- [x] **Step 3: Local SEO:** keep the "Frizerie Otopeni" title, add a description that says the shop is open, write intro copy with the place name, update the homepage title and description, FAQ and "three locations" copy (both languages), give each salon's JSON-LD its own photo, and omit `sameAs` when a shop has no Google listing of its own.
- [x] **Step 4: Layout for four shops:** homepage cards, footer and "other locations" grids.
- [x] **Step 5: Update tests:** four shops, Otopeni booking link, schema, sitemap, no rating without reviews.
- [x] **Step 6: Verify:** typecheck, unit, e2e, then look at the homepage and both language versions of the Otopeni page in the browser.
- [ ] **Step 7: Owner actions, reported at the end:** phone number, exact address, Friday hours, Google Business Profile, Search Console indexing request, deploy.
