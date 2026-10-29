import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

export default function CtaBand({ overline = "Next step", title, highlight, text, primary, secondary, testid = "cta-band" }) {
  return (
    <section data-testid={testid} className="py-16 md:py-24 border-t border-line">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <Reveal className="card p-8 md:p-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4">{overline}</p>
            <h2 className="text-3xl md:text-4xl font-normal leading-tight tracking-tight text-fg">
              {title}
              {highlight && <span className="block text-brand">{highlight}</span>}
            </h2>
            {text && <p className="mt-5 text-lg text-fg-muted max-w-2xl leading-relaxed">{text}</p>}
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
              className="mt-1 inline-flex items-center justify-center gap-2 text-[15px] text-fg-muted hover:text-fg"
            >
              <Phone className="w-4 h-4" /> Or call {PHONE_DISPLAY}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
