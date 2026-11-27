# Tenders SA platform change requests

These changes are for the separate `tenders-sa.org` repository and team. They support the `aitenderssa.co.za` microsite without changing the main platform's listing pages.

## 1. Province aggregates endpoint

Proposed contract:

```http
GET /api/public/aggregates?scope=province&slug=<slug>
```

Response:

```json
{
  "asOf": "2026-11-27",
  "activeTenders": 602,
  "topCategories": [{ "name": "Construction and civil works", "count": 142 }],
  "awardValue": {
    "currency": "ZAR",
    "p25": 250000,
    "median": 1200000,
    "p75": 4500000,
    "sampleSize": 120
  },
  "definitions": "Short statement of how awards are counted."
}
```

Requirements:

- Aggregates only. No tender titles, identifiers, or detail records.
- API key header issued for the build. Never expose the key in client code.
- Rate limited, with responses cached for at least one hour.
- `topCategories` returns at most five entries.
- Confirm the final field names with the platform team before the microsite codes against them.

## 2. One definition of awards

The homepage currently shows 66,166 verified awards in one place and 56,134 awarded contracts tracked in another, and an earlier Medium post used 28,853. Choose one definition and state it in the endpoint's `definitions` field. The microsite must never display an award count that conflicts with the main site.

## 3. UTM capture at registration

Store `utm_source`, `utm_medium`, `utm_campaign`, and `utm_content` as first-touch values when a visitor registers. This lets the platform attribute sign-ups from `utm_source=aitenderssa` and measure which microsite tool or page produced the registration.

## 4. Canonical handling

Confirm that canonicals on all main-site pages ignore query strings. UTM links from the microsite must not create duplicate URLs or split ranking signals.

## 5. Entity link

Add the microsite to the main `Organization` schema's `sameAs` array and mention the initiative once on `/about` or the Trust Center. Do not add it to the sitewide footer.
