import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";
import FAQ from "@/components/site/FAQ";
import { ROUTES, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";

// Answers follow the Franchise, Power and Resources pages. Keep them in step.
const FAQS = [
  {
    q: "Do I need to own land?",
    a: "No. An owned or leased site can work, as long as it passes our site check and meets the terms of the agreement.",
  },
  {
    q: "What makes a good site?",
    a: "A place on a busy road or highway where drivers stop, with room for two cars and a canopy (about 1,000 sq ft or more), easy entry and exit, and an electricity supply of about 150 kVA, or room to add one. Shops, food or restrooms nearby are a bonus. Not sure? Try the site check above.",
  },
  {
    q: "How much does it cost to start?",
    a: "Our franchise investment for a 120 kW DC fast-charging station is ₹25 lakh. It covers the charger, canopy, electrical panel, EB connection, installation, software set-up and 2-year maintenance support. The final price, GST and any work specific to your site, such as a transformer, are confirmed in your quotation and agreement.",
  },
  {
    q: "Do I need technical knowledge?",
    a: "No. We handle the technical side: the site check, electricity connection, installation and software. You also get guidance on running the station.",
  },
  {
    q: "Do I need a new transformer?",
    a: "Not always. A 120 kW fast charger needs about 150 kVA. If your current supply can't spare that, you may need an upgrade or a high-tension (HT) connection with its own transformer. We check this on the site visit, prepare the electricity board paperwork, and include any costs in your quotation.",
  },
  {
    q: "Is my income guaranteed?",
    a: "No. It depends on how many drivers charge at your station, the price you charge and your running costs. That's why we don't publish income figures. We give you an honest view of your site instead.",
  },
  {
    q: "Where do you work?",
    a: "Across South India: Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana and Puducherry.",
  },
];

export default function HomeFaq() {
  return (
    <section id="faq" data-testid="section-home-faq" className="scroll-mt-20 py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-32">
          <SectionHeader overline="Questions" title="What people" highlight="usually ask." />
          <p className="mt-5 text-lg text-fg-muted leading-relaxed">Can't find your answer? Talk to our team directly.</p>
          <div className="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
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
          <Link to={ROUTES.resources} className="mt-6 inline-flex items-center gap-2 text-base font-medium text-brand hover:text-brand-dark">
            More guides and answers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <Reveal className="lg:col-span-8">
          <FAQ items={FAQS} testid="home-faq" />
        </Reveal>
      </div>
    </section>
  );
}
