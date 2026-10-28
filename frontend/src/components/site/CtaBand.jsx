import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export default function CtaBand({ overline = "Next step", title, highlight, text, primary, secondary, testid = "cta-band" }) {
  return (
    <section data-testid={testid} className="relative py-24 md:py-32 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-30" />
      <div className="absolute -top-40 -right-40 w-[60vw] h-[60vw] bg-neon/10 blur-[140px] rounded-full" />
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal className="metallic-border bg-ink-900/80 backdrop-blur-xl p-8 md:p-14 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="overline mb-5">{overline}</p>
            <h2 className="font-display text-[34px] md:text-5xl font-extrabold leading-[1.02] tracking-tight">
              <span className="text-gradient-metal">{title}</span>
              {highlight && (
                <>
                  {" "}
                  <span className="text-gradient-neon">{highlight}</span>
                </>
              )}
            </h2>
            {text && <p className="mt-6 text-white/65 max-w-2xl leading-relaxed">{text}</p>}
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            {primary && (
              <Link to={primary.to} className="btn-primary w-full" data-testid={`${testid}-primary`}>
                {primary.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            {secondary && (
              <Link to={secondary.to} className="btn-secondary w-full" data-testid={`${testid}-secondary`}>
                {secondary.label}
              </Link>
            )}
            <a
              href={PHONE_TEL}
              onClick={() => trackEvent("click_to_call", { location: testid })}
              className="mt-2 inline-flex items-center justify-center gap-2 text-sm text-white/60 hover:text-neon transition"
            >
              <Phone className="w-4 h-4 text-neon" /> Or call {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
