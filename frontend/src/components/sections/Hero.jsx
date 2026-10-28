import React, { useRef, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, BatteryCharging, ScanSearch, Cable, PlugZap, MonitorCog, Wrench } from "lucide-react";
import { ROUTES, contactHref } from "@/lib/site";

const HERO_IMG = "https://customer-assets.emergentagent.com/job_ev-franchise-hub-2/artifacts/67p3zwhm_PHOTO-2026-05-03-23-51-45.jpg";
const HERO_VIDEO = `${process.env.PUBLIC_URL}/hero-background.mp4?v=2`;

const scope = [
  { icon: ScanSearch, label: "Site feasibility" },
  { icon: Cable, label: "Electrical infrastructure" },
  { icon: PlugZap, label: "Charger deployment" },
  { icon: MonitorCog, label: "Software integration" },
  { icon: Wrench, label: "Ongoing operational support" },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  // Parallax transforms
  const bgX = useTransform(sx, [-0.5, 0.5], ["-2%", "2%"]);
  const bgY = useTransform(sy, [-0.5, 0.5], ["-2%", "2%"]);
  const fgX = useTransform(sx, [-0.5, 0.5], ["-1%", "1%"]);
  const fgY = useTransform(sy, [-0.5, 0.5], ["-1%", "1%"]);

  const [particles] = useState(() =>
    Array.from({ length: 24 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 8,
      size: 1 + Math.random() * 2.5,
      opacity: 0.25 + Math.random() * 0.6,
    }))
  );

  useEffect(() => {
    const handler = (e) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mx.set(x);
      my.set(y);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mx, my]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const playVideo = () => {
      const playPromise = video.play();
      if (playPromise?.catch) {
        playPromise.catch(() => {});
      }
    };

    playVideo();
    video.addEventListener("canplay", playVideo);
    video.addEventListener("loadeddata", playVideo);

    return () => {
      video.removeEventListener("canplay", playVideo);
      video.removeEventListener("loadeddata", playVideo);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-testid="section-hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center"
    >
      {/* Background video with image fallback */}
      <motion.div
        style={{ x: bgX, y: bgY, scale: 1.06 }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <motion.video
          ref={videoRef}
          initial={{ scale: 1 }}
          animate={{ scale: 1.08 }}
          transition={{ duration: 16, ease: "easeOut", repeat: Infinity, repeatType: "reverse" }}
          autoPlay
          defaultMuted
          muted
          loop
          playsInline
          preload="auto"
          poster={HERO_IMG}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </motion.video>
      </motion.div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/62 to-ink/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/45 pointer-events-none" />

      {/* Cyber grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none" />

      {/* Floating electric particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "-10%", opacity: [0, p.opacity, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              boxShadow: `0 0 ${4 + p.size * 2}px #00FF66`,
            }}
            className="absolute bottom-0 rounded-full bg-neon"
          />
        ))}
      </div>

      {/* Scan line */}
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: "100vh" }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/50 to-transparent pointer-events-none mix-blend-screen"
      />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 60% 50%, transparent 0%, transparent 40%, rgba(0,0,0,0.6) 100%)" }} />

      {/* Content */}
      <motion.div
        style={{ x: fgX, y: fgY }}
        className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10 w-full pt-28 pb-24 md:pt-32 md:pb-24 lg:pt-28 lg:pb-20 grid lg:grid-cols-[minmax(0,690px)_1fr] gap-8 lg:gap-12 items-center"
      >
    
        <div className="max-w-[690px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="overline mb-5"
          >
            EV Charging Infrastructure Development & Managed Services
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="font-display text-[40px] sm:text-[52px] lg:text-[60px] xl:text-[64px] leading-[1.02] font-extrabold drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          >
            <span className="text-gradient-metal">Building the Infrastructure That Powers</span>{" "}
            <span className="text-gradient-neon neon-glow-text">Electric Mobility</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-6 max-w-[580px] text-base md:text-lg text-white/78 font-body leading-relaxed"
          >
            Halt & Charge is an EV Charging Infrastructure Development & Managed Services company helping businesses,
            entrepreneurs, property owners and fleet operators develop EV charging infrastructure across South India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <Link to={ROUTES.franchise} data-testid="hero-franchise-btn" className="btn-primary">
              <Zap className="w-3.5 h-3.5" />
              Explore Franchise Opportunities
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to={contactHref("infrastructure")} data-testid="hero-project-btn" className="btn-secondary">
              Discuss Your Project
            </Link>
          </motion.div>

          {/* Supporting line */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-7 hidden sm:flex flex-wrap gap-2"
          >
            {["Infrastructure Development", "EPC Solutions", "Managed Charging Services", "Business Partnerships"].map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] uppercase px-3 py-2 border border-white/12 bg-white/[0.035] backdrop-blur-md text-white/70"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: scope panel (only on roomy desktop screens) */}
        <div className="hidden xl:flex justify-end">
          <motion.div
            initial={{ opacity: 0, y: 18, x: 16 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ delay: 0.95, duration: 0.9 }}
            className="w-[340px] metallic-border bg-ink-900/58 backdrop-blur-xl p-6 shadow-[0_28px_80px_rgba(0,0,0,0.32)]"
            data-testid="hero-scope-panel"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-neon/12 border border-neon/35 flex items-center justify-center">
                <BatteryCharging className="w-4 h-4 text-neon" />
              </span>
              <span className="font-mono text-[10px] uppercase text-white/55">Idea → Commissioned facility</span>
            </div>
            <p className="mt-5 font-display text-xl font-semibold leading-snug">
              The essential elements of EV charging infrastructure, brought together.
            </p>
            <ul className="mt-5 space-y-3">
              {scope.map((s, i) => (
                <motion.li
                  key={s.label}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.15 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 text-sm text-white/75"
                >
                  <s.icon className="w-4 h-4 text-neon flex-shrink-0" />
                  {s.label}
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 h-1 bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.1, duration: 1.6 }}
                className="h-full bg-gradient-to-r from-neon/70 to-neon shadow-[0_0_14px_#00FF66]"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute left-5 right-5 md:left-10 md:right-32 bottom-6 md:bottom-8 hidden lg:flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] text-white/45 z-10"
      >
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
          SCROLL TO EXPLORE
        </span>
        <span className="hidden md:inline">ACROSS SOUTH INDIA</span>
        <span className="text-neon">[ INFRASTRUCTURE · EPC · SOFTWARE · MANAGED SERVICES ]</span>
      </motion.div>
    </section>
  );
}
