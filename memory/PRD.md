# Halt & Charge — Premium EV Franchise Landing Page

## Problem Statement
Build a futuristic, premium, highly animated landing website for "Halt & Charge", an EV Charging Station Franchise & Lifestyle Hub brand in India. Target audience: entrepreneurs, landowners, investors, developers, business owners interested in starting an EV charging hub. No backend (frontend-only landing).

## Architecture
- **Stack**: React 19 (CRA + craco), TailwindCSS, framer-motion, GSAP + ScrollTrigger, imperative Three.js
- **No backend**: Form submission is local (setTimeout success state)
- **Theme**: Dark cyber-tech (#050505 ink) + neon green (#00FF66) + metallic grey gradients
- **Fonts**: Outfit (display), Manrope (body), JetBrains Mono (labels/stats)

## Key Notes
- HeroCanvas uses **imperative Three.js** (not R3F JSX) to bypass `@emergentbase/visual-edits` babel plugin which injects `x-line-number` attributes that R3F can't apply to Three.js objects.
- All sections use `data-testid` for testing.
- Loading screen fades after 2.4s.

## Implemented (Iteration 1)
- 16 sections: Hero (3D), About, HubConcept (bento), SetupTimeline, Solutions (tilt cards), FranchiseHorizontal (GSAP pin), Technology (dashboard mockup), Investment (3 pricing tiers), Revenue (animated counters), Operations, Locations (map), HowItWorks, Partnership, WhyChoose (marquee bg), FinalCTA (lead form), Footer
- Loading screen with logo, scan line, progress bar
- Sticky glassmorphic navbar with mobile menu
- Imperative Three.js hero: stylized EV car + charger with animated cable, particles, neon grid floor, mouse parallax
- Lead form (Name, Phone, Email, City, Owns Land, Investment Range, Message) with success state
- 100% testing pass (testing_agent_v3 iteration 1)

## Backlog
- P2: Add Lenis smooth scrolling for buttery feel
- P2: Add fal.ai or stock EV imagery for Solutions/Hub Concept richer visuals
- P2: Add backend (Resend email or MongoDB) for actual lead capture
- P2: Add testimonials / founder story section
- P2: Add WhatsApp / live chat widget
- P2: SEO optimization with sitemap, OG meta tags

## Brand Contact
Mars Venue, 5/577, Velachery Main Rd, VGP Layout, Medavakkam, Chennai, Tamil Nadu – 600100
+91 99440 00198 | www.haltandcharge.com
