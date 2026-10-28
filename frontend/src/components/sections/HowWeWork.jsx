import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessagesSquare, ScanSearch, ClipboardCheck, HardHat, BadgeCheck } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import { ROUTES } from "@/lib/site";

const steps = [
  { icon: MessagesSquare, n: "01", title: "Understand", desc: "We understand your business objectives, site details, budget and intended charging requirements." },
  { icon: ScanSearch, n: "02", title: "Assess", desc: "We evaluate site suitability, electrical infrastructure, power availability and potential charging demand." },
  { icon: ClipboardCheck, n: "03", title: "Plan", desc: "We propose a suitable infrastructure configuration and explain the technical and commercial scope." },
  { icon: HardHat, n: "04", title: "Develop", desc: "Following approvals and agreement, we coordinate the agreed infrastructure implementation and charger deployment." },
  { icon: BadgeCheck, n: "05", title: "Commission & Support", desc: "We coordinate the applicable testing, commissioning and handover, followed by the services defined in the agreement." },
];

export default function HowWeWork() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section data-testid="section-how-we-work" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <SectionHeader align="center" className="mb-20" overline="How we work" title="From Concept to" highlight="Commissioning." />

        <div ref={ref} className="relative pl-10 md:pl-0">
          {/* Vertical track */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-neon via-neon to-neon/0 shadow-[0_0_18px_#00FF66]"
          />

          <div className="space-y-12 md:space-y-16">
            {steps.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative md:grid md:grid-cols-2 md:gap-16 items-center"
                  data-testid={`timeline-step-${i}`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 -translate-x-1/2 md:top-6 w-4 h-4 rounded-full bg-neon shadow-[0_0_24px_#00FF66] ring-4 ring-ink z-10" />

                  <div className={`pl-10 md:pl-0 ${flip ? "md:col-start-2" : ""}`}>
                    <div className="metallic-border bg-ink-900/70 backdrop-blur p-7 md:p-9 relative overflow-hidden group">
                      <div className="absolute -top-px left-0 w-1/3 h-px bg-neon" />
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 flex items-center justify-center rounded-sm bg-neon/10 border border-neon/30">
                          <s.icon className="w-5 h-5 text-neon" />
                        </div>
                        <span className="font-mono text-[11px] tracking-[0.32em] text-white/50">STEP {s.n}</span>
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">{s.title}</h3>
                      <p className="text-sm md:text-base text-white/65 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link to={ROUTES.contact} className="btn-primary" data-testid="how-we-work-cta">
            Start the Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
