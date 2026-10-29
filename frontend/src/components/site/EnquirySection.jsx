import React from "react";
import Reveal from "@/components/site/Reveal";
import EnquiryForm from "@/components/site/EnquiryForm";
import ContactDetails from "@/components/site/ContactDetails";

export default function EnquirySection({ id = "enquiry", overline = "Enquire", title, highlight, text, formTitle, defaultType, submitLabel, children, testid = "section-enquiry" }) {
  return (
    <section id={id} data-testid={testid} className="scroll-mt-20 bg-soft border-t border-line py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-4">{overline}</p>
          <h2 className="text-3xl md:text-4xl font-normal leading-tight tracking-tight text-fg">
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-brand">{highlight}</span>
              </>
            )}
          </h2>
          {text && <p className="mt-5 text-lg text-fg-muted leading-relaxed">{text}</p>}
          {children}
          <div className="mt-8 pt-8 border-t border-line">
            <ContactDetails location={testid} />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <EnquiryForm defaultType={defaultType} title={formTitle} submitLabel={submitLabel} />
        </div>
      </div>
    </section>
  );
}
