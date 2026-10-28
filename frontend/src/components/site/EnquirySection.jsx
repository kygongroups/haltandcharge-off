import React from "react";
import Reveal from "@/components/site/Reveal";
import EnquiryForm from "@/components/site/EnquiryForm";
import ContactDetails from "@/components/site/ContactDetails";

export default function EnquirySection({ overline = "Enquire", title, highlight, text, formTitle, defaultType, submitLabel, children, testid = "section-enquiry" }) {
  return (
    <section id="enquiry" data-testid={testid} className="relative py-24 md:py-36 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-30" />
      <div className="absolute -top-40 -right-40 w-[60vw] h-[60vw] bg-neon/10 blur-[140px] rounded-full" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="overline mb-5">{overline}</p>
            <h2 className="font-display text-[34px] md:text-5xl lg:text-[56px] font-extrabold leading-[1.02] tracking-tight">
              <span className="text-gradient-metal">{title}</span>
              {highlight && (
                <>
                  {" "}
                  <span className="text-gradient-neon">{highlight}</span>
                </>
              )}
            </h2>
            {text && <p className="mt-6 text-white/65 max-w-md leading-relaxed">{text}</p>}
            {children}
            <div className="mt-10 pt-8 border-t border-white/10">
              <ContactDetails location={testid} />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <EnquiryForm defaultType={defaultType} title={formTitle} submitLabel={submitLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
