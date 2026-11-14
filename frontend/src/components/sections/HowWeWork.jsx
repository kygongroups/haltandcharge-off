import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessagesSquare, ScanSearch, FileText, HardHat, Power } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";
import { ROUTES } from "@/lib/site";

const steps = [
  { icon: MessagesSquare, title: "We talk", desc: "You tell us about your site, your budget and what you want to achieve.", result: "A first view of what fits" },
  { icon: ScanSearch, title: "We check the site", desc: "We visit and check the space, road access, electricity supply and likely demand.", result: "A site visit" },
  { icon: FileText, title: "We plan", desc: "We suggest the right chargers and set-up, and explain all costs and responsibilities clearly.", result: "A written proposal" },
  { icon: HardHat, title: "We build", desc: "After approvals and a signed agreement, we install the electricals, canopy and chargers.", result: "Your station, built" },
  { icon: Power, title: "We switch on", desc: "We test everything, hand over the station and support you as agreed.", result: "A working station" },
];

export default function HowWeWork() {
  return (
    <section id="how-it-works" data-testid="section-how-we-work" className="scroll-mt-20 bg-soft border-y border-line py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            overline="How it works"
            title="From first call to"
            highlight="a working station."
            intro="Five clear steps. You always know what happens next, and nothing is built until you've seen the costs and signed an agreement."
          />
          <Link to={ROUTES.contact} className="btn-primary self-start md:self-auto flex-shrink-0" data-testid="how-we-work-cta">
            Start the conversation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <ol className="relative mt-14 grid lg:grid-cols-5 gap-0 lg:gap-6">
          {/* Connector: vertical on mobile, horizontal on desktop. Fills in as it scrolls into view. */}
          <span aria-hidden="true" className="absolute left-[19px] top-2 bottom-2 w-px bg-line lg:hidden" />
          <span aria-hidden="true" className="hidden lg:block absolute left-5 right-5 top-5 h-px bg-line" />
          <motion.span
            aria-hidden="true"
            className="hidden lg:block absolute left-5 top-5 h-px bg-brand origin-left"
            style={{ right: 20 }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          />

          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.15 + i * 0.12} className="relative flex lg:flex-col gap-5 lg:gap-0 pb-10 lg:pb-0 last:pb-0" data-testid={`timeline-step-${i}`}>
              <span className="relative z-10 w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-brand text-on-brand text-[15px] font-medium ring-[6px] ring-soft">
                {i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="flex items-center gap-2 text-lg md:text-xl text-fg">
                  <s.icon className="w-5 h-5 text-fg-subtle" strokeWidth={1.8} aria-hidden="true" />
                  {s.title}
                </h3>
                <p className="mt-2 text-base text-fg-muted leading-relaxed">{s.desc}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-fg">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden="true" />
                  <span className="sr-only">You get: </span>
                  {s.result}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
