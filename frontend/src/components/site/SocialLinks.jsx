import React from "react";
import { Instagram, Linkedin, Facebook } from "lucide-react";
import { BRAND, SOCIAL_LINKS } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const ICONS = { instagram: Instagram, linkedin: Linkedin, facebook: Facebook };

export default function SocialLinks({ location = "social_links", className = "" }) {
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
              className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-white/15 text-white/70 hover:text-neon hover:border-neon/60 transition"
              data-testid={`social-${network}`}
            >
              <Icon className="w-4 h-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
