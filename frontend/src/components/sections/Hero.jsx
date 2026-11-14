import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, LandPlot, Car } from "lucide-react";
import { ROUTES } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import chargerImg from "@/assets/halt-charge-transparent.webp";

// The two audiences who land on the homepage. Everything below the hero speaks to partners;
// drivers are sent on to the EV Drivers page.
const PATHS = {
  partner: {
    tab: "Landowners & franchise partners",
    icon: LandPlot,
    overline: "EV charging stations across South India",
    title: "Turn your land or property into an",
    highlight: "EV charging station.",
    text: "We help landowners, business owners and investors set up EV charging stations. We check your site, arrange the electricity connection, install the charger and support you after it opens.",
    primary: { label: "Check if my site is suitable", to: "#site-check" },
    secondary: { label: "See the franchise package", to: ROUTES.franchise },
  },
  driver: {
    tab: "EV drivers",
    icon: Car,
    overline: "For EV drivers",
    title: "Fast, dependable EV charging,",
    highlight: "coming soon near you.",
    text: "Our first Halt & Charge stations are being built on Chennai's ECR, the Tirunelveli bypass and in Kodaikanal. Tell us where you need a charger and we'll let you know when a station opens.",
    primary: { label: "Get notified", to: `${ROUTES.drivers}#notify` },
    secondary: { label: "Charging guide for drivers", to: ROUTES.drivers },
  },
};

function Cta({ cta, primary }) {
  const cls = `${primary ? "btn-primary" : "btn-secondary"} btn-lg`;
  const testid = primary ? "hero-primary-btn" : "hero-secondary-btn";
  const content = (
    <>
      {cta.label}
      {primary && <ArrowRight className="w-4 h-4" />}
    </>
  );
  return cta.to.startsWith("#") ? (
    <a href={cta.to} className={cls} data-testid={testid}>{content}</a>
  ) : (
    <Link to={cta.to} className={cls} data-testid={testid}>{content}</Link>
  );
}

export default function Hero() {
  const [path, setPath] = useState("partner");
  const p = PATHS[path];

  const choose = (key) => {
    setPath(key);
    trackEvent("hero_path_select", { path: key });
  };

  return (
    <section id="hero" data-testid="section-hero" className="relative w-full overflow-hidden pt-20 pb-12 lg:pb-14">
      {/* Soft light behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-[70%] h-[720px]"
        style={{ background: "radial-gradient(60% 60% at 20% 20%, rgb(var(--brand) / 0.07) 0%, rgb(var(--brand) / 0) 70%)" }}
      />

      {/* Text on the left, the charger on the right */}
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 lg:grid lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:gap-10 lg:h-[clamp(560px,calc(100svh_-_140px),760px)]">
        <div className="flex flex-col justify-center pt-10 md:pt-14 lg:py-6">
          {/* Audience switch */}
          <div role="tablist" aria-label="Who is this for?" className="self-start inline-flex flex-col sm:flex-row gap-1 p-1 rounded-xl border border-line bg-surface shadow-sm" data-testid="hero-path-toggle">
            {Object.entries(PATHS).map(([key, item]) => {
              const active = key === path;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="hero-panel"
                  onClick={() => choose(key)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[15px] transition-colors ${
                    active ? "text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                  data-testid={`hero-path-${key}`}
                >
                  {active && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-lg bg-soft border border-line" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                  <item.icon className="relative w-4 h-4" />
                  <span className="relative">For {item.tab}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={path}
              id="hero-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-8 lg:mt-10"
            >
              <p className="eyebrow">{p.overline}</p>
              <h1 className="mt-5 text-[40px] sm:text-[52px] xl:text-[62px] font-normal leading-[1.06] tracking-[-0.025em] text-fg text-balance">
                {p.title} <span className="block text-brand">{p.highlight}</span>
              </h1>
              <p className="mt-6 max-w-[560px] text-lg md:text-xl text-fg-muted leading-relaxed">{p.text}</p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <Cta cta={p.primary} primary />
                <Cta cta={p.secondary} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative flex items-center justify-center h-[440px] sm:h-[540px] lg:h-auto py-6"
          data-testid="hero-charger"
        >
          {/* Glow and "charging" rings behind the charger */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-[700px] aspect-square rounded-full"
            style={{ background: "radial-gradient(closest-side, rgb(var(--brand) / 0.16), rgb(var(--brand) / 0.05) 60%, rgb(var(--brand) / 0) 100%)" }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
            {[0, 1.2, 2.4].map((delay) => (
              <span
                key={delay}
                className="[grid-area:1/1] w-[300px] sm:w-[480px] lg:w-[520px] aspect-square rounded-full border border-brand/25 animate-charge-ring"
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </div>

          <div className="relative h-full max-h-[700px] aspect-[2/3]">
            <div aria-hidden="true" className="absolute left-[16%] right-[16%] bottom-[3%] h-[5%] rounded-[50%] bg-black/30 blur-xl" />
            <img
              src={chargerImg}
              alt="Halt & Charge 120 kW DC fast charger with two charging cables"
              width={640}
              height={960}
              fetchPriority="high"
              className="relative w-full h-full object-contain"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
