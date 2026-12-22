import React from "react";
import { Link } from "react-router-dom";
import { ScanSearch, Cable, PlugZap, HardHat, MonitorCog, BadgeCheck, Wrench, ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import BulletList from "@/components/site/BulletList";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import FaqSection from "@/components/site/FaqSection";
import Technology from "@/components/sections/Technology";
import { ROUTES, contactHref } from "@/lib/site";
import { ALL_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

const solutions = [
  {
    id: "feasibility",
    icon: ScanSearch,
    title: "Site check and planning",
    intro: "A good charging site needs more than empty parking space. Before suggesting anything, we look at:",
    items: [
      "How cars get in and out",
      "Parking layout and where chargers can go",
      "The electricity supply you have now",
      "How much extra power is needed",
      "How many drivers are likely to charge",
      "Which chargers fit, and room to add more later",
      "Rough project costs and whether it makes business sense",
    ],
    note: "How detailed the check is depends on the project and the information available.",
  },
  {
    id: "electrical",
    icon: Cable,
    title: "Electrical work and grid connection",
    intro: "Chargers need a safe, sufficient electricity supply. We take care of:",
    items: [
      "Checking your existing electrical set-up",
      "Working out the load you need",
      "Electrical panel and cabling",
      "Earthing and safety protection",
      "Applying to the electricity board (EB)",
      "A transformer or bigger connection, where needed",
      "Testing before switch-on",
    ],
    note: "The final design follows a technical check, the applicable standards and the required approvals.",
    link: { label: "How the electricity connection works", to: `${ROUTES.franchise}#power` },
  },
  {
    id: "chargers",
    icon: PlugZap,
    title: "Choosing and supplying chargers",
    intro: "We help you pick chargers that suit your site and the vehicles that will use it:",
    items: [
      "DC fast chargers for quick stops",
      "AC chargers for longer parking",
      "Workplace and commercial chargers",
      "Fleet charging",
      "Chargers for two-wheelers",
    ],
    note: "The right choice depends on the vehicles, available power, expected use, site layout, budget and supplier availability.",
  },
  {
    id: "epc",
    icon: HardHat,
    title: "Building and installation",
    intro: "We manage the agreed civil work, electrical installation and charger placement, and get the site ready to open. Exactly what's included is listed in your proposal.",
    link: { label: "Charger installation", to: ROUTES.epc },
  },
  {
    id: "software",
    icon: MonitorCog,
    title: "Charging software",
    intro: "The software starts and stops sessions, takes payments, shares power between cars and reports problems. See the details in the charging software section below.",
    link: { label: "See the charging software", to: "#technology" },
  },
  {
    id: "commissioning",
    icon: BadgeCheck,
    title: "Testing and switch-on",
    intro: "Before handover, we check the installation, set up the chargers and software, and hand over the agreed documents.",
  },
  {
    id: "operations",
    icon: Wrench,
    title: "Running and maintenance",
    intro: "Once your station is open, we can help keep it running: troubleshooting, planned maintenance and annual maintenance contracts.",
    note: "Service levels, response times, warranty and exclusions are set out in your agreement.",
    link: { label: "Ask about maintenance support", to: contactHref("managed") },
  },
];

function SolutionLink({ link }) {
  const cls = "mt-6 inline-flex items-center gap-2 text-base font-medium text-brand hover:text-brand-dark";
  const content = (
    <>
      {link.label} <ArrowRight className="w-4 h-4" />
    </>
  );
  return link.to.startsWith("#") ? <a href={link.to} className={cls}>{content}</a> : <Link to={link.to} className={cls}>{content}</Link>;
}

export default function Solutions() {
  return (
    <>
      <Seo
        title="Our Services | EV Charging Station Development | Halt & Charge"
        description="Site check, electrical work and grid connection, charger supply, installation, charging software, testing and maintenance, all handled by Halt & Charge."
        faqItems={ALL_FAQS}
      />
      <PageHero
        testid="solutions-hero"
        overline="Our services"
        title="Everything it takes to"
        highlight="build and run a charging station."
        intro={["From the first site visit to day-to-day running, we handle each step, so you deal with one team instead of many."]}
        primary={{ label: "Discuss your project", to: contactHref("infrastructure") }}
        secondary={{ label: "Fleet and office charging", to: ROUTES.fleet }}
      />

      <section className="py-16 md:py-24" data-testid="solutions-list">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10">
          <nav className="hidden lg:block lg:col-span-3" aria-label="Services">
            <ol className="sticky top-28 space-y-1">
              {solutions.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex items-start gap-3 py-2 text-base text-fg-muted hover:text-brand">
                    <span className="w-6 text-fg-subtle">{i + 1}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="lg:col-span-9 space-y-5">
            {solutions.map((s, i) => (
              <Reveal key={s.id} id={s.id} className="scroll-mt-28 card p-6 md:p-9" data-testid={`solution-${s.id}`}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="icon-tile">
                    <s.icon className="w-6 h-6" strokeWidth={1.8} />
                  </span>
                  <h2 className="text-2xl md:text-[28px] font-normal text-fg">
                    <span className="text-fg-subtle font-medium">{i + 1}. </span>
                    {s.title}
                  </h2>
                </div>
                <p className="text-lg text-fg-muted leading-relaxed max-w-3xl">{s.intro}</p>
                {s.items && <BulletList items={s.items} columns={2} check className="mt-5" />}
                {s.note && <Note className="mt-6">{s.note}</Note>}
                {s.link && <SolutionLink link={s.link} />}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-soft">
        <Technology />
      </div>

      <FaqSection
        testid="solutions-faqs"
        overline="Service FAQs"
        title="Home AC & DC fast charging"
        highlight="questions."
        intro="Answers on residential Home AC EV chargers as well as commercial DC fast chargers, EPC installation, EB connections, and managed charging software."
        categories={FAQ_CATEGORIES}
      />

      <CtaBand
        testid="solutions-cta"
        title="Tell us about your site and plans."
        text="Share your site, goals and timeline. Our team will review them and suggest what fits."
        primary={{ label: "Discuss your project", to: contactHref("infrastructure") }}
        secondary={{ label: "Charger installation", to: ROUTES.epc }}
      />
    </>
  );
}
