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
- [x] **Step 7: Release:** deployed 2026-10-30 as Worker version b8fc8cbb, with the owner's phone number and the MERO address. Live audit of all 10 pages: no problems.
- [ ] **(FOUNDER) Google Business Profile and indexing:** create the profile with docs/google-business-otopeni-prompt.md, request indexing of /kaufland-otopeni in Search Console, then give the listing's links to the developer so `googleUrl` and `mapsUrl` can be set in locations.ts.

## Discovered work (2026-10-30 review of this branch)

- [ ] **(FOUNDER) Otopeni facts to confirm:** Friday hours (site says 09:00-20:00, MERO's weekly schedule says 07:00-21:30), and whether walk-ins, Kaufland parking and card/cash apply at this shop as they do at the others. The address now follows MERO (nr. 183) on the owner's word; Kaufland's announcement says nr. 216-230.
- [ ] **Otopeni share preview:** links shared on WhatsApp/Facebook show the generic image. Needs a 1200x630 landscape crop of the shop photo wired into the page's Open Graph data.
