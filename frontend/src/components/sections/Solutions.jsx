import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Home, Building2, Truck } from "lucide-react";

const useTilt = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-50, 50], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-50, 50], [-8, 8]), { stiffness: 200, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };
  return { rx, ry, onMove, onLeave };
};

const cards = [
  { icon: Home, tag: "RESIDENTIAL", title: "Home & Society", desc: "Compact AC chargers for apartments, gated communities and bungalows." },
  { icon: Building2, tag: "COMMERCIAL", title: "Offices & Retail", desc: "Mixed AC + DC deployments for tech parks, malls and hotels." },
  { icon: Truck, tag: "PUBLIC / HIGHWAY", title: "Highway Hubs", desc: "High-capacity DC fast charging for intercity & fleet routes." },
];

function TiltCard({ children, testid }) {
  const { rx, ry, onMove, onLeave } = useTilt();
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="relative h-full"
      data-testid={testid}
    >
      {children}
    </motion.div>
  );
}

export default function Solutions() {
  return (
    <section data-testid="section-solutions" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p className="overline mb-5">// EV SOLUTIONS</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight max-w-2xl">
              <span className="text-gradient-metal">EV Charging</span>{" "}
              <span className="text-gradient-neon">Solutions</span>{" "}
              <span className="text-gradient-metal">in India.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 font-body">
            AC & DC chargers engineered for every use case — residential, commercial and public mobility.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 [perspective:1200px]">
          {cards.map((c, i) => (
            <TiltCard key={c.title} testid={`solution-card-${i}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
                className="relative h-full p-8 md:p-10 metallic-border bg-gradient-to-b from-ink-700/50 to-ink-900 overflow-hidden group min-h-[360px] flex flex-col"
              >
                <div className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-neon/5 blur-3xl group-hover:bg-neon/10 transition" />
                <span className="font-mono text-[10px] tracking-[0.32em] text-neon mb-6 relative z-10">{c.tag}</span>
                <c.icon className="w-12 h-12 text-white mb-8 relative z-10" strokeWidth={1.2} />
                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4 relative z-10">{c.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed relative z-10 mt-auto">{c.desc}</p>
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between relative z-10">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-white/40">AC + DC</span>
                  <span className="text-neon text-sm font-semibold">→</span>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
