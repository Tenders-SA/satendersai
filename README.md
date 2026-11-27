# `aitenderssa.co.za` — Local SEO Funnel Blueprint (v2)

Refined for Tenders-SA.org. Platform facts were checked against the live `tenders-sa.org` homepage on 27 November 2026. Re-verify before launch.

## 1. What changed from v1

- **Links use `https://www.tenders-sa.org`.** The main-site canonical is the `www` host. Linking to the bare domain risks a redirect hop on every outbound click.
- **Overlap removed.** `tenders-sa.org` already ships a Readiness Assessment, Compliance Checker, CIDB Calculator, B-BBEE Calculator, Preparation Planner, and an AI tender matching page. Each domain gets its own intents (section 4) and builds different tools (section 8).
- **Local layer added.** Province and metro pages explain how to win in each area, using aggregate data only.
- **CPV codes dropped.** CPV is an EU scheme; South African notices use category classifications and CIDB class of work.
- **FAQ expectations corrected.** `FAQPage` markup stays valid, but Google shows FAQ rich results only for a narrow set of sites. Keep the markup; do not plan around the snippet.
- **`/api/analyze` removed from v1 scope.** Rate-limited AI endpoints add cost and abuse risk for little ranking value. Revisit after launch.
- **`robots.txt` fixed.** v1 had a markdown link inside the file and a broken code fence.
- **No pricing on the microsite.** The platform has had contradictory-pricing problems. Link to its pricing and service pages instead of repeating numbers.
- **Disclosures added**, matching the main site's trust wording (section 13).

## 2. Strategic position and honest expectations

The microsite does three jobs:
1. Captures local and how-to queries that the `tenders-sa.org` listing pages do not answer well.
2. Earns its own rankings and brand searches for AI Tenders SA.
3. Sends qualified visitors to `tenders-sa.org`, where registrations are the conversion that matters.

What it will not do on its own: a link from a sister domain passes little authority, and heavy cross-linking between two sites you own can look manipulative. The lift to `tenders-sa.org` comes mainly from referral traffic, rising brand demand, and a small number of genuine editorial links. Publish big linkable assets (market reports, data studies) on `tenders-sa.org`; the microsite cites them.

A subfolder on the main domain usually consolidates authority better than a separate domain. The microsite is justified by the `.co.za` geographic signal, a second listing in search results for shared topics, and a cleaner home for local how-to content. A new domain typically needs 3 to 6 months before it ranks for anything competitive. Do not promise rankings internally.

## 3. Platform facts to build on

Verified on the live homepage. Do not link to any `tenders-sa.org` path that is not on this list or confirmed by the build-time link checker.

| Asset | Path on `https://www.tenders-sa.org` |
| --- | --- |
| Browse tenders | `/sa-tenders`, `/sa-tenders/tenders`, `/sa-tenders/free-tenders` |
| Categories | `/sa-tenders/categories`, `/sa-tenders/categories/construction`, `/sa-tenders/categories/services-professional` |
| Provinces | `/sa-tenders/provinces`, plus `/sa-tenders/provinces/<slug>` for `gauteng`, `western-cape`, `kwazulu-natal`, `eastern-cape`, `limpopo`, `mpumalanga`, `north-west`, `free-state`, `northern-cape`, `national` |
| Organisations | `/sa-tenders/organizations` and per-buyer pages, e.g. `/sa-tenders/organizations/ethekwini-metropolitan-municipality-tenders` |
| Tools | `/tools/readiness-assessment`, `/tools/compliance-checker`, `/tools/cidb-calculator`, `/tools/bbbee-calculator`, `/tools/preparation-planner`, `/tools/value-estimator`, `/tools/company-intelligence`, `/tools/restricted-suppliers`, `/tools/jv-suite/find-partners`, `/tools/provincial-tender-heatmap` |
| Readiness hubs | `/supplier-readiness`, `/construction-tender-readiness`, `/security-tender-readiness`, `/cleaning-tender-readiness`, `/ict-tender-readiness`, `/professional-services-tender-readiness`, `/supply-tenders-readiness` |
| Compliance services | `/services/csd-registration`, `/services/cidb-registration`, `/services/bee-registration`, `/services/business-registration` |
| Topic pages | `/ai-tender-matching-south-africa`, `/tender-alerts-south-africa`, `/government-tenders-south-africa`, `/construction-tenders-south-africa`, `/security-tenders-south-africa`, `/cleaning-tenders-south-africa`, `/cidb-tenders-south-africa`, `/awarded-tenders-south-africa`, `/tender-winners-south-africa` |
| Legislation and trust | `/legislation/acts/pppfa`, `/legislation/acts/public-procurement-act-2024`, `/methodology/ai-tender-matching`, `/trust` |
| Conversion | `/register`, `/tender-radar`, `/integrations/ai-agents` |
| Publishers | `/publishers` (free embeddable widgets: Winners Feed, Top Companies, Sector Trends) |

