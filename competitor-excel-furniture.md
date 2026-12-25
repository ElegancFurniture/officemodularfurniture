# Competitor teardown — Excel Furniture (excelfurniture.co.in)

Researched 25 Dec 2026 from the live site: sitemap, robots.txt, navigation, city pages,
product pages, locations hub, listings and archive history. No rank-tracking data was
available, so this is a structural read, not a position report.

**Who they are.** Excel Furniture, "a unit of Excel Interior Solutions", D-70 Sector 7 /
F-69 Sector 8, Noida. Office and school furniture manufacturer plus interior fit-out. Phones
0120 431 7552, +91 98184 47005, 9990 417 104. Not to be confused with `exceloffice.in`,
a separate Hyderabad business that uses "Excel" in its name.

## What their site actually is

| Signal | What we found |
|---|---|
| Sitemap | ~105 URLs, of which about 75 are HTML pages, 5 are catalogue PDFs, 9 are project pages. Every `<lastmod>` is `2025-02-06` — one bulk edit, nothing since |
| robots.txt | First line is malformed (`Allow: /Sitemap: http://…` on one line) and the sitemap is referenced over `http://`, not `https://` |
| Navigation | ~70 links in a mega-menu on every page, covering office furniture, 17 home-furniture pages, 11 chair pages, 8 interior pages |
| City pages | 10, at `/office-furniture-manufacturers-in-<city>.php` — Delhi, Noida, Gurugram, Ghaziabad, Mumbai, Chennai, Kolkata, Bangalore, Hyderabad, Faridabad |
| Chair pages | `boss-chair`, `president-chair`, `workstation-chair`, `teacher-chair`, `student-chair`, `sofa-chair`, `visitor-chair`, `cafetaria-chair` (their spelling), plus reception/boss-cabin/lounge sofa |
| Product catalogue | Model-level. `workstation-chair.php` lists 20+ SKUs (`EF-WC2620` → `EF-WC2624`…), each with a photograph and a "send me the price" WhatsApp link. Workstation codes `EFWS-101`–`149`, tables `EFT-201`–`236`, sofas `EFSD-501`+ |
| Trust assets | `/certification.php` publishing ISO 9001:2015, ISO-BIFMA, MSME Udyam, GST certificate, certificate of incorporation. `/our-clients.php`, `/team.php`, 9 named project pages (Shiv Nadar Trust, Mother Dairy Delhi and Kolkata, Tech Burner, Musim Mas, Epitome Systems, Nakoda Print, Jasola, Creatons) |
| Other | `/where-we-serve.php`, `/our-locations.php` (sitewide in the menu), `/blog.php` plus one guide page, `/furniture-videos.php`, 5 downloadable catalogues |
| History | First Wayback capture 8 Sep 2017. Copy claims "15 years" and "established 2005" |

## Their city page, read closely

`/office-furniture-manufacturers-in-noida.php` is roughly 450 words. It opens "one name stands
out among the rest", lists the product families, and closes with a call button. It contains:

- no named local furniture market,
- no delivery time, freight basis or installation statement,
- no price guidance of any kind,
- no project in Noida named,
- the same body copy as the other nine city pages with the city name swapped.

On `/where-we-serve.php` the ten city names are links — to **PDF catalogues**, not pages.

So they are not winning on city-page quality. They are winning on targeting, inventory and age.

## Why they rank above us — in order of likely impact

1. **Exact-match targeting on the money query.** Their URL is
   `office-furniture-manufacturers-in-noida.php`, the `<title>` is "Best Modular Office
   Furniture Manufacturers in Noida", the H1 is "Office Furniture in Noida", and the phrase
   "office furniture manufacturers in Noida" recurs in the copy. Our page is `/Noida.html`,
   titled "Office Furniture in Noida | Eleganc Modular System", with a description about
   comparing linear and four-way workstations. We never say *manufacturer* in the title, H1 or
   URL for any NCR city. On a query where both pages qualify, theirs matches the words the
   buyer typed and ours doesn't.

2. **Age and citation footprint.** The domain has been live since at least 2017, with NAP
   consistency across LinkedIn (8 employees), a Facebook page, and third-party NCR listicles
   ("Top 10 modular furniture manufacturer in Noida") that name them and not us. A younger
   domain with no directory links loses this fight regardless of content quality.

