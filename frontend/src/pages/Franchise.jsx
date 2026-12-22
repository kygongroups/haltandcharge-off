import React from "react";
import { Check, User, Building, Zap, IndianRupee, TriangleAlert } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import BulletList from "@/components/site/BulletList";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import Steps from "@/components/site/Steps";
import { FaqCategoryBlock } from "@/components/site/FaqSection";
import EnquirySection from "@/components/site/EnquirySection";
import HubBlueprint from "@/components/sections/HubBlueprint";
import PowerGuide, { POWER_FAQS } from "@/components/sections/PowerGuide";
import { DC_FAST_B2B_FAQS, FAQ_CATEGORIES } from "@/lib/faqs";

const inclusions = [
  "120 kW DC fast charger",
  "Charging canopy",
  "Electrical panel",
  "EB connection",
  "Installation",
  "Charging software set-up",
  "2-year maintenance support",
  "Some paid digital marketing in the first six months, as set out in the offer",
];

const partnerDoes = [
  "Provide a suitable site (owned or leased)",
  "Pay the land rent, if any",
  "Pay the electricity bills",
  "Pay for the franchise package",
  "Hire staff and cover running costs, if needed",
  "Follow the operating and branding guidelines in the agreement",
];

const hcProvides = [
  "The charger and infrastructure package",
  "Installation and switching on (commissioning)",
  "Charging software set-up",
  "2-year maintenance support, as agreed",
  "Guidance on running the station",
  "Some digital marketing support, as set out in the offer",
];

const costFactors = ["Electricity", "Rent", "Staff", "Maintenance", "Taxes", "Payment fees", "Loan costs", "Other expenses"];

const steps = [
  { title: "Send an enquiry", desc: "Tell us about yourself, your budget and your site using the form below." },
  { title: "First conversation", desc: "We talk through your plans, budget and site with you." },
  { title: "Get a proposal", desc: "You receive our technical and commercial proposal to review." },
  { title: "Site check", desc: "We visit and check the site, and complete the due diligence." },
  { title: "Sign the agreement", desc: "We agree the final terms and payment stages." },
  { title: "We build your station", desc: "Installation starts, followed by testing and switch-on." },
];

const faqs = [
  { q: "Do I need to own land?", a: "No. An owned or leased site can work, as long as it passes our site check and meets the terms of the agreement." },
  { q: "Do I need technical knowledge?", a: "No. We handle the technical side: the site check, electricity connection, installation and software. You also get guidance on running the station." },
  { q: "Who pays the electricity bills and rent?", a: "You do, as the franchise partner." },
  { q: "Is my income guaranteed?", a: "No. It depends on how many drivers charge at your station, the price you charge and your running costs." },
  { q: "Can the package price change?", a: "The final price and what's included are confirmed in your quotation and signed agreement." },
];

