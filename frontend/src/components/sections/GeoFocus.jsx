import React from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";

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

        {/* Abstract coverage visual: deliberately no station markers until sites are live */}
        <div className="lg:col-span-6">
          <div className="relative aspect-square max-w-[520px] mx-auto metallic-border bg-ink-900/60 overflow-hidden" data-testid="geo-visual">
            <div className="absolute inset-0 bg-cyber-grid opacity-60" />
            {[90, 70, 50, 30].map((size, i) => (
              <div key={size} className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ width: `${size}%`, height: `${size}%` }}
                  className="rounded-full border border-neon/20"
                />
              </div>
            ))}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute left-1/2 top-1/2 w-[45%] h-px origin-left bg-gradient-to-r from-neon to-transparent shadow-[0_0_14px_#00FF66]"
            />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon/60 opacity-75" />
                <span className="relative inline-flex rounded-full h-5 w-5 bg-neon shadow-[0_0_24px_#00FF66]" />
              </span>
            </div>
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