**Snapshot at time of writing (do not hard-code):** 1,975 active tenders; Gauteng 602, National 529, Western Cape 308, KwaZulu-Natal 212, Mpumalanga 137, Eastern Cape 120, Limpopo 102, North West 69, Free State 68, Northern Cape 54. The platform reports hourly sync from official OCDS data.

**Operator:** Custom Logic SA Pty Ltd, registration 2024/853353/07.

**Data consistency warning:** the homepage shows 66,166 verified awards in one place and 56,134 awarded contracts tracked in another, and an earlier Medium post used 28,853. Before any award figure appears on a second domain, agree one definition and one source of truth. Inconsistent numbers across two sites will hurt trust faster than any SEO gain helps.

## 4. Keyword ownership map

Two of your own pages competing for the same query split clicks and confuse Google about which to rank. Each intent gets one owner.

| Intent | Owner | Notes |
| --- | --- | --- |
| AI tender matching South Africa, government tenders South Africa, tender alerts, construction/cleaning/security tenders | `tenders-sa.org` | Existing topic pages. The microsite never targets these head terms. |
| how to win tenders in `<province/city>`, become a supplier to `<metro>`, `<metro>` supplier registration | `aitenderssa.co.za` | Process intent with a local modifier. Listings stay on the main site. |
| 80/20 90/10 points calculator, bid or no bid, returnable documents checklist, SBD forms checklist | `aitenderssa.co.za` | Single-purpose tools not on the main site today. |
| use AI to read tender documents, AI bid writing South Africa, AI tools for tenders | `aitenderssa.co.za` | Practical, how-to angle. Link to `/methodology/ai-tender-matching` for technical detail. |
| CSD registration requirements, CIDB grading, SITA accreditation | Check first | The main site team already produced a CSD compliance guide. Search the main site and blog before writing. Publish on the microsite only with a clearly different angle, otherwise skip. |
| AI Tenders SA (brand) | `aitenderssa.co.za` | Home page owns it. |

Maintain a content ledger (spreadsheet, or a markdown file in the repo): URL, owning domain, primary query, date published. Check it before every new page.

## 5. Non-negotiable guardrails

1. **No auto-redirects** (301, 302, meta refresh, JS) to `tenders-sa.org`. Every page returns `200` and is indexable.
2. **No tender listings.** Do not mirror, scrape, republish, or iframe individual tenders, titles, or detail pages. Aggregates (counts, medians, category rankings) are allowed, with a stated date.
3. **Self-referencing canonicals** on every page, absolute, no query strings. Never canonicalise to `tenders-sa.org`.
4. **No doorway pages.** A local page ships only if it passes the quality gate in section 9. Otherwise it is `noindex` or not built.
5. **Contextual funnelling.** Every outbound link goes to a specific, relevant `tenders-sa.org` page with UTM tags, never a generic homepage dump.
6. **No sitewide keyword-stuffed footer links** and no hidden links.
7. **Body links point to Tenders-SA pages only.** Regulators and other portals (CIDB, CSD, SARS, National Treasury, news sites) are named in plain text in the body. Their links go in a closing "Sources and official references" section, and only URLs the builder has opened and confirmed. No guessed URLs anywhere.
8. **One source of truth for numbers.** All live figures come from the platform's API at build time and carry a date.

## 6. Stack and hosting

- **Framework:** Astro + TypeScript + Tailwind. Ships near-zero JavaScript by default. Tools are React islands, so only tool pages carry script weight. Next.js static export is acceptable if the team prefers the main platform's framework, but must meet the same performance targets.
- **Hosting:** Cloudflare Workers static assets (edge nodes in South Africa), HTTPS only, HSTS. Deploy with Wrangler. Keep bot rules separate from the main site's WAF setup and confirm Googlebot and Bingbot are not challenged.
- **Rebuilds:** a daily scheduled deploy hook so data snapshots and `lastmod` dates stay fresh.
- **Analytics:** privacy-friendly (Plausible or Umami) with outbound-click events, plus Google Search Console and Bing Webmaster Tools as domain properties.
- **Language and locale:** `<html lang="en-ZA">`, `og:locale` `en_ZA`, ZAR and SAST formatting, South African spelling. A single `hreflang="en-za"` self-reference is enough; no other language versions in v1.

