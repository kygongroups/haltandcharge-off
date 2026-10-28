import React from "react";
import { useSearchParams } from "react-router-dom";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import EnquiryForm from "@/components/site/EnquiryForm";
import ContactDetails from "@/components/site/ContactDetails";
import Reveal from "@/components/site/Reveal";
import { ENQUIRY_TYPES } from "@/lib/site";

export default function Contact() {
  const [params] = useSearchParams();
  const requested = params.get("type");
  const type = ENQUIRY_TYPES.some((t) => t.value === requested) ? requested : "general";

  return (
    <>
      <Seo
        title="Contact Us | Halt & Charge"
        description="Discuss an EV charging franchise, charger installation, property partnership or fleet charging requirement with Halt & Charge. Call or WhatsApp +91 93809 05060."
      />
      <PageHero
        testid="contact-hero"
        overline="Contact us"
        title="Let's Discuss Your"
        highlight="EV Charging Opportunity."
        intro={[
          "Whether you are exploring a franchise, planning a charging installation, evaluating a property or looking for fleet charging solutions, we would like to understand your requirements.",
        ]}
        watermark="CONTACT"
      />

      <section id="enquiry" className="relative pb-24 md:pb-36" data-testid="contact-enquiry">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-32 metallic-border bg-ink-900/70 p-7 md:p-9">
            <p className="meta-label mb-6">Contact Halt & Charge</p>
            <ContactDetails location="contact_page" showBrand />
          </Reveal>
          <div className="lg:col-span-8">
            {/* key resets the form when the requested enquiry type changes */}
            <EnquiryForm key={type} defaultType={type} title="Enquiry form" />
          </div>
        </div>
      </section>
    </>
  );
}
