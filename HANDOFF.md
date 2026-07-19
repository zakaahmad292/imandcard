# Project Handoff — Internal Medicine & Cardiology Associates Website

**Last updated:** July 19, 2026
**Repo:** https://github.com/zakaahmad292/imandcard
**Local working copies:**
- macOS/Codex: `/Users/zak/Documents/Codex/imandcard`
- Previous Windows/Claude location: `E:\Claude project 2026\iamcard\imandcards-site`
**Practice:** Internal Medicine and Cardiology Associates, 1819 West Oak St, Kissimmee, FL 34741 — Dr. Nasir Rahmatullah, MD, FACC (cardiology) and Dr. Mehr Rahmatullah, MD (internal medicine).

## What this repo is

A static mirror of the compiled Lovable deployment (`imandcards.lovable.app`) — a Vite/React SPA bundle, **not** the editable Lovable source. Each route folder (`/faq/`, `/medicare/`, etc.) is an SPA fallback copy of the HTML shell so routes work on static hosting. `mirror_site.py` is the script that produced the mirror. Intended host: Hostinger web root (see README).

## Work completed (as of commit `1f18b41`)

### 1. Conversion audit (report: `landing-page-audit-report.md` in this repo)
Weighted score **5.1/10 (Average)** — Headline 7, CTA 4, Objection Handling 7, Social Proof 3, Architecture 4. Top findings:
- No "Book an Appointment" CTA above the fold or in nav; booking (TEXT 407-205-7780) is only discoverable at page bottom.
- First homepage section targets physician tenants (office-space rental), not patients.
- Zero social proof (no reviews/testimonials/ratings shown).
- Insurance transparency section is excellent — keep as-is.
- **Owner constraint: page architecture and intake forms must NOT be restructured.** Conversion fixes above are documented but intentionally not applied.

### 2. Production/SEO fixes (applied + pushed)
- All `imandcards.lovable.app` URLs replaced with **`https://kissimmeecardiology.com`** in: canonicals, og/twitter meta, JSON-LD, sitemap.xml, robots.txt, and the two JS bundles that inject URLs at runtime (`assets/index-wG--S7Xt.js`, `assets/WellnessSummit-gbtvr3Me.js`).
- "Edit with Lovable" badge removed from all 23 HTML files (aside + style + script blocks).
- `~flock.js` analytics deleted (its `/~api/analytics` proxy endpoint doesn't exist outside Lovable hosting). **No analytics currently installed.**
- Every route now has a unique cardiology/SEO-focused `<title>`, meta description, and self-referencing canonical (previously all pages carried the homepage title + canonical).
- og:image now points to `/assets/dr-nasir-B1HVp-Qx.jpg` (was a temporary r2.dev preview URL). JSON-LD logo points to `/placeholder.svg` on the production domain — a real logo file is still needed.
- Sitemap cleaned: removed duplicate routes `/cardiac-new-patient`, `/cardiac-existing-patients` (homepage links to `/cardio-new`, `/cardio-existing`) and internal forms `/patient-form-2`, `/clinical-rotation-form`; those internal pages got `noindex`.
- Verified post-fix: homepage and PCP intake form render with no console errors (served via `python -m http.server`).

### 3. Domain decision
- **Chosen: `kissimmeecardiology.com`** (exact-match local SEO for "cardiology Kissimmee"). Verified available via RDAP on 2026-07-19, **NOT YET REGISTERED** — register before deploying.
- Also available at check time: kissimmeecardio.com, osceolacardio.com, heartcarekissimmee.com, kissimmeeheart.com, cardiokissimmee.com.
- `imacflorida.com` (the practice's email domain) is already registered — presumably owned by the practice; switching to it is a find-replace of `https://kissimmeecardiology.com` across HTML/XML/TXT/JS files.

### 4. Intake forms — current state & decision pending
- Forms (`/patient-form`, `/existing-patients`, `/cardio-new`, `/cardio-existing`, `/day-of-appointment`, etc.) have **no backend**: patient fills in browser (localStorage autosave only), then `window.print()` → patient manually emails the PDF + photo ID + insurance card to Your-Doctors@imacflorida.com.
- Owner wants automatic submission to the practice ("patient fills form, it comes to us in the backend"), ideally free.
- **HIPAA constraint (important):** intake data is PHI. Free form backends (Formspree free, Web3Forms, EmailJS, plain Google Forms) do not sign BAAs — do not wire them to these forms. Options discussed:
  1. $0 — keep current print/email flow (compliant if practice email is HIPAA-secure, which the form claims).
  2. ~$8/mo — Google Workspace with signed BAA + Google Forms (cheapest compliant auto-submission).
  3. ~$39–49/mo — JotForm HIPAA or IntakeQ (purpose-built patient intake, e-sign, BAA). IntakeQ is the best fit for the described workflow.
- Wiring any backend requires the **original Lovable source** (this repo is minified output). Export it from https://lovable.dev/projects/24520cff-6682-4177-9366-1b16241082f2.

## Open TODOs (in priority order)

1. **Register `kissimmeecardiology.com`** (owner action) — or pick another; then re-run domain find-replace if changed.
2. **Deploy** repo contents to Hostinger web root (not a subfolder), then submit `https://kissimmeecardiology.com/sitemap.xml` in Google Search Console.
3. **Replace `rb.gy/98swno` shortlinks** (team photos, "Provide Feedback", JSON-LD `sameAs` in HTML + `assets/index-wG--S7Xt.js`) with the practice's full Google Business Profile URL — shortener is bot-blocked, destination unknown; get the real URL from the owner.
4. **Pick a form backend** (see §4) and export the Lovable source to implement it.
5. **Add a real logo** file and point the JSON-LD `logo` at it (currently `placeholder.svg`; the PNG in `lovable-uploads/` is an "Unofficial Copy" print watermark, not a logo).
6. **Install analytics** (GA4 or similar) — nothing is tracking since `~flock.js` was removed.
7. Optional conversion improvements (owner approval needed, architecture currently frozen): hero "Book an Appointment" CTA anchored to `#contact`, Google rating/testimonials near CTAs, "Se habla Español" badge, move office-rental section off homepage.

## Codex audit update — 2026-07-19

See `SEO-MARKETING-AUDIT-2026-07-19.md`. Codex independently verified the homepage audience conflict and found that Contact links on key non-home pages point to `#contact` even though those pages contain no matching target. No live deployment was performed.

## How to preview locally

```bash
python -m http.server 8090 --directory .
# open http://localhost:8090
```

Note: pages are client-rendered React — view them in a browser, not by reading the HTML shells.
