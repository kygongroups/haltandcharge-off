import React from "react";
import { motion } from "framer-motion";
import { Truck, Building2, Warehouse, SquareParking, Building, Route, Car, CalendarClock, Zap, Clock, ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import BulletList from "@/components/site/BulletList";
import Reveal from "@/components/site/Reveal";
import EnquirySection from "@/components/site/EnquirySection";

const audiences = [
  { icon: Truck, label: "Commercial fleet operators" },
  { icon: Building2, label: "Corporate offices" },
  { icon: Warehouse, label: "Logistics and delivery businesses" },
  { icon: SquareParking, label: "Employee parking facilities" },
  { icon: Building, label: "Commercial property operators" },
  { icon: Route, label: "Institutions and businesses transitioning to electric mobility" },
];

const services = [
  "Fleet charging requirement assessment",
  "Depot and parking infrastructure planning",
  "Charger selection and deployment",
  "Electrical infrastructure coordination",
  "Charging software integration",
  "Operational monitoring and reporting, where supported",
  "Maintenance and support services under agreed terms",
];

const inputs = [
  { icon: Car, label: "Number and type of vehicles" },
  { icon: Route, label: "Daily travel requirements" },
  { icon: SquareParking, label: "Parking arrangements" },
  { icon: Clock, label: "Charging windows" },
  { icon: Zap, label: "Available electrical capacity" },
];

export default function Fleet() {
  return (
    <>
      <Seo
        title="Fleet & Corporate EV Charging Solutions | Halt & Charge"
        description="Charging infrastructure for commercial fleets, corporate offices, logistics businesses and employee parking — planned around your vehicles, schedules and electrical capacity."
      />
      <PageHero
        testid="fleet-hero"
        overline="Fleet & corporate solutions"
        title="Charging Infrastructure"
        highlight="for Your Business."
        subtitle="Plan Charging Around Your Operations"
        intro={[
          "Businesses operating electric vehicles need charging arrangements that fit their vehicle schedules, parking locations, operating hours and energy requirements.",
          "Halt & Charge helps organizations evaluate charging infrastructure for fleets, workplaces, commercial properties and other business operations.",
        ]}
        primary={{ label: "Request a Fleet Consultation", to: "#enquiry", testid: "fleet-hero-cta" }}
        secondary={{ label: "Our Approach", to: "#approach" }}
        watermark="FLEET"
      />

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="fleet-who">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader overline="Who we support" title="Built for" highlight="business operations." />
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {audiences.map((a, i) => (
              <Reveal key={a.label} delay={(i % 2) * 0.08} className="flex items-center gap-4 p-5 metallic-border bg-ink-900/60" data-testid={`fleet-audience-${i}`}>
                <span className="w-11 h-11 flex-shrink-0 flex items-center justify-center bg-neon/10 border border-neon/30">
                  <a.icon className="w-5 h-5 text-neon" strokeWidth={1.5} />
                </span>
                <span className="font-display text-base font-semibold leading-snug">{a.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="fleet-services">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <SectionHeader overline="Our services" title="From assessment to" highlight="ongoing support." />
          </div>
          <Reveal className="lg:col-span-7 metallic-border bg-ink-900/70 p-7 md:p-10" delay={0.1}>
            <BulletList items={services} check />
          </Reveal>
        </div>
      </section>

      <section id="approach" className="relative py-24 md:py-32 border-t border-white/5 scroll-mt-20" data-testid="fleet-approach">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader
            className="mb-14"
            overline="Our approach"
            title="We start with"
            highlight="your operations."
            intro={[
              "We begin by understanding the number and type of vehicles, daily travel requirements, parking arrangements, charging windows and available electrical capacity.",
              "Based on these details, we assess the appropriate charging configuration and infrastructure scope.",
            ]}
          />
          <div className="grid lg:grid-cols-[1fr_auto_280px] gap-6 items-center">
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {inputs.map((x, i) => (
                <motion.div
                  key={x.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="p-5 metallic-border bg-ink-900/60 flex flex-col gap-4 h-full"
                >
                  <x.icon className="w-5 h-5 text-neon" strokeWidth={1.5} />
                  <span className="text-sm font-semibold leading-snug">{x.label}</span>
                </motion.div>
              ))}
            </div>
            <ArrowRight className="hidden lg:block w-6 h-6 text-neon mx-auto" />
            <Reveal delay={0.35} className="p-6 bg-neon text-black">
              <CalendarClock className="w-6 h-6 mb-4" />
              <p className="font-display text-lg font-bold leading-snug">Charging configuration & infrastructure scope</p>
            </Reveal>
          </div>
        </div>
      </section>

      <EnquirySection
        testid="fleet-enquiry"
        overline="Fleet consultation"
        title="Discuss Your Fleet"
        highlight="Requirements."
        text="Share your fleet size, vehicle types, operating pattern and intended project timeline."
        formTitle="Fleet consultation request"
        defaultType="fleet"
        submitLabel="Request a Fleet Consultation"
      />
    </>
  );
}
