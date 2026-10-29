# Halt & Charge — Company Website

## Positioning
- **Identity**: EV Charging Infrastructure Development & Managed Services company
- **Tagline**: Redefining the Way You Recharge.
- **Coverage**: Across South India. Stations being built (approved for publishing Oct 2026): Chennai ECR (French Village Food Court, Akkarai), Tirunelveli bypass, Kodaikanal. All three are 120 kW DC fast chargers for two cars at once. Publish other station locations only once the client approves them.
- **Goal**: Qualified franchise, property-partnership, EPC, fleet/corporate and infrastructure enquiries.
- **Contact**: Phone / WhatsApp +91 93809 05060 · www.haltandcharge.com
- **Social** (`SOCIAL_LINKS` in `site.js`): Instagram @halt_and_charge, LinkedIn /company/halt-and-charge, Facebook (share link)

## Content rules
- No guaranteed income, ROI or revenue figures. Franchise outcomes depend on utilization, pricing and costs.
- Franchise package (₹25L, 120 kW DC) is "proposed", subject to quotation and agreement. No early-bird offer.
- No unverified testimonials, partner names, certifications, photos or live-station stats.
- Plain, layman language: the site is the first contact for many non-technical visitors. Short sentences, no jargon without a plain explanation (e.g. "EPC" and "kVA" are explained where used).
- The homepage site check gives qualitative feedback only (fit / to check / need info), never money, ROI or payback figures.
- Charging-software claims (OCPP 1.6J/2.0.1, power sharing, automatic billing & GST, remote diagnostics) live in `Technology.jsx` and are framed as depending on the selected charger and platform. Confirm with the client before making them unconditional.
- The partner dashboard on Home/Services is an illustrative mock labelled "Example screen · sample data" until real screenshots are supplied.
- Projects and map pins must carry an accurate status: Open (`operational`) / Being built (`development`) / Planned. Never mark a station open before it is working; connectors, hours and directions are shown only for open stations.

