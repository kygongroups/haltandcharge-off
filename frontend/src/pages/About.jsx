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
  { icon: ClipboardCheck, title: "Practical planning", desc: "Every project starts with understanding your site, your goals, your power supply and your budget." },
  { icon: Workflow, title: "One team, start to finish", desc: "We bring together the people and parts needed to build your station, so you don't have to." },
  { icon: Handshake, title: "Honest and clear", desc: "We're upfront about costs, responsibilities and what support you'll get, before anything starts." },
  { icon: TrendingUp, title: "Built to grow", desc: "We plan for what you need today, with room to add more chargers later." },
];

const models = [
  { icon: Network, label: "Building charging stations" },
  { icon: HardHat, label: "Installing chargers for businesses" },
  { icon: Briefcase, label: "Franchise partnerships" },
  { icon: MonitorCog, label: "Running and maintaining stations" },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Halt & Charge"
        description="Halt & Charge builds and runs EV charging stations across South India, working with landowners, businesses and franchise partners."
      />
      <PageHero
        testid="about-hero"
        overline="About Halt & Charge"
        title="We build the charging stations"
        highlight="electric vehicles need."
        intro={[
          "Halt & Charge helps landowners, businesses and investors take part in electric mobility by building and running EV charging stations across South India.",
        ]}
      />

      <section className="py-16 md:py-24" data-testid="about-story">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <p className="text-3xl md:text-4xl font-normal leading-tight text-fg">
              Electric vehicles need more than chargers. <span className="text-brand">They need the right places to charge.</span>
            </p>
          </Reveal>
          <Reveal className="lg:col-span-7 space-y-5 text-lg text-fg-muted leading-relaxed" delay={0.05}>
            <p>
              A good charging station needs the right location, a reliable electricity supply, suitable chargers, software that
              works and someone to look after it.
            </p>
            <p>
              We bring all of this together: site planning, electrical work, chargers, software, franchise partnerships and
              day-to-day support.
            </p>
            <p>Whether you're just exploring the idea or ready to build, we work with you at every stage.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="about-vision-mission">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid md:grid-cols-2 gap-5">
          {[
            { icon: Eye, tag: "Our vision", text: "Reliable, easy-to-find EV charging across South India." },
            { icon: Target, tag: "Our mission", text: "To make building an EV charging station simple, by combining planning, equipment, technology and partnerships." },
          ].map((v, i) => (
            <Reveal key={v.tag} delay={i * 0.05} className="card p-7 md:p-10">
              <span className="icon-tile mb-6">
                <v.icon className="w-6 h-6" strokeWidth={1.8} />
              </span>
              <p className="text-base font-medium text-brand mb-2">{v.tag}</p>
              <p className="text-2xl md:text-[28px] font-normal leading-snug text-fg">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="about-approach">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="How we work" title="How we work" highlight="with you." />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {approach.map((a, i) => (
              <FeatureCard key={a.title} {...a} delay={i * 0.05} testid={`approach-card-${i}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="about-business-model">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              overline="What we do"
              title="Four ways we"
              highlight="work with customers."
              intro={[
                "We build charging stations, install chargers for businesses, offer franchise partnerships and help run stations once they're open.",
                "What we do, how it's paid for and who is responsible for what are agreed separately for every project.",
              ]}
            />
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {models.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.05} className="card p-6 flex flex-col gap-4">
                <span className="icon-tile">
                  <m.icon className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <p className="text-lg font-normal leading-snug text-fg">{m.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        testid="about-cta"
        overline="Our promise"
        title="Clear agreements. Honest advice."
        text="We build long-term partnerships, agree clearly what's included, and help you make an informed decision about EV charging."
        primary={{ label: "Partner with Halt & Charge", to: ROUTES.partner }}
        secondary={{ label: "See our services", to: ROUTES.solutions }}
      />
    </>
  );
}
