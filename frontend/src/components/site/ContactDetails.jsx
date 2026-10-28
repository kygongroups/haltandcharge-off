import React from "react";
import { Phone, Globe, MessageCircle, Compass } from "lucide-react";
import { BRAND, IDENTITY, PHONE_DISPLAY, PHONE_TEL, SERVICE_FOCUS, SITE_URL, WEBSITE, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import SocialLinks from "@/components/site/SocialLinks";

export default function ContactDetails({ location = "contact_details", showBrand = false }) {
  return (
    <div className="space-y-6">
      {showBrand && (
        <div>
          <p className="font-display font-bold text-xl">{BRAND.toUpperCase()}</p>
          <p className="text-sm text-white/55 mt-1">{IDENTITY}</p>
        </div>
      )}
      <ul className="space-y-4 text-sm text-white/75">
        <li className="flex items-center gap-3">
          <Phone className="w-4 h-4 text-neon flex-shrink-0" />
          <span>
            <span className="text-white/45">Phone / WhatsApp: </span>
            <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location })} className="hover:text-neon transition" data-testid="contact-phone">
              {PHONE_DISPLAY}
            </a>
          </span>
        </li>
        <li className="flex items-center gap-3">
          <Globe className="w-4 h-4 text-neon flex-shrink-0" />
          <span>
            <span className="text-white/45">Website: </span>
            <a href={SITE_URL} className="hover:text-neon transition" data-testid="contact-website">{WEBSITE}</a>
          </span>
        </li>
        <li className="flex items-center gap-3">
          <Compass className="w-4 h-4 text-neon flex-shrink-0" />
          <span>
            <span className="text-white/45">Service focus: </span>
            {SERVICE_FOCUS}
          </span>
        </li>
      </ul>
      <div className="flex flex-wrap gap-3">
        <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location })} className="btn-secondary !py-3 !px-5">
          <Phone className="w-4 h-4" /> Call
        </a>
        <a
          href={whatsappLink("Hi Halt & Charge, I'd like to discuss an EV charging requirement.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location })}
          className="btn-secondary !py-3 !px-5"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>
      <div>
        <p className="text-xs text-white/45 mb-3">Follow us</p>
        <SocialLinks location={location} />
      </div>
    </div>
  );
}
