import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";
import { FaqCategoryBlock } from "@/components/site/FaqSection";
import { ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { FAQ_CATEGORIES } from "@/lib/faqs";
import { trackEvent } from "@/lib/analytics";

export default function HomeFaq() {
  return (
    <section id="faq" data-testid="section-home-faq" className="scroll-mt-20 py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-32">
          <SectionHeader overline="Questions" title="What people" highlight="usually ask." />
          <p className="mt-5 text-lg text-fg-muted leading-relaxed">
            Explore answers for Home AC EV Chargers (B2C) and DC Fast Chargers &amp; EV Infrastructure (B2B).
          </p>

          <nav aria-label="FAQ categories" className="mt-6 space-y-2 border-l-2 border-line pl-4">
            {FAQ_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#home-${cat.id}`}
                className="block py-1 text-base font-medium text-fg-muted hover:text-brand"
              >
                {cat.number}. {cat.title}
              </a>
            ))}
          </nav>

          <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
            <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "home_faq" })} className="btn-secondary">
              <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappLink("Hi Halt & Charge, I have a question about EV charging.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "home_faq" })}
              className="btn-secondary"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp us
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to={ROUTES.faq} className="inline-flex items-center gap-2 text-base font-medium text-brand hover:text-brand-dark">
              View dedicated FAQ page <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to={ROUTES.resources} className="inline-flex items-center gap-2 text-base font-medium text-fg-muted hover:text-brand">
              Guides &amp; resources <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <Reveal className="lg:col-span-8 space-y-14">
          {FAQ_CATEGORIES.map((cat) => (
            <FaqCategoryBlock
              key={cat.id}
              {...cat}
              id={`home-${cat.id}`}
              testid={`home-faq-${cat.id}`}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
