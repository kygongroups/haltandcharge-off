import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageSquare } from "lucide-react";
import FAQ from "@/components/site/FAQ";
import SectionHeader from "@/components/site/SectionHeader";
import { ROUTES, contactHref } from "@/lib/site";

function ActionLink({ to, className, testid, children }) {
  if (to.startsWith("#")) {
    return (
      <a href={to} className={className} data-testid={testid}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className} data-testid={testid}>
      {children}
    </Link>
  );
}

export function FaqCategoryBlock({
  id,
  badge,
  title,
  description,
  items,
  ctaPrompt,
  enquireLabel = "Enquire Now",
  enquireTo,
  enquireType = "general",
  contactTo = ROUTES.contact,
  ctaBg = "bg-soft",
  testid = "faq-category",
}) {
  const resolvedEnquireTo = enquireTo || contactHref(enquireType);

  return (
    <div id={id} className="scroll-mt-24 space-y-5" data-testid={testid}>
      <div className="flex flex-col gap-2">
        {badge && (
          <span className="inline-flex items-center self-start rounded-full border border-brand-soft bg-brand-light px-3 py-1 text-xs font-medium uppercase tracking-wider text-brand-dark">
            {badge}
          </span>
        )}
        <h3 className="text-2xl md:text-3xl font-normal tracking-tight text-fg">{title}</h3>
        {description && <p className="text-base text-fg-muted leading-relaxed max-w-3xl">{description}</p>}
      </div>

      <FAQ items={items} testid={testid} />

      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-line ${ctaBg} px-5 py-4`}
        data-testid={`${testid}-cta`}
      >
        <p className="text-base text-fg">{ctaPrompt || "Have a specific question for your site or vehicle?"}</p>
        <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
          <ActionLink to={resolvedEnquireTo} className="btn-primary !py-2.5 !px-4 text-sm" testid={`${testid}-enquire`}>
            {enquireLabel} <ArrowRight className="w-4 h-4" />
          </ActionLink>
          <ActionLink to={contactTo} className="btn-secondary !py-2.5 !px-4 text-sm" testid={`${testid}-contact`}>
            <MessageSquare className="w-4 h-4" /> Contact Us
          </ActionLink>
        </div>
      </div>
    </div>
  );
}

export default function FaqSection({
  id = "faqs",
  testid = "faq-section",
  bgSoft = false,
  overline = "FAQs",
  title = "Frequently asked",
  highlight = "questions.",
  intro,
  categories,
  enquireToOverride,
}) {
  return (
    <section
      id={id}
      data-testid={testid}
      className={`scroll-mt-20 py-16 md:py-24 ${bgSoft ? "bg-soft" : ""}`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeader overline={overline} title={title} highlight={highlight} intro={intro} />
        <div className="mt-10 space-y-14">
          {categories.map((cat) => (
            <FaqCategoryBlock
              key={cat.id}
              {...cat}
              enquireTo={enquireToOverride || cat.enquireTo}
              ctaBg={bgSoft ? "bg-page" : "bg-soft"}
              testid={`${testid}-${cat.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
