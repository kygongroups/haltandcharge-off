import React from "react";
import { ScanSearch, HardHat, BadgeCheck, Car, Gauge, Clock, Zap, LayoutGrid, TrendingUp } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import BulletList from "@/components/site/BulletList";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import FaqSection from "@/components/site/FaqSection";
import EnquirySection from "@/components/site/EnquirySection";
import { DC_FAST_B2B_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

const phases = [
  {
    icon: ScanSearch,
    title: "Check and plan",
    items: ["Site visit", "Where the chargers and parking will go", "How much power you need", "Electrical planning", "Choosing the right chargers"],
  },
  {
    icon: HardHat,
    title: "Buy and install",
    items: [
      "Buying the chargers",
      "Electrical panel and cabling",
      "Civil work, where included",
      "Installing the chargers",
      "Electricity connection work",
      "Software set-up",
    ],
  },
  {
    icon: BadgeCheck,
    title: "Test and hand over",
    items: ["Safety and installation checks", "Checking the software works", "Switching on (commissioning)", "Documents and handover"],
  },
];

const factors = [
  { icon: Car, label: "Which vehicles will charge" },
  { icon: Gauge, label: "How many will charge each day" },
  { icon: Clock, label: "How quickly they need to charge" },
  { icon: Zap, label: "Electricity available at the site" },
  { icon: LayoutGrid, label: "Site layout and parking" },
  { icon: TrendingUp, label: "Budget and future plans" },
];

export default function EPC() {
  return (
    <>
      <Seo
        title="EV Charger Installation | Halt & Charge"
        description="Get EV chargers installed at your business or property. Halt & Charge plans, buys, installs, tests and hands over complete charging set-ups, including electricals and software."
        faqItems={DC_FAST_B2B_FAQS}
      />
      <PageHero
        testid="epc-hero"
        overline="Charger installation"
        title="EV chargers installed at your site,"
        highlight="start to finish."
        intro={[
          "Want chargers at your business, office or property? We plan the set-up, buy the equipment, handle the electrical work, install the chargers and hand everything over ready to use.",
          "This is often called EPC: engineering, procurement and construction. In short, we take care of the whole job.",
        ]}
        primary={{ label: "Request an installation quote", to: "#enquiry", testid: "epc-hero-cta" }}
        secondary={{ label: "What we do", to: "#services" }}
      />

      <section id="services" className="scroll-mt-20 py-16 md:py-24" data-testid="epc-services">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="What we do" title="Three stages," highlight="one team." />
          <div className="mt-10 grid lg:grid-cols-3 gap-5">
            {phases.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="card p-7 md:p-8" data-testid={`epc-phase-${i}`}>
                <div className="flex items-center justify-between mb-6">
                  <span className="icon-tile">
                    <p.icon className="w-6 h-6" strokeWidth={1.8} />
                  </span>
                  <span className="text-base font-medium text-fg-subtle">Stage {i + 1}</span>
                </div>
                <h3 className="text-2xl font-normal text-fg mb-5">{p.title}</h3>
                <BulletList items={p.items} check />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="epc-configurations">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              overline="Which chargers?"
              title="Slow (AC) or"
              highlight="fast (DC) charging?"
              intro="AC chargers are slower and cost less, which suits places where cars park for hours. DC fast chargers suit quick stops. We recommend the right mix based on:"
            />
            <Note className="mt-6">The final charger size and set-up are confirmed after a site visit.</Note>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {factors.map((f, i) => (
              <Reveal key={f.label} delay={(i % 2) * 0.05} className="card flex items-center gap-4 p-5">
                <span className="icon-tile">
                  <f.icon className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <span className="text-base font-medium text-fg">{f.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        testid="epc-faqs"
        overline="EPC & Infrastructure FAQs"
        title="DC Fast Chargers & EPC"
        highlight="questions."
        categories={[FAQ_CATEGORIES[1]]}
        enquireToOverride="#enquiry"
      />

      <EnquirySection
        testid="epc-enquiry"
        overline="Installation quote"
        title="Tell us about"
        highlight="your project."
        text="Share where the site is, what you'd like installed, how much power is available and when you'd like it done. We'll review it and call you to discuss the next steps."
        formTitle="Installation enquiry"
        defaultType="epc"
        submitLabel="Request an Installation Quote"
      />
    </>
  );
}
