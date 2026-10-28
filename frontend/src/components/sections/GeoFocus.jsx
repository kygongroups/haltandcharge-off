import React from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import { CONTEXT_STATES, MAP_SIZE, SOUTH_STATES } from "@/lib/southIndiaMap";

const SWEEP_SECONDS = 14;
// Nudge labels off narrow coastlines / awkward shapes (map units, 1000 = box width).
const LABEL_OFFSETS = { kerala: [-70, 10], "andhra-pradesh": [-35, 65] };
const pct = (v) => `${(v / MAP_SIZE) * 100}%`;

export default function GeoFocus() {
  return (
    <section data-testid="section-geo-focus" className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-6">
          <SectionHeader
            overline="Our geographic focus"
            title="Expanding EV Charging Opportunities"
            highlight="Across South India."
            intro={[
              "Halt & Charge is focused on enabling EV charging infrastructure development across South India.",
              "We work with businesses, entrepreneurs, property owners and institutional customers to identify suitable opportunities and develop infrastructure aligned with their requirements.",
              "Our objective is to contribute to a more accessible and dependable EV charging ecosystem through infrastructure development, partnerships and managed services.",
            ]}
          />
        </div>

        {/* Region map under a radar sweep: states light up as it passes. Deliberately no station markers until sites are live. */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square max-w-[520px] mx-auto metallic-border bg-ink-900/60 overflow-hidden" data-testid="geo-visual">
            <div className="absolute inset-0 bg-cyber-grid opacity-40" />

            <motion.svg
              viewBox={`0 0 ${MAP_SIZE} ${MAP_SIZE}`}
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              role="img"
              aria-label="Map of South India: Telangana, Andhra Pradesh, Karnataka, Kerala, Tamil Nadu and Puducherry"
              data-testid="geo-map"
            >
              <g fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeLinejoin="round">
                {CONTEXT_STATES.map((d, i) => (
                  <path key={i} d={d} vectorEffect="non-scaling-stroke" />
                ))}
              </g>
              <g fill="#00FF66" fillOpacity="0.07" stroke="#00FF66" strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round">
                {SOUTH_STATES.map((s) => (
                  <path
                    key={s.id}
                    d={s.d}
                    vectorEffect="non-scaling-stroke"
                    className="radar-ping"
                    style={{ animationDuration: `${SWEEP_SECONDS}s`, animationDelay: `${(s.angle / 360) * SWEEP_SECONDS}s` }}
                    data-testid={`geo-state-${s.id}`}
                  />
                ))}
              </g>
            </motion.svg>

            {SOUTH_STATES.filter((s) => s.id !== "puducherry").map((s) => {
              const [dx, dy] = LABEL_OFFSETS[s.id] || [0, 0];
              return (
                <span
                  key={s.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-min text-center leading-tight font-mono text-[8px] sm:text-[9px] tracking-[0.18em] uppercase text-white/60 pointer-events-none"
                  style={{ left: pct(s.x + dx), top: pct(s.y + dy) }}
                >
                  {s.name}
                </span>
              );
            })}

            {[90, 70, 50, 30].map((size, i) => (
              <div key={size} className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ width: `${size}%`, height: `${size}%` }}
                  className="rounded-full border border-neon/15"
                />
              </div>
            ))}

            {/* Sweep: CSS-animated so it stays in step with the state pings above. */}
            <div className="absolute inset-[5%] rounded-full radar-sweep pointer-events-none" style={{ animationDuration: `${SWEEP_SECONDS}s` }}>
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: "conic-gradient(from 30deg, transparent 0deg, rgba(0,255,102,0.16) 60deg, transparent 60deg)" }}
              />
              <div className="absolute left-1/2 top-1/2 w-1/2 h-px origin-left bg-gradient-to-r from-neon to-transparent shadow-[0_0_14px_#00FF66]" />
            </div>
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-neon shadow-[0_0_14px_#00FF66]" />

            <p className="absolute top-4 right-5 px-1.5 py-0.5 bg-ink-900/80 font-mono text-[8px] text-white/30">Boundaries: DataMeet · CC BY 2.5 IN</p>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] text-white/50">
              <span className="flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-neon" /> SERVICE FOCUS
              </span>
              <span className="text-neon">ACROSS SOUTH INDIA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
