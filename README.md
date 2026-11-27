# `aitenderssa.co.za` — AI Procurement Intelligence Microsite & Funnel Blueprint

## 1. Strategic Objective
Build a lightweight, high-converting, indexable SEO microsite on **`aitenderssa.co.za`** that captures South African search intent around **AI-powered tender discovery, bid analysis, and procurement compliance**, and funnels qualified visitors into **`https://tenders-sa.org`**.

### Core SEO & Architecture Rules (Strict Guardrails)
1. **No Auto-Redirects:** Do NOT implement `301`/`302`, `meta refresh`, or JavaScript auto-redirects to `tenders-sa.org`. The microsite must render live `200 OK` pages so Google indexes `aitenderssa.co.za` independently.
2. **Zero Duplicate Tender Listings:** Do NOT mirror, scrape, or republish live tender databases or individual tender detail pages from `tenders-sa.org`. Duplicate listings cause keyword cannibalization and doorway-page penalties.
3. **Self-Referencing Canonicals:** Every page on `aitenderssa.co.za` must set `<link rel="canonical" href="https://aitenderssa.co.za/<path>" />`. Never canonicalize to `tenders-sa.org`.
4. **Contextual Funneling:** Every interactive output, guide, and CTA must funnel users to specific deep links on `https://tenders-sa.org` with UTM attribution (`?utm_source=aitenderssa&utm_medium=microsite&utm_campaign=<route>`).

---

## 2. Recommended Tech Stack
Keep deployment lean, static-first, and fast (edge-cached, near-zero server overhead):
- **Framework:** Next.js (App Router, Static Export / ISR) or Astro + TypeScript + Tailwind CSS
- **Interactive Logic:** Client-side TypeScript rule engines + optional lightweight edge API route (`/api/analyze`) for AI document/checklist previews (rate-limited)
- **Hosting / Edge:** Cloudflare Pages or existing Linux VPS behind Nginx/Cloudflare with strict TLS (`https://aitenderssa.co.za`)
- **Analytics:** Privacy-friendly event tracking (outbound CTA click events + UTM tagging)

---

## 3. Site Map & Page Specifications (5 Core Routes)

### Route 1: `/` — High-Intent AI Procurement Landing Page
- **Target Keywords:** `AI tenders South Africa`, `AI tender matching South Africa`, `AI bid writing assistant SA`
- **Sections:**
  1. **Hero Section:**
     - Headline: *"AI-Powered Tender Intelligence for South African Suppliers"*
     - Subheadline: Explaining how AI filters National Treasury eTender, municipal, and SOE opportunities, summarizes complex RFP/RFQ PDFs, and checks compliance before you bid.
     - Primary CTA: `Explore Live AI-Matched Tenders →` → `https://tenders-sa.org/?utm_source=aitenderssa&utm_medium=microsite&utm_campaign=hero`
     - Secondary CTA: `Try Free Bid Readiness Checker ↓` → scrolls to embedded interactive tool on page.
  2. **How AI Transforms SA Bidding (3-Column Feature Grid):**
     - *Semantic Tender Matching:* Beyond basic keyword alerts—matching CPV/commodity codes, CIDB grades, and provincial scope.
     - *Instant RFP/RFQ Document Extraction:* Summarizing mandatory briefing sessions, closing dates, pricing schedules, and returnable SBD forms.
     - *Pre-Submission Disqualification Guard:* Flagging missing CSD, Tax Compliance PIN, B-BBEE, or CIDB requirements before submission.
  3. **Embedded Interactive Mini-Tool (Preview):** Compact version of the Bid Readiness & Compliance Checker (see Section 4) that outputs an instant score and deep-links to relevant tenders on `tenders-sa.org`.
  4. **Ecosystem Proof & Provincial Coverage:** Highlight coverage across all 9 South African provinces and key sectors (Construction/CIDB, IT/SITA, Supply & Delivery, Consulting) with direct category links to `tenders-sa.org`.

### Route 2: `/tools/readiness-checker` — Interactive SA Tender Readiness & Compliance Scorer
- **Purpose:** High-utility interactive lead magnet that earns organic backlinks and user engagement without duplicating `tenders-sa.org`.
- **Inputs (Interactive Form):**
  - Entity Type (`Pty Ltd`, `Sole Proprietor`, `JV / Consortium`)
  - Sector (`Construction / Civil`, `IT & Telecoms`, `General Supply`, `Professional Services`)
  - Target Tender Value Tier (`Under R30k RFQ`, `R30k – R1M`, `R1M – R50M`, `Above R50M`)
  - Compliance Checkboxes:
    - `[ ]` CIPC Registration Active & Annual Returns Up to Date
    - `[ ]` CSD (Central Supplier Database) MAAA Number Verified
    - `[ ]` SARS Tax Compliance Status (TCS) PIN Valid
    - `[ ]` B-BBEE Sworn Affidavit or SANAS Certificate Valid
    - `[ ]` CIDB Grading Active *(shown dynamically if Construction is selected)*
    - `[ ]` SITA Accreditation *(shown dynamically if IT is selected)*
    - `[ ]` COIDA Letter of Good Standing Valid
- **Output:**
  - Instant Readiness Score (`0–100%`)
  - Prioritized "Fix Before You Bid" action list (specific to missing items)
  - Recommended SBD Forms checklist (`SBD 1`, `SBD 4`, `SBD 6.1`, `SBD 8/9` context)
  - Dynamic CTA Button: `View Matching Tenders on Tenders SA →` linking to `https://tenders-sa.org/?utm_source=aitenderssa&utm_medium=readiness_tool`

### Route 3: `/tools/rfp-checklist-generator` — Returnable Tender Document Checklist Builder
- **Purpose:** Interactive utility where bidders select a tender type (Municipal RFQ, National Department RFP, Construction CIDB Bid) and generate a printable/copyable returnable-document checklist.
- **Features:**
  - Client-side interactive checklist with copy-to-clipboard and print-friendly stylesheet (`@media print`).
  - Contextual funnel CTA: *"Need real-time alerts and AI summaries for active RFPs? Search live tenders on Tenders SA."*

### Route 4: `/guides/ai-tender-analysis-south-africa` — Pillar Educational Guide
- **Target Keywords:** `how to analyze tender documents with AI`, `avoid tender disqualification South Africa`, `SBD forms checklist`
- **Content Requirements:**
  - 1,200–1,800 words of original, practical guidance written specifically for South African bidders.
  - Covers: Top 7 administrative disqualification traps in SA public procurement, how AI parses 100-page tender PDFs for mandatory evaluation criteria (80/20 and 90/10 preference point systems), and step-by-step bid preparation workflow.
  - Includes 3–4 contextual inline links pointing to `https://tenders-sa.org` (using descriptive anchor text, never "click here").

### Route 5: `/guides/cidb-csd-sita-compliance-guide` — Compliance & Accreditation Playbook
- **Target Keywords:** `CSD registration requirements South Africa`, `CIDB grading upgrade guide`, `SITA supplier accreditation`
- **Content Requirements:**
  - Structured breakdown of South African supplier compliance prerequisites, renewal timelines, and common audit failures.
  - Links both to `https://tenders-sa.org` for live opportunities and to a clear inquiry/compliance support CTA if users need hands-on registration assistance.

---

## 4. Technical SEO & Metadata Requirements

### `robots.txt` (`/public/robots.txt`)
```txt
User-agent: *
Allow: /

Sitemap: [https://aitenderssa.co.za/sitemap.xml](https://aitenderssa.co.za/sitemap.xml)
