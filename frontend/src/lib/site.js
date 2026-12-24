import logoMark from "@/assets/brand/logo-mark.png";
import logoWordmark from "@/assets/brand/logo-wordmark.png";
import logoLockup from "@/assets/brand/logo-lockup.png";

// Cut from the master logo (transparent background): icon only, "HALT & CHARGE" text only, and both stacked.
export const LOGO_MARK = logoMark;
export const LOGO_WORDMARK = logoWordmark;
export const LOGO_LOCKUP = logoLockup;

export const BRAND = "Halt & Charge";
export const IDENTITY = "EV Charging Infrastructure Development & Managed Services";
export const TAGLINE = "Redefining the Way You Recharge.";
export const SERVICE_FOCUS = "Across South India";
export const SITE_URL = "https://www.haltandcharge.com";
export const WEBSITE = "www.haltandcharge.com";

export const PHONE_DISPLAY = "+91 93809 05060";
export const PHONE_TEL = "tel:+919380905060";
export const OFFICE_ADDRESS = "Mars Venue, Plot No 5/577, Velachery Main Rd, Chennai - 600100";
export const OFFICE_COORDS = { lat: 12.918361892165084, lng: 80.19534179060862 };
export const OFFICE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${OFFICE_COORDS.lat},${OFFICE_COORDS.lng}`;
export const OFFICE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${OFFICE_COORDS.lat},${OFFICE_COORDS.lng}&z=16&output=embed`;
const WHATSAPP_NUMBER = "919380905060";

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const SOCIAL_LINKS = [
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/halt_and_charge/" },
  { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/halt-and-charge/" },
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/share/19iaHNKndL/" },
];

export const ROUTES = {
  home: "/",
  about: "/about",
  solutions: "/solutions",
  franchise: "/franchise",
  partner: "/partner-with-us",
  epc: "/charger-installation-epc",
  fleet: "/fleet-corporate-solutions",
  projects: "/projects",
  resources: "/resources",
  faq: "/faq",
  drivers: "/ev-drivers",
  contact: "/contact",
  legal: "/legal",
};

export const ENQUIRY_TYPES = [
  { value: "franchise", label: "EV Charging Franchise" },
  { value: "property", label: "Property Partnership" },
  { value: "epc", label: "Charger Installation & EPC" },
  { value: "fleet", label: "Fleet & Corporate Charging" },
  { value: "infrastructure", label: "Infrastructure Development" },
  { value: "managed", label: "Managed Charging Services" },
  { value: "driver", label: "EV Driver: Suggest a Location or Get Updates" },
  { value: "general", label: "General Enquiry" },
];

export const enquiryLabel = (value) =>
  ENQUIRY_TYPES.find((t) => t.value === value)?.label || "General Enquiry";

export const contactHref = (type) => `${ROUTES.contact}?type=${type}`;

export const NAV_LINKS = [
  { label: "About Us", to: ROUTES.about },
  {
    label: "Services",
    to: ROUTES.solutions,
    children: [
      { label: "All Services", to: ROUTES.solutions, desc: "Planning, setup, software and support" },
      { label: "Charger Installation", to: ROUTES.epc, desc: "We install chargers at your site" },
      { label: "Fleet & Office Charging", to: ROUTES.fleet, desc: "For company vehicles and staff parking" },
    ],
  },
  { label: "Franchise", to: ROUTES.franchise },
  { label: "Partner With Us", to: ROUTES.partner },
  { label: "Projects", to: ROUTES.projects },
  { label: "EV Drivers", to: ROUTES.drivers },
  { label: "Resources", to: ROUTES.resources },
  { label: "FAQs", to: ROUTES.faq },
  { label: "Contact", to: ROUTES.contact },
];

export const FOOTER_LINKS = [
  { label: "Home", to: ROUTES.home },
  { label: "About Us", to: ROUTES.about },
  { label: "Our Services", to: ROUTES.solutions },
  { label: "Franchise", to: ROUTES.franchise },
  { label: "Partner With Us", to: ROUTES.partner },
  { label: "Charger Installation", to: ROUTES.epc },
  { label: "Fleet & Office Charging", to: ROUTES.fleet },
  { label: "Projects", to: ROUTES.projects },
  { label: "For EV Drivers", to: ROUTES.drivers },
  { label: "Resources", to: ROUTES.resources },
  { label: "FAQs", to: ROUTES.faq },
  { label: "Contact Us", to: ROUTES.contact },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", to: `${ROUTES.legal}#privacy` },
  { label: "Terms & Conditions", to: `${ROUTES.legal}#terms` },
  { label: "Cookie Policy", to: `${ROUTES.legal}#cookies` },
  { label: "Franchise Disclaimer", to: `${ROUTES.legal}#franchise-disclaimer` },
  { label: "Website Disclaimer", to: `${ROUTES.legal}#website-disclaimer` },
];
