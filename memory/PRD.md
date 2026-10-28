# Halt & Charge — Company Website

## Positioning
- **Identity**: EV Charging Infrastructure Development & Managed Services company
- **Tagline**: Redefining the Way You Recharge.
- **Coverage**: Across South India. Do not publish specific city or station locations until stations are live and verified.
- **Goal**: Qualified franchise, property-partnership, EPC, fleet/corporate and infrastructure enquiries.
- **Contact**: Phone / WhatsApp +91 93809 05060 · www.haltandcharge.com

## Content rules
- No guaranteed income, ROI or revenue figures. Franchise outcomes depend on utilization, pricing and costs.
- Franchise package (₹23L early-bird / ₹25L standard, 120 kW DC) is "proposed", subject to quotation and agreement.
- No unverified testimonials, partner names, certifications, photos or live-station stats.
- Projects must carry an accurate status: Operational / Under Development / Planned. Show locations only for operational stations.

## Architecture
- **Stack**: React 19 (CRA + craco), react-router-dom 7, TailwindCSS, framer-motion, Lenis (+ GSAP ticker)
- **Theme**: Dark cyber-tech (#050505 ink) + neon green (#00FF66) + metallic gradients; fonts Outfit / Manrope / JetBrains Mono
- **Pages** (`frontend/src/pages`): Home `/`, About `/about`, Solutions `/solutions`, Franchise `/franchise`,
  Partner `/partner-with-us`, EPC `/charger-installation-epc`, Fleet `/fleet-corporate-solutions`, Projects `/projects`,
  Resources `/resources`, Contact `/contact?type=<enquiry type>`, Legal `/legal#privacy|terms|cookies|franchise-disclaimer|website-disclaimer`
- **Shared building blocks**: `frontend/src/components/site/` (PageHero, SectionHeader, EnquiryForm, EnquirySection, CtaBand, FAQ, Steps, StickyContact, Seo, ScrollManager)
- **Site constants** (phone, routes, nav, enquiry types): `frontend/src/lib/site.js`
- Hosting must serve `index.html` for all routes (SPA fallback).
- HeroCanvas uses imperative Three.js (unused) to bypass the `@emergentbase/visual-edits` babel plugin.

## Lead capture
- `EnquiryForm` has conditional fields per enquiry type (franchise, property, epc, fleet, infrastructure, managed, general), consent checkbox, and a WhatsApp/call fallback if submission fails.
- Submits to `POST {REACT_APP_BACKEND_URL}/api/enquiries` (FastAPI → MongoDB `enquiries` collection). Records service category, source page and UTM/gclid/fbclid attribution. No public read endpoint.
- If `REACT_APP_BACKEND_URL` is not set, the form goes straight to the WhatsApp fallback.

## Environment variables
- `REACT_APP_BACKEND_URL` (frontend): enquiry API base URL
- `REACT_APP_GA_ID` (frontend, optional): GA4 measurement ID; enables page_view, `generate_lead`, `click_to_call`, `whatsapp_click` events
- `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS` (backend)

## Backlog
- Phase 2: Write the 10 Resources guides; CRM/email forwarding for enquiries; campaign landing variants; conversion reporting
- Phase 3: Verified station directory, real project photos, operational status
- About page: leadership/team section once real names and photos are provided
- Legal page copy is a draft and needs review by the company's legal advisor
