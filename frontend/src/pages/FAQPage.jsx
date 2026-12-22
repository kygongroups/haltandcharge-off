import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import { FaqCategoryBlock } from "@/components/site/FaqSection";
import CtaBand from "@/components/site/CtaBand";
import { ALL_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";
import { ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink, contactHref } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

const FILTERS = [
  { id: "all", label: "All FAQs (18)" },
  { id: FAQ_CATEGORIES[0].id, label: "1. Home AC EV Chargers (B2C)" },
  { id: FAQ_CATEGORIES[1].id, label: "2. DC Fast Chargers & Infrastructure (B2B)" },
];

export default function FAQPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleCategories =
    activeFilter === "all"
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <>
      <Seo
        title="EV Charging FAQs (Home AC B2C & DC Fast Chargers B2B) | Halt & Charge"
        description="Frequently asked questions on Home AC EV chargers for homeowners and drivers (B2C) and DC fast chargers, franchise investment, EPC, EB connections, and OCPP software (B2B)."
        faqItems={ALL_FAQS}
      />

      <PageHero
        testid="faq-page-hero"
        overline="Frequently Asked Questions"
        title="Clear answers for"
        highlight="every EV charging question."
        intro={[
          "Browse dedicated FAQs across Home AC EV Chargers (B2C) and commercial DC Fast Chargers & EV Infrastructure (B2B).",
        ]}
        primary={{ label: "Enquire Now", to: ROUTES.contact, testid: "faq-hero-cta" }}
        secondary={{ label: "Browse all FAQs", to: "#faq-categories" }}
      />

      <section id="faq-categories" className="scroll-mt-20 py-16 md:py-24" data-testid="faq-page-content">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {/* Category switcher */}
          <div className="flex flex-wrap items-center gap-3 pb-8 border-b border-line" role="tablist" aria-label="FAQ categories">
            {FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f.id)}
                  data-testid={`faq-filter-${f.id}`}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition border ${
                    active
                      ? "bg-brand text-on-brand border-brand"
                      : "bg-surface text-fg-muted border-line hover:border-brand hover:text-fg"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid lg:grid-cols-12 gap-10 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="card p-6 space-y-4">
                <p className="text-base font-medium text-fg">Need direct advice?</p>
                <p className="text-sm text-fg-muted leading-relaxed">
                  Talk to our team about home AC installations, commercial DC fast chargers, EB connections, or the ₹25 lakh franchise.
                </p>
                <div className="flex flex-col gap-2.5">
                  <a href={PHONE_TEL} onClick={() => trackEvent("click_to_call", { location: "faq_page" })} className="btn-secondary w-full">
                    <Phone className="w-4 h-4" /> {PHONE_DISPLAY}
                  </a>
                  <a
                    href={whatsappLink("Hi Halt & Charge, I have a question about EV charging.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { location: "faq_page" })}
                    className="btn-secondary w-full"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp us
                  </a>
                </div>
              </div>

              <div className="card p-6">
                <p className="text-base font-medium text-fg mb-3">Explore product &amp; service pages</p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link to={ROUTES.drivers} className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark font-medium">
                      EV Drivers &amp; Home AC <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link to={ROUTES.franchise} className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark font-medium">
                      EV Charging Franchise <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link to={ROUTES.epc} className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark font-medium">
                      Charger Installation (EPC) <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link to={ROUTES.fleet} className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark font-medium">
                      Fleet &amp; Office Charging <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                  <li>
                    <Link to={ROUTES.partner} className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark font-medium">
                      Partner With Us <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-14">
              {visibleCategories.map((cat) => (
                <FaqCategoryBlock
                  key={cat.id}
                  {...cat}
                  testid={`faq-page-${cat.id}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        testid="faq-page-cta"
        overline="Still have questions?"
        title="Talk to our EV charging team."
        text="Whether you're installing a Home AC charger or planning a commercial DC fast-charging hub, we're ready to help."
        primary={{ label: "Contact Us", to: contactHref("general") }}
        secondary={{ label: "Explore Our Services", to: ROUTES.solutions }}
      />
    </>
  );
}
