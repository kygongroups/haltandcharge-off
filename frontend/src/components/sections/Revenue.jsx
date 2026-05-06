import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ from = 0, to, duration = 2, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(from);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const animate = (t) => {
      const p = Math.min((t - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(from + (to - from) * eased));
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [inView, from, to, duration]);

  return (
    <span ref={ref} className="ticker">{prefix}{val.toLocaleString("en-IN")}{suffix}</span>
  );
}

const stats = [
  { label: "EVs / Day (avg)", value: 30, suffix: "+" },
  { label: "Avg Billing", value: 300, prefix: "₹" },
  { label: "Daily Revenue", value: 9000, prefix: "₹", suffix: "" },
  { label: "Setup Time", value: 30, suffix: " Days" },
];

export default function Revenue() {
  return (
    <section data-testid="section-revenue" className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-30" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[60vw] h-80 bg-neon/10 blur-[120px] rounded-full" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="overline justify-center inline-flex mb-5">// REVENUE POTENTIAL</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight">
            <span className="text-gradient-metal">Numbers that</span>{" "}
            <span className="text-gradient-neon">power growth.</span>
          </h2>
          <p className="mt-6 text-white/65 max-w-xl mx-auto">
            Primary revenue: charging. Revenue scales directly with EV traffic and charger capacity.
            Indicative figures based on average hub performance.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className="relative p-6 md:p-8 metallic-border bg-ink-900/60 backdrop-blur"
              data-testid={`revenue-stat-${i}`}
            >
              <p className="font-mono text-[10px] tracking-[0.32em] text-white/50 mb-4">0{i + 1}</p>
              <p className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl text-neon neon-glow-text">
                <Counter to={s.value} prefix={s.prefix || ""} suffix={s.suffix || ""} />
              </p>
              <p className="mt-3 text-sm text-white/60 font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Revenue band */}
        <div className="mt-14 metallic-border bg-ink-900/70 p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-4">// EARNING POTENTIAL</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold mb-4">
              <span className="text-gradient-metal">Estimated </span>
              <span className="text-gradient-neon">₹90K – ₹2.5L</span>
              <span className="text-gradient-metal"> /month</span>
            </h3>
            <p className="text-white/65 max-w-md">
              Daily revenue range of ₹3,000 – ₹9,000 depending on charger mix, traffic, and hub configuration.
            </p>
          </div>
          <div className="space-y-4">
            {[
              { l: "Daily revenue", a: 60 },
              { l: "Monthly potential", a: 80 },
              { l: "Charger utilization", a: 70 },
            ].map((b, i) => (
              <div key={i}>
                <div className="flex justify-between text-xs text-white/60 font-mono tracking-widest mb-2">
                  <span>{b.l}</span>
                  <span>{b.a}%</span>
                </div>
                <div className="relative h-1.5 bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${b.a}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, delay: i * 0.15, ease: [0.2, 0.8, 0.2, 1] }}
                    className="h-full bg-gradient-to-r from-neon/60 to-neon shadow-[0_0_18px_#00FF66]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
