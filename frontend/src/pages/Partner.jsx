import React from "react";
import { LandPlot, Hotel, Utensils, Fuel, Building2, Store, Building, Briefcase, FileSignature, Network, Handshake, CircleCheck } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FeatureCard from "@/components/site/FeatureCard";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import FaqSection from "@/components/site/FaqSection";
import EnquirySection from "@/components/site/EnquirySection";
import PowerGuide, { POWER_FAQS } from "@/components/sections/PowerGuide";
import { DC_FAST_B2B_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

const partners = [
  { icon: LandPlot, label: "Landowners" },
  { icon: Hotel, label: "Hotels and resorts" },
  { icon: Utensils, label: "Restaurants and dhabas" },
  { icon: Fuel, label: "Fuel stations" },
  { icon: Building2, label: "Commercial buildings and car parks" },
  { icon: Store, label: "Shops, malls and mixed-use properties" },
  { icon: Building, label: "Real-estate developers" },
  { icon: Briefcase, label: "Other commercial property owners" },
];

const criteria = [
  "Easy access from the road",
  "Safe entry and exit for cars",
  "Enough space to park and for equipment",
  "An electricity supply nearby",
  "A connection that can be upgraded if needed",
  "Drivers in the area who need charging",
  "Practical opening hours and site access",
  "A plan that makes business sense",
];

const models = [
  { icon: FileSignature, title: "Lease your space", desc: "You lease a suitable part of your property to us on agreed terms." },
  { icon: Briefcase, title: "Run it as a franchise", desc: "You invest in the franchise package and run the station, with our support." },
  { icon: Network, title: "We build it for you", desc: "You hire us to develop the charging station on your property." },
  { icon: Handshake, title: "Other arrangements", desc: "Revenue sharing or other set-ups, where they suit both sides." },
];

export default function Partner() {
  return (
    <>
      <Seo
        title="Partner With Us | Use Your Property for EV Charging | Halt & Charge"
        description="Own land, a hotel, restaurant, fuel station or commercial property? Register it with Halt & Charge to find out if it suits an EV charging station."
        faqItems={[...DC_FAST_B2B_FAQS, ...POWER_FAQS]}
      />
      <PageHero
        testid="partner-hero"
        overline="Partner with us"
        title="Put your property to work as an"
        highlight="EV charging location."
        intro={[
          "An EV charger can bring new visitors to your property and give your customers a reason to stay longer.",
          "Tell us about your land or property. We check whether it suits EV charging and explain the ways we can work together.",
        ]}
        primary={{ label: "Register your property", to: "#enquiry", testid: "partner-hero-cta" }}
        secondary={{ label: "Ways to work together", to: "#models" }}
      />

      <section className="py-16 md:py-24" data-testid="partner-who">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="Who can partner" title="Who can" highlight="partner with us?" />
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((p, i) => (
              <Reveal key={p.label} delay={(i % 4) * 0.04} className="card p-5 flex items-center gap-4" data-testid={`partner-type-${i}`}>
                <span className="icon-tile">
                  <p.icon className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <span className="text-base font-medium leading-snug text-fg">{p.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="partner-criteria">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              overline="Is my property suitable?"
              title="What makes a"
              highlight="good charging site?"
              intro="We look at a few practical things. You don't need to know the answers yet; we check them with you."
            />
            <Note className="mt-6">We confirm suitability only after a proper site check.</Note>
          </div>
          <Reveal className="lg:col-span-7 card p-6 md:p-9" delay={0.05}>
            <p className="text-lg font-normal text-fg mb-2">We check for</p>
            <ul className="grid sm:grid-cols-2 gap-x-8">
              {criteria.map((c) => (
                <li key={c} className="flex items-center gap-3 py-3.5 border-b border-line text-base text-fg">
                  <CircleCheck className="w-5 h-5 text-brand flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="models" className="scroll-mt-20 py-16 md:py-24" data-testid="partner-models">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="Ways to work together" title="Choose what" highlight="suits you." intro="Depending on your property, we can look at:" />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {models.map((m, i) => (
              <FeatureCard key={m.title} {...m} delay={i * 0.05} testid={`partner-model-${i}`} />
            ))}
          </div>
          <p className="mt-8 text-base text-fg-muted">No single arrangement suits every property. We'll suggest what fits yours.</p>
        </div>
      </section>

      <div className="bg-soft">
        <PowerGuide />
      </div>

      <FaqSection
        testid="partner-faqs"
        overline="Partner & Infrastructure FAQs"
        title="DC Fast Chargers & Partnership"
        highlight="questions."
        categories={[FAQ_CATEGORIES[1]]}
        enquireToOverride="#enquiry"
      />

      <EnquirySection
        testid="partner-enquiry"
        overline="Register your property"
        title="Tell us about"
        highlight="your property."
        text="Share the type of property, where it is, how much space there is and whether you own or lease it. You'll get an instant quick check, and our team will review it and call you."
        formTitle="Property registration"
        defaultType="property"
        submitLabel="Register Your Property"
      />
    </>
  );
}