3. **A page for every word a buyer uses.** Boss chair, president chair, workstation chair,
   visitor chair, cafeteria chair, reception sofa, centre table, director table. We have hubs
   (`/seating`, `/cabin-tables`) and a handful of design pages. When someone searches
   "workstation chair in Noida", they have a page that is literally that, and we have a section
   of a hub.

4. **Model-level catalogue pages.** Twenty-plus SKUs with model numbers and photographs per
   page is genuine product depth, and it feeds image search, dwell time and "price of model X"
   queries. We publish design names but no systematic model grid.

5. **Sitewide internal links to the city pages.** "Our Locations" sits in their menu, and that
   hub links all ten city pages with keyword anchors. Every page on their site therefore passes
   a crawl path to every city page. Our new city pages are linked from the India hub and their
   state hub, but not from navigation — a deliberate constraint on our side, and it costs us.

6. **Trust furniture around the commercial pages.** Named client projects, ISO and BIFMA
   certificates, a team page, a clients page. For a query containing "manufacturer", that
   material does real work on quality raters and on click-through.

## What we do better, and why it isn't enough yet

Our city pages carry a delivery band, a stage-by-stage logistics table, climate-driven
specification notes, four written answers and a state hub above them. Theirs carry none of that.
We also publish 210 pages of distinct content against their ~75 marketing pages, we ship
schema.org (FurnitureStore, WebPage, Service, BreadcrumbList), and our sitemap and `llms.txt`
are clean.

None of that compensates for the three things that decide these queries: the exact phrase in
title/URL/H1, domain age with citations, and a page per product vocabulary. Content quality is
a tiebreaker, not the opening bid.

## A defect in our own pages, found during this audit (fixed)

58 of our pages had double-escaped ampersands — `<title>Office Chairs &amp;amp; Ergonomic
Seating</title>` — so Google displayed the literal string `&amp;` in our SERP titles on every
city page and the India hub. Fixed in this branch: `&amp;amp;` → `&amp;` in visible HTML and
`&` inside JSON-LD.

## What would close the gap

| Priority | Action | Why it maps to the evidence |
|---|---|---|
| P0 | **Wave 3a**: retitle the five NCR pages to "Office Furniture Manufacturers in <city>", align H1 and open with the phrase, then add the local-market and logistics sections they lack | Matches their single strongest signal, and we already beat them on the rest of the page |
| P0 | **Wave 2**: term pages for boss chair, president chair, workstation chair, visitor chair, cafeteria chair, office table, filing cabinet, locker | Their chair menu is the reason they surface on "workstation chair", "boss chair", "visitor chair" |
| P1 | **Model-level catalogue**: an HTML grid of chair and workstation models with codes, per family | Their 20-SKU pages are their best asset and our clearest structural miss |
| P1 | **Six to eight named case pages** (client type + city + scope + photographs) instead of one portfolio page | They have nine; "manufacturer" queries reward proof |
| P1 | **Citations**: Google Business Profile posts and categories, IndiaMART, JustDial, Sulekha, and the NCR "top manufacturers" listicles that currently include them and omit us | Age can't be bought; links and listings can |
| P2 | **Certification page** — only if you can send the ISO/BIS/Udyam documents | They publish PDFs; we publish nothing |
| P2 | In-body "where we deliver" blocks on every hub, since nav is off-limits | Recovers part of their sitewide-link advantage |

## What not to copy

- Seventeen home-furniture pages. It splits topical focus and invites a different, cheaper
  competitor set.
- Ten city pages of identical copy. It ranks on age, not quality, and it does not survive a
  better page arriving.
- Superlatives ("best", "one name stands out") with nothing behind them.
- City links that point at PDFs.
- Price-by-WhatsApp with no published band.

## Limits of this teardown

I cannot see their rankings, backlink profile or analytics, and I have not measured their Core
Web Vitals. If you tell me the exact query where you see them above you, I can look at what
actually occupies that page — local pack, Google Business Profiles, IndiaMART and JustDial
listings, and image results — because for "near me" and city queries those often explain the
order better than the websites do.
