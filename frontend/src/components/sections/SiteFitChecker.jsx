import React, { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowLeft, MessageCircle, Route, Fuel, ShoppingBag, Store, Hotel, Building2, Factory, CircleHelp, Timer, GraduationCap, Lock, Phone, RotateCcw } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import FitChecks from "@/components/site/FitChecks";
import { ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { SITE_TYPES, PLOT_SIZES, POWER_LEVELS, assessSite, optionLabel } from "@/lib/siteFit";

const SITE_ICONS = { highway: Route, fuel: Fuel, mall: ShoppingBag, retail: Store, hotel: Hotel, city: Building2, depot: Factory, other: CircleHelp };

const QUESTIONS = [
  { key: "site", short: "Place", title: "What kind of place is it?", options: SITE_TYPES, columns: "sm:grid-cols-2" },
  { key: "plot", short: "Space", title: "How much space is there?", hint: "Plot or parking area. A rough idea is fine.", options: PLOT_SIZES, columns: "sm:grid-cols-2" },
  {
    key: "power",
    short: "Electricity",
    title: "How much electricity is available?",
    hint: "Look for “sanctioned load” or “contract demand” on your electricity bill. Choose “Not sure” if you don't know.",
    options: POWER_LEVELS,
    columns: "",
  },
];

const PROMISES = [
  { icon: Timer, text: "Three questions, under a minute" },
  { icon: GraduationCap, text: "No technical knowledge needed" },
  { icon: Lock, text: "No contact details needed to see your result" },
];

function Option({ q, option, selected, onPick }) {
  const Icon = q.key === "site" ? SITE_ICONS[option.value] : null;
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onPick(option.value)}
      data-testid={`fit-${q.key}-${option.value}`}
      className={`group w-full h-full flex items-center gap-3 rounded-xl border-[1.5px] px-4 py-3.5 text-left text-base text-fg transition ${
        selected ? "border-brand bg-brand-light" : "border-line bg-surface hover:border-fg-subtle hover:bg-page"
      }`}
    >
      {Icon && <Icon className={`w-5 h-5 flex-shrink-0 ${selected ? "text-brand" : "text-fg-muted group-hover:text-fg"}`} />}
      <span className="flex-1">
        {option.label}
        {option.hint && <span className="block text-sm text-fg-subtle">{option.hint}</span>}
      </span>
      <span
        aria-hidden="true"
        className={`w-5 h-5 rounded-full border-[1.5px] flex-shrink-0 flex items-center justify-center transition ${selected ? "border-brand bg-brand" : "border-line-hover bg-surface"}`}
      >
        {selected && <span className="w-2 h-2 rounded-full bg-on-brand" />}
      </span>
    </button>
  );
}