## 7. Site map

| Route | Purpose | Primary intent | Phase |
| --- | --- | --- | --- |
| `/` | Brand + value proposition + tool previews | AI Tenders SA, AI tools for SA tenders | 1 |
| `/tools/readiness-checker` | 10-question quick readiness score | am I ready to tender | 1 |
| `/tools/rfp-checklist-generator` | Returnable documents and SBD checklist | SBD forms checklist, tender returnable documents | 1 |
| `/tools/preference-points-calculator` | 80/20 and 90/10 scoring | 80/20 90/10 points calculator | 1 |
| `/tools/bid-no-bid-scorecard` | Weighted go/no-go decision | bid or no bid | 2 |
| `/guides/ai-tender-analysis-south-africa` | Pillar guide | analyse tender documents with AI | 1 |
| `/guides/cidb-csd-sita-compliance-guide` | Compliance playbook (subject to the ledger check) | compliance prerequisites | 2 |
| `/provinces` and `/provinces/<slug>` | Nine province pages | how to win tenders in Gauteng | 2 |
| `/cities/<slug>` | Eight metro pages | `<metro>` supplier registration | 3 |
| `/about`, `/contact`, `/privacy`, `/methodology` | Trust pages | E-E-A-T | 1 |

## 8. Tool specifications

All tools run client-side, need no sign-up, store nothing, and end with a specific next step on `tenders-sa.org`. Each result shows the standard disclaimer from section 13.

### Readiness quick check (`/tools/readiness-checker`)
Rescoped as the light entry point. Inputs: entity type, sector, tender value tier, and checkboxes for CIPC standing, CSD registration and report, SARS tax compliance status, B-BBEE affidavit or certificate, COIDA letter of good standing, plus CIDB grading (shown for construction). Show SITA only as an optional note for IT work, since it is not a general bid requirement. Output: score, a short "fix before you bid" list, and recommended SBD forms. Bridge: "Run the full AI deep scan" to `/tools/readiness-assessment`, and where gaps exist, the matching service page (`/services/csd-registration`, `/services/cidb-registration`, `/services/bee-registration`).

### Returnable documents checklist (`/tools/rfp-checklist-generator`)
Pick a tender type (municipal RFQ, national department RFP, construction bid, SOE tender). Generate a checklist with copy and print (`@media print`). Bridge: `/tools/compliance-checker` for a context-aware version.

### Preference points calculator (`/tools/preference-points-calculator`)
Inputs: bid price, lowest acceptable bid price, tender value, specific goals points claimed. Logic: 80/20 for tenders from R30,000 up to R50 million, 90/10 above R50 million. Price points `Ps = 80 × (1 − (Pt − Pmin) / Pmin)` for 80/20, with 90 in place of 80 for 90/10. Show a worked example. Verify against current regulations before launch: the Public Procurement Act 2024 is being implemented and draft general regulations were published in 2026. The builder must confirm which preference regime applies on the launch date and show an "as at" date on the page. Bridge: `/legislation/acts/pppfa` and `/tools/value-estimator`.

### Bid or no-bid scorecard (`/tools/bid-no-bid-scorecard`, phase 2)
Eight weighted questions (fit, compliance gaps, capacity, financial security, competition, margin, relationships, time to prepare). Output: go, conditional, no-go. Bridge: `/tender-radar` and `/sa-tenders/free-tenders`.

## 9. Local pages and the quality gate

Local relevance comes from content genuinely about the place, not from swapping a city name into a template.

- **Phase 2:** nine province pages (`gauteng`, `western-cape`, `kwazulu-natal`, `eastern-cape`, `limpopo`, `mpumalanga`, `north-west`, `free-state`, `northern-cape`). National is not a province and gets no page.
- **Phase 3:** eight metro pages: Johannesburg, Tshwane, Ekurhuleni, Cape Town, eThekwini, Nelson Mandela Bay, Buffalo City, Mangaung. Link to a buyer page on `tenders-sa.org` only if the builder finds it on `/sa-tenders/organizations` and it returns `200`. Do not construct slugs.

Each page contains, in this order:
1. Buyer landscape: which municipalities, provincial departments, and entities procure in the area, named in plain text.
2. Dated data snapshot from the API: active tender count, top five categories by count, typical award value range from historical awards. Aggregates only.
3. Local supplier realities: registration steps, local vendor databases, common disqualifiers, language and submission practices, written or reviewed by a person who knows the area.
4. How to bid here: five practical steps.
5. FAQ: four to six questions people ask about tendering in this area.
6. Next steps: links to the matching province page, the nearest readiness hub, and the readiness assessment.

