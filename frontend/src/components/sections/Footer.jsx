import React from "react";
import { Link } from "react-router-dom";
import { BRAND, FOOTER_LINKS, IDENTITY, LEGAL_LINKS, LOGO, PHONE_DISPLAY, PHONE_TEL, SERVICE_FOCUS, SITE_URL, TAGLINE, WEBSITE, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative border-t border-white/5 pt-16 pb-28 md:pb-14 bg-ink">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 flex items-start gap-4">
            <img src={LOGO} alt="Halt & Charge" className="w-14 h-14 object-cover rounded-sm ring-1 ring-white/10" />
            <div>
              <p className="font-display font-bold text-lg">HALT & CHARGE</p>
              <p className="text-sm text-white/55 mt-2 max-w-xs">{IDENTITY}</p>
              <p className="font-mono text-[10px] tracking-[0.32em] text-neon mt-3 uppercase">{TAGLINE}</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.32em] text-white/45 mb-4">QUICK LINKS</p>
            <ul className="space-y-2 text-sm text-white/70">
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-neon transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.32em] text-white/45 mb-4">CONTACT</p>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                Phone / WhatsApp:{" "}
                <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "footer" })} className="hover:text-neon transition">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                  className="hover:text-neon transition"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                Website: <a href={SITE_URL} className="hover:text-neon transition">{WEBSITE}</a>
              </li>
              <li>Service focus: {SERVICE_FOCUS}</li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.32em] text-white/45 mb-4">LEGAL</p>
            <ul className="space-y-2 text-sm text-white/70">
              {LEGAL_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-neon transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5" data-testid="footer-disclaimer">
          <p className="font-mono text-[10px] tracking-[0.32em] text-white/45 mb-3">WEBSITE DISCLAIMER</p>
          <div className="grid md:grid-cols-2 gap-4 text-xs text-white/45 leading-relaxed">
            <p>
              Information published on this website is for general informational purposes. Package prices, services,
              technical specifications, inclusions and commercial terms are subject to the applicable quotation and agreement.
            </p>
            <p>
              Charging station revenue and investment outcomes depend on site-specific conditions, utilization, electricity
              costs, pricing and operating expenses. No fixed return is guaranteed unless expressly established in a valid
              written agreement.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-[10px] tracking-[0.32em] text-white/35">
          <span>© {new Date().getFullYear()} {BRAND.toUpperCase()} · ALL RIGHTS RESERVED</span>
          <span>EV CHARGING INFRASTRUCTURE · {SERVICE_FOCUS.toUpperCase()}</span>
        </div>
      </div>
    </footer>
  );
}
