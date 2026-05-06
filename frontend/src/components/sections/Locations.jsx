import React from "react";
import { motion } from "framer-motion";
import { Map, MapPin } from "lucide-react";

const locTypes = [
  { name: "Highways", x: 22, y: 30 },
  { name: "Tourist Spots", x: 50, y: 18 },
  { name: "City Outskirts", x: 70, y: 35 },
  { name: "Commercial Zones", x: 35, y: 60 },
  { name: "High Movement", x: 78, y: 70 },
];

const reqs = [
  "Road-facing access",
  "3-phase power supply",
  "300 – 800 sq.ft area",
];

export default function Locations() {
  return (
    <section data-testid="section-locations" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="overline justify-center inline-flex mb-5">// IDEAL LOCATIONS</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="text-gradient-metal">Best locations for</span>{" "}
            <span className="text-gradient-neon">EV charging hubs.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Map area */}
          <div className="lg:col-span-7 relative metallic-border bg-ink-900/70 backdrop-blur overflow-hidden min-h-[420px]">
            <div className="absolute inset-0 bg-cyber-grid opacity-60" />
            {/* Abstract India outline (simplified path) */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
              <path
                d="M40 8 L55 5 L70 12 L78 25 L85 38 L82 52 L78 60 L82 70 L75 82 L65 92 L52 96 L42 88 L35 78 L28 70 L20 60 L18 48 L22 38 L25 28 L30 18 Z"
                fill="rgba(0,255,102,0.04)"
                stroke="rgba(0,255,102,0.4)"
                strokeWidth="0.4"
                strokeDasharray="2 1.5"
              />
            </svg>

            {/* Markers */}
            {locTypes.map((l, i) => (
              <motion.div
                key={l.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 200 }}
                style={{ left: `${l.x}%`, top: `${l.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                data-testid={`location-pin-${i}`}
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon/60 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-neon shadow-[0_0_12px_#00FF66]" />
                </span>
                <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-white/80 bg-ink-900/80 px-2 py-1 border border-white/10">
                  {l.name}
                </span>
              </motion.div>
            ))}

            <div className="absolute bottom-4 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-white/40">
              <Map className="w-3 h-3 text-neon" /> NETWORK MAP · TAMIL NADU + INDIA
            </div>
          </div>

          {/* Side list */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="metallic-border bg-ink-900/70 p-6">
              <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-4">// LOCATION TYPES</p>
              <ul className="space-y-3">
                {locTypes.map((l) => (
                  <li key={l.name} className="flex items-center gap-3 text-sm text-white/80">
                    <MapPin className="w-4 h-4 text-neon" />
                    {l.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="metallic-border bg-ink-900/70 p-6">
              <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-4">// REQUIREMENTS</p>
              <ul className="space-y-3">
                {reqs.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-white/80">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-neon rounded-full" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
