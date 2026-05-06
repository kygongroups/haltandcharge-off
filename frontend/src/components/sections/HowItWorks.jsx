import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  { n: "01", t: "Apply", d: "Submit franchise enquiry" },
  { n: "02", t: "Location Eval", d: "Site feasibility study" },
  { n: "03", t: "Planning", d: "Design & approvals" },
  { n: "04", t: "Setup", d: "Civil + installation" },
  { n: "05", t: "Launch", d: "Go-live & marketing" },
];

const phases = [
  { p: "Site Evaluation", days: "3 – 5 Days" },
  { p: "Setup & Installation", days: "10 – 20 Days" },
  { p: "Go-Live", days: "Within 30 Days" },
];

export default function HowItWorks() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 80%", "end 20%"] });
  const fillW = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section data-testid="section-how-it-works" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p className="overline mb-5">// HOW IT WORKS</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="text-gradient-metal">How to</span>{" "}
              <span className="text-gradient-neon">start.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 font-body">
            From application to launch — a streamlined 5-step journey, deployed within 30 days.
          </p>
        </div>

        {/* 5-step horizontal scroller */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="relative p-6 metallic-border bg-ink-900/60 group"
              data-testid={`how-step-${i}`}
            >
              <div className="absolute -top-3 -left-3 w-12 h-12 flex items-center justify-center bg-neon text-black font-mono font-bold text-sm shadow-[0_0_20px_rgba(0,255,102,0.5)]">
                {s.n}
              </div>
              <h3 className="font-display text-lg font-semibold mt-6 mb-2">{s.t}</h3>
              <p className="text-xs text-white/55">{s.d}</p>
            </motion.div>
          ))}
        </div>

        {/* 30-Day deployment timeline */}
        <div ref={trackRef} className="mt-20 metallic-border bg-ink-900/70 p-8 md:p-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-3">// DEPLOYMENT TIMELINE</p>
              <h3 className="font-display text-3xl md:text-4xl font-bold">
                <span className="text-gradient-metal">Launch within</span>{" "}
                <span className="text-gradient-neon">30 Days.</span>
              </h3>
            </div>
            <div className="hidden md:block font-mono text-[10px] tracking-[0.32em] text-white/40">
              0 → 30 DAYS
            </div>
          </div>

          {/* Progress track */}
          <div className="relative h-2 bg-white/10 overflow-hidden mb-8">
            <motion.div
              style={{ width: fillW }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-neon/60 via-neon to-neon shadow-[0_0_18px_#00FF66]"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {phases.map((p) => (
              <div key={p.p} className="bg-white/[0.02] border border-white/5 p-5">
                <p className="font-mono text-[10px] tracking-[0.32em] text-white/50 mb-2">{p.p}</p>
                <p className="font-display text-2xl font-bold text-neon">{p.days}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
