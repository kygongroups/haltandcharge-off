import React from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { BRAND, OFFICE_ADDRESS, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import SocialLinks from "@/components/site/SocialLinks";

// Phone and WhatsApp only: the footer already carries the full contact block.
export default function ContactDetails({ location = "contact_details", showBrand = false, showSocial = false }) {
  return (
    <div className="space-y-5">
      {showBrand && (
        <div className="space-y-2">
          <p className="text-xl font-normal text-fg">{BRAND}</p>
          <p className="flex items-start gap-2 text-sm text-fg-muted leading-relaxed">
            <MapPin className="w-4 h-4 text-brand flex-shrink-0 mt-0.5" />
            <span>{OFFICE_ADDRESS}</span>
          </p>
        </div>
      )}
      <div>
        <p className="text-base text-fg-muted">Prefer to talk? Call or WhatsApp us</p>
        <a
          href={PHONE_TEL}
          onClick={() => trackEvent("click_to_call", { location })}
          className="mt-1 inline-block text-2xl font-normal text-fg hover:text-brand"
          data-testid="contact-phone"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
      <div className="flex flex-wrap gap-3">
        <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location })} className="btn-secondary">
          <Phone className="w-4 h-4" /> Call us
        </a>
        <a
          href={whatsappLink("Hi Halt & Charge, I'd like to discuss an EV charging requirement.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { location })}
          className="btn-secondary"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp us
        </a>
      </div>
      {showSocial && (
        <div>
          <p className="text-base text-fg-muted mb-3">Follow us</p>
          <SocialLinks location={location} />
        </div>
      )}
    </div>
  );
}
