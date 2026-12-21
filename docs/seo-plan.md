# SEO plan: HV Consultancy site

Written 10 Dec 2026, revised 19 Dec 2026 for the 18-service site (Vite + React single page,
live at https://hv-consultancy-one.vercel.app on a Vercel address; no custom domain yet).

**Goal.** Get found by business owners and individuals in Hyderabad who search for a specific job:
- labour licence
- GST
- PF (EPFO) and ESI (ESIC)
- TDS
- trade licence
- professional tax
- FSSAI
- PSARA licence
- statutory audit
- payroll management
- manpower supply
- accounting
- CMA reports
- income tax filing (individuals, firms, private limited companies)
- firm registration (proprietorship, partnership, private limited)
- digital signature certificate (DSC)
- MSME (Udyam) registration

Then turn that search into a call, a WhatsApp message or a form enquiry.

**The honest picture.** For broad terms like "GST registration", national filing sites
already hold the top results. A local consultancy wins in two places:
1. Google's **map pack** for "… near me" and "… in Hyderabad" searches. This is driven
   mostly by a Google Business Profile, reviews and consistent address details.
2. **Specific, local service pages** ("PF and ESI registration in Hyderabad") that answer
   the question better than a generic national page.

The plan below is built around those two. It doesn't chase volume on national terms.

---

## 1. What the site does today (audit)

| Priority | Finding | Where | Why it matters |
| --- | --- | --- | --- |
| FIXED (19 Dec) | ~~The HTML Google downloads is empty.~~ `vite.seo.ts` now writes a plain-text copy of the page into the built `index.html`: an H1, the description and all 18 services with their explanations. React replaces it when the page loads. This is a stopgap for full pre-rendering, and it only covers the single home page. | `vite.seo.ts` | Crawlers and link previews that don't run JavaScript now see real content. Per-service pages (Phase 2) still need real pre-rendering. |
| HIGH | **One URL for eighteen services.** Everything lives on `/`, so one page competes for labour licence, GST, PF, ESI, PSARA, income tax, MSME and the rest at once. | whole site | One page can rank for one clear intent. Each service needs its own page to rank for its own searches. |
| FIXED | ~~The site's services don't match what you sell.~~ The site lists all 18 real services, one card each, in `src/data/services.ts`. Accounting, CMA reports, income tax filings, firm registrations, DSC and MSME were added on 17 Dec. | `src/data/services.ts` | Google ranks what's on the page, so every service you sell is now named on it. |
| FIXED | ~~Title and description named only 12 services.~~ The meta description and Open Graph text now name the full range. | `index.html` | The snippet in results matches what the site offers. |
| HIGH | **Most of the useful content is invisible.** Each service's detail (who needs it, documents, steps) only exists inside the drawer, and only for the service that's open. The other four aren't on the page at all. | `src/components/sections/ServiceDrawer.tsx` | This is the most search-worthy copy on the site, and crawlers can't see it. |
| HIGH | **No real business details yet.** Phone, email, address, hours and map are placeholders. | `src/lib/site.ts` | Local ranking depends on a real, consistent name, address and phone number ("NAP"), matching the Google Business Profile. |
| FIXED (19 Dec) | ~~No `robots.txt`, `sitemap.xml`, canonical URL, `og:url` or `og:image`.~~ All are generated at build time from one `SITE_URL` setting. The share image is the logo for now; a 1200×630 branded card would look better. | `vite.seo.ts` | Basic crawl hygiene is in place. |
| FIXED (19 Dec) | ~~No structured data.~~ A `ProfessionalService` JSON-LD block lists the name, logo, Hyderabad service area and all 18 services. It leaves out phone, e-mail, street address and hours until they're real. | `vite.seo.ts` | Add those fields in `vite.seo.ts` once `src/lib/site.ts` holds real details. |
| MED | The H1 ("Compliance handled. Your business, moving forward.") and the services H2 ("What we can help with.") name no service and no city. | `Hero.tsx`, `Services.tsx` | Headings are a strong relevance signal. The service names do appear in the card H3s, which helps. |
| FIXED | ~~Title was 72 characters and brand-first.~~ It is now "Business Compliance Services in Hyderabad \| HV Consultancy" (58 characters), service first. | `index.html:6` | It no longer gets cut off in results. |
| PARTLY FIXED (19 Dec) | Four Google Font families loaded from Google and blocked rendering. The stylesheet now loads without blocking, so text paints first in a fallback font. Self-hosting two subsets would still be faster. | `index.html` | Check LCP with PageSpeed Insights after the next deploy. |
| LOW | The hero photo is hotlinked from Unsplash, it's stock, and its caption reads "Our desk, Hyderabad". | `Hero.tsx`, `site.ts` | A real office photo helps trust and Google Business Profile reuse, and the caption claim would then be true. |
| PARTLY FIXED (19 Dec) | Added a square SVG favicon and `site.webmanifest`. Still missing: a 180px PNG `apple-touch-icon`, which needs a square version of the logo. | `public/` | Polish only. |
| OK | `lang="en-IN"`, viewport tag, one H1, logical H2/H3 order, alt text on images, mobile layout checked at 360–1440px. | | Keep as is. |

Not measured yet: Core Web Vitals. Run PageSpeed Insights on the deployed URL. Targets:
LCP < 2.5s, INP < 200ms, CLS < 0.1.

---

## 2. Keyword map (one search intent per URL)

Built from the services you offer:
1. labour licence
2. GST
3. EPFO
4. TDS
5. ESIC
6. trade licence
7. professional tax
8. FSSAI
9. statutory audit
10. payroll management
11. manpower supply
12. PSARA licence
13. accounting
14. CMA reports
15. income tax filings
16. firm registrations
17. digital signatures (DSC)
18. MSME registration

Volumes are **not verified**. Check each phrase in Google Keyword Planner, and once the
site is live, in Search Console, before writing the pages. The phrases are realistic
variants, not data.

Slugs use "license" because that's how most people in India type it. Page copy can use
both spellings naturally.

| # | URL | Primary search intent | Close variants to use naturally |
| --- | --- | --- | --- |
| – | `/` | compliance consultant Hyderabad | labour licence, GST, PF, ESI consultant Hyderabad · statutory compliance services for businesses |
| 1 | `/services/labour-license-hyderabad` | labour licence in Hyderabad | Shops and Establishments registration Telangana · contract labour licence (CLRA) · labour licence renewal |
| 2 | `/services/gst-registration-hyderabad` | GST registration in Hyderabad | GST consultant Hyderabad · GST return filing · GST registration documents |
| 3 | `/services/pf-registration-hyderabad` | PF (EPFO) registration in Hyderabad | EPF registration for employers · monthly PF return (ECR) filing · UAN generation |
| 4 | `/services/esi-registration-hyderabad` | ESI (ESIC) registration in Hyderabad | ESIC employer registration · monthly ESI contribution filing · ESI consultant |
| 5 | `/services/tds-return-filing-hyderabad` | TDS return filing in Hyderabad | TAN registration · quarterly TDS returns (24Q, 26Q) · TDS consultant |
| 6 | `/services/trade-license-hyderabad` | GHMC trade licence Hyderabad | trade licence renewal · trade licence documents |
| 7 | `/services/professional-tax-registration-telangana` | professional tax registration Telangana | PT enrolment and registration · professional tax returns Hyderabad |
| 8 | `/services/fssai-license-hyderabad` | FSSAI licence in Hyderabad | food licence Hyderabad · FSSAI registration vs state licence · FSSAI renewal |
| 9 | `/services/statutory-audit-hyderabad` | statutory audit services Hyderabad | company audit · audit for private limited company |
| 10 | `/services/payroll-management-hyderabad` | payroll management services Hyderabad | payroll outsourcing · payroll with PF, ESI and PT compliance |
| 11 | `/services/manpower-supply-hyderabad` | manpower supply services Hyderabad | manpower outsourcing company · contract staffing Hyderabad |
| 12 | `/services/psara-license-telangana` | PSARA licence in Telangana | security agency licence · PSARA licence documents · PSARA renewal |
| 13 | `/services/accounting-services-hyderabad` | accounting services Hyderabad | bookkeeping for small business · accounts outsourcing · monthly accounting |
| 14 | `/services/cma-report-hyderabad` | CMA report for bank loan Hyderabad | CMA data preparation · projected financials for loan · working capital loan CMA |
| 15 | `/services/income-tax-return-filing-hyderabad` | income tax return filing Hyderabad | ITR filing for firms · company ITR · ITR for individuals and professionals |
| 16 | `/services/company-registration-hyderabad` | private limited company registration Hyderabad | partnership firm registration · proprietorship registration · firm registration documents |
| 17 | `/services/digital-signature-certificate-hyderabad` | DSC (digital signature) Hyderabad | class 3 DSC · DSC for GST and MCA · DSC renewal and token |
| 18 | `/services/msme-udyam-registration-hyderabad` | MSME (Udyam) registration Hyderabad | Udyam certificate · MSME registration documents · Udyam update |

Rules:
- **No cannibalisation.** EPFO and ESIC get separate pages because people search them
  separately. Each one links to the other and to payroll. GST registration and GST
  returns share one page for now; split them only if Search Console shows enough
  return-filing searches. The payroll page mentions PF/ESI/PT and links out instead of
  repeating them.
- **"Labour licence" means two things.** In Hyderabad people use it for Shops and
  Establishments registration and also for the contract labour licence that manpower
  contractors need. Cover both on page 1, but only the ones you actually handle.
- **Statutory audit**: a statutory audit has to be signed by a practising Chartered
  Accountant. Before publishing page 9, confirm how you provide it (in-house CA or a
  partner firm) and say so on the page.
- **Manpower supply is a different buyer.** Someone hiring staff, not someone filing a
  form. Page 11 should read like a staffing page (roles you supply, how billing and
  compliance work), not like a licence page.
- **An opportunity worth confirming.** PSARA, contract labour licence, PF, ESI and
  professional tax are exactly what security and manpower agencies need. A hub page
  such as `/compliance-for-security-and-manpower-agencies`, linking to those pages,
  targets a niche that national filing sites largely ignore. Only build it if those
  agencies really are clients you want.
- **Income tax vs GST/TDS/audit.** Page 15 targets people filing returns (salaried,
  professionals, firms, companies). Keep it distinct from GST and TDS, and link to them
  and to accounting and statutory audit, which feed into the return.
- **Firm registrations (page 16) is three intents in one.** "Private limited company
  registration" is by far the most searched, so give it the first and longest section.
  Proprietorship and partnership get their own sections with their own H2s. If Search
  Console later shows real demand for each, split them into separate pages. Link to
  MSME and GST, which most new firms need next.
- **MSME vs DSC vs CMA.** Each has a different buyer and intent, so each keeps its own
  page. DSC is a small, fast, often-repeat service (GST, MCA and tender filings), so
  cross-link it from GST, income tax and firm registrations. CMA reports are bought
  alongside a bank loan, so link them to accounting and statutory audit.
- **No area doorway pages.** Don't create near-identical pages for each neighbourhood
  ("GST registration in Gachibowli", "… in Kukatpally"). Google treats them as spam.
  The Google Business Profile's service area covers neighbourhoods.

---

## 3. The plan, in phases

### Phase 0: inputs only you can give (blocks a lot of the rest)

- [ ] **Domain** (e.g. `hvconsultancy.in`). Canonical URLs, the sitemap and the JSON-LD need it.
- [ ] **Real NAP**: business name exactly as registered, full address with PIN code, one phone number, WhatsApp number, email, opening hours.
- [ ] **Google Business Profile**: create or claim it with the same NAP, choose the closest primary category (such as "Tax consultant" or "Payroll service"), add the services, photos and service area.
- [ ] **Real photos**: office, desk, team (with consent). These replace the Unsplash image.
- [ ] **Facts per service** that you're comfortable publishing: typical turnaround, documents you ask for, fee "from ₹…" if you want to show prices. I won't invent government fees or timelines.
- [ ] **Confirm the service list for the site**:
  - Accounting, CMA reports, income tax filings, firm registrations, DSC and MSME are now on the site. Confirm each is something you deliver yourselves.
  - For firm registrations, which types do you handle (proprietorship, partnership, LLP, private limited)? I only listed the three you named.
  - For DSC, which classes (Class 3 signing and encryption) and which tokens do you supply?
  - For labour licence, do you handle Shops and Establishments registration, the contract labour licence, or both?
  - For statutory audit, who signs it (in-house CA or partner firm)?
  - For manpower supply, which roles do you provide?

### Phase 1: technical fixes in this codebase (I can do these now)

1. **Pre-render the HTML at build time** so the full page text is in `dist/index.html`,
   using a build-time render (`react-dom/server`) script or `vite-react-ssg`. Check
   React 19 compatibility before adopting the latter. This is the single biggest
   technical win.
2. **Head tags** in `index.html`:
   - Title: `Business Compliance Services in Hyderabad | HV Consultancy` (58 characters).
   - Description (live): `Labour licence, GST, PF, ESI, TDS, FSSAI, PSARA, audit, accounting, income tax, firm and MSME registration, DSC and payroll in Hyderabad.` (about 150 characters).
   - Canonical URL, `og:url`, `og:image` (a 1200×630 branded card), `twitter:card`.
3. **`public/robots.txt`** (allow all, point to the sitemap) and **`public/sitemap.xml`**,
   generated from a `SITE.url` setting so they only go live once the domain is known.
4. **JSON-LD `ProfessionalService`** built from `src/lib/site.ts`: name, url, logo,
   image, telephone, email, `PostalAddress` (Hyderabad, Telangana, IN), opening hours,
   `areaServed`, `sameAs` (Google Business Profile and social links), plus a
   `hasOfferCatalog` listing the eighteen services. It's emitted **only when the
   placeholders are replaced**, so fake details never reach Google.
5. **Fonts**: self-host Newsreader and Public Sans (Latin subset, `font-display: swap`,
   preload the H1 weight). Load Kalam and IBM Plex Mono with lower priority.
6. **Icons**: square favicon (SVG + 32px PNG), 180px `apple-touch-icon`, small `site.webmanifest`.
7. **Conversion tracking hooks**: send events for WhatsApp clicks, phone clicks and form
   submits, so SEO can be judged by enquiries, not just traffic.

### Phase 2: service pages (the main ranking lever)

- **Done (17 Dec):** the homepage shows all 18 services as separate cards, one per
  service, never combined. Each card sits under exactly one filter tab, and each has an
  "About this service" explanation in its drawer:
  - **Licences & Registrations (7):** labour licence, trade licence, FSSAI, PSARA, firm registrations, DSC, MSME.
  - **Tax & Audit (7):** GST, TDS, professional tax, statutory audit, accounting, CMA reports, income tax filings.
  - **Payroll & Staffing (4):** EPFO, ESIC, payroll management, manpower supply.

  The footer and the enquiry form list the same 18.
- Add routing (React Router, pre-rendered per route) and one page per row of the keyword map.
- Build order, by likely demand and how clearly the page can beat a generic national page:
  1. labour licence, PF, ESI, GST, firm registrations, income tax filings;
  2. trade licence, FSSAI, professional tax, PSARA, MSME, DSC;
  3. TDS, payroll, manpower, statutory audit;
  4. accounting, CMA reports.
- Each page has:
  - an H1 with the service and the city;
  - what it is and who needs it in Telangana;
  - a document checklist and the steps;
  - turnaround and fees (only confirmed facts);
  - 3–5 real FAQs, and a call/WhatsApp/form CTA with the service preselected.
- The drawer content in `src/data/services.ts` becomes the starting copy for each page.
  Write each page to stand on its own, not as a copy of the drawer.
- Homepage cards link to their pages using descriptive anchors ("PF and ESI
  registration"), not just "Read the details".
- Each service page links back to the homepage and to its sibling services, with
  `BreadcrumbList` and `Service` schema.
- Use a visible FAQ section for readers. Google now shows FAQ rich results only for a
  small set of authoritative sites, so don't add `FAQPage` schema expecting stars in
  the results.
- Small homepage copy tweaks, your call:
  - The services H2 could read "Compliance services we handle in Hyderabad."
  - The hero lead already names the services, so the H1 can stay as designed.

### Phase 3: local presence and trust (ongoing, mostly off the site)

- **Reviews**: after each finished job, send the client your Google review link on
  WhatsApp. Reply to every review.
- **Citations** with an identical NAP: Justdial, Sulekha, IndiaMART, Bing Places,
  Apple Business Connect. Every listing must match the site footer character for character.
- **Google Business Profile posts** each month (a filing reminder, a new service, a photo).
- **Content that earns visits and links**: a compliance calendar for small businesses
  (monthly PF/ESI, GST and TDS due dates), kept accurate and dated, and updated when
  rules change. Only publish what you'll keep current.

### Phase 4: measure and adjust

- Google Search Console (domain property): submit the sitemap and watch queries,
  impressions and pages "Discovered – not indexed".
- Bing Webmaster Tools: import from Search Console.
- Analytics: GA4, or a lighter privacy-friendly option, with the Phase 1 events as
  conversions. Update the privacy note if you add analytics cookies.
- Monthly review:
  - Which queries show impressions but few clicks? Rewrite those titles and descriptions.
  - Which service pages get no impressions? Check their intent against the keyword map.
  - Track map-pack views and actions in the Google Business Profile.

---

## 4. Order of work and what each step needs

| Step | Needs from you | Effort |
| --- | --- | --- |
| Phase 1 items 1, 2, 5, 6, 7 | nothing | about half a day of code |
| Phase 1 items 3, 4 | domain + real NAP | small, once the details exist |
| Google Business Profile, citations, reviews | your time, NAP, photos | ongoing |
| Phase 2 service pages (18, built in four batches) | facts per service | about a day of code for routing and the page template, then copy for each page |
| Phase 4 | access to Search Console / analytics accounts | 30 min setup, then monthly |

The biggest results come from three things together: the Google Business Profile with
reviews, the service pages, and pre-rendered HTML. The rest is hygiene.
