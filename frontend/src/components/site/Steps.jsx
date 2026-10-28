import React from "react";
import { motion } from "framer-motion";

export default function Steps({ steps, testid = "step" }) {
  const cols = steps.length > 5 ? "lg:grid-cols-3" : "lg:grid-cols-5";
  return (
    <div className={`grid sm:grid-cols-2 ${cols} gap-x-4 gap-y-8`}>
      {steps.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: i * 0.07, duration: 0.6 }}
          className="relative p-6 pt-10 metallic-border bg-ink-900/60"
          data-testid={`${testid}-${i}`}
        >
          <div className="absolute -top-3 -left-3 w-12 h-12 flex items-center justify-center bg-neon text-black font-mono font-bold text-sm shadow-[0_0_20px_rgba(0,255,102,0.5)]">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
          {s.desc && <p className="text-sm text-white/60 leading-relaxed">{s.desc}</p>}
        </motion.div>
      ))}
    </div>
  );
}
