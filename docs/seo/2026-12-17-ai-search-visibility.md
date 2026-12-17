# AI-search and Bing visibility check — 2026-12-17

Baseline for re-checking later. Everything below was checked by hand on 2026-12-17. The AI answers come
from one run in the developer's signed-in Chrome, located near Bucharest, so they are a sample, not a ranking.

## Where the site stands

| Surface (feeds which AI) | Result |
|---|---|
| Google index (Gemini, AI Overviews, AI Mode) | 10/10 pages indexed, canonicals correct, last crawls 2026-09-29 to 2026-12-14 (Search Console URL inspection) |
| Bing index (Copilot, Bing AI answers) | 10/10 pages indexed with current titles (`site:frizerescu.ro`) |
| Bing Webmaster Tools | Was **not** in the Microsoft account signed into this Chrome. **Fixed same day:** imported from Google Search Console (frizerescu.ro only), `sitemap.xml` submitted (status "Processing" at 2026-12-17 22:2x) |
| Bing Maps / Bing Places | Pipera, Kaufland Pipera, Kaufland Mega Mall listed; phones match `locations.ts`. **Otopeni missing.** All three link to **MERO**, not frizerescu.ro. Mega Mall listing is named just "Frizerescu" |
| Brave index (Claude's web search, per 2025 reporting) | **Homepage only**, with the old three-shop title. No location pages. **All 10 URLs submitted** at search.brave.com/submit-url on 2026-12-17 (Brave says up to 3 days) |
| Crawler access | Googlebot, bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, Perplexity-User, Applebot, DuckAssistBot: 200. **PerplexityBot, GPTBot, ClaudeBot, Amazonbot, CCBot: 403 "Your request was blocked."** Source: Cloudflare managed rule "Block AI training crawlers for Bot Preference Sync disallow" (ruleset "Cloudflare Bot Management rules for all plans"), driven by Security → Settings → AI Crawler and Agent access policies → **Training: Disallow**. Not our code (no user-agent logic in `worker/` or `middleware.ts`), and not the per-crawler switches in AI Crawl Control (those are off) |
| Real crawler traffic (AI Crawl Control, 7 days, minus the 7–8 test hits per bot made during this check) | OAI-SearchBot ~400 requests, all allowed. GPTBot ~23 real requests, all blocked. **PerplexityBot: no real visits** — so its block was latent, not yet costing anything |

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

1. **DONE 2026-12-17 — Let PerplexityBot in.** Perplexity documents PerplexityBot as its search-index
   crawler, not a training crawler. AI Crawl Control has no working per-crawler Allow here (Training:
   Disallow overrides it), so it is a Cloudflare custom rule, **"Let PerplexityBot (published IPs) past
   AI-training block"**: when `http.user_agent contains "PerplexityBot"` AND `ip.src` is one of the 21
   addresses in https://www.perplexity.ai/perplexitybot.json (list dated 2026-11-18), action Skip →
   **All Super Bot Fight Mode Rules** only. Tested: skipping "All managed rules" does *not* lift the block;
   the Super Bot Fight Mode skip does (test IP added temporarily: PerplexityBot 200, GPTBot 403; test IP
   removed: 403 again). Training stays Disallow, so GPTBot, ClaudeBot, CCBot, Amazonbot stay blocked.
   **Upkeep:** if Perplexity changes its IPs, refresh the list in the rule. Rule changes took ~1 minute to
   go live.
2. **DONE 2026-12-17 — Bing Webmaster Tools**: imported from Google Search Console (no verification file:
   the Worker 404s unknown files such as `BingSiteAuth.xml`), `sitemap.xml` submitted. The AI Performance
   report (Copilot citations) fills in over the next days.
3. **P1 — Claim the Bing Places listings**, add Otopeni, set each website to its frizerescu.ro location page,
   rename the Mega Mall listing. First check what each Google Business Profile's website field says.
4. **DONE 2026-12-17 — Submitted the 10 URLs to Brave.** Re-check `site:frizerescu.ro` on Brave after
   2026-12-20.
5. **P1 — Get onto the lists AI cites for "București și Ilfov"**: claim free profiles on expertica.ro,
   kompas.ro, cylex.ro, saloane.ro, bucuresteni.ro. This is off-site work; the site itself is fine.
6. **P2 — Otopeni reviews.** It ranks last only because it is new; reviews fix it. Friday hours still
   differ between MERO and the site (open item in the Otopeni plan).
7. **Skip `llms.txt`.** No evidenced effect (brain research note 2026-12-16-goad-site-keywords).
