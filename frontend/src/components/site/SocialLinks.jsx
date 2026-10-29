import React from "react";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import { BRAND, SOCIAL_LINKS } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const ICONS = { instagram: Instagram, linkedin: Linkedin, facebook: Facebook };

const TONES = {
  dark: "border-white/25 text-white/80 hover:text-neon hover:border-neon/70",
  light: "border-line text-fg-muted hover:text-brand hover:border-brand",
};

export default function SocialLinks({ location = "social_links", tone = "light", className = "" }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`} aria-label={`${BRAND} on social media`}>
      {SOCIAL_LINKS.map(({ network, label, href }) => {
        const Icon = ICONS[network];
        return (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BRAND} on ${label}`}
              title={label}
              onClick={() => trackEvent("social_click", { network, location })}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition ${TONES[tone]}`}
              data-testid={`social-${network}`}
            >
              <Icon className="w-5 h-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
