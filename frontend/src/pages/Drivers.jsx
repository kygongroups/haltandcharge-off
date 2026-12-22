import React from "react";
import { PlugZap, Plug, Bike, MapPin, Cable, CreditCard } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FeatureCard from "@/components/site/FeatureCard";
import StationMap from "@/components/site/StationMap";
import Steps from "@/components/site/Steps";
import { FaqCategoryBlock } from "@/components/site/FaqSection";
import Note from "@/components/site/Note";
import EnquirySection from "@/components/site/EnquirySection";
import { HOME_AC_B2C_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

const connectors = [
  {
    icon: PlugZap,
    title: "CCS2: DC fast charging",
    desc: "The standard for fast charging on new electric cars in India, including models from Tata, MG, Hyundai, Mahindra, Kia and BYD. This is what you'll use on a highway stop.",
  },
  {
    icon: Plug,
    title: "Type 2: AC charging",
    desc: "Slower charging through the top part of the same car socket. Common at hotels, offices and malls, where you park for a few hours.",
  },
  {
    icon: Bike,
    title: "Scooters, bikes and autos",
    desc: "Many two- and three-wheelers use their own connectors. Each station's listing will show what it supports, or just ask us.",
  },
];

const steps = [
  { title: "Find a station", desc: "Check the map for a station on your route, its connectors and opening hours." },
  { title: "Park and plug in", desc: "Park in a charging bay and connect the charger's cable to your car." },
  { title: "Start and pay", desc: "Start the charge and pay using the options shown at the charger." },
  { title: "Unplug and go", desc: "Stop when you're ready. You get a receipt for every session." },
];

const faqs = [
  {
    q: "When will your stations open?",
    a: "Our first stations are being built now, on Chennai's East Coast Road (ECR), the Tirunelveli bypass and in Kodaikanal. They're on the map marked “Being built”, and we mark each one open only once it's working. Leave your details below and we'll tell you when one opens.",
  },
  {
    q: "Will my car work at your stations?",
    a: "Most new electric cars in India use the CCS2 connector for fast charging. Each station's listing will show its connectors, so you can check before you go.",
  },
  {
    q: "How long does a fast charge take?",
    a: "It depends on your car and its battery. On a fast charger, many cars go from about 20% to 80% in 30 to 60 minutes.",
  },
  {
    q: "How will I pay?",
    a: "The payment options for each station will be shown on its listing and at the charger. Every session is billed automatically, with a receipt.",
  },
  {
    q: "Can I suggest a location?",
    a: "Yes, please do. Use the form below. Suggestions from drivers help us decide where to build next.",
  },
];

export default function Drivers() {
  return (
    <>
      <Seo
        title="EV Charging for Drivers | Halt & Charge"
        description="Halt & Charge EV charging stations are coming to South India. See which connector your car uses, how charging works, Home AC EV charger FAQs, and get notified when a station opens near you."
        faqItems={[...HOME_AC_B2C_FAQS, ...faqs]}
      />
      <PageHero
        testid="drivers-hero"
        overline="For EV drivers"
        title="EV charging made simple,"
        highlight="wherever you drive."
        intro={[
          "Our first Halt & Charge stations are being built in Tamil Nadu: on Chennai's ECR, the Tirunelveli bypass and in Kodaikanal. Here's what to expect, which connector your car uses, and how to hear first when a station opens.",
        ]}
        primary={{ label: "Get notified", to: "#notify", testid: "drivers-hero-cta" }}
        secondary={{ label: "See the station map", to: "#map" }}
      />

      <section id="map" className="scroll-mt-20 py-16 md:py-24" data-testid="drivers-map">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader
            overline="Station map"
            title="Find a"
            highlight="Halt & Charge station."
            intro="Stations being built are marked in amber. Once a station opens, you'll see its connectors, opening hours and directions here."
          />
          <div className="mt-10">
            <StationMap />
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="drivers-connectors">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader
            overline="Connectors"
            title="Which connector does"
            highlight="my EV use?"
            intro="Not sure? Open the charging flap on your car and compare it with the pictures in your owner's manual, or ask your dealer."
          />
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {connectors.map((c, i) => (
              <FeatureCard key={c.title} {...c} delay={i * 0.05} testid={`connector-${i}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="drivers-how">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="How it works" title="Charging in" highlight="four simple steps." />
          <div className="mt-10">
            <Steps steps={steps} testid="drivers-step" />
          </div>
          <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-4xl">
            {[
              { icon: MapPin, t: "Connectors and hours shown for every station" },
              { icon: Cable, t: "Fast chargers have the cable attached, so you needn't carry one" },
              { icon: CreditCard, t: "Automatic billing with a receipt" },
            ].map((x) => (
              <p key={x.t} className="flex items-start gap-3 text-base text-fg">
                <x.icon className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" /> {x.t}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="bg-soft scroll-mt-20 py-16 md:py-24" data-testid="drivers-faqs">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader overline="Questions" title="Home AC & Driver" highlight="FAQs." />
            <Note className="mt-6">We only list public stations that are open and working.</Note>
          </div>
          <div className="lg:col-span-8 space-y-12">
            <FaqCategoryBlock
              {...FAQ_CATEGORIES[0]}
              ctaBg="bg-page"
              testid="drivers-b2c-faq"
            />
            <FaqCategoryBlock
              id="driver-station-faqs"
              badge="Public Stations • Driver Updates"
              title="Public Station & App FAQs"
              items={faqs}
              ctaPrompt="Want to suggest a public charger location or get station alerts?"
              enquireLabel="Enquire Now"
              enquireTo="#notify"
              ctaBg="bg-page"
              testid="drivers-faq"
            />
          </div>
        </div>
      </section>

      <EnquirySection
        id="notify"
        testid="drivers-enquiry"
        overline="Stay updated"
        title="Get notified, or"
        highlight="suggest a location."
        text="Tell us where you live and the routes you drive. We'll message you when a station opens nearby, and your suggestions help us choose where to build next."
        formTitle="Notify me / suggest a location"
        defaultType="driver"
        submitLabel="Notify me"
      />
    </>
  );
}