**Quality gate (all must be true or the page stays `noindex`):** at least 700 words of unique text; at least three data points specific to that area; human review done; no paragraph shared with another local page beyond the six headings. Launch the best three provinces first (Gauteng, Western Cape, KwaZulu-Natal), measure, then expand.

## 10. Guide specifications

### `/guides/ai-tender-analysis-south-africa` (pillar, 1,500–2,000 words)
Cover: how AI reads long tender documents and what it extracts (closing date, briefing session, returnables, functionality thresholds, preference points); the seven most common administrative disqualification traps in South African public procurement; where AI helps and what a person must still verify; and a step-by-step bid preparation workflow. Include 3–4 contextual links to `tenders-sa.org` with descriptive anchors (never "click here"), such as `/methodology/ai-tender-matching`, `/tools/readiness-assessment`, and `/tender-radar`. Add a closing note that final details must be confirmed against the source tender notice.

### `/guides/cidb-csd-sita-compliance-guide` (phase 2)
Structured breakdown of supplier prerequisites, renewal rhythms, and common audit failures. Run the ledger check against the existing CSD guide first. Links: matching service pages for hands-on help, the construction readiness hub, and live opportunities.

**Style rules for all written content.** Plain, direct voice, written the way a knowledgeable South African consultant would explain it. Avoid templated AI phrasing and heavy em dash use; give concrete examples with rand values; name official bodies in plain text with sources in the footer section.

**Author and review.** Each guide carries a named author, a reviewed date, and a methodology note. Do not invent credentials.

## 11. Funnel and link architecture

URL helper: `buildTendersSaUrl(path, campaign, content?)`.

- Base is always `https://www.tenders-sa.org`.
- `path` must match an allowlist file in the repo built from section 3.
- Appends `utm_source=aitenderssa&utm_medium=microsite&utm_campaign=<campaign>` and optional `utm_content=<placement>` (e.g. `hero`, `tool_result`, `guide_inline`).
- A build step requests every allowlisted URL and fails the build on any non-200 or redirect.

**Header:** Home, Readiness Checker, Checklist Builder, Points Calculator, Guides, Provinces. One primary button, Open Tenders SA, with `utm_content=header`.

**Footer:** attribution and operator line (section 13), links to `/sa-tenders`, `/sa-tenders/provinces`, `/sa-tenders/categories`, and `/tools`, plus the microsite's own legal pages. No keyword-stuffed link blocks.

**Link rules:** two to four contextual outbound links per content page, one primary call to action per tool result, and every link tells the reader what they will find. Link outward to Tenders-SA only; internal links between microsite pages are encouraged (tools to guides, guides to provinces, provinces to tools).

## 12. Technical SEO

### `public/robots.txt`
```txt
User-agent: *
Allow: /

Sitemap: https://aitenderssa.co.za/sitemap.xml
```

**Sitemap:** generated at build, absolute URLs, accurate `lastmod` only when content actually changed. Submit in Search Console and Bing Webmaster Tools.

**Titles and descriptions:** unique per page, under 60 and 155 characters, with the primary query near the front and South Africa or the place named.

**Structured data (JSON-LD, valid, no invented ratings):**
- Home: `WebSite` (`@id https://aitenderssa.co.za/#website`) and an `Organization` for AI Tenders SA with `parentOrganization` pointing to the main site's existing `@id https://www.tenders-sa.org/#organization`.
- Tools: `WebApplication` or `SoftwareApplication` with a free `offers` entry. No `aggregateRating` unless real reviews exist.
- Guides: `Article` with author and dates, plus `FAQPage` where there is a real FAQ.
- Local pages: `Article` and `BreadcrumbList`. Do not use `LocalBusiness` schema, because there is no physical location to describe.
- `sameAs` on the organisation: `https://www.tenders-sa.org` and the Product Hunt listing `https://www.producthunt.com/products/tenders-sa-ai-based-tender-discovery`. Add social profile URLs only once confirmed.

**AI and answer-engine readiness:** publish `/llms.txt` describing the site's pages and purpose, mirroring the approach used on `tenders-sa.org`. Keep guides structured with clear headings and direct answers near the top.

**Performance targets:** Lighthouse 95+ across all four scores, CLS under 0.05, first contentful paint under 1.2 seconds on mobile 4G, fully responsive, images in modern formats with explicit dimensions, fonts self-hosted or limited to one family.

