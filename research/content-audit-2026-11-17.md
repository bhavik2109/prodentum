# Content audit and master tracker, 2026-11-17

Method: automated measurement of the built site (word counts, internal links, 8-word-run overlap between pages, repeated sentences, FAQ questions) plus editorial scoring by Claude. Scores are editorial judgements against the 100-point rubric, not measurements. No search-volume, ranking, traffic or backlink data exists (site is noindex and unlaunched). SERP evidence = the user's Bing screenshots (research/serp-bing-2026-11-17.md).

Site-wide hold: organic branded SEO is not confirmed in writing by the affiliate manager. Under the "unverified affiliate compliance = hold publication" rule, no page can be approved for publication until that is resolved, whatever its score.

## Inventory and scores

| URL | Primary keyword | Intent | Body words | Refs | Score | Action |
|---|---|---|---:|---:|---:|---|
| / | prodentim | Brand overview / navigational-informational | 1,822 | 4 | 77 | IMPROVE (retitle; title duplicates review) |
| /prodentim-review/ | prodentim reviews | Evaluate the product | 1,397 | 5 | 84 | IMPROVE (link price page; verify open items) |
| /prodentim-ingredients/ | prodentim ingredients | What is in it, what evidence per ingredient | 1,428 | 10 | 86 | KEEP |
| /prodentim-benefits/ | prodentim benefits | Does it do X (claim by claim) | 984 | 6 | 74 | REWRITE section bodies (restates ingredients page) |
| /prodentim-side-effects/ | prodentim side effects | Safety | 1,190 | 7 | 86 | KEEP |
| /prodentim-faq/ | prodentim how to use | Dosage, use, refunds, shipping | 755 | 2 | 72 | IMPROVE (dedupe, add sources, keep use/dosage unique part) |
| /prodentim/ | what is prodentim | Plain explainer | 421 | 0 | 54 | MERGE into / or REWRITE with unique value (user wants it kept) |
| /oral-microbiome/ | oral microbiome | Background education | 669 | 5 | 74 | IMPROVE (cavities/breath/diet coverage) |
| /oral-probiotics/ | what are oral probiotics | Category education | 826 | 6 | 80 | IMPROVE |
| /lactobacillus-reuteri-oral-health/ | lactobacillus reuteri oral health | Ingredient research | 833 | 7 | 84 | KEEP (read full texts of key trials) |
| /about/ /editorial-policy/ /affiliate-disclosure/ /medical-disclaimer/ /privacy-policy/ /terms/ /contact/ | n/a | Trust and legal | 92-236 | 0 | n/a | KEEP (utility pages, not ranking targets) |

## Overlap measured
- benefits <> ingredients: 18% of the smaller page's 8-word runs are shared (174 runs); highest on site.
- oral-probiotics <> ingredients 11%; / <> ingredients 10%; most other pairs 7-9%.
- Repeated full sentences across pages: 16, almost all citation strings and CTA/disclosure text.
- No duplicate FAQ question text, but review, FAQ page and home FAQ cover the same topics (refund, side effects, replace dental care).
- Template: 9 pages end in an accordion FAQ; "no study of ProDentim itself" appears on 7 pages (10 occurrences).

## Cannibalisation risks
1. / and /prodentim-review/ both titled "ProDentim Review(s)...".
2. /, /prodentim/ and /prodentim-review/ all answer "what is ProDentim".
3. /prodentim-benefits/ and /prodentim-ingredients/ both describe the same trials.

## Content gaps (evidence: Bing related searches price/buy/order/usa/sale; no volumes)
- Price and packages: real gap. Blocked on live checkout prices from the user.
- BL-04 page: conditional. Existing coverage = one cold trial + vendor mismatch. Create only if the unread papers (PMID 24268677, 25052229) add >700 distinct verified words; otherwise improve the ingredients page.
- Comparison pages: hold; no verified competitor specification data.
- Do not create: refund page, shipping page, scam/legit pages, separate oral-probiotics-for-breath/gums pages.

## Unverified items affecting scores
Abstract-only reading of most cited papers; NIH probiotics page date not read; FDA structure/function disclaimer wording not verified; Rezaie 2020 peppermint paper unread; "FDA-approved facility" claim unverifiable (flagged on page); no bottle label seen; affiliate SEO approval pending.

## Fix log (same day, after approval)
| Page | Change | Re-score (judgement) |
|---|---|---:|
| / | Title changed to "ProDentim: Independent Ingredient and Evidence Overview"; home FAQ cut from 6 to 3 items (removed items answered elsewhere) | 80 |
| /prodentim-review/ | Duplicate FAQ accordion removed (body already answers each); price link still plain text until a price page exists | 84 |
| /prodentim-benefits/ | Rewritten as claim-by-claim verdicts with "what would change it"; trial detail now lives on /prodentim-ingredients/ and /lactobacillus-reuteri-oral-health/; title now "Claims Checked Against the Evidence"; FAQ accordion removed. 984 -> 685 words | 80 |
| /prodentim-faq/ | Removed "what is ProDentim" and shortened "does it work"; added storage and free-from questions (honest "not found"/seller claim) | 75 |
| /prodentim/ | Kept as a separate URL (user decision). Rewritten around a fact-by-fact verification ledger (stated vs verified vs not found) plus how to check the bottle yourself; FAQ removed. 421 -> 565 words, still 0 refs | 70 |
| /oral-microbiome/ | Added sourced "Cavities and Streptococcus mutans" (Mazurel 2025) and "Bad breath" (Li 2023) sections. 669 -> 881 words | 80 |

Overlap after fixes: the highest pair (benefits <> ingredients) now shares 110 eight-word runs (was 174), and the remaining shared runs are almost entirely the reference list and CTA text, not prose.
Not done: price page (needs live prices), BL-04 evidence check, reading the full text of key trials (publisher/PubMed pages block automated reading), the affiliate approval, contact email, bottle label.