export default function SiteFitChecker() {
  const [answers, setAnswers] = useState({ site: "", plot: "", power: "" });
  const [step, setStep] = useState(0); // 0-2 questions, 3 result
  const interacted = useRef(false);
  const fit = assessSite(answers);
  const done = step === QUESTIONS.length;
  const q = QUESTIONS[step];

  // Move focus to each new question or the result as it mounts (after the exit animation), so keyboard and
  // screen-reader users follow along. Skipped on first load so the page doesn't jump.
  const focusOnMount = useCallback((el) => {
    if (el && interacted.current) el.focus({ preventScroll: true });
  }, []);

  const goTo = (n) => {
    interacted.current = true;
    setStep(n);
  };

  const pick = (value) => {
    setAnswers((a) => ({ ...a, [q.key]: value }));
    trackEvent("site_check_answer", { question: q.key, answer: value });
    setTimeout(() => goTo(step + 1), 220);
  };

  const restart = () => {
    setAnswers({ site: "", plot: "", power: "" });
    goTo(0);
  };

  const params = new URLSearchParams({ type: fit?.enquiryType || "property" });
  Object.entries(answers).forEach(([k, v]) => v && params.set(k, v));
  const enquireHref = `${ROUTES.contact}?${params}#enquiry`;

  const whatsappText = fit
    ? [
        "Hi Halt & Charge, I used the site check on your website.",
        `Place: ${optionLabel(SITE_TYPES, answers.site)}`,
        answers.plot && `Space: ${optionLabel(PLOT_SIZES, answers.plot)}`,
        answers.power && `Electricity: ${optionLabel(POWER_LEVELS, answers.power)}`,
      ]
        .filter(Boolean)
        .join("\n")
    : "";

  return (
    <section id="site-check" data-testid="section-site-check" className="scroll-mt-20 py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <SectionHeader
            overline="Free site check"
            title="Is my place suitable for"
            highlight="EV charging?"
            intro="Answer three quick questions to get a first impression and a suggested set-up for your place."
          />
          <ul className="mt-8 space-y-3">
            {PROMISES.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-base text-fg">
                <span className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center flex-shrink-0">
                  <p.icon className="w-[18px] h-[18px]" />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
          <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "site_check" })} className="mt-8 inline-flex items-center gap-2 text-base text-fg-muted hover:text-fg">
            <Phone className="w-4 h-4" /> Prefer to talk? Call {PHONE_DISPLAY}
          </a>
        </div>

        <div className="lg:col-span-7 card overflow-hidden shadow-[0_24px_60px_-30px_rgba(0,0,0,0.2)]" data-testid="site-check-card">
          {/* Progress */}
          <div className="px-6 md:px-8 pt-6 md:pt-7">
            <div className="flex items-center justify-between gap-4">
              {done ? (
                <p className="text-[15px] text-fg-subtle">Your quick check</p>
              ) : (
                <p className="text-[15px] text-fg-subtle" aria-live="polite">
                  Question {step + 1} of {QUESTIONS.length}
                </p>
              )}
              {step > 0 && (
                <button type="button" onClick={() => goTo(step - 1)} className="inline-flex items-center gap-1.5 text-[15px] text-fg-muted hover:text-fg" data-testid="fit-back">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              )}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden="true">
              {QUESTIONS.map((item, i) => (
                <span key={item.key} className="h-1.5 rounded-full bg-line overflow-hidden">
                  <motion.span className="block h-full bg-brand" initial={false} animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.35 }} />
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 md:p-8 min-h-[440px]">
            <AnimatePresence mode="wait" initial={false}>
              {!done ? (
                <motion.div
                  key={q.key}
                  role="group"
                  aria-labelledby="fit-question"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <h3 id="fit-question" ref={focusOnMount} tabIndex={-1} className="text-2xl font-normal tracking-tight text-fg outline-none">
                    {q.title}
                  </h3>
                  {q.hint && <p className="mt-2 text-[15px] text-fg-subtle leading-relaxed">{q.hint}</p>}
                  <div className={`mt-6 grid gap-2.5 ${q.columns}`}>
                    {q.options.map((o) => (
                      <Option key={o.value} q={q} option={o} selected={answers[q.key] === o.value} onPick={pick} />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  data-testid="fit-result"
                  aria-live="polite"
                >
                  <h3 ref={focusOnMount} tabIndex={-1} className="text-2xl md:text-[28px] font-normal tracking-tight text-fg outline-none">
                    {fit.headline}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {QUESTIONS.map((item, i) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => goTo(i)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-page px-3 py-1 text-sm text-fg-muted hover:border-fg-subtle hover:text-fg"
                        aria-label={`Change answer: ${item.title}`}
                      >
                        <span className="text-fg-subtle">{item.short}:</span> {optionLabel(item.options, answers[item.key])}
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 rounded-xl bg-brand-light border border-brand-soft p-4 md:p-5">
                    <p className="text-sm font-medium text-brand-dark">Suggested set-up</p>
                    <p className="mt-1 text-lg text-fg">{fit.setup.title}</p>
                    <p className="mt-1 text-[15px] text-fg-muted leading-relaxed">{fit.setup.desc}</p>
                  </div>

                  <div className="mt-6">
                    <FitChecks checks={fit.checks} />
                  </div>

                  <p className="mt-6 text-sm text-fg-subtle leading-relaxed">
                    This is a first impression, not a guarantee. We confirm everything with a site visit before any proposal.
                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <Link to={enquireHref} onClick={() => trackEvent("site_check_enquire", { site: answers.site })} className="btn-primary btn-lg" data-testid="fit-enquire">
                      Send this to our team <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={whatsappLink(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("whatsapp_click", { location: "site_check" })}
                      className="btn-secondary btn-lg"
                    >
                      <MessageCircle className="w-4 h-4" /> Discuss on WhatsApp
                    </a>
                  </div>
                  <button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-1.5 text-[15px] text-fg-muted hover:text-fg" data-testid="fit-restart">
                    <RotateCcw className="w-4 h-4" /> Start again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
