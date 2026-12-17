# AI-search and Bing visibility check — 2026-12-17

Baseline for re-checking later. Everything below was checked by hand on 2026-12-17. The AI answers come
from one run in the developer's signed-in Chrome, located near Bucharest, so they are a sample, not a ranking.

## Where the site stands

| Surface (feeds which AI) | Result |
|---|---|
| Google index (Gemini, AI Overviews, AI Mode) | 10/10 pages indexed, canonicals correct, last crawls 2026-09-29 to 2026-12-14 (Search Console URL inspection) |
| Bing index (Copilot, Bing AI answers) | 10/10 pages indexed with current titles (`site:frizerescu.ro`) |
| Bing Webmaster Tools | frizerescu.ro is **not** in the Microsoft account signed into this Chrome ("User is unauthorized") — no sitemap, no AI Performance report, no IndexNow |
| Bing Maps / Bing Places | Pipera, Kaufland Pipera, Kaufland Mega Mall listed; phones match `locations.ts`. **Otopeni missing.** All three link to **MERO**, not frizerescu.ro. Mega Mall listing is named just "Frizerescu" |
| Brave index (Claude's web search, per 2025 reporting) | **Homepage only**, with the old three-shop title. No location pages |
| Crawler access | Googlebot, bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, Perplexity-User, Applebot, DuckAssistBot: 200. **PerplexityBot, GPTBot, ClaudeBot, Amazonbot, CCBot: 403 "Your request was blocked."** from Cloudflare (zone setting, not our code: no user-agent logic in `worker/` or `middleware.ts`) |

## What the AI assistants answered

| Prompt (RO) | Bing AI answer | Google AI Mode |
|---|---|---|
| Good barber in Pipera, Voluntari | **Frizerescu Pipera #1** (cites frizerescu.ro/pipera and MERO) | **Frizerescu #1** ("if I picked one…") |
| Good barber in Otopeni | Frizerescu Kaufland Otopeni **#3** of 3 (new shop, no reviews yet) | not tested |
| Good barber near Mega Mall Pantelimon | no AI answer; Frizerescu in map pack, frizerescu.ro first organic result | not tested |
| Best barber in București and Ilfov | **Frizerescu absent.** Cites bucuresteni.ro, MERO city page, expertica.ro, kompas.ro | **Frizerescu absent** |

Not tested: ChatGPT and Perplexity (both need a login). Claude-style web search (Anthropic's search tool,
US-located) found no Frizerescu page for Pipera or Otopeni; it surfaced Fresha and other directories.

## Fixes, in order

1. **P0 — Let PerplexityBot in.** Perplexity documents PerplexityBot as its search-index crawler, not a
   training crawler. Cloudflare dashboard → AI Crawl Control → PerplexityBot → Allow. GPTBot, ClaudeBot,
   CCBot and Amazonbot are training crawlers: allowing them is a business choice, not needed for search.
2. **P0 — Add the site to Bing Webmaster Tools** by importing from Google Search Console (no file to
   upload: the Worker 404s unknown files such as `BingSiteAuth.xml`). Submit `sitemap.xml`. This unlocks
   the AI Performance report (Copilot citations).
3. **P1 — Claim the Bing Places listings**, add Otopeni, set each website to its frizerescu.ro location page,
   rename the Mega Mall listing. First check what each Google Business Profile's website field says.
4. **P1 — Submit the 10 URLs to Brave** at https://search.brave.com/submit-url.
5. **P1 — Get onto the lists AI cites for "București și Ilfov"**: claim free profiles on expertica.ro,
   kompas.ro, cylex.ro, saloane.ro, bucuresteni.ro. This is off-site work; the site itself is fine.
6. **P2 — Otopeni reviews.** It ranks last only because it is new; reviews fix it. Friday hours still
   differ between MERO and the site (open item in the Otopeni plan).
7. **Skip `llms.txt`.** No evidenced effect (brain research note 2026-12-16-goad-site-keywords).
