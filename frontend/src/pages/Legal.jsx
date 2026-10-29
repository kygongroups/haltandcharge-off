import React from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import { LEGAL_LINKS, PHONE_DISPLAY, PHONE_TEL, ROUTES } from "@/lib/site";

const UPDATED = "29 October 2026";

const sections = [
  {
    id: "privacy",
    title: "Privacy Policy",
    body: [
      "This policy explains how Halt & Charge uses the information you submit through this website.",
      "What we collect: when you submit an enquiry, we collect the details you provide, such as your name, mobile number, email address, city or district, enquiry type, timeline and the requirements you describe. For site enquiries this can include the type of property, plot size, electricity supply and the site location, including a map link or, only if you choose to share it, your device's current location. For driver enquiries this can include your vehicle and the locations where you need charging. We also record the page you enquired from and, where available, the campaign or referral source that brought you to the website.",
      "How we use it: we use these details to respond to your enquiry, contact you by phone, WhatsApp or email about that enquiry, prepare relevant information or proposals, and understand which of our services and campaigns are useful to visitors.",
      "Sharing: we do not sell your personal information. We may share it with service providers who help us operate the website, store enquiries or manage customer communication, and only for those purposes.",
      "Retention and your choices: we keep enquiry details for as long as needed to respond to and follow up on your enquiry, or as required by law. You can ask us to access, correct or delete your details by contacting us using the details below.",
    ],
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    body: [
      "By using this website, you agree to use it for lawful purposes and in a way that does not disrupt or misuse the website or its content.",
      "The content on this website, including text, graphics and branding, belongs to Halt & Charge unless stated otherwise and may not be reproduced for commercial purposes without permission.",
      "Information on this website does not constitute an offer, quotation or contract. Any engagement with Halt & Charge is governed by the applicable quotation and signed agreement.",
      "This website may link to third-party services such as WhatsApp. We are not responsible for the content or practices of those services.",
      "We may update these terms and the content of this website from time to time.",
    ],
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    body: [
      "Where analytics is enabled on this website, we use Google Analytics, which sets cookies to help us understand how visitors use the website, such as which pages are viewed and which enquiry options are selected.",
      "The website also stores limited information in your browser for the current session, such as the campaign that brought you to the site, so that it can be included with an enquiry you submit.",
      "You can block or delete cookies through your browser settings. The website will continue to work without them.",
    ],
  },
  {
    id: "franchise-disclaimer",
    title: "Franchise Disclaimer",
    body: [
      "Franchise packages, prices and inclusions described on this website are proposed offers and are subject to current availability, the applicable quotation and the final signed franchise agreement.",
      "The final quotation confirms GST, the precise scope of connection arrangements, civil and other exclusions, payment milestones, maintenance terms and any additional site-specific costs.",
      "Charging station income depends on actual charging demand, pricing, utilization and operating costs, including electricity, rent, staffing, maintenance, taxes, payment fees and financing. Halt & Charge does not promise a fixed income or guaranteed return.",
      "Prospective franchise partners are encouraged to evaluate realistic utilization scenarios and carry out their own due diligence before investing.",
    ],
  },
  {
    id: "website-disclaimer",
    title: "Website Disclaimer",
    body: [
      "Information published on this website is for general informational purposes. Package prices, services, technical specifications, inclusions and commercial terms are subject to the applicable quotation and agreement.",
      "Charging station revenue and investment outcomes depend on site-specific conditions, utilization, electricity costs, pricing and operating expenses. No fixed return is guaranteed unless expressly established in a valid written agreement.",
      "Project photographs, certifications, partner names, operating locations and performance figures are published only when verified and authorized.",
    ],
  },
];

export default function Legal() {
  return (
    <>
      <Seo title="Legal | Halt & Charge" description="Privacy Policy, Terms & Conditions, Cookie Policy, Franchise Disclaimer and Website Disclaimer for Halt & Charge." />
      <PageHero testid="legal-hero" overline="Legal" title="Policies &" highlight="Disclaimers." intro={[`Last updated: ${UPDATED}`]} />

      <section className="py-16 md:py-24" data-testid="legal-content">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10">
          <nav className="hidden lg:block lg:col-span-3" aria-label="Legal">
            <div className="sticky top-28 space-y-1">
              {LEGAL_LINKS.map((l) => (
                <a key={l.to} href={l.to.slice(l.to.indexOf("#"))} className="block py-2 text-base text-fg-muted hover:text-brand">
                  {l.label}
                </a>
              ))}
            </div>
          </nav>
          <div className="lg:col-span-9 max-w-3xl space-y-14">
            {sections.map((s) => (
              <article key={s.id} id={s.id} className="scroll-mt-28" data-testid={`legal-${s.id}`}>
                <h2 className="text-2xl md:text-3xl font-normal text-fg mb-5">{s.title}</h2>
                <div className="space-y-4 text-base md:text-lg text-fg-muted leading-relaxed">
                  {s.body.map((p) => <p key={p}>{p}</p>)}
                </div>
              </article>
            ))}
            <p className="pt-8 border-t border-line text-base text-fg-muted">
              Questions about these policies? Call or WhatsApp{" "}
              <a href={PHONE_TEL} className="font-medium text-brand underline">{PHONE_DISPLAY}</a> or{" "}
              <Link to={ROUTES.contact} className="font-medium text-brand underline">send us a message</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
