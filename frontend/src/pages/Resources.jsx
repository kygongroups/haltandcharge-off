import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FAQ from "@/components/site/FAQ";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { ROUTES, contactHref } from "@/lib/site";

const guides = [
  "How to start an EV charging franchise: a practical guide",
  "What does it cost to build an EV charging station?",
  "AC and DC chargers explained",
  "How to tell if your property suits EV charging",
  "Electricity costs for EV charging businesses",
  "What to know before installing EV chargers at your business",
  "EV charging for company fleets",
  "The running costs of a charging station",
  "Questions to ask before investing in an EV charging franchise",
  "How charging software helps run a station",
];

const faqs = [
  { q: "What does Halt & Charge do?", a: "We build EV charging stations and install chargers for businesses and partners, and help run them once they're open." },
  { q: "Do you handle the full installation?", a: "Yes. We handle the agreed work, including the chargers, electrical work and switching everything on." },
  { q: "Can you help me find a good location?", a: "We can check locations you have in mind and tell you how suitable they are. We can't guarantee how well a site will do commercially." },
  { q: "Do you set up the charging software?", a: "Yes. We set up compatible chargers with the charging software, as agreed in your package." },
  { q: "Do you provide maintenance?", a: "Yes, according to your package, the warranty and your service agreement." },
  { q: "Where do you work?", a: "Across South India. Whether we can take on a particular project depends on the site and the commercial details." },
];

const links = [
  { label: "Electricity and transformer questions", to: `${ROUTES.franchise}#power` },
  { label: "Franchise questions", to: `${ROUTES.franchise}#faqs` },
  { label: "Questions from EV drivers", to: ROUTES.drivers },
];

export default function Resources() {
  return (
    <>
      <Seo
        title="EV Charging Guides & FAQs | Halt & Charge"
        description="Simple answers about EV charging franchises, AC and DC chargers, choosing a site, electricity connections, costs and charging software."
      />
      <PageHero
        testid="resources-hero"
        overline="Guides and FAQs"
        title="EV charging,"
        highlight="explained simply."
        intro={["Straightforward answers for landowners, business owners and investors who want to understand EV charging before making a decision."]}
        primary={{ label: "Read the FAQs", to: "#faqs" }}
      />

      <section id="faqs" className="scroll-mt-20 py-16 md:py-24" data-testid="resources-faqs">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionHeader overline="FAQs" title="Common" highlight="questions." />
            <p className="mt-8 text-base font-medium text-fg">More answers</p>
            <ul className="mt-3 space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex items-center gap-2 text-base font-medium text-brand hover:text-brand-dark">
                    {l.label} <ArrowRight className="w-4 h-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={faqs} testid="general-faq" />
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="resources-guides">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader overline="Guides" title="Guides" highlight="coming soon." />
            <Note className="max-w-md">These guides cover general advice. For figures that apply to your own site, talk to our team.</Note>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            {guides.map((g, i) => (
              <Reveal key={g} delay={(i % 2) * 0.04} className="card flex items-start gap-4 p-5" data-testid={`guide-${i}`}>
                <span className="icon-tile !w-10 !h-10">
                  <BookOpen className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-lg font-normal leading-snug text-fg">{g}</h3>
                  <p className="mt-1 text-[15px] text-fg-subtle">Coming soon</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        testid="resources-cta"
        overline="Still have questions?"
        title="Ask our team."
        text="Can't find what you're looking for? Send us your question and we'll get back to you."
        primary={{ label: "Ask a question", to: contactHref("general") }}
      />
    </>
  );
}
