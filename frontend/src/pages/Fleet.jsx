import React from "react";
import { Truck, Building2, Warehouse, SquareParking, Building, Route, Car, CalendarClock, Zap, Clock, ArrowRight, ArrowDown } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import BulletList from "@/components/site/BulletList";
import Reveal from "@/components/site/Reveal";
import FaqSection from "@/components/site/FaqSection";
import EnquirySection from "@/components/site/EnquirySection";
import { DC_FAST_B2B_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

const audiences = [
  { icon: Truck, label: "Commercial fleet operators" },
  { icon: Building2, label: "Corporate offices" },
  { icon: Warehouse, label: "Logistics and delivery businesses" },
  { icon: SquareParking, label: "Staff parking areas" },
  { icon: Building, label: "Commercial property operators" },
  { icon: Route, label: "Any business switching to electric vehicles" },
];

const services = [
  "Working out how much charging your fleet needs",
  "Planning chargers at your depot or parking area",
  "Choosing and installing the chargers",
  "Electrical work and electricity connection",
  "Charging software set-up",
  "Usage reports and monitoring, where supported",
  "Maintenance and support, as agreed",
];

const inputs = [
  { icon: Car, label: "How many vehicles, and which types" },
  { icon: Route, label: "How far they travel each day" },
  { icon: SquareParking, label: "Where they park" },
  { icon: Clock, label: "When they can charge" },
  { icon: Zap, label: "Electricity available" },
];

export default function Fleet() {
  return (
    <>
      <Seo
        title="Fleet & Office EV Charging | Halt & Charge"
        description="EV charging for company fleets, delivery vehicles, offices and staff parking, planned around your vehicles, working hours and electricity supply."
        faqItems={DC_FAST_B2B_FAQS}
      />
      <PageHero
        testid="fleet-hero"
        overline="Fleet and office charging"
        title="Charging for your"
        highlight="business vehicles."
        intro={[
          "If your business runs electric vehicles, they need to be charged at the right place and time, without disrupting work.",
          "We plan and install charging for fleets, offices and staff parking, built around how your vehicles are actually used.",
        ]}
        primary={{ label: "Request a fleet consultation", to: "#enquiry", testid: "fleet-hero-cta" }}
        secondary={{ label: "How we plan it", to: "#approach" }}
      />

      <section className="py-16 md:py-24" data-testid="fleet-who">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeader overline="Who it's for" title="Built for" highlight="businesses." />
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {audiences.map((a, i) => (
              <Reveal key={a.label} delay={(i % 2) * 0.05} className="card flex items-center gap-4 p-5" data-testid={`fleet-audience-${i}`}>
                <span className="icon-tile">
                  <a.icon className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <span className="text-base font-medium leading-snug text-fg">{a.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="fleet-services">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <SectionHeader overline="What we do" title="From planning to" highlight="ongoing support." />
          </div>
          <Reveal className="lg:col-span-7 card p-6 md:p-9" delay={0.05}>
            <BulletList items={services} check />
          </Reveal>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 py-16 md:py-24" data-testid="fleet-approach">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader
            overline="How we plan it"
            title="We start with"
            highlight="how you work."
            intro="We ask about your vehicles and routines first. Then we suggest the right chargers and set-up."
          />
          <div className="mt-10 grid lg:grid-cols-[1fr_auto_280px] gap-5 items-center">
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {inputs.map((x, i) => (
                <Reveal key={x.label} delay={i * 0.04} className="card p-5 flex flex-col gap-3 h-full">
                  <x.icon className="w-6 h-6 text-brand" strokeWidth={1.8} />
                  <span className="text-base font-medium leading-snug text-fg">{x.label}</span>
                </Reveal>
              ))}
            </div>
            <ArrowRight className="hidden lg:block w-7 h-7 text-brand mx-auto" />
            <ArrowDown className="lg:hidden w-7 h-7 text-brand mx-auto" />
            <Reveal delay={0.2} className="rounded-2xl p-6 bg-brand text-on-brand">
              <CalendarClock className="w-7 h-7 mb-3" />
              <p className="text-lg font-normal leading-snug">Your charging plan: the right chargers, in the right place</p>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection
        testid="fleet-faqs"
        overline="Fleet & Infrastructure FAQs"
        title="Commercial & Fleet EV charging"
        highlight="questions."
        categories={[FAQ_CATEGORIES[1]]}
        enquireToOverride="#enquiry"
      />

      <EnquirySection
        testid="fleet-enquiry"
        overline="Fleet consultation"
        title="Tell us about"
        highlight="your fleet."
        text="Share how many vehicles you have, what types, how they're used and when you'd like to start."
        formTitle="Fleet consultation request"
        defaultType="fleet"
        submitLabel="Request a Fleet Consultation"
      />
    </>
  );
}
