import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeatureCard({ icon: Icon, title, desc, cta, index, delay = 0, testid, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative h-full p-7 md:p-8 metallic-border bg-ink-900/70 backdrop-blur-sm overflow-hidden group flex flex-col"
      data-testid={testid}
    >
      <div className="absolute top-0 left-0 w-0 h-px bg-neon group-hover:w-full transition-all duration-700" />
      <div className="absolute -bottom-1/3 -right-1/4 w-2/3 h-2/3 rounded-full bg-neon/0 group-hover:bg-neon/10 blur-3xl transition duration-700 pointer-events-none" />
      {index !== undefined && (
        <span className="absolute right-6 top-6 font-mono text-[10px] tracking-[0.3em] text-white/25">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      {Icon && (
        <div className="w-12 h-12 mb-6 flex items-center justify-center bg-neon/10 border border-neon/30 rounded-sm">
          <Icon className="w-5 h-5 text-neon" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="font-display text-xl md:text-[22px] font-semibold mb-3 leading-snug">{title}</h3>
      {desc && <p className="text-sm text-white/60 leading-relaxed">{desc}</p>}
      {children}
      {cta && (
        <Link
          to={cta.to}
          className="relative mt-auto pt-6 inline-flex items-center gap-2 font-mono text-[12px] uppercase text-neon hover:text-white transition"
        >
          {cta.label}
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      )}
    </motion.div>
  );
}
