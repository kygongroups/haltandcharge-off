import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Send } from "lucide-react";
import { PHONE_TEL, ROUTES, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const WA_TEXT = "Hi Halt & Charge, I'd like to discuss an EV charging requirement.";

export default function StickyContact() {
  return (
    <>
      {/* Mobile: persistent action bar */}
      <div data-testid="mobile-action-bar" className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 bg-surface border-t border-line shadow-[0_-4px_16px_rgba(18,24,21,0.08)]">
        <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "mobile_bar" })} className="flex flex-col items-center gap-1 py-2.5 text-sm font-medium text-fg">
          <Phone className="w-5 h-5 text-brand" /> Call
        </a>
        <a
          href={whatsappLink(WA_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location: "mobile_bar" })}
          className="flex flex-col items-center gap-1 py-2.5 text-sm font-medium text-fg border-x border-line"
        >
          <MessageCircle className="w-5 h-5 text-brand" /> WhatsApp
        </a>
        <Link to={ROUTES.contact} className="flex flex-col items-center gap-1 py-2.5 text-sm font-medium bg-brand text-on-brand">
          <Send className="w-5 h-5" /> Enquire
        </Link>
      </div>

      {/* Desktop: floating WhatsApp button */}
      <a
        href={whatsappLink(WA_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
        aria-label="Chat with Halt & Charge on WhatsApp"
        data-testid="floating-whatsapp"
        className="hidden md:flex fixed bottom-8 right-8 z-40 items-center gap-3 group"
      >
        <span className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition text-sm font-medium px-3 py-2 rounded-lg bg-surface border border-line text-fg shadow-md">
          Chat on WhatsApp
        </span>
        <span className="w-14 h-14 rounded-full bg-brand text-on-brand flex items-center justify-center shadow-lg group-hover:bg-brand-dark transition">
          <MessageCircle className="w-6 h-6" />
        </span>
      </a>
    </>
  );
}
