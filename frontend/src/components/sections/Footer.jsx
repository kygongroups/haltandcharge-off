import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { BRAND, FOOTER_LINKS, IDENTITY, LEGAL_LINKS, LOGO_LOCKUP, OFFICE_ADDRESS, OFFICE_MAPS_URL, PHONE_DISPLAY, PHONE_TEL, SERVICE_FOCUS, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import SocialLinks from "@/components/site/SocialLinks";

// Contact details appear once here; pages only repeat the phone/WhatsApp buttons next to their forms.
export default function Footer() {
  return (
    <footer data-testid="site-footer" className="bg-ink text-white pt-16 pb-28 md:pb-12">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <img src={LOGO_LOCKUP} alt="Halt & Charge" className="w-48 h-auto" />
            <p className="text-base text-white/80 mt-6 max-w-xs leading-relaxed">
              {IDENTITY}. We set up and run EV charging stations {SERVICE_FOCUS.replace("Across", "across")}.
            </p>
            <SocialLinks location="footer" tone="dark" className="mt-6" />
          </div>

          <nav className="lg:col-span-4" aria-label="Footer">
            <p className="text-base font-medium text-white mb-4">Quick links</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-white/80">
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-neon transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="text-base font-medium text-white mb-4">Talk to us</p>
            <a
              href={PHONE_TEL}
              onClick={() => trackEvent("click_to_call", { location: "footer" })}
              className="flex items-center gap-2 text-[15px] text-white/80 hover:text-neon transition"
            >
              <Phone className="w-4 h-4 text-neon" /> {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
              className="mt-3 flex items-center gap-2 text-[15px] text-white/80 hover:text-neon transition"
            >
              <MessageCircle className="w-4 h-4 text-neon" /> Chat on WhatsApp
            </a>
            <a
              href={OFFICE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2 text-[14px] text-white/80 hover:text-neon transition leading-relaxed"
            >
              <MapPin className="w-4 h-4 text-neon flex-shrink-0 mt-1" />
              <span>{OFFICE_ADDRESS}</span>
            </a>
          </div>

          <div className="lg:col-span-2">
            <p className="text-base font-medium text-white mb-4">Legal</p>
            <ul className="space-y-2.5 text-[15px] text-white/80">
              {LEGAL_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-neon transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 grid md:grid-cols-2 gap-4 text-sm text-white/65 leading-relaxed" data-testid="footer-disclaimer">
          <p>
            Prices, services, specifications and inclusions shown on this website are for general information and are
            confirmed in the applicable quotation and agreement.
          </p>
          <p>
            Charging station earnings depend on the site, how often chargers are used, electricity costs, pricing and running
            costs. No fixed return is guaranteed unless set out in a signed written agreement.
          </p>
        </div>

        <p className="mt-8 pt-6 border-t border-white/10 text-sm text-white/60">
          © {new Date().getFullYear()} {BRAND}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
