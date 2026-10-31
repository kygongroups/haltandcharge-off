import { enquiryLabel } from "./site";

const API = process.env.REACT_APP_BACKEND_URL;
const EMAILJS_SERVICE = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const emailjsEnabled = Boolean(EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_PUBLIC_KEY);
const ATTRIBUTION_KEY = "hc_attribution";
const ATTRIBUTION_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];

// Keeps the first landing page for the session, but lets a new campaign click override it.
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search);
    const campaign = {};
    ATTRIBUTION_PARAMS.forEach((k) => {
      const v = params.get(k);
      if (v) campaign[k] = v;
    });
    if (Object.keys(campaign).length || !sessionStorage.getItem(ATTRIBUTION_KEY)) {
      sessionStorage.setItem(
        ATTRIBUTION_KEY,
        JSON.stringify({ ...campaign, landing_page: window.location.pathname, referrer: document.referrer || "" }),
      );
    }
  } catch {
    // Storage can be unavailable (private mode); attribution is best-effort.
  }
}

function getAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY)) || {};
  } catch {
    return {};
  }
}

export const leadsEnabled = emailjsEnabled || Boolean(API);

// EmailJS templates use flat parameters; optional fields stay empty so their
// conditional sections are hidden. Only the public browser key is used here.
export function enquiryToEmailParams(enquiry) {
  return {
    ...enquiry.details,
    name: enquiry.full_name,
    mobile: enquiry.mobile,
    email: enquiry.email || "",
    city: enquiry.city,
    enquiry_type: enquiryLabel(enquiry.enquiry_type),
    timeline: enquiry.timeline || "",
    message: [enquiry.requirements, enquiry.details?.quick_check].filter(Boolean).join("\n\n"),
    consent: enquiry.consent ? "Yes" : "No",
    source_page: window.location.href,
    submitted_at: new Date().toISOString(),
    attribution: JSON.stringify(getAttribution()),
  };
}

export async function submitEnquiry(enquiry) {
  if (!enquiry.consent) throw new Error("Contact consent is required");
  if (emailjsEnabled) {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE,
        template_id: EMAILJS_TEMPLATE,
        user_id: EMAILJS_PUBLIC_KEY,
        template_params: enquiryToEmailParams(enquiry),
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`Enquiry email failed (${res.status})`);
    return { status: "sent" };
  }
  if (!API) throw new Error("Enquiry endpoint is not configured");
  const res = await fetch(`${API}/api/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...enquiry,
      source_page: window.location.pathname,
      attribution: getAttribution(),
    }),
  });
  if (!res.ok) throw new Error(`Enquiry submission failed (${res.status})`);
  return res.json();
}

export function enquiryToWhatsappText(enquiry, detailLabels = {}) {
  const lines = [
    `New enquiry: ${enquiryLabel(enquiry.enquiry_type)}`,
    `Name: ${enquiry.full_name}`,
    `Mobile: ${enquiry.mobile}`,
    enquiry.email && `Email: ${enquiry.email}`,
    `City / district: ${enquiry.city}`,
    enquiry.timeline && `Timeline: ${enquiry.timeline}`,
    ...Object.entries(enquiry.details || {}).map(([k, v]) => `${detailLabels[k] || k}: ${v}`),
    enquiry.requirements && `Requirements: ${enquiry.requirements}`,
  ];
  return lines.filter(Boolean).join("\n");
}
