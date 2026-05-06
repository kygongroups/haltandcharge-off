import React from "react";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { Layers, Plug, Smartphone, Wrench, Map, TrendingUp } from "lucide-react";

const reasons = [
  { icon: Layers, t: "EV Charging + Hub Model", d: "Multi-revenue lifestyle hubs, not just charging points." },
  { icon: Plug, t: "Own AC/DC Chargers", d: "In-house brand hardware, controlled supply chain." },
  { icon: Smartphone, t: "In-house App & Software", d: "No third-party dependency. Full control." },
  { icon: Wrench, t: "End-to-End Execution", d: "From site analysis to go-live, handled." },
  { icon: Map, t: "Expert Location Analysis", d: "Data-driven feasibility for higher ROI." },
  { icon: TrendingUp, t: "Scalable Franchise Model", d: "Multi-hub partnerships supported." },
];

export default function WhyChoose() {
  return (
    <section data-testid="section-why-choose" className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
      {/* Marquee outline text bg */}
      <div className="absolute inset-0 flex items-center pointer-events-none select-none opacity-[0.07]">
        <Marquee speed={40} gradient={false}>
          <span
            className="font-display font-black tracking-tighter text-[18vw] leading-none whitespace-nowrap pr-12"
            style={{ color: "transparent", WebkitTextStroke: "1.5px rgba(255,255,255,0.3)" }}
          >
            HALT & CHARGE · REDEFINING THE WAY YOU RECHARGE ·{" "}
          </span>
        </Marquee>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="overline justify-center inline-flex mb-5">// WHY CHOOSE US</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="text-gradient-metal">Why</span>{" "}
            <span className="text-gradient-neon">Halt & Charge.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.07, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="relative p-7 metallic-border bg-ink-900/80 backdrop-blur group"
              data-testid={`why-card-${i}`}
            >
              <div className="absolute top-0 left-0 w-0 h-px bg-neon group-hover:w-full transition-all duration-700" />
              <r.icon className="w-7 h-7 text-neon mb-5" strokeWidth={1.4} />
              <h3 className="font-display text-xl font-semibold mb-2">{r.t}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{r.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
