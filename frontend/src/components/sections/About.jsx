import React from "react";
import { motion } from "framer-motion";
import { BatteryCharging, Smartphone, MonitorCog, Coffee } from "lucide-react";

const features = [
  { icon: BatteryCharging, title: "AC & DC EV Chargers", desc: "Our own brand chargers built for reliability across vehicle classes." },
  { icon: Smartphone, title: "Mobile Application", desc: "Seamless discovery, charging, and payment for every EV driver." },
  { icon: MonitorCog, title: "Proprietary Software", desc: "End-to-end charge management, monitoring and analytics platform." },
  { icon: Coffee, title: "EV Lifestyle Hub", desc: "More than charging — café, lounge & convenience zones in one stop." },
];

export default function About() {
  return (
    <section id="about" data-testid="section-about" className="relative py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <p className="overline mb-6">// MISSION</p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight"
            >
              <span className="text-gradient-metal">About</span>
              <br />
              <span className="text-gradient-neon">Halt & Charge.</span>
            </motion.h2>
            <p className="mt-6 text-white/65 leading-relaxed font-body max-w-md">
              A technology-driven EV charging infrastructure and lifestyle hub network in India,
              focused on building a scalable and reliable EV ecosystem — accessible, efficient,
              and built for entrepreneurs.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                whileHover={{ y: -6 }}
                className="relative group p-7 metallic-border bg-ink-900/60 backdrop-blur-sm overflow-hidden"
                data-testid={`about-card-${i}`}
              >
                <div className="absolute -inset-px bg-gradient-to-br from-neon/0 via-neon/0 to-neon/0 group-hover:from-neon/10 group-hover:to-transparent transition duration-500 pointer-events-none" />
                <f.icon className="w-8 h-8 text-neon mb-6" strokeWidth={1.4} />
                <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{f.desc}</p>
                <span className="absolute right-5 top-5 font-mono text-[10px] tracking-[0.3em] text-white/25">0{i + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