**Accessibility:** WCAG 2.1 AA contrast, keyboard-operable tools, labelled form fields.

## 13. Trust, disclosure, and compliance

- **Footer line:** "AI Tenders SA is an AI procurement guidance initiative operated by Custom Logic SA Pty Ltd, the company behind Tenders SA (tenders-sa.org)."
- **Standard disclaimer** on every tool result and guide: this is not a government authority, issuing organisation, or procurement regulator; always confirm tender details, eligibility, and submission instructions with the source tender notice or issuing organisation. This mirrors the wording on the main platform.
- **About page:** who runs the site, the operator's registered name and registration number, and a contact route.
- **Privacy:** tools process inputs in the browser and store nothing. State that plainly; add a POPIA-aligned privacy notice and cookie notice; do not claim formal POPIA certification.
- **No overclaiming:** do not claim accuracy percentages, win-rate lifts, or coverage the platform cannot prove. Link to `/methodology/ai-tender-matching` for how matching works.

## 14. Off-site and measurement

- **Earn, do not buy, links.** Best sources: South African procurement and SME publications, business forums, university enterprise-development programmes, and sites that embed the free publisher widgets (`/publishers`), which carry a direct credit to `tenders-sa.org`. Publish data studies on `tenders-sa.org` and pitch them from there.
- **LinkedIn.** Keep publishing the existing article series. Where a topic overlaps a microsite guide or tool, link to the microsite page once, from the matching article. Only use confirmed URLs.
- **Google Business Profile** only if a genuinely staffed South African address exists. Do not create virtual-office listings.
- **KPIs**, reviewed at 30, 60, and 90 days: indexed pages in Search Console, impressions and clicks for local and tool queries, outbound clicks per page, free registrations attributed to `utm_source=aitenderssa`, brand search volume for AI Tenders SA, and rankings of `tenders-sa.org` for the head terms it owns.
- **Success test:** the microsite has earned its keep if it brings registrations and brand searches, whether or not it moves main-site rankings directly.

## 15. Changes needed on tenders-sa.org

1. Capture `utm_source=aitenderssa` at registration (first-touch) so conversions are attributable.
2. Confirm canonical tags on all pages ignore query strings, so UTM links never create duplicate URLs.
3. Add the microsite to the main site's `Organization` `sameAs`, and mention the initiative once on `/about` or the Trust Center. Avoid adding it to the sitewide footer.
4. Reconcile the award and contract figures on the homepage (section 3).
5. Expose a small aggregates endpoint (or confirm the Developer API v2 fields) for province, category, and award-value statistics, with rate limits suited to a daily build.
6. Keep publishing long-form research and data studies here, since this is the domain they should strengthen.

## 16. Implementation sequence for the agentic coder

1. **Scaffold:** Astro, TypeScript, Tailwind, Cloudflare Workers (Wrangler) config, sitemap, `robots.txt`, `llms.txt`, `en-ZA` locale, analytics, canonical helper.
2. **Shared layer:** layout, header, footer with disclosures, `buildTendersSaUrl` with allowlist, link-check build step, JSON-LD helpers, content ledger file.
3. **Tools:** readiness checker, returnable documents checklist, and preference points calculator, each with copy and print where relevant, tests for the scoring logic, and the standard disclaimer.
4. **Home page:** hero, tool previews, how it works, provincial coverage pointing to `tenders-sa.org` province pages, trust block.
5. **Pillar guide and trust pages:** about, contact, privacy, methodology.
6. **Data layer:** build-time aggregates fetch with date stamps and a fallback that hides the snapshot block if the API fails.
7. **Local pages:** Gauteng, Western Cape, KwaZulu-Natal first, each through the quality gate. Then the remaining provinces, then metros.
8. **Phase 2 content:** bid or no-bid scorecard and the compliance guide after the ledger check.
9. **Audit before launch:** zero broken links, every outbound URL `200` without redirect, self-referencing canonicals, valid JSON-LD, Lighthouse 95+, no tender listing content, no body links to non-Tenders-SA sites, and Search Console properties verified.

## 17. Confirm before launch

- Which preference-points regime applies on launch day, and the exact wording for the calculator page.
- The single definition for awarded contract counts shown on both domains.
- Whether an existing CSD or CIDB guide on `tenders-sa.org` already targets the compliance keywords.
- Who reviews each province and metro page for local accuracy.
- Any official source URLs for the footer references, opened and confirmed by a person before publishing.
