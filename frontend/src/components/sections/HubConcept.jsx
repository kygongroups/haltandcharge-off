import React from "react";
import { motion } from "framer-motion";
import { Zap, Coffee, ShoppingBag } from "lucide-react";

const zones = [
  {
    icon: Zap,
    tag: "ZONE 01",
    title: "Charging Zone",
    desc: "AC & DC chargers ready for two-wheelers, cars and fleet — full speed, full reliability.",
    image: "https://images.unsplash.com/photo-1767042286073-8b87bbbe68ff?crop=entropy&cs=srgb&fm=jpg&q=85",
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    icon: Coffee,
    tag: "ZONE 02",
    title: "Comfort Zone",
    desc: "Café, lounge & waiting area designed for the modern EV driver.",
    image: "https://images.unsplash.com/photo-1767042286259-d38926e1f2a4?crop=entropy&cs=srgb&fm=jpg&q=85",
    span: "lg:col-span-5",
  },
  {
    icon: ShoppingBag,
    tag: "ZONE 03",
    title: "Convenience Zone",
    desc: "Vending machines & essentials — extra revenue, better experience.",
    image: "https://images.unsplash.com/photo-1773934779465-d59701e2c4e6?auto=format&fit=crop&fm=jpg&q=85&w=1600",
    span: "lg:col-span-5",
  },
];

export default function HubConcept() {
  return (
    <section id="hubs" data-testid="section-hub-concept" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="overline mb-5">Hub concept</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight">
              <span className="text-gradient-metal">EV Charging Hubs —</span>
              <br />
              <span className="text-gradient-neon">More Than Just Charging.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 font-body">
            Halt & Charge hubs are designed as complete EV experience centers — engineered to create
            multiple revenue streams while delivering a premium driver experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 grid-rows-1 lg:grid-rows-2 gap-5 auto-rows-fr">
          {zones.map((z, i) => (
            <motion.div
              key={z.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className={`relative metallic-border bg-ink-900 overflow-hidden group min-h-[280px] lg:min-h-[320px] ${z.span}`}
              data-testid={`hub-zone-${i}`}
            >
              {z.image && (
                <>
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-55 group-hover:scale-105 transition duration-700"
                    style={{ backgroundImage: `url(${z.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
                </>
              )}
              {!z.image && (
                <>
                  <div className="absolute inset-0 bg-cyber-grid opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-br from-neon/5 via-transparent to-transparent" />
                </>
              )}
              <div className="relative z-10 p-8 md:p-10 h-full flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-5">
                  <z.icon className="w-5 h-5 text-neon" />
                  <span className="font-mono text-[10px] tracking-[0.32em] text-neon">{z.tag}</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">{z.title}</h3>
                <p className="text-sm md:text-base text-white/70 max-w-md">{z.desc}</p>
              </div>
              <div className="absolute top-0 left-0 h-px w-0 bg-neon group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>

        <p className="mt-14 text-center font-mono text-[11px] tracking-[0.3em] text-white/50">
          MULTIPLE REVENUE STREAMS · BETTER USER EXPERIENCE · FUTURE READY
        </p>
      </div>
    </section>
  );
}
