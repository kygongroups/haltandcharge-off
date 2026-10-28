import { enquiryLabel } from "@/lib/site";

const API = process.env.REACT_APP_BACKEND_URL;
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

export const leadsEnabled = Boolean(API);

export async function submitEnquiry(enquiry) {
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