export default function Franchise() {
  return (
    <>
      <Seo
        title="EV Charging Franchise | Halt & Charge"
        description="Start your own EV charging station with Halt & Charge. ₹25 lakh 120 kW DC franchise investment, including charger, canopy, panel, EB connection, installation, software and 2-year maintenance support. Subject to quotation and agreement."
        faqItems={[...faqs, ...DC_FAST_B2B_FAQS, ...POWER_FAQS]}
      />
      <PageHero
        testid="franchise-hero"
        overline="EV charging franchise"
        title="Start your own EV charging station"
        highlight="with Halt & Charge."
        intro={[
          "More people are driving electric, and they need places to charge. Our franchise gives you a ready package: the charger, canopy, EB connection, installation, software and 2-year maintenance support. You don't need to be an expert.",
          "We help you check your site, explain the investment clearly, and support you after the station opens.",
        ]}
        primary={{ label: "Get the franchise information pack", to: "#enquiry", testid: "franchise-hero-cta" }}
        secondary={{ label: "See what's included", to: "#package" }}
        aside={
          <div className="card p-7 max-w-md lg:ml-auto">
            <p className="text-base font-medium text-fg-subtle">Franchise Investment</p>
            <p className="mt-2 text-5xl md:text-6xl font-normal tracking-tight text-brand">₹25 Lakh</p>
            <div className="mt-6 pt-6 border-t border-line space-y-3 text-base text-fg">
              <p className="flex items-center gap-3"><Zap className="w-5 h-5 text-brand flex-shrink-0" /> 120 kW DC fast charger set-up</p>
              <p className="flex items-center gap-3"><Check className="w-5 h-5 text-brand flex-shrink-0" /> Charger, canopy, panel, EB connection and installation</p>
              <p className="flex items-center gap-3"><Check className="w-5 h-5 text-brand flex-shrink-0" /> Software and 2-year maintenance support</p>
            </div>
            <p className="mt-6 text-sm text-fg-subtle leading-relaxed">Subject to the final quotation and agreement.</p>
          </div>
        }
      />

      {/* Package */}
      <section id="package" className="scroll-mt-20 py-16 md:py-24" data-testid="franchise-package">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="The package" title="What's included in" highlight="the franchise package." />

          <Reveal className="mt-10 card overflow-hidden grid lg:grid-cols-12">
            <div className="lg:col-span-5 p-7 md:p-10 bg-brand-light border-b lg:border-b-0 lg:border-r border-line">
              <p className="text-base font-medium text-brand-dark">Franchise Investment</p>
              <p className="mt-2 text-6xl font-normal tracking-tight text-brand">₹25 Lakh</p>
              <p className="mt-3 text-lg font-normal text-fg">120 kW DC fast charger set-up</p>
              <p className="mt-5 text-base text-fg-muted leading-relaxed">
                The franchise investment for the standard 120 kW DC set-up. The final price is confirmed in your quotation and
                agreement.
              </p>
              <a href="#enquiry" className="btn-primary mt-8 w-full" data-testid="package-cta">
                Get the information pack
              </a>
            </div>
            <div className="lg:col-span-7 p-7 md:p-10">
              <p className="text-lg font-normal text-fg mb-5">The standard package includes</p>
              <BulletList items={inclusions} columns={2} check />
              <div className="mt-8 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-400/30 dark:bg-amber-400/10 p-5" data-testid="package-important">
                <TriangleAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-[15px] text-fg leading-relaxed">
                  <strong>Please note:</strong> your final quotation confirms GST, exactly what the electricity connection work
                  covers, any civil work or other items not included, the payment stages, maintenance terms and any extra costs
                  specific to your site.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-soft">
        <HubBlueprint />
      </div>

      {/* Responsibilities */}
      <section className="py-16 md:py-24" data-testid="franchise-responsibilities">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="Who does what" title="A clear split of" highlight="responsibilities." />
          <div className="mt-10 grid md:grid-cols-2 gap-5">
            <Reveal className="card p-7 md:p-9 flex flex-col" data-testid="franchise-partner-does">
              <span className="icon-tile mb-5"><User className="w-6 h-6" /></span>
              <h3 className="text-2xl font-normal text-fg mb-2">What you do</h3>
              <p className="text-base text-fg-muted mb-5">As the franchise partner, you take care of the investment and the site. This usually means:</p>
              <BulletList items={partnerDoes} />
              <div className="mt-auto pt-7">
                <Note>Your exact responsibilities are set out in the final franchise agreement.</Note>
              </div>
            </Reveal>
            <Reveal delay={0.05} className="card p-7 md:p-9" data-testid="franchise-hc-provides">
              <span className="icon-tile mb-5"><Building className="w-6 h-6" /></span>
              <h3 className="text-2xl font-normal text-fg mb-2">What Halt & Charge does</h3>
              <p className="text-base text-fg-muted mb-5">Depending on your package and agreement, we provide:</p>
              <BulletList items={hcProvides} check />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Revenue */}
      <section className="bg-soft py-16 md:py-24" data-testid="franchise-revenue">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              overline="How you earn"
              title="How does a charging station"
              highlight="make money?"
              intro={[
                "You earn from the electricity drivers buy to charge their vehicles: the units (kWh) sold multiplied by your charging price.",
                "From that, you pay for the electricity itself, rent, staff, maintenance, taxes, payment fees and any loan costs.",
              ]}
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <Reveal className="card p-6 md:p-7">
              <p className="text-base font-medium text-fg-subtle mb-4">Your income</p>
              <div className="flex flex-wrap items-center gap-3 text-lg font-normal text-fg">
                <span className="px-4 py-3 rounded-xl bg-soft">Units sold (kWh)</span>
                <span className="text-brand text-2xl" aria-label="multiplied by">×</span>
                <span className="px-4 py-3 rounded-xl bg-soft">Your charging price</span>
              </div>
            </Reveal>
            <Reveal delay={0.05} className="card p-6 md:p-7">
              <p className="text-base font-medium text-fg-subtle mb-4">Minus your costs</p>
              <div className="flex flex-wrap gap-2">
                {costFactors.map((c) => (
                  <span key={c} className="px-3 py-1.5 rounded-full border border-line bg-surface text-[15px] text-fg">{c}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.1} className="flex items-start gap-3 rounded-xl border border-brand-soft bg-brand-light p-5" data-testid="no-guarantee">
              <IndianRupee className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
              <p className="text-base text-fg leading-relaxed">
                We don't promise a fixed income or guaranteed return. Earnings depend on how many drivers use your station. We
                encourage every partner to look at realistic usage before investing, and we're happy to talk it through.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <PowerGuide />

      {/* Process */}
      <section className="bg-soft py-16 md:py-24" data-testid="franchise-process">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="The process" title="Six steps from enquiry" highlight="to your own station." />
          <div className="mt-10">
            <Steps steps={steps} testid="franchise-step" />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-20 py-16 md:py-24" data-testid="franchise-faqs">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeader overline="Franchise FAQs" title="Common" highlight="questions." />
          </div>
          <div className="lg:col-span-8 space-y-12">
            <FaqCategoryBlock
              id="franchise-core-faqs"
              badge="Franchise Package • ₹25 Lakh"
              title="Franchise Investment & Operations FAQs"
              items={faqs}
              ctaPrompt="Ready to receive the ₹25 lakh franchise information pack?"
              enquireLabel="Enquire Now"
              enquireTo="#enquiry"
              testid="franchise-faq"
            />
            <FaqCategoryBlock
              {...FAQ_CATEGORIES[1]}
              enquireTo="#enquiry"
              testid="franchise-b2b-faq"
            />
          </div>
        </div>
      </section>

      <EnquirySection
        testid="franchise-enquiry"
        overline="Franchise enquiry"
        title="Get the franchise"
        highlight="information pack."
        text="Tell us about your budget and your site. Add a map pin, plot size and electricity supply if you can, and you'll get an instant quick check. Our team will then send you the information pack and call you."
        formTitle="Franchise enquiry"
        defaultType="franchise"
        submitLabel="Get the Information Pack"
      />
    </>
  );
}
