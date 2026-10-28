import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowRight, Check, MessageCircle, Phone, Loader2 } from "lucide-react";
import { ENQUIRY_TYPES, ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { submitEnquiry, leadsEnabled, enquiryToWhatsappText } from "@/lib/leads";
import { trackEvent } from "@/lib/analytics";
import { getLenis, NAV_OFFSET } from "@/hooks/useLenis";

const TIMELINES = ["Immediately", "Within 3 months", "3 – 6 months", "6 – 12 months", "Just exploring"];

const DETAIL_FIELDS = {
  franchise: [
    { name: "investment_budget", label: "Investment budget", required: true, options: ["Up to ₹25 lakh", "₹25 – 50 lakh", "Above ₹50 lakh", "Prefer to discuss"] },
    { name: "site_availability", label: "Site availability", required: true, options: ["I own a suitable site", "I have a leased site", "Looking for a site", "Not decided yet"] },
    { name: "property_type", label: "Preferred property type", options: ["Highway / roadside", "Commercial property", "Hotel / resort / restaurant", "Fuel station", "Other / not sure"] },
  ],
  property: [
    { name: "property_type", label: "Property type", required: true, options: ["Land / open plot", "Hotel / resort", "Restaurant / hospitality", "Fuel station", "Commercial building / parking", "Retail / mixed-use", "Real-estate development", "Other"] },
    { name: "available_space", label: "Available space", placeholder: "e.g. 3,000 sq.ft or 6 parking bays" },
    { name: "ownership_status", label: "Ownership or lease status", required: true, options: ["Owned", "Leased", "Other"] },
  ],
  epc: [
    { name: "charger_capacity", label: "Desired charger capacity (if known)", placeholder: "e.g. 1 × 120 kW DC, 4 × 7.4 kW AC" },
    { name: "available_power", label: "Available power / sanctioned load (if known)", placeholder: "e.g. 150 kVA sanctioned" },
  ],
  fleet: [
    { name: "fleet_size", label: "Fleet size", placeholder: "Number of vehicles" },
    { name: "vehicle_types", label: "Vehicle types", placeholder: "e.g. e-cars, e-three-wheelers, e-buses" },
  ],
};

const DETAIL_LABELS = Object.fromEntries(
  Object.values(DETAIL_FIELDS).flat().map((f) => [f.name, f.label.replace(/ \(if known\)$/, "")]),
);

const NEXT_STEP = {
  franchise: "We share the franchise information pack and discuss your investment expectations and site availability.",
  property: "We carry out an initial review of your property details and discuss the next steps.",
  epc: "We review your site and project scope and discuss the next steps towards a proposal.",
  fleet: "We review your fleet and operating details and discuss a suitable assessment.",
};

const emptyForm = (type) => ({
  full_name: "",
  mobile: "",
  email: "",
  enquiry_type: type,
  city: "",
  timeline: "",
  requirements: "",
  details: {},
  consent: false,
});

export default function EnquiryForm({ defaultType = "general", title = "Enquiry form", submitLabel = "Submit Your Enquiry", testid = "enquiry-form" }) {
  const [form, setForm] = useState(() => emptyForm(defaultType));
  const [status, setStatus] = useState("idle");
  const [sent, setSent] = useState(null);
  const cardRef = useRef(null);

  // The result panel is shorter than the form, so bring it into view instead of leaving the visitor below it.
  useEffect(() => {
    if (status !== "sent" && status !== "fallback") return;
    const el = cardRef.current;
    if (!el || el.getBoundingClientRect().top >= 0) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET });
    else el.scrollIntoView({ behavior: "smooth" });
  }, [status]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const setDetail = (k) => (e) => setForm({ ...form, details: { ...form.details, [k]: e.target.value } });

  const fields = DETAIL_FIELDS[form.enquiry_type] || [];
  const timelineLabel = form.enquiry_type === "franchise" ? "Expected investment timeline" : "Expected project timeline";

  const onSubmit = async (e) => {
    e.preventDefault();
    const details = {};
    fields.forEach((f) => {
      const v = (form.details[f.name] || "").trim();
      if (v) details[f.name] = v;
    });
    const enquiry = {
      full_name: form.full_name.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim() || null,
      enquiry_type: form.enquiry_type,
      city: form.city.trim(),
      timeline: form.timeline,
      requirements: form.requirements.trim(),
      details,
      consent: form.consent,
    };
    setSent(enquiry);

    if (!leadsEnabled) {
      setStatus("fallback");
      return;
    }
    setStatus("submitting");
    try {
      await submitEnquiry(enquiry);
      trackEvent("generate_lead", { enquiry_type: enquiry.enquiry_type, page: window.location.pathname });
      setStatus("sent");
    } catch {
      setStatus("fallback");
    }
  };

  const reset = () => {
    setForm(emptyForm(defaultType));
    setStatus("idle");
  };

  return (
    <div ref={cardRef} className="metallic-border bg-ink-900/80 backdrop-blur-xl p-7 md:p-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-px bg-neon" />
      <p className="meta-label mb-6">{title}</p>

      <AnimatePresence mode="wait">
        {status === "sent" && (
          <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-6" data-testid={`${testid}-success`}>
            <div className="w-14 h-14 rounded-full bg-neon/20 border border-neon flex items-center justify-center mb-6">
              <Check className="w-6 h-6 text-neon" />
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">Thank you, we've received your enquiry.</h3>
            <p className="text-white/65 mb-8">Here's what happens next:</p>
            <ol className="space-y-4 mb-10">
              {[
                "Our team reviews your enquiry and requirements.",
                "We contact you on the mobile number you shared to understand your objectives.",
                NEXT_STEP[sent?.enquiry_type] || "We discuss the next steps that fit your requirements.",
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-4 text-sm text-white/75">
                  <span className="w-7 h-7 flex-shrink-0 flex items-center justify-center bg-neon/10 border border-neon/30 font-mono text-[11px] text-neon">
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink("Hi Halt & Charge, I just submitted an enquiry on your website.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "enquiry_success" })}
                className="btn-secondary"
              >
                <MessageCircle className="w-4 h-4" /> Message us on WhatsApp
              </a>
              <button type="button" onClick={reset} className="btn-secondary">
                Submit another enquiry
              </button>
            </div>
          </motion.div>
        )}

        {status === "fallback" && (
          <motion.div key="fallback" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-6" data-testid={`${testid}-fallback`}>
            <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">Send your enquiry to our team on WhatsApp.</h3>
            <p className="text-white/65 mb-8 max-w-lg">
              We couldn't submit your enquiry online just now. Your details are ready in a WhatsApp message, so you can send
              them to our team in one tap. You can also call us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink(sent ? enquiryToWhatsappText(sent, DETAIL_LABELS) : "")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "enquiry_fallback", enquiry_type: sent?.enquiry_type })}
                className="btn-primary"
                data-testid={`${testid}-whatsapp`}
              >
                <MessageCircle className="w-4 h-4" /> Send on WhatsApp
              </a>
              <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "enquiry_fallback" })} className="btn-secondary">
                <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
              </a>
            </div>
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm text-white/50 hover:text-neon transition">
              ← Back to the form
            </button>
          </motion.div>
        )}

        {(status === "idle" || status === "submitting") && (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} className="space-y-6" data-testid={testid}>
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Full name *">
                <input required value={form.full_name} onChange={set("full_name")} type="text" autoComplete="name" placeholder="Your name" className="form-input" data-testid="input-name" />
              </Field>
              <Field label="Mobile number *">
                <input
                  required
                  value={form.mobile}
                  onChange={set("mobile")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  pattern="\+?[0-9 ]{10,15}"
                  title="Enter a valid mobile number, e.g. +91 98765 43210"
                  placeholder="+91 ..."
                  className="form-input"
                  data-testid="input-phone"
                />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Email address (optional)">
                <input value={form.email} onChange={set("email")} type="email" autoComplete="email" placeholder="you@example.com" className="form-input" data-testid="input-email" />
              </Field>
              <Field label="City or district *">
                <input required value={form.city} onChange={set("city")} type="text" autoComplete="address-level2" placeholder="Your city or district" className="form-input" data-testid="input-city" />
              </Field>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Enquiry type *">
                <select required value={form.enquiry_type} onChange={set("enquiry_type")} className="form-input" data-testid="input-enquiry-type">
                  {ENQUIRY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </Field>
              <Field label={timelineLabel}>
                <select value={form.timeline} onChange={set("timeline")} className="form-input" data-testid="input-timeline">
                  <option value="">Select a timeline</option>
                  {TIMELINES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
            </div>

            {fields.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-6" data-testid="detail-fields">
                {fields.map((f) => (
                  <Field key={`${form.enquiry_type}-${f.name}`} label={`${f.label}${f.required ? " *" : ""}`}>
                    {f.options ? (
                      <select required={f.required} value={form.details[f.name] || ""} onChange={setDetail(f.name)} className="form-input" data-testid={`input-${f.name}`}>
                        <option value="">Select</option>
                        {f.options.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input value={form.details[f.name] || ""} onChange={setDetail(f.name)} type="text" placeholder={f.placeholder} className="form-input" data-testid={`input-${f.name}`} />
                    )}
                  </Field>
                ))}
              </div>
            )}

            <Field label={`Brief description of your requirements${fields.length ? "" : " *"}`}>
              <textarea
                required={!fields.length}
                rows="3"
                value={form.requirements}
                onChange={set("requirements")}
                placeholder={form.enquiry_type === "fleet" ? "Operating pattern, parking arrangements, charging windows..." : "Tell us about your site, goals or questions..."}
                className="form-input resize-none"
                data-testid="input-message"
              />
            </Field>

            <label className="flex items-start gap-3 cursor-pointer" data-testid="consent">
              <input
                required
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1 w-4 h-4 flex-shrink-0 accent-[#00FF66]"
                data-testid="input-consent"
              />
              <span className="text-xs text-white/55 leading-relaxed">
                I agree that Halt & Charge may use the details I've submitted to contact me by phone, WhatsApp or email
                about this enquiry. Read our{" "}
                <Link to={`${ROUTES.legal}#privacy`} className="text-neon hover:underline">Privacy Policy</Link>.
              </span>
            </label>

            <button type="submit" disabled={status === "submitting"} data-testid={`${testid}-submit`} className="btn-primary w-full sm:w-auto disabled:opacity-60">
              {status === "submitting" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {status === "submitting" ? "Submitting…" : submitLabel}
              {status !== "submitting" && <ArrowRight className="w-4 h-4" />}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] text-white/45 uppercase block mb-2">{label}</span>
      {children}
    </label>
  );
}
