import React from "react";
import { motion } from "framer-motion";
import { Cpu, Eye, Users, Zap } from "lucide-react";

const ops = [
  { icon: Cpu, title: "Semi-automated System", desc: "Hardware + cloud software handle 80% of operations." },
  { icon: Eye, title: "Remote Monitoring", desc: "Live charger health, alerts and revenue from anywhere." },
  { icon: Users, title: "Minimal Manpower", desc: "1–2 person operations is sufficient for most hubs." },
  { icon: Zap, title: "Electricity = Primary Cost", desc: "Predictable, billable & passable to end customer." },
];

export default function Operations() {
  return (
    <section data-testid="section-operations" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="overline mb-5">// OPERATIONS MODEL</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              <span className="text-gradient-metal">Simple to operate,</span>
              <br />
              <span className="text-gradient-neon">scalable to grow.</span>
            </h2>
            <p className="mt-6 text-white/65 max-w-md font-body">
              Engineered for low-touch operations. Once your hub is live, the platform handles the heavy lifting —
              you focus on growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {ops.map((o, i) => (
              <motion.div
                key={o.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.7 }}
                className="p-6 metallic-border bg-ink-900/60 backdrop-blur relative group"
                data-testid={`ops-card-${i}`}
              >
                <o.icon className="w-7 h-7 text-neon mb-5" strokeWidth={1.4} />
                <h3 className="font-display text-lg font-semibold mb-2">{o.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{o.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
