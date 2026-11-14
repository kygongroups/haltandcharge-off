import React, { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, MessageCircle, Phone, Loader2, LocateFixed, ClipboardCheck } from "lucide-react";
import { ENQUIRY_TYPES, ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { submitEnquiry, leadsEnabled, enquiryToWhatsappText } from "@/lib/leads";
import { trackEvent } from "@/lib/analytics";
import { getLenis, NAV_OFFSET } from "@/hooks/useLenis";
import { SITE_TYPES, PLOT_SIZES, POWER_LEVELS, assessSite, fitSummary } from "@/lib/siteFit";
import FitChecks from "@/components/site/FitChecks";

const TIMELINES = ["Immediately", "Within 3 months", "3 – 6 months", "6 – 12 months", "Just exploring"];

// Site feasibility fields for landowners and franchise partners. They feed the instant quick check below the fields.
const SITE_FIELDS = [
  { name: "site_type", label: "Type of place", options: SITE_TYPES },
  {
    name: "plot_size",
    label: "Plot or parking area size",
    options: PLOT_SIZES,
    hint: "A rough idea is fine. 1 cent ≈ 436 sq ft and 1 ground ≈ 2,400 sq ft.",
  },
  {
    name: "power_supply",
    label: "Electricity supply at the site (kVA)",
    options: POWER_LEVELS,
    hint: "Shown on your electricity bill as “sanctioned load” or “contract demand”.",
  },
  { name: "site_location", label: "Site location", location: true },
];

// Options are strings or { value, label }; the label is what gets submitted.
const DETAIL_FIELDS = {
  franchise: [
    { name: "investment_budget", label: "Investment budget", required: true, options: ["Up to ₹25 lakh", "₹25 – 50 lakh", "Above ₹50 lakh", "Prefer to discuss"] },
    { name: "site_availability", label: "Do you have a site?", required: true, options: ["Yes, I own a suitable site", "Yes, I have a leased site", "No, I'm looking for a site", "Not decided yet"] },
    ...SITE_FIELDS,
  ],
  property: [
    { ...SITE_FIELDS[0], required: true },
    { name: "ownership_status", label: "Do you own or lease it?", required: true, options: ["I own it", "I lease it", "Other"] },
    ...SITE_FIELDS.slice(1),
  ],
  epc: [
    { name: "charger_capacity", label: "Chargers you have in mind (if known)", placeholder: "e.g. 1 × 120 kW DC, 4 × 7.4 kW AC" },
    { name: "available_power", label: "Available power or sanctioned load (if known)", placeholder: "e.g. 150 kVA sanctioned" },
  ],
  fleet: [
    { name: "fleet_size", label: "How many vehicles?", placeholder: "Number of vehicles" },
    { name: "vehicle_types", label: "Vehicle types", placeholder: "e.g. e-cars, e-autos, e-buses" },
  ],
  driver: [
    { name: "vehicle", label: "Your EV (make and model)", placeholder: "e.g. Tata Nexon EV, MG ZS EV, Ather 450X" },
    { name: "wanted_location", label: "Where do you need a charger?", placeholder: "e.g. on NH 44 near Krishnagiri, or near my office" },
  ],
};

const DETAIL_HEADINGS = {
  franchise: "About you and your site",
  property: "About your site",
  epc: "About your project",
  fleet: "About your fleet",
  driver: "About your charging needs",
};

const DETAIL_LABELS = {
  ...Object.fromEntries(Object.values(DETAIL_FIELDS).flat().map((f) => [f.name, f.label.replace(/ \(if known\)$/, "")])),
  quick_check: "Quick site check",
};

const NEXT_STEP = {
  franchise: "We share the franchise information pack and talk through your budget and site.",
  property: "We review your site details and, if it looks suitable, arrange a site visit.",
  epc: "We review your site and project and discuss the next steps towards a proposal.",
  fleet: "We review your fleet and how you operate, then suggest a suitable assessment.",
  driver: "We add your location to our list and message you when a station opens nearby.",
};

const options = (f) => f.options.map((o) => (typeof o === "string" ? { value: o, label: o } : o));

const emptyForm = (type, details = {}) => ({
  full_name: "",
  mobile: "",
  email: "",
  enquiry_type: type,
  city: "",
  timeline: "",
  requirements: "",
  details,
  consent: false,
});

export default function EnquiryForm({
  defaultType = "general",
  initialDetails,
  title = "Enquiry form",
  submitLabel = "Submit Your Enquiry",
  testid = "enquiry-form",
}) {
  const [form, setForm] = useState(() => emptyForm(defaultType, initialDetails));
  const [status, setStatus] = useState("idle");
  const [sent, setSent] = useState(null);
  const cardRef = useRef(null);
  const uid = useId();
  const id = (name) => `${uid}-${name}`;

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
  const setDetailValue = (k, v) => setForm((f) => ({ ...f, details: { ...f.details, [k]: v } }));

  const type = form.enquiry_type;
  const fields = DETAIL_FIELDS[type] || [];
  const isDriver = type === "driver";
  const d = form.details;
  const fit = fields.some((f) => f.name === "site_type")
    ? assessSite({ site: d.site_type, plot: d.plot_size, power: d.power_supply, location: d.site_location || "" })
    : null;

  const onSubmit = async (e) => {
    e.preventDefault();
    const details = {};
    fields.forEach((f) => {
      const v = (d[f.name] || "").trim();
      if (!v) return;
      details[f.name] = f.options ? options(f).find((o) => o.value === v)?.label || v : v;
    });
    if (fit) details.quick_check = fitSummary(fit);
    const enquiry = {
      full_name: form.full_name.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim() || null,
      enquiry_type: type,
      city: form.city.trim(),
      timeline: isDriver ? "" : form.timeline,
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
    <div ref={cardRef} className="card p-6 md:p-10">
      <AnimatePresence mode="wait">
        {status === "sent" && (
          <motion.div key="sent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} data-testid={`${testid}-success`}>
            <span className="w-14 h-14 rounded-full bg-brand-light flex items-center justify-center mb-6">
              <Check className="w-7 h-7 text-brand" strokeWidth={2.5} />
            </span>
            <h3 className="text-2xl md:text-3xl font-normal text-fg mb-3">Thank you. We've received your enquiry.</h3>
            <p className="text-lg text-fg-muted mb-6">Here's what happens next:</p>
            <ol className="space-y-4 mb-8">
              {[
                "Our team reads your enquiry.",
                "We call you on the mobile number you shared.",
                NEXT_STEP[sent?.enquiry_type] || "We talk through the next steps with you.",
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-4 text-base text-fg">
                  <span className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full bg-brand text-on-brand font-medium text-sm">{i + 1}</span>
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
                Send another enquiry
              </button>
            </div>
          </motion.div>
        )}

        {status === "fallback" && (
          <motion.div key="fallback" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} data-testid={`${testid}-fallback`}>
            <h3 className="text-2xl md:text-3xl font-normal text-fg mb-3">Send your enquiry to us on WhatsApp</h3>
            <p className="text-lg text-fg-muted mb-8 max-w-lg leading-relaxed">
              We couldn't send your enquiry online just now. Your details are ready in a WhatsApp message, so you can send them
              to our team in one tap. Or call us directly.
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
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-base font-medium text-fg-muted hover:text-brand underline">
              Back to the form
            </button>
          </motion.div>
        )}

        {(status === "idle" || status === "submitting") && (
          <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={onSubmit} data-testid={testid}>
            <h3 className="text-2xl font-normal text-fg">{title}</h3>
            <p className="mt-2 text-base text-fg-muted">
              Takes about two minutes. Fields marked <span className="text-red-700 dark:text-red-400 font-medium">*</span> are required.
            </p>

            <Group heading="Your details">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field id={id("name")} label="Full name" required>
                  <input id={id("name")} required value={form.full_name} onChange={set("full_name")} type="text" autoComplete="name" placeholder="Your name" className="form-input" data-testid="input-name" />
                </Field>
                <Field id={id("mobile")} label="Mobile number" required hint="We'll call or WhatsApp you on this number.">
                  <input
                    id={id("mobile")}
                    required
                    value={form.mobile}
                    onChange={set("mobile")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    pattern="\+?[0-9 ]{10,15}"
                    title="Enter a 10-digit mobile number, e.g. 98765 43210"
                    placeholder="98765 43210"
                    className="form-input"
                    data-testid="input-phone"
                  />
                </Field>
                <Field id={id("email")} label="Email" optional>
                  <input id={id("email")} value={form.email} onChange={set("email")} type="email" autoComplete="email" placeholder="you@example.com" className="form-input" data-testid="input-email" />
                </Field>
                <Field id={id("city")} label={isDriver ? "Your city or district" : "City or district"} required>
                  <input id={id("city")} required value={form.city} onChange={set("city")} type="text" autoComplete="address-level2" placeholder="e.g. Coimbatore" className="form-input" data-testid="input-city" />
                </Field>
              </div>
            </Group>

            <Group heading="What can we help with?">
              <div className={`grid gap-5 ${isDriver ? "" : "sm:grid-cols-2"}`}>
                <Field id={id("type")} label="I'm interested in" required>
                  <select id={id("type")} required value={type} onChange={set("enquiry_type")} className="form-input" data-testid="input-enquiry-type">
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </Field>
                {!isDriver && (
                  <Field id={id("timeline")} label={type === "franchise" ? "When do you plan to invest?" : "When do you plan to start?"} optional>
                    <select id={id("timeline")} value={form.timeline} onChange={set("timeline")} className="form-input" data-testid="input-timeline">
                      <option value="">Choose one</option>
                      {TIMELINES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                )}
              </div>
            </Group>

            {fields.length > 0 && (
              <Group heading={DETAIL_HEADINGS[type]}>
                <div className="grid sm:grid-cols-2 gap-5" data-testid="detail-fields">
                  {fields.map((f) => (
                    <div key={`${type}-${f.name}`} className={f.location ? "sm:col-span-2" : ""}>
                      {f.location ? (
                        <LocationField id={id(f.name)} label={f.label} value={d[f.name] || ""} onChange={(v) => setDetailValue(f.name, v)} />
                      ) : (
                        <Field id={id(f.name)} label={f.label} required={f.required} optional={!f.required} hint={f.hint}>
                          {f.options ? (
                            <select id={id(f.name)} required={f.required} value={d[f.name] || ""} onChange={(e) => setDetailValue(f.name, e.target.value)} className="form-input" data-testid={`input-${f.name}`}>
                              <option value="">Choose one</option>
                              {options(f).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                            </select>
                          ) : (
                            <input id={id(f.name)} value={d[f.name] || ""} onChange={(e) => setDetailValue(f.name, e.target.value)} type="text" placeholder={f.placeholder} className="form-input" data-testid={`input-${f.name}`} />
                          )}
                        </Field>
                      )}
                    </div>
                  ))}
                </div>

                {fit && (
                  <div className="mt-6 rounded-xl border border-brand-soft bg-brand-light/60 p-5 md:p-6" aria-live="polite" data-testid="form-quick-check">
                    <p className="flex items-center gap-2 text-lg font-normal text-fg">
                      <ClipboardCheck className="w-5 h-5 text-brand" /> Quick site check: {fit.headline.toLowerCase()}
                    </p>
                    <p className="mt-1 mb-5 text-[15px] text-fg-muted">
                      A first impression from your answers, sent to our team with your enquiry. We confirm everything on a site visit.
                    </p>
                    <FitChecks checks={fit.checks} />
                  </div>
                )}
              </Group>
            )}

            <Group heading="Anything else?">
              <Field id={id("message")} label="Tell us a bit more" required={!fields.length} optional={fields.length > 0}>
                <textarea
                  id={id("message")}
                  required={!fields.length}
                  rows="4"
                  value={form.requirements}
                  onChange={set("requirements")}
                  placeholder={
                    type === "fleet"
                      ? "e.g. vehicle timings, where they park, when they could charge"
                      : isDriver
                        ? "e.g. the routes you travel often"
                        : "e.g. your plans, questions or anything about the site"
                  }
                  className="form-input resize-y"
                  data-testid="input-message"
                />
              </Field>
            </Group>

            <label className="mt-8 flex items-start gap-3 cursor-pointer" data-testid="consent">
              <input
                required
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-0.5 w-5 h-5 flex-shrink-0 accent-brand"
                data-testid="input-consent"
              />
              <span className="text-[15px] text-fg-muted leading-relaxed">
                I agree that Halt & Charge may contact me by phone, WhatsApp or email about this enquiry. Read our{" "}
                <Link to={`${ROUTES.legal}#privacy`} className="text-brand font-medium underline">Privacy Policy</Link>.
              </span>
            </label>

            <button type="submit" disabled={status === "submitting"} data-testid={`${testid}-submit`} className="btn-primary mt-7 w-full sm:w-auto sm:min-w-[260px] text-lg disabled:opacity-60">
              {status === "submitting" ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              {status === "submitting" ? "Sending…" : submitLabel}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Group({ heading, children }) {
  return (
    <fieldset className="mt-8 pt-7 border-t border-line">
      <legend className="sr-only">{heading}</legend>
      <p className="text-lg font-normal text-fg mb-5" aria-hidden>{heading}</p>
      {children}
    </fieldset>
  );
}

function Field({ id, label, required, optional, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {required && <span className="text-red-700 dark:text-red-400" aria-hidden> *</span>}
        {optional && <span className="font-normal text-fg-subtle"> (optional)</span>}
      </label>
      {children}
      {hint && <span className="form-hint">{hint}</span>}
    </div>
  );
}

// Map link or address, with a one-tap option to share the device's current location.
function LocationField({ id, label, value, onChange }) {
  const [state, setState] = useState("idle");

  const locate = () => {
    if (!navigator.geolocation) {
      setState("error");
      return;
    }
    setState("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        onChange(`https://www.google.com/maps?q=${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`);
        setState("done");
        trackEvent("site_location_shared", { page: window.location.pathname });
      },
      () => setState("error"),
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };

  const hint = {
    error: "We couldn't get your location. Please paste a Google Maps link or type the address instead.",
    done: "Location added. You can edit it if it isn't quite right.",
  }[state] || "Standing on the site? Tap “Use my location”. Or open Google Maps, press and hold on your plot, tap Share and paste the link here.";

  return (
    <Field id={id} label={label} optional hint={hint}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          type="text"
          placeholder="Google Maps link or full address"
          className="form-input flex-1"
          data-testid="input-site_location"
        />
        <button type="button" onClick={locate} disabled={state === "locating"} className="btn-secondary whitespace-nowrap disabled:opacity-60" data-testid="use-my-location">
          {state === "locating" ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
          {state === "locating" ? "Finding you…" : "Use my location"}
        </button>
      </div>
    </Field>
  );
}