## Architecture
- **Stack**: React 19 (CRA + craco), react-router-dom 7, TailwindCSS, framer-motion, Lenis (+ GSAP ticker)
- **Theme**: Supabase-style light look (Oct 2026). Font Figtree (closest free match to Supabase's licensed Circular), regular-weight (400) headings with the highlighted phrase on its own line in green, 500 for small labels. Neutral palette from Supabase's light theme: page #FCFCFC, alternate sections `soft` #F8F8F8, text `fg` #171717 / #666666 / #707070, borders `line` #E5E5E5. The green stays the site's own deep green `brand` #0B7A3B (AA on light backgrounds). The navbar, footer and loading screen are always black (`ink`) and the logo files are never edited or recoloured; neon #00FF66 appears only on those black surfaces. Shared classes in `index.css`: `btn-primary`/`btn-secondary` (Supabase-sized, 14px, 6px radius), `btn-lg`, `btn-outline-light` (on black), `eyebrow`, `card` (flat, bordered), `icon-tile`, `form-label`/`form-input`/`form-hint` (inputs kept at 16px for readability and to stop iOS zoom). `design_guidelines.json` describes the old dark theme and is superseded. A site-wide `GridBackground` (App.js: faint grey 64px grid via `.bg-grid-lines`, soft green glow, two thin beams in the side margins) sits behind the content and shows through sections without their own background; the home hero and `PageHero` are transparent so it shows there. Keep it.
- **Pages** (`frontend/src/pages`): Home `/`, About `/about`, Solutions `/solutions`, Franchise `/franchise`,
  Partner `/partner-with-us`, EPC `/charger-installation-epc`, Fleet `/fleet-corporate-solutions`, Projects `/projects`,
  Resources `/resources`, EV Drivers `/ev-drivers`, Contact `/contact?type=<enquiry type>[&site=&plot=&power=]`, Legal `/legal#privacy|terms|cookies|franchise-disclaimer|website-disclaimer`
- **Shared building blocks**: `frontend/src/components/site/` (PageHero, SectionHeader, EnquiryForm, EnquirySection, CtaBand, FAQ, Steps, FitChecks, StationMap, StickyContact, Seo, ScrollManager)
- **Home** (`pages/Home.jsx`): split hero (text and "Landowners & franchise partners / EV drivers" toggle on the left; the animated Halt & Charge charger render `assets/halt-charge-transparent.webp` on the right with a soft glow and pulsing rings; no video, no floating labels) → WaysToWork (franchise tile with the proposed ₹25L package, property and business tiles, driver strip) → SiteFitChecker (`#site-check`, one question at a time) → HubBlueprint (interactive 3-zone station plan: charging zone, comfort lounge, refreshments) → WhyChoose ("You bring the site. We take care of the rest.": who does what on a franchise station) → HowWeWork (5-step timeline) → Technology → GeoFocus (network map) → HomeFaq → FinalCta (repeats the hero headline). HubBlueprint is reused on Franchise; PowerGuide (EB connection / transformer steps + FAQs, `#power`) on Franchise and Partner; Technology on Solutions. HomeFaq answers follow the Franchise, PowerGuide and Resources copy; keep them in step.
- **Site check** (`lib/siteFit.js`): shared options (site type, plot size, power) and `assessSite()`, used by the homepage checker and the franchise/property enquiry form. The checker's "Send this to our team" opens Contact with the answers prefilled.
- **Stations** (`lib/stations.js`): client-approved stations with a `status`; one list drives the Home and EV Drivers maps and the Projects page. `StationMap` places pins with `project(lat, lng)` from `southIndiaMap.js` (amber = being built, green = open); lat/lng are approximate.
- **Site constants** (phone, routes, nav, enquiry types, logos): `frontend/src/lib/site.js`
- **Logo**: transparent cut-outs of the master PNG in `frontend/src/assets/brand/` (mark → navbar, wordmark → navbar, lockup → footer + loading screen); `public/` holds `favicon.ico`, `apple-touch-icon.png` and `og-image.png` (1200×630 social preview)
- **Network map** (`StationMap.jsx`, used by Home `GeoFocus` and EV Drivers): South India state map (`frontend/src/lib/southIndiaMap.js`, DataMeet boundaries via geoBoundaries, CC BY 2.5 IN — keep the on-map credit). Pins come from `lib/stations.js`.
- Hosting must serve `index.html` for all routes (SPA fallback).
- HeroCanvas uses imperative Three.js (unused) to bypass the `@emergentbase/visual-edits` babel plugin.

## Lead capture
- `EnquiryForm` has conditional fields per enquiry type (franchise, property, epc, fleet, infrastructure, managed, driver, general), consent checkbox, and a WhatsApp/call fallback if submission fails.
- Franchise and property enquiries include site feasibility fields (site type, plot size, electricity supply in kVA, site location as a Google Maps link or the device's current location on request). An instant "quick site check" is shown in the form and its summary is submitted as `details.quick_check`.
- Submits to `POST {REACT_APP_BACKEND_URL}/api/enquiries` (FastAPI → MongoDB `enquiries` collection). Records service category, source page and UTM/gclid/fbclid attribution. No public read endpoint.
- If `REACT_APP_BACKEND_URL` is not set, the form goes straight to the WhatsApp fallback.

## Environment variables
- `REACT_APP_BACKEND_URL` (frontend): enquiry API base URL
- `REACT_APP_GA_ID` (frontend, optional): GA4 measurement ID; enables page_view, `generate_lead`, `click_to_call`, `whatsapp_click` events
- `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS` (backend)

## Backlog
- Phase 2: Write the 10 Resources guides; CRM/email forwarding for enquiries; campaign landing variants; conversion reporting
- Phase 3: Verified station directory (add to `lib/stations.js`), real project photos and walk-through videos, operational status
- Replace the illustrative partner dashboard with real screenshots of the partner dashboard and driver app; add verified franchisee testimonials once available
- Driver page payment details once the payment method (app / QR / card) is confirmed
- About page: leadership/team section once real names and photos are provided
- Legal page copy is a draft and needs review by the company's legal advisor
