import React from "react";
import { motion } from "framer-motion";
import { Building, Handshake } from "lucide-react";

const provides = [
  "Technical expertise",
  "Vendor ecosystem",
  "Branding & setup guidance",
  "Software and app support",
  "Location & execution guidance",
];

const partner = [
  "Investment",
  "Location / land",
  "Basic operations oversight",
];

const partners = ["Entrepreneurs", "Landowners", "Investors", "Developers"];

export default function Partnership() {
  return (
    <section data-testid="section-partnership" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="overline justify-center inline-flex mb-5">// PARTNERSHIP MODEL</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            <span className="text-gradient-metal">A balanced</span>{" "}
            <span className="text-gradient-neon">partnership.</span>
          </h2>
          <p className="mt-6 text-white/65 max-w-xl mx-auto">
            Built for founders, landowners and investors who want skin in the EV transition without operational overload.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="metallic-border bg-ink-900/70 p-8 md:p-10"
            data-testid="partnership-halt"
          >
            <Building className="w-8 h-8 text-neon mb-6" strokeWidth={1.4} />
            <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-3">// HALT & CHARGE PROVIDES</p>
            <ul className="space-y-3">
              {provides.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/80 text-base">
                  <span className="mt-2 w-1.5 h-1.5 bg-neon rounded-full" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="metallic-border bg-ink-900/70 p-8 md:p-10"
            data-testid="partnership-partner"
          >
            <Handshake className="w-8 h-8 text-neon mb-6" strokeWidth={1.4} />
            <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-3">// PARTNER PROVIDES</p>
            <ul className="space-y-3">
              {partner.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/80 text-base">
                  <span className="mt-2 w-1.5 h-1.5 bg-neon rounded-full" />
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="metallic-border bg-ink-900/60 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="font-mono text-[10px] tracking-[0.32em] text-white/50">// WHO CAN PARTNER</p>
            <div className="flex flex-wrap gap-3">
              {partners.map((p) => (
                <span key={p} className="px-4 py-2 border border-white/10 bg-white/[0.02] font-mono text-[11px] tracking-[0.24em] text-white/80 hover:border-neon hover:text-neon transition">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
