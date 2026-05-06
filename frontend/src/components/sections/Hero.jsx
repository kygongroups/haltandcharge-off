import React from "react";
import { motion } from "framer-motion";
import HeroCanvas from "@/components/HeroCanvas";
import { ArrowRight, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      data-testid="section-hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center"
    >
      {/* 3D Canvas background */}
      <HeroCanvas />

      {/* Foreground gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 w-full pt-24 md:pt-0">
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
          className="font-display text-[42px] sm:text-6xl lg:text-7xl xl:text-[88px] leading-[0.95] tracking-tight font-extrabold max-w-5xl"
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

        {/* Bottom stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute left-5 right-5 md:left-10 md:right-10 bottom-6 md:bottom-10 hidden sm:flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.32em] text-white/40"
        >
          <span>SCROLL TO EXPLORE</span>
          <span className="hidden md:inline">CHENNAI · TAMIL NADU · INDIA</span>
          <span className="text-neon">[ AC + DC · APP · SOFTWARE · SETUP ]</span>
        </motion.div>
      </div>
    </section>
  );
}
