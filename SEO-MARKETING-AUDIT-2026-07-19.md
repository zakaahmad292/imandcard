# SEO, Marketing, and Conversion Audit

Date: 2026-07-19  
Repository: `zakaahmad292/imandcard`  
Local working copy: `/Users/zak/Documents/Codex/imandcard`  
Status: analysis complete; no live deployment performed.

## Executive assessment

The site has a credible service base and useful insurance information, but it currently serves two incompatible homepage audiences: patients looking for cardiology/internal-medicine care and physicians looking to rent office space. The H1 targets patients while the first full content section targets physician tenants. Appointment booking is not presented as the homepage's primary action.

The repository is a compiled React/Vite mirror rather than the editable Lovable source. Metadata can be patched here, but meaningful design, content hierarchy, conversion, accessibility, analytics, and form changes should be made in the original source and rebuilt.

## Highest-priority findings

### P0 — Resolve ownership, compliance, and infrastructure before launch

1. **Register and confirm the production domain.** Metadata currently assumes `kissimmeecardiology.com`, but RDAP returned no registration record on 2026-07-19. Availability is not guaranteed until registration completes.
2. **Export the original Lovable project.** The repository contains minified bundles and no React source, package manifest, or reproducible build.
3. **Do not connect patient intake forms to a non-HIPAA backend.** These forms handle PHI. Require a vendor willing to sign a BAA and validate the full workflow, access controls, retention, encryption, and audit logging.
4. **Confirm that the practice owns `imacflorida.com` and the mailbox.** RDAP shows the domain is registered, but that does not prove ownership or administrative access.

### P1 — Patient acquisition and conversion

1. **Make patients the homepage's primary audience.** Lead with care, physician credibility, services, insurance, location, and how to request an appointment. Move office-space rental to its dedicated page and a secondary navigation/footer link.
2. **Add a persistent primary CTA:** “Request an Appointment” or “Text to Request an Appointment.” Do not imply instant confirmed booking if staff must approve availability.
3. **Fix broken Contact navigation.** On cardiology, internal medicine, new-patient, team, and FAQ pages, `#contact` has no matching element. Use `/#contact` or a dedicated contact page.
4. **Add verified trust signals:** physician credentials, hospital affiliations if current/approved, accepted-insurance disclaimer, authentic Google rating/reviews with permission, languages offered, accessibility/contact options, and a clearly dated review of medical content.
5. **Track conversions:** calls, SMS clicks, email clicks, intake starts/completions, directions, and appointment requests. No analytics is currently installed.

### P1 — Indexing and technical SEO

1. **Do not index transactional patient forms.** Consider `noindex,follow` for `/patient-form`, `/existing-patients`, `/cardio-new`, `/cardio-existing`, and `/day-of-appointment`; remove them from the XML sitemap. The new-patient information page can remain indexable.
2. **Consolidate duplicate routes.** `/cardiac-new-patient` and `/cardiac-existing-patients` duplicate the preferred `/cardio-new` and `/cardio-existing` routes. Implement server redirects or, at minimum, canonical/noindex handling.
3. **Use a real logo and social-sharing image.** Structured data currently references `placeholder.svg`; Open Graph uses a small physician photo.
4. **Replace the `rb.gy` shortlink** with the full verified Google Business Profile/review URL in visible links and structured data.
5. **Choose a single trailing-slash policy.** Local static hosting resolves route folders with `/`, while canonical URLs omit the slash. Configure server redirects and match canonicals/sitemap consistently.
6. **Use honest sitemap dates.** Update `lastmod` only when a page's indexable content materially changes.
7. **Server-render or pre-render indexable pages.** Each HTML route is primarily a JavaScript shell. Google can render JavaScript, but pre-rendered service content is more robust, faster, and easier for crawlers and assistive tools.

## Page strategy

| Page | Primary search intent | Recommended primary action |
|---|---|---|
| Homepage | cardiology and internal medicine practice in Kissimmee | Request an appointment |
| `/services/cardiology` | cardiologist/services in Kissimmee | Start cardiology intake or text office |
| `/services/internal-medicine` | internal medicine/primary care in Kissimmee | Start PCP intake or text office |
| `/new-patients` | how to become a patient | Verify insurance, then select correct intake |
| `/insurance-coverage` | accepted insurance and payment | Confirm benefits, then request appointment |
| `/our-team` | physician credentials and trust | Choose service/request appointment |
| `/office-space-rental` | medical office rental for specialists | Physician inquiry |

## Content opportunities

Prioritize useful, physician-reviewed pages rather than generic high-volume blogging:

1. Cardiac clearance in Kissimmee: what patients should expect before surgery.
2. Stress testing: when it may be ordered and how to prepare.
3. Echocardiogram and EKG: differences and patient preparation.
4. Medicare cardiology and internal medicine in Kissimmee: verification guidance without promising coverage.
5. New-patient checklist for cardiology vs primary care.
6. Hypertension and cholesterol follow-up: when to seek routine versus urgent care.

All medical content should name a qualified reviewer, carry a review date, cite authoritative sources where appropriate, avoid personalized diagnosis, and include emergency guidance when relevant.

## Domain strategy

RDAP status checked 2026-07-19. “No record” means no `.com` registry record was returned at check time; it is not a purchase guarantee.

| Candidate | RDAP | Assessment |
|---|---|---|
| `imacflorida.com` | Registered | Best if already owned and recognized; matches the practice and email, but is less descriptive. |
| `kissimmeecardiology.com` | No record | Strongest exact local cardiology signal; clear and memorable, but underrepresents primary care. |
| `kissimmeeheartcare.com` | No record | Patient-friendly and memorable; broader than “cardiology,” still heart-focused. |
| `heartcarekissimmee.com` | No record | Clear but slightly less natural word order. |
| `imackissimmee.com` | No record | Shorter brand/local hybrid; acronym needs explanation. |
| `osceolacardiology.com` | No record | Good county-wide positioning; less precise for Kissimmee searches. |
| `kissimmeecardiologycare.com` | No record | Descriptive but longer and repetitive. |

### Recommendation

First determine whether the practice controls `imacflorida.com`. If it does, compare the value of continuity against a new patient-facing domain. For a cardiology-led acquisition strategy, `kissimmeecardiology.com` is the strongest candidate. If cardiology and primary care must receive equal brand weight, use the established `imacflorida.com` or a broader brand-led domain rather than forcing both specialties into a long exact-match name.

## Safe implementation order

1. Confirm production domain and ownership.
2. Export original Lovable source into a new branch or repository.
3. Preserve a backup and establish a reproducible build.
4. Fix contact links, robots directives, sitemap, redirects, logo/GBP URLs, and analytics.
5. Rework homepage hierarchy with patient acquisition first; keep the office-rental page intact.
6. Add verified trust content and clear appointment-request CTAs.
7. Test desktop/mobile, accessibility, forms, analytics, structured data, redirects, and page speed.
8. Deploy to staging, review with the practice, then deploy production.
9. Connect Search Console, submit the sitemap, connect GA4/GBP, and monitor query/page/conversion baselines.

## Required inputs from the owner

- Preferred domain and proof of control.
- Original Lovable source export.
- Full Google Business Profile and review URLs.
- Approved logo and brand assets.
- Confirmed physician credentials, affiliations, accepted plans, languages, and service claims.
- Desired appointment workflow and HIPAA/BAA-approved form vendor.
- GA4 and Search Console access or exports.

