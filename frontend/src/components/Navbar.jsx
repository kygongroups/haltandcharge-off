import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Zap, ChevronDown, Phone, MessageCircle } from "lucide-react";
import { LOGO_MARK, LOGO_WORDMARK, NAV_LINKS, ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import SocialLinks from "@/components/site/SocialLinks";

const slug = (label) => label.toLowerCase().replace(/[^a-z]+/g, "-");

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(5,5,5,0.0)", "rgba(5,5,5,0.75)"]);
  const border = useTransform(scrollY, [0, 80], ["rgba(255,255,255,0)", "rgba(255,255,255,0.06)"]);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `text-[13px] font-medium transition relative group ${isActive ? "text-white" : "text-white/70 hover:text-white"}`;

  return (
    <motion.header
      data-testid="site-navbar"
      style={{ backgroundColor: bg, borderColor: border }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-6">
        <Link to={ROUTES.home} data-testid="navbar-logo" className="flex items-center gap-3 group flex-shrink-0">
          <img
            src={LOGO_MARK}
            alt=""
            className="h-11 w-auto transition group-hover:drop-shadow-[0_0_12px_rgba(0,255,102,0.45)]"
          />
          <div className="flex flex-col gap-1.5 leading-tight">
            <img src={LOGO_WORDMARK} alt="Halt & Charge" className="h-[18px] w-auto self-start" />
            <span className="hidden sm:block font-mono text-[9px] text-neon">Redefining the way you recharge</span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-6" aria-label="Main">
          {NAV_LINKS.map((l) =>
            l.children ? (
              <div key={l.to} className="relative group/menu">
                <NavLink to={l.to} className={linkClass} data-testid={`navbar-link-${slug(l.label)}`}>
                  {({ isActive }) => (
                    <span className="inline-flex items-center gap-1">
                      {l.label}
                      <ChevronDown className="w-3.5 h-3.5 transition group-hover/menu:rotate-180" />
                      <Underline active={isActive || pathname === ROUTES.epc || pathname === ROUTES.fleet} />
                    </span>
                  )}
                </NavLink>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-5 opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible group-focus-within/menu:opacity-100 group-focus-within/menu:visible transition">
                  <div className="w-72 metallic-border bg-ink-900/95 backdrop-blur-xl p-2">
                    {l.children.map((c) => (
                      <Link key={c.to} to={c.to} className="block px-4 py-3 hover:bg-white/[0.04] transition" data-testid={`navbar-sublink-${slug(c.label)}`}>
                        <span className="block text-sm font-semibold text-white">{c.label}</span>
                        <span className="block text-xs text-white/50 mt-0.5">{c.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} end className={linkClass} data-testid={`navbar-link-${slug(l.label)}`}>
                {({ isActive }) => (
                  <>
                    {l.label}
                    <Underline active={isActive} />
                  </>
                )}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <Link to={ROUTES.contact} data-testid="navbar-cta" className="!hidden sm:!inline-flex btn-primary !py-3 !px-5">
            <Zap className="w-3.5 h-3.5" />
            Get a Consultation
          </Link>
          <button
            data-testid="navbar-mobile-toggle"
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/10 text-white"
            aria-label="Toggle menu"
            aria-expanded={open}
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
        className="xl:hidden overflow-hidden bg-ink/95 backdrop-blur-xl border-t border-white/5"
      >
        <div className="px-6 py-6 flex flex-col gap-4 max-h-[calc(100svh-5rem)] overflow-y-auto" data-lenis-prevent>
          {NAV_LINKS.map((l) => (
            <div key={l.to}>
              <NavLink
                to={l.to}
                end
                data-testid={`navbar-mobile-link-${slug(l.label)}`}
                className={({ isActive }) => `text-base font-medium transition ${isActive ? "text-neon" : "text-white/80 hover:text-neon"}`}
              >
                {l.label}
              </NavLink>
              {l.children && (
                <div className="mt-3 ml-4 pl-4 border-l border-white/10 flex flex-col gap-3">
                  {l.children.slice(1).map((c) => (
                    <NavLink key={c.to} to={c.to} className={({ isActive }) => `text-sm transition ${isActive ? "text-neon" : "text-white/60 hover:text-neon"}`}>
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3 mt-2">
            <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "mobile_menu" })} className="btn-secondary !px-3">
              <Phone className="w-4 h-4" /> Call
            </a>
            <a
              href={whatsappLink("Hi Halt & Charge, I'd like to discuss an EV charging requirement.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "mobile_menu" })}
              className="btn-secondary !px-3"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
          <Link to={ROUTES.contact} data-testid="navbar-mobile-cta" className="btn-primary w-full">
            <Zap className="w-3.5 h-3.5" /> Get a Consultation
          </Link>
          <p className="text-center font-mono text-[10px] text-white/40">{PHONE_DISPLAY}</p>
          <SocialLinks location="mobile_menu" className="justify-center" />
        </div>
      </motion.div>
    </motion.header>
  );
}

function Underline({ active }) {
  return (
    <span
      className={`absolute -bottom-1 left-0 right-0 h-px bg-neon transition-transform origin-left ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
    />
  );
}
