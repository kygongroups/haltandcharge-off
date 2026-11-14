import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

// Closes the homepage by repeating the hero promise.
export default function FinalCta() {
  return (
    <section data-testid="home-final-cta" className="max-w-[1280px] mx-auto px-5 md:px-10 pb-20 md:pb-28">
      <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-surface px-6 py-16 md:px-12 md:py-24 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(55% 70% at 50% 100%, rgb(var(--brand) / 0.10) 0%, rgb(var(--brand) / 0) 70%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgb(var(--line)) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(60% 60% at 50% 50%, #000 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(60% 60% at 50% 50%, #000 0%, transparent 100%)",
          }}
        />
        <div className="relative">
          <p className="eyebrow">Let's talk</p>
          <h2 className="mt-6 mx-auto max-w-[860px] text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.06] tracking-[-0.02em] text-fg">
            Turn your land or property into an <span className="block text-brand">EV charging station.</span>
          </h2>
          <p className="mt-6 mx-auto max-w-[600px] text-lg md:text-xl text-fg-muted leading-relaxed">
            Tell us about your site. We'll take a look and explain your options clearly, including what it costs and what we'd
            need to check.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
            <a href="#site-check" className="btn-primary btn-lg" data-testid="home-final-cta-primary">
              Check if my site is suitable <ArrowRight className="w-4 h-4" />
            </a>
            <Link to={ROUTES.contact} className="btn-secondary btn-lg" data-testid="home-final-cta-secondary">
              Get a Consultation
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] text-fg-muted">
            <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "home_final_cta" })} className="inline-flex items-center gap-2 hover:text-fg">
              <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "home_final_cta" })}
              className="inline-flex items-center gap-2 hover:text-fg"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
