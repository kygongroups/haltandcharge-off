import React from "react";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";
import { Workflow, ScanSearch, Layers, MonitorCog, FileSignature, Handshake } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";

const reasons = [
  { icon: Workflow, t: "End-to-end coordination", d: "We help bring together site assessment, electrical infrastructure, charger deployment and software integration." },
  { icon: ScanSearch, t: "Solutions tailored to the site", d: "Infrastructure requirements differ by property, vehicle type, utilization, power availability and budget. We assess these factors before recommending a configuration." },
  { icon: Layers, t: "Flexible business models", d: "Explore franchise opportunities, turnkey projects, property partnerships and business charging solutions." },
  { icon: MonitorCog, t: "Technology-enabled operations", d: "Integrate compatible charging equipment with the selected software platform for charging-session management and operational visibility." },
  { icon: FileSignature, t: "Defined project scope", d: "We explain the proposed equipment, implementation responsibilities, commercial terms, exclusions and ongoing support before the project proceeds." },
  { icon: Handshake, t: "Long-term partnership approach", d: "We aim to support customers beyond equipment deployment through agreed operational and maintenance services." },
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
        <SectionHeader
          align="center"
          className="mb-16"
          overline="Why Halt & Charge?"
          title="Infrastructure Expertise."
          highlight="Business-Focused Execution."
        />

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
