import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    tag: "STARTER",
    title: "Starter Infrastructure",
    price: "₹8 – 12L",
    points: "2 Charging Points",
    desc: "Entry-level deployment for small towns and high-feasibility sites.",
    perks: ["AC + DC mix", "Basic hub setup", "Mobile app access", "Standard support"],
    highlight: false,
  },
  {
    tag: "GROWTH",
    title: "Growth Infrastructure",
    price: "₹12 – 18L",
    points: "3 – 4 Charging Points",
    desc: "Optimized for steady demand at commercial and tourist locations.",
    perks: ["AC + DC chargers", "Comfort zone setup", "Software dashboard", "Marketing kit", "Priority support"],
    highlight: true,
  },
  {
    tag: "HIGH-CAPACITY",
    title: "High-Capacity Infrastructure",
    price: "₹20L+",
    points: "5+ Charging Points",
    desc: "Designed for high-traffic highways, fleets and intercity corridors.",
    perks: ["Multi DC fast charge", "Full lifestyle hub", "Advanced analytics", "On-ground execution", "Dedicated success mgr"],
    highlight: false,
  },
];

export default function Investment() {
  return (
    <section id="investment" data-testid="section-investment" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="overline justify-center inline-flex mb-5">// INVESTMENT MODELS</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="text-gradient-metal">Built for</span>{" "}
            <span className="text-gradient-neon">every scale.</span>
          </h2>
          <p className="mt-6 text-white/65 max-w-xl mx-auto">
            Three flexible deployment models — from neighborhood charging points to highway-grade hubs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.tag}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -8 }}
              data-testid={`investment-tier-${i}`}
              className={`relative p-8 md:p-10 overflow-hidden ${
                t.highlight
                  ? "bg-ink-900 border border-neon/40 shadow-[0_0_60px_-10px_rgba(0,255,102,0.35)]"
                  : "metallic-border bg-ink-900/70"
              }`}
            >
              {t.highlight && (
                <>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent animate-pulse" />
                  <span className="absolute top-5 right-5 font-mono text-[9px] tracking-[0.32em] text-neon px-2 py-1 border border-neon/40 bg-neon/10">
                    RECOMMENDED
                  </span>
                </>
              )}
              <p className="font-mono text-[10px] tracking-[0.32em] text-white/50 mb-6">{t.tag}</p>
              <h3 className="font-display text-2xl md:text-3xl font-semibold mb-6">{t.title}</h3>
              <div className="mb-2">
                <span className={`font-display text-5xl md:text-6xl font-extrabold ticker ${t.highlight ? "text-gradient-neon" : "text-gradient-metal"}`}>
                  {t.price}
                </span>
              </div>
              <p className="font-mono text-xs tracking-[0.2em] text-white/50 mb-6">{t.points}</p>
              <p className="text-sm text-white/65 mb-8 leading-relaxed">{t.desc}</p>
              <div className="border-t border-white/10 pt-6 space-y-3">
                {t.perks.map((p) => (
                  <div key={p} className="flex items-start gap-3 text-sm text-white/75">
                    <Check className="w-4 h-4 text-neon mt-0.5 flex-shrink-0" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
              <a
                href="#contact"
                data-testid={`investment-cta-${i}`}
                className={`mt-8 inline-flex w-full justify-center items-center font-mono text-[12px] tracking-[0.24em] uppercase py-4 transition ${
                  t.highlight
                    ? "bg-neon text-black hover:bg-neon-400"
                    : "border border-white/15 text-white hover:border-neon hover:text-neon"
                }`}
              >
                Start Franchise
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-white/45 text-xs font-mono tracking-[0.3em]">
          INDICATIVE RANGES · FINAL CAPEX BASED ON SITE & MIX
        </p>
      </div>
    </section>
  );
}
