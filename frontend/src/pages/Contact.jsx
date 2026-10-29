import React from "react";
import { useSearchParams } from "react-router-dom";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import EnquiryForm from "@/components/site/EnquiryForm";
import ContactDetails from "@/components/site/ContactDetails";
import Reveal from "@/components/site/Reveal";
import { ENQUIRY_TYPES } from "@/lib/site";
import { SITE_TYPES, PLOT_SIZES, POWER_LEVELS } from "@/lib/siteFit";

// Answers carried over from the homepage site check: ?site=highway&plot=medium&power=mid
const PREFILL = [
  { param: "site", field: "site_type", options: SITE_TYPES },
  { param: "plot", field: "plot_size", options: PLOT_SIZES },
  { param: "power", field: "power_supply", options: POWER_LEVELS },
];

export default function Contact() {
  const [params] = useSearchParams();
  const requested = params.get("type");
  const type = ENQUIRY_TYPES.some((t) => t.value === requested) ? requested : "general";

  const details = {};
  PREFILL.forEach(({ param, field, options }) => {
    const v = params.get(param);
    if (options.some((o) => o.value === v)) details[field] = v;
  });
  const fromSiteCheck = Object.keys(details).length > 0;

  return (
    <>
      <Seo
        title="Contact Us | Halt & Charge"
        description="Talk to Halt & Charge about an EV charging franchise, your land or property, charger installation or fleet charging. Call or WhatsApp +91 93809 05060."
      />
      <PageHero
        testid="contact-hero"
        overline="Contact us"
        title="Let's talk about"
        highlight="your EV charging plans."
        intro={[
          fromSiteCheck
            ? "We've filled in your site check answers below. Add your name and number and we'll get back to you."
            : "Thinking about a franchise, have land or a property, or need chargers for your business? Fill in the form or call us, and we'll take it from there.",
        ]}
      />

      <section id="enquiry" className="scroll-mt-20 py-16 md:py-24" data-testid="contact-enquiry">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 card p-6 md:p-8">
            <ContactDetails location="contact_page" showBrand showSocial />
          </Reveal>
          <div className="lg:col-span-8">
            {/* key resets the form when the requested enquiry type or prefilled answers change */}
            <EnquiryForm key={params.toString()} defaultType={type} initialDetails={details} title="Enquiry form" />
          </div>
        </div>
      </section>
    </>
  );
}
