import React from "react";
import { motion } from "framer-motion";
import { ScanSearch, HardHat, BadgeCheck, Car, Gauge, Clock, Zap, LayoutGrid, TrendingUp } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import BulletList from "@/components/site/BulletList";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import EnquirySection from "@/components/site/EnquirySection";

const phases = [
  {
    icon: ScanSearch,
    title: "Assessment & Engineering",
    items: ["Site assessment", "Charger placement and layout planning", "Power requirement assessment", "Electrical infrastructure planning", "Equipment selection"],
  },
  {
    icon: HardHat,
    title: "Procurement & Implementation",
    items: [
      "Charger procurement coordination",
      "Electrical panel and cabling coordination",
      "Civil works coordination, where included",
      "Charger installation",
      "Power connection coordination",
      "Software integration",
    ],
  },
  {
    icon: BadgeCheck,
    title: "Testing & Handover",
    items: ["Applicable installation checks", "Configuration and integration checks", "Commissioning coordination", "Documentation and handover"],
  },
];

const factors = [
  { icon: Car, label: "Vehicle type and compatibility" },
  { icon: Gauge, label: "Expected daily utilization" },
  { icon: Clock, label: "Charging time requirements" },
  { icon: Zap, label: "Available sanctioned power" },
  { icon: LayoutGrid, label: "Site layout" },
  { icon: TrendingUp, label: "Budget and future expansion plans" },
];

export default function EPC() {
  return (
    <>
      <Seo
        title="EV Charger Installation & EPC Services | Halt & Charge"
        description="Turnkey EV charger installation and EPC: site assessment, power planning, charger procurement, electrical and civil coordination, software integration, commissioning and handover."
      />
      <PageHero
        testid="epc-hero"
        overline="Charger installation & EPC"
        title="Professional EV Charger Installation and"
        highlight="Infrastructure Development."
        subtitle="A Coordinated Approach to Charging Infrastructure"
        intro={[
          "Halt & Charge supports businesses and property owners who want to install EV charging equipment as part of a commercial or operational project.",
          "Whether you are developing a new charging facility or adding chargers to an existing property, we help evaluate the requirements and coordinate the agreed implementation scope.",
        ]}
        primary={{ label: "Request an EPC Consultation", to: "#enquiry", testid: "epc-hero-cta" }}
        secondary={{ label: "Our EPC Services", to: "#services" }}
        watermark="EPC"
      />

      <section id="services" className="relative py-24 md:py-32 border-t border-white/5 scroll-mt-20" data-testid="epc-services">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-14" overline="Our EPC services" title="Engineering, procurement &" highlight="commissioning." />
          <div className="relative grid lg:grid-cols-3 gap-5">
            <div className="hidden lg:block absolute top-[52px] left-[16%] right-[16%] h-px bg-gradient-to-r from-neon/0 via-neon/50 to-neon/0" />
            {phases.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
                className="relative metallic-border bg-ink-900/80 backdrop-blur p-8 md:p-10"
                data-testid={`epc-phase-${i}`}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="w-14 h-14 flex items-center justify-center bg-neon/10 border border-neon/30">
                    <p.icon className="w-6 h-6 text-neon" strokeWidth={1.4} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.32em] text-white/40">PHASE 0{i + 1}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold mb-6">{p.title}</h3>
                <BulletList items={p.items} check />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="epc-configurations">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              overline="Charging configurations"
              title="AC charging and"
              highlight="DC fast charging."
              intro="We can assess suitable AC charging and DC fast charging configurations based on the factors that matter for your site."
            />
            <Note className="mt-8">The final charger rating and equipment configuration are determined after technical assessment.</Note>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {factors.map((f, i) => (
              <Reveal key={f.label} delay={(i % 2) * 0.08} className="flex items-center gap-4 p-5 metallic-border bg-ink-900/60">
                <span className="w-11 h-11 flex-shrink-0 flex items-center justify-center bg-neon/10 border border-neon/30">
                  <f.icon className="w-5 h-5 text-neon" strokeWidth={1.5} />
                </span>
                <span className="font-display text-base font-semibold">{f.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection
        testid="epc-enquiry"
        overline="EPC proposal"
        title="Request an"
        highlight="EPC Proposal."
        text="Tell us about the site, project scope, desired charger capacity, available power and expected implementation timeline. Our team will review your requirements and discuss the next steps."
        formTitle="EPC consultation request"
        defaultType="epc"
        submitLabel="Request an EPC Consultation"
      />
    </>
  );
}
