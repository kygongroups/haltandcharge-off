import React from "react";
import { motion } from "framer-motion";
import { Activity, Battery, IndianRupee, Gauge, Smartphone, Wifi } from "lucide-react";

export default function Technology() {
  return (
    <section id="tech" data-testid="section-technology" className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
      {/* Bg image with parallax-like static layer */}
      <div className="absolute inset-0 opacity-25">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(https://images.pexels.com/photos/17753502/pexels-photo-17753502.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="overline mb-5">// TECHNOLOGY PLATFORM</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.02] tracking-tight">
              <span className="text-gradient-metal">Smart</span>{" "}
              <span className="text-gradient-neon">EV Charging</span>
              <br />
              <span className="text-gradient-metal">Technology.</span>
            </h2>
            <p className="mt-6 text-white/65 font-body max-w-md">
              Full control, monitoring and revenue tracking — built in-house. Our proprietary
              software and mobile app give partners complete visibility from anywhere.
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: Activity, label: "Live Status" },
                { icon: Battery, label: "Energy Usage" },
                { icon: IndianRupee, label: "Revenue Track" },
                { icon: Gauge, label: "Performance" },
                { icon: Smartphone, label: "App Control" },
                { icon: Wifi, label: "Remote Ops" },
              ].map((it) => (
                <li key={it.label} className="flex items-center gap-3 text-sm text-white/70">
                  <span className="w-9 h-9 rounded-sm border border-white/10 flex items-center justify-center bg-white/5">
                    <it.icon className="w-4 h-4 text-neon" />
                  </span>
                  {it.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Dashboard mockup */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 60, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative metallic-border bg-ink-900/90 backdrop-blur-xl p-5 md:p-7 shadow-[0_30px_80px_-20px_rgba(0,255,102,0.15)]"
              data-testid="tech-dashboard"
            >
              {/* Window header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-neon" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.32em] text-white/40">HALT&CHARGE / DASHBOARD</span>
                <span className="font-mono text-[10px] text-neon">● LIVE</span>
              </div>

              {/* Top stat strip */}
              <div className="grid grid-cols-3 gap-4 mb-5">
                {[
                  { l: "Active Chargers", v: "12 / 14" },
                  { l: "Energy Today", v: "486 kWh" },
                  { l: "Revenue Today", v: "₹ 14,820" },
                ].map((s) => (
                  <div key={s.l} className="bg-white/[0.02] border border-white/5 p-4">
                    <p className="font-mono text-[10px] tracking-[0.3em] text-white/40 mb-2">{s.l}</p>
                    <p className="font-display text-xl font-semibold text-white">{s.v}</p>
                  </div>
                ))}
              </div>

              {/* Chart area */}
              <div className="relative h-48 bg-white/[0.02] border border-white/5 p-4 overflow-hidden mb-5">
                <p className="font-mono text-[10px] tracking-[0.3em] text-white/40 mb-2">SESSIONS · 24H</p>
                <svg viewBox="0 0 400 120" className="w-full h-32">
                  <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00FF66" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#00FF66" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,90 L40,70 L80,80 L120,55 L160,68 L200,40 L240,52 L280,30 L320,45 L360,22 L400,32 L400,120 L0,120 Z"
                    fill="url(#g)"
                  />
                  <path
                    d="M0,90 L40,70 L80,80 L120,55 L160,68 L200,40 L240,52 L280,30 L320,45 L360,22 L400,32"
                    fill="none"
                    stroke="#00FF66"
                    strokeWidth="2"
                  />
                </svg>
              </div>

              {/* Charger row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { id: "DC-01", st: "Charging", val: "78%" },
                  { id: "AC-02", st: "Available", val: "—" },
                  { id: "DC-03", st: "Charging", val: "42%" },
                  { id: "AC-04", st: "Available", val: "—" },
                ].map((c) => (
                  <div key={c.id} className="bg-white/[0.02] border border-white/5 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] text-white/50">{c.id}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${c.st === "Charging" ? "bg-neon animate-pulse" : "bg-white/30"}`} />
                    </div>
                    <p className="text-sm">{c.st}</p>
                    <p className="font-mono text-xs text-neon mt-1">{c.val}</p>
                  </div>
                ))}
              </div>

              {/* Floating UI cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden md:block absolute -left-6 top-1/3 glass p-4 w-44 z-20"
              >
                <p className="font-mono text-[9px] tracking-[0.3em] text-white/50 mb-1">UPTIME</p>
                <p className="font-display text-2xl text-neon font-bold">99.6%</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden md:block absolute -right-6 bottom-12 glass p-4 w-48 z-20"
              >
                <p className="font-mono text-[9px] tracking-[0.3em] text-white/50 mb-1">ACTIVE SESSIONS</p>
                <p className="font-display text-2xl font-bold">7 <span className="text-sm text-white/50">/ 14</span></p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
