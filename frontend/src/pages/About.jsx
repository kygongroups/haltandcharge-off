import React from "react";
import { Eye, Target, ClipboardCheck, Workflow, Handshake, TrendingUp, Network, HardHat, Briefcase, MonitorCog } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FeatureCard from "@/components/site/FeatureCard";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { ROUTES } from "@/lib/site";

const approach = [
  { icon: ClipboardCheck, title: "Practical planning", desc: "Every project starts with an understanding of the site, customer objectives, power requirements and commercial considerations." },
  { icon: Workflow, title: "Integrated execution", desc: "We coordinate the relevant infrastructure components and service partners needed to implement the agreed solution." },
  { icon: Handshake, title: "Transparent partnerships", desc: "We aim to establish clear expectations around investment, responsibilities, costs, implementation and support." },
  { icon: TrendingUp, title: "Long-term value", desc: "We focus on infrastructure that meets the customer's requirements today while allowing for suitable future expansion." },
];

const models = [
  { icon: Network, label: "Infrastructure development" },
  { icon: HardHat, label: "Turnkey EPC projects" },
  { icon: Briefcase, label: "Franchise partnerships" },
  { icon: MonitorCog, label: "Managed charging services" },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Halt & Charge"
        description="Halt & Charge is an EV Charging Infrastructure Development & Managed Services company helping businesses and partners participate in the electric mobility ecosystem across South India."
      />
      <PageHero
        testid="about-hero"
        overline="About Halt & Charge"
        title="Building the Infrastructure"
        highlight="Behind Electric Mobility."
        intro={[
          "Halt & Charge is an EV Charging Infrastructure Development & Managed Services company focused on helping businesses and partners participate in the growing electric mobility ecosystem.",
        ]}
        watermark="ABOUT"
      />

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="about-story">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="font-display text-3xl md:text-4xl font-semibold leading-tight">
              <span className="text-gradient-metal">The expansion of electric mobility requires</span>{" "}
              <span className="text-gradient-neon">more than charging hardware.</span>
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7 space-y-6 text-white/65 leading-relaxed text-base md:text-lg" delay={0.1}>
            <p>
              We believe that the expansion of electric mobility requires more than charging hardware. It requires the right
              infrastructure, suitable locations, dependable power arrangements, compatible technology and effective
              operational support.
            </p>
            <p>
              Our business brings these elements together through infrastructure development, engineering and procurement
              coordination, software integration, franchise partnerships and managed charging services.
            </p>
            <p>
              We work with customers at different stages of their EV charging journey, from evaluating a new opportunity to
              deploying and supporting charging infrastructure.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="about-vision-mission">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-6">
          {[
            { icon: Eye, tag: "Our vision", text: "To contribute to a reliable, accessible and scalable EV charging ecosystem across South India." },
            { icon: Target, tag: "Our mission", text: "To simplify EV charging infrastructure development by combining technical planning, equipment deployment, technology integration and business partnerships." },
          ].map((v, i) => (
            <Reveal key={v.tag} delay={i * 0.1} className="relative p-8 md:p-12 metallic-border bg-ink-900/70 overflow-hidden">
              <div className="absolute -top-1/3 -right-1/4 w-2/3 h-2/3 rounded-full bg-neon/10 blur-3xl pointer-events-none" />
              <v.icon className="w-8 h-8 text-neon mb-8" strokeWidth={1.4} />
              <p className="meta-label mb-4">{v.tag}</p>
              <p className="font-display text-2xl md:text-3xl font-semibold leading-snug">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="about-approach">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-14" overline="Our approach" title="How we" highlight="work with customers." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {approach.map((a, i) => (
              <FeatureCard key={a.title} {...a} index={i} delay={i * 0.08} testid={`approach-card-${i}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="about-business-model">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              overline="Our business model"
              title="Four ways we"
              highlight="deliver infrastructure."
              intro={[
                "Halt & Charge operates through a combination of infrastructure development, turnkey EPC projects, franchise partnerships and managed charging services.",
                "Depending on the project, we coordinate charger procurement, electrical and civil implementation, software integration, commissioning and ongoing support.",
                "The scope, investment structure and responsibilities are established individually for each project.",
              ]}
            />
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {models.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.08} className="aspect-square p-6 metallic-border bg-ink-900/70 flex flex-col justify-between">
                <span className="font-mono text-[10px] tracking-[0.3em] text-white/30">0{i + 1}</span>
                <div>
                  <m.icon className="w-8 h-8 text-neon mb-4" strokeWidth={1.4} />
                  <p className="font-display text-lg md:text-xl font-semibold leading-snug">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        testid="about-cta"
        overline="Our commitment"
        title="Professional partnerships."
        highlight="Clearly defined scopes."
        text="We are committed to building professional partnerships, delivering clearly defined project scopes and helping customers make informed decisions about EV charging infrastructure."
        primary={{ label: "Partner With Halt & Charge", to: ROUTES.partner }}
        secondary={{ label: "Explore Our Solutions", to: ROUTES.solutions }}
      />
    </>
  );
}
