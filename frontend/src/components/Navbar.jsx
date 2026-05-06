import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";

const LOGO = "https://customer-assets.emergentagent.com/job_2f9dd385-cbe8-4e64-8d0d-0b7281bdf415/artifacts/17ohlebd_Halt_Charger_Logo.jpg";

const links = [
  { label: "About", href: "#about" },
  { label: "Hubs", href: "#hubs" },
  { label: "Franchise", href: "#franchise" },
  { label: "Investment", href: "#investment" },
  { label: "Tech", href: "#tech" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(5,5,5,0.0)", "rgba(5,5,5,0.75)"]);
  const border = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.06)"]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <motion.header
      data-testid="site-navbar"
      style={{ backgroundColor: bg, borderColor: border }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
        <a href="#hero" data-testid="navbar-logo" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-sm overflow-hidden ring-1 ring-white/10 group-hover:ring-neon/50 transition">
            <img src={LOGO} alt="Halt & Charge" className="w-full h-full object-cover" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-bold tracking-tight text-white text-sm">HALT & CHARGE</span>
            <span className="font-mono text-[9px] tracking-[0.32em] text-neon">REDEFINING RECHARGE</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`navbar-link-${l.label.toLowerCase()}`}
              className="text-[13px] font-medium text-white/70 hover:text-white transition relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-neon scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" data-testid="navbar-cta" className="hidden md:inline-flex btn-primary !py-3 !px-5">
            <Zap className="w-3.5 h-3.5" />
            Apply for Franchise
          </a>
          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/10 text-white"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="lg:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-t border-white/5"
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              data-testid={`navbar-mobile-link-${l.label.toLowerCase()}`}
              className="text-base font-medium text-white/80 hover:text-neon transition"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} data-testid="navbar-mobile-cta" className="btn-primary w-full mt-2">
            <Zap className="w-3.5 h-3.5" /> Apply for Franchise
          </a>
        </div>
      </motion.div>
    </motion.header>
  );
}
