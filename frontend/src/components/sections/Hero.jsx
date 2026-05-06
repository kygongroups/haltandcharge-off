import React from "react";
import { motion } from "framer-motion";
import HeroCanvas from "@/components/HeroCanvas";
import { ArrowRight, Zap, BatteryCharging, Activity, IndianRupee } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      data-testid="section-hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center"
    >
      {/* 3D Canvas background */}
      <HeroCanvas />

      {/* Foreground gradient overlays — soften the canvas under text */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink pointer-events-none" />
      {/* Subtle grain */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }} />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 w-full pt-24 md:pt-0 grid lg:grid-cols-12 gap-10 items-center">
        {/* Left: copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="overline mb-6"
          >
            EV INFRASTRUCTURE / FRANCHISE NETWORK
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display text-[42px] sm:text-6xl lg:text-7xl xl:text-[84px] leading-[0.95] tracking-tight font-extrabold"
          >
            <span className="text-gradient-metal">EV Charging Station</span>
            <br />
            <span className="text-gradient-metal">Franchise &</span>{" "}
            <span className="text-gradient-neon neon-glow-text">Lifestyle Hubs</span>
            <br />
            <span className="text-gradient-metal">in India</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-7 max-w-xl text-base md:text-lg text-white/70 font-body leading-relaxed"
          >
            Start your EV charging business with premium hubs, smart technology, and complete end-to-end support — engineered for tomorrow's mobility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact" data-testid="hero-apply-btn" className="btn-primary">
              <Zap className="w-3.5 h-3.5" />
              Apply for Franchise
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#about" data-testid="hero-details-btn" className="btn-secondary">
              Get Details
            </a>
          </motion.div>
        </div>

        {/* Right: floating glassmorphic stat cards */}
        <div className="lg:col-span-5 relative h-[420px] lg:h-[560px] hidden lg:block">
          <motion.div
            initial={{ opacity: 0, x: 40, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
            className="absolute top-2 right-0 glass p-5 w-64 metallic-border"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-9 h-9 rounded-sm bg-neon/15 border border-neon/40 flex items-center justify-center">
                <BatteryCharging className="w-4 h-4 text-neon" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] text-white/50">LIVE STATUS</span>
            </div>
            <p className="font-display text-3xl font-bold">12 / 14</p>
            <p className="text-xs text-white/55 mt-1">Active Chargers</p>
            <div className="mt-3 h-1 bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ delay: 1.1, duration: 1.4 }}
                className="h-full bg-neon shadow-[0_0_12px_#00FF66]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.9 }}
            className="absolute top-[42%] left-2 glass p-5 w-60 metallic-border"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-9 h-9 rounded-sm bg-neon/15 border border-neon/40 flex items-center justify-center">
                <IndianRupee className="w-4 h-4 text-neon" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.3em] text-white/50">TODAY</span>
            </div>
            <p className="font-display text-3xl font-bold ticker">
              <span className="text-gradient-neon">₹14,820</span>
            </p>
            <p className="text-xs text-white/55 mt-1">Revenue · 86 sessions</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="absolute bottom-4 right-6 glass p-5 w-72 metallic-border"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-sm bg-neon/15 border border-neon/40 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-neon" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.3em] text-white/50">ENERGY · 24H</span>
              </div>
              <span className="font-mono text-[10px] text-neon">●&nbsp;LIVE</span>
            </div>
            <svg viewBox="0 0 240 60" className="w-full h-12">
              <defs>
                <linearGradient id="hg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FF66" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#00FF66" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,46 L30,38 L60,40 L90,28 L120,33 L150,18 L180,24 L210,12 L240,18 L240,60 L0,60 Z"
                fill="url(#hg)"
              />
              <path
                d="M0,46 L30,38 L60,40 L90,28 L120,33 L150,18 L180,24 L210,12 L240,18"
                fill="none"
                stroke="#00FF66"
                strokeWidth="1.6"
              />
            </svg>
            <p className="text-xs text-white/55 mt-2">486 kWh delivered</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom stat strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute left-5 right-5 md:left-10 md:right-10 bottom-6 md:bottom-10 hidden sm:flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.32em] text-white/40"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="hidden md:inline">CHENNAI · TAMIL NADU · INDIA</span>
        <span className="text-neon">[ AC + DC · APP · SOFTWARE · SETUP ]</span>
      </motion.div>
    </section>
  );
}
