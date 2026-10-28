import React from "react";
import { motion } from "framer-motion";
import { LandPlot, Hotel, Utensils, Fuel, Building2, Store, Building, Briefcase, FileSignature, Network, Handshake, CircleCheck } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FeatureCard from "@/components/site/FeatureCard";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import EnquirySection from "@/components/site/EnquirySection";

const partners = [
  { icon: LandPlot, label: "Landowners" },
  { icon: Hotel, label: "Hotels and resorts" },
  { icon: Utensils, label: "Restaurants and hospitality businesses" },
  { icon: Fuel, label: "Fuel stations" },
  { icon: Building2, label: "Commercial buildings and parking operators" },
  { icon: Store, label: "Retail and mixed-use properties" },
  { icon: Building, label: "Real-estate developers" },
  { icon: Briefcase, label: "Other suitable commercial property owners" },
];

const criteria = [
  "Convenient road access",
  "Safe vehicle entry and exit",
  "Suitable parking and equipment space",
  "Available electrical infrastructure",
  "Power connection feasibility",
  "Expected EV charging demand",
  "Site access and operating conditions",
  "Commercial viability",
];

const models = [
  { icon: FileSignature, title: "Lease-based arrangement", desc: "The property owner leases suitable space under agreed terms." },
  { icon: Briefcase, title: "Franchise arrangement", desc: "An eligible partner participates through the franchise structure and takes on the agreed investment and operating responsibilities." },
  { icon: Network, title: "Infrastructure development agreement", desc: "A property owner or business engages Halt & Charge to develop the charging infrastructure." },
  { icon: Handshake, title: "Other commercial partnerships", desc: "Revenue-sharing or alternative structures may be considered where commercially suitable and mutually agreed." },
];

export default function Partner() {
  return (
    <>
      <Seo
        title="Partner With Us | Property Partnerships | Halt & Charge"
        description="Landowners, hotels, resorts, restaurants, fuel stations and commercial property owners: register your property with Halt & Charge to evaluate EV charging opportunities."
      />
      <PageHero
        testid="partner-hero"
        overline="Partner with us"
        title="Turn Suitable Properties Into"
        highlight="EV Charging Opportunities."
        subtitle="Partnerships for Landowners, Hotels and Commercial Properties"
        intro={[
          "EV charging infrastructure can complement suitable commercial properties by offering charging facilities to customers and visitors.",
          "Halt & Charge works with landowners and commercial property owners to evaluate the technical, operational and commercial suitability of potential charging locations.",
        ]}
        primary={{ label: "Register Your Property", to: "#enquiry", testid: "partner-hero-cta" }}
        secondary={{ label: "Partnership Models", to: "#models" }}
        watermark="PARTNER"
      />

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="partner-who">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-14" overline="Who can partner" title="Who can" highlight="partner with us?" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {partners.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (i % 4) * 0.07, duration: 0.6 }}
                className="p-6 metallic-border bg-ink-900/60 flex flex-col gap-6"
                data-testid={`partner-type-${i}`}
              >
                <p.icon className="w-7 h-7 text-neon" strokeWidth={1.4} />
                <span className="font-display text-lg font-semibold leading-snug">{p.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="partner-criteria">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader overline="Site suitability" title="What makes a" highlight="suitable property?" intro="We consider a range of technical, operational and commercial factors when evaluating a potential charging location." />
            <Note className="mt-8">A detailed assessment is required before confirming suitability.</Note>
          </div>
          <Reveal className="lg:col-span-7 metallic-border bg-ink-900/70 p-7 md:p-10" delay={0.1}>
            <p className="meta-label mb-6">We consider</p>
            <ul className="grid sm:grid-cols-2 gap-x-8">
              {criteria.map((c) => (
                <li key={c} className="flex items-center gap-3 py-4 border-b border-white/10 text-white/80">
                  <CircleCheck className="w-5 h-5 text-neon flex-shrink-0" strokeWidth={1.5} />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="models" className="relative py-24 md:py-32 border-t border-white/5 scroll-mt-20" data-testid="partner-models">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-14" overline="Partnership models" title="Arrangements we" highlight="can explore." intro="Depending on the property and project, we can explore:" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {models.map((m, i) => (
              <FeatureCard key={m.title} {...m} index={i} delay={i * 0.08} testid={`partner-model-${i}`} />
            ))}
          </div>
          <p className="mt-10 text-center font-mono text-[11px] tracking-[0.3em] text-white/50 uppercase">No single arrangement is suitable for every property.</p>
        </div>
      </section>

      <EnquirySection
        testid="partner-enquiry"
        overline="Register your property"
        title="How to Register"
        highlight="Your Property."
        text="Share the property type, general location, available area, ownership or lease status and contact details. Our team can conduct an initial review and discuss the next steps."
        formTitle="Property registration"
        defaultType="property"
        submitLabel="Register Your Property"
      />
    </>
  );
}
