import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, HardHat, FileCheck2, Rocket } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    n: "01",
    title: "Location Analysis",
    points: ["Feasibility & traffic study", "EV demand assessment", "Site suitability check"],
  },
  {
    icon: HardHat,
    n: "02",
    title: "Infrastructure Development",
    points: ["Electrical setup & load planning", "Civil work guidance", "Charger installation"],
  },
  {
    icon: FileCheck2,
    n: "03",
    title: "Approvals & Permissions",
    points: ["EB / load approvals", "Local compliance support", "Documentation handled"],
  },
  {
    icon: Rocket,
    n: "04",
    title: "Deployment & Go-Live",
    points: ["Installation & testing", "Software integration", "System activation"],
  },
];

export default function SetupTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section data-testid="section-setup-timeline" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="overline mb-5 justify-center inline-flex">// END-TO-END EXECUTION</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            <span className="text-gradient-metal">Complete Setup &</span>{" "}
            <span className="text-gradient-neon">Execution Support.</span>
          </h2>
          <p className="mt-6 text-white/65 font-body max-w-xl mx-auto">
            We don't just supply chargers — we handle the entire project from start to finish.
            You get a ready-to-run EV charging business, without complexity.
          </p>
        </div>

        <div ref={ref} className="relative pl-10 md:pl-0">
          {/* Vertical track */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 w-px bg-gradient-to-b from-neon via-neon to-neon/0 shadow-[0_0_18px_#00FF66]"
          />

          <div className="space-y-16 md:space-y-24">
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
                      <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">{s.title}</h3>
                      <ul className="space-y-2">
                        {s.points.map((p) => (
                          <li key={p} className="text-sm text-white/65 flex items-start gap-3">
                            <span className="mt-2 w-1.5 h-1.5 bg-neon rounded-full flex-shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="#contact" className="btn-primary" data-testid="setup-cta">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
