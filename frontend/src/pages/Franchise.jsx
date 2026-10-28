import React from "react";
import { Check, Handshake, Building, Zap, IndianRupee, TriangleAlert } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import BulletList from "@/components/site/BulletList";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import Steps from "@/components/site/Steps";
import FAQ from "@/components/site/FAQ";
import EnquirySection from "@/components/site/EnquirySection";

const inclusions = [
  "DC fast charger",
  "Charging canopy",
  "Electrical panel",
  "EB connection arrangements",
  "Installation",
  "Charging software integration",
  "Two years of maintenance support as offered",
  "Limited paid digital marketing support during the first six months, as specified in the offer",
];

const partnerDoes = [
  "Providing or arranging a suitable site",
  "Paying land rent, where applicable",
  "Paying electricity bills",
  "Funding the agreed franchise package",
  "Providing staff and meeting operating expenses, where required",
  "Following the operating and branding requirements in the agreement",
];

const hcProvides = [
  "The included charger and infrastructure package",
  "Installation and commissioning",
  "Charging software integration",
  "Agreed maintenance support",
  "Defined franchise and operational guidance",
  "Limited digital marketing support as specified in the offer",
];

const costFactors = ["Electricity costs", "Utilization", "Rent", "Staffing", "Maintenance", "Taxes", "Payment fees", "Financing", "Other expenses"];

const steps = [
  { title: "Submit your enquiry", desc: "Share your details, budget and site availability through the form below." },
  { title: "Initial discussion", desc: "Discuss your investment expectations and site availability with our team." },
  { title: "Review the proposal", desc: "Review the technical and commercial proposal." },
  { title: "Site assessment & due diligence", desc: "Complete site assessment and due diligence." },
  { title: "Finalize the agreement", desc: "Finalize the agreement and payment milestones." },
  { title: "Implementation", desc: "Proceed with infrastructure implementation." },
];

const faqs = [
  { q: "Do I need to own land?", a: "Not necessarily. A suitable owned or leased site may be considered, subject to assessment and contractual requirements." },
  { q: "Who pays electricity bills and rent?", a: "Under the proposed franchise structure, these costs are borne by the franchise partner." },
  { q: "Is income guaranteed?", a: "No. Income depends on actual charging demand, pricing, utilization and operating costs." },
  { q: "Can the package cost change?", a: "The applicable price and inclusions are confirmed in the current quotation and signed agreement." },
];

export default function Franchise() {
  return (
    <>
      <Seo
        title="EV Charging Franchise Opportunity | Halt & Charge"
        description="Start your EV charging business with Halt & Charge. Proposed early-bird 120 kW DC franchise package at ₹23 lakh including charger, canopy, panel, installation and software integration. Subject to quotation and agreement."
      />
      <PageHero
        testid="franchise-hero"
        overline="Franchise opportunities"
        title="Start Your EV Charging Business"
        highlight="With Halt & Charge."
        subtitle="A Structured Infrastructure Opportunity for Entrepreneurs"
        intro={[
          "The EV charging sector creates opportunities for entrepreneurs who want to participate in the electric mobility ecosystem.",
          "Halt & Charge offers a franchise model designed to bring together charging infrastructure, implementation and agreed support services under a defined commercial arrangement.",
          "We work with prospective franchise partners to evaluate site suitability, understand investment requirements and establish the responsibilities involved in developing and operating a charging station.",
        ]}
        primary={{ label: "Request the Franchise Information Pack", to: "#enquiry", testid: "franchise-hero-cta" }}
        secondary={{ label: "View the Package", to: "#package" }}
        watermark="FRANCHISE"
        aside={
          <div className="metallic-border bg-ink-900/80 backdrop-blur-xl p-7 max-w-md lg:ml-auto">
            <p className="meta-label mb-5">Proposed early-bird package</p>
            <p className="font-display text-6xl font-extrabold tracking-tight text-gradient-neon leading-none">₹23 Lakh</p>
            <p className="mt-3 text-sm text-white/55">
              Standard package price <span className="line-through">₹25 lakh</span>
            </p>
            <div className="mt-6 pt-6 border-t border-white/10 space-y-3 text-sm text-white/75">
              <p className="flex items-center gap-3"><Zap className="w-4 h-4 text-neon" /> Standard 120 kW DC configuration</p>
              <p className="flex items-center gap-3"><Check className="w-4 h-4 text-neon" /> Charger, canopy, panel & installation</p>
              <p className="flex items-center gap-3"><Check className="w-4 h-4 text-neon" /> Software integration & maintenance support</p>
            </div>
            <p className="mt-6 text-[11px] text-white/40 leading-relaxed">Subject to current availability and the final commercial agreement.</p>
          </div>
        }
      />

      {/* Package */}
      <section id="package" className="relative py-24 md:py-32 border-t border-white/5 scroll-mt-20" data-testid="franchise-package">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-14" overline="Proposed franchise package" title="What the package" highlight="includes." />

          <Reveal className="relative bg-ink-900 border border-neon/40 shadow-[0_0_60px_-10px_rgba(0,255,102,0.35)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent animate-pulse" />
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-5 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
                <span className="inline-block font-mono text-[10px] tracking-[0.32em] text-neon px-2 py-1 border border-neon/40 bg-neon/10 mb-8">
                  EARLY-BIRD PACKAGE
                </span>
                <p className="font-display text-6xl md:text-7xl font-extrabold tracking-tight text-gradient-neon leading-none">₹23 Lakh</p>
                <p className="mt-4 font-mono text-xs tracking-[0.15em] text-white/50">
                  STANDARD PRICE <span className="line-through">₹25 LAKH</span>
                </p>
                <p className="mt-8 text-white/65 leading-relaxed">
                  A proposed early-bird offer against a standard package price of ₹25 lakh, subject to current availability
                  and the final commercial agreement.
                </p>
                <a href="#enquiry" className="btn-primary mt-10 w-full" data-testid="package-cta">
                  Request the Information Pack
                </a>
              </div>
              <div className="lg:col-span-7 p-8 md:p-12">
                <p className="meta-label mb-6">Standard 120 kW DC franchise configuration includes</p>
                <BulletList items={inclusions} columns={2} check />
                <div className="mt-10 flex items-start gap-3 border border-amber-300/25 bg-amber-300/[0.05] p-5" data-testid="package-important">
                  <TriangleAlert className="w-5 h-5 text-amber-300 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-white/70 leading-relaxed">
                    <strong className="text-white">Important:</strong> The final quotation will confirm GST, the precise scope of
                    the connection arrangements, civil and other exclusions, payment milestones, maintenance terms and any
                    additional site-specific costs.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="franchise-responsibilities">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader align="center" className="mb-14" overline="Roles & responsibilities" title="A clearly defined" highlight="partnership." />
          <div className="grid md:grid-cols-2 gap-5">
            <Reveal className="metallic-border bg-ink-900/70 p-8 md:p-10 flex flex-col" data-testid="franchise-partner-does">
              <Handshake className="w-8 h-8 text-neon mb-6" strokeWidth={1.4} />
              <h3 className="font-display text-2xl font-semibold mb-3">What does the franchise partner do?</h3>
              <p className="text-white/60 text-sm mb-6">
                Under the proposed model, the franchise partner is responsible for the agreed investment and site-related
                obligations. These can include:
              </p>
              <BulletList items={partnerDoes} />
              <div className="mt-auto pt-8">
                <Note>The exact obligations are determined by the final franchise agreement.</Note>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="metallic-border bg-ink-900/70 p-8 md:p-10 flex flex-col" data-testid="franchise-hc-provides">
              <Building className="w-8 h-8 text-neon mb-6" strokeWidth={1.4} />
              <h3 className="font-display text-2xl font-semibold mb-3">What does Halt & Charge provide?</h3>
              <p className="text-white/60 text-sm mb-6">Subject to the selected package and signed agreement, Halt & Charge coordinates:</p>
              <BulletList items={hcProvides} check />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Revenue */}
      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="franchise-revenue">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              overline="Revenue model"
              title="How does the business"
              highlight="generate revenue?"
              intro={[
                "Charging station revenue generally depends on the quantity of electricity sold and the applicable retail charging price.",
                "Profitability depends on electricity costs, utilization, rent, staffing, maintenance, taxes, payment fees, financing and other expenses.",
              ]}
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <Reveal className="metallic-border bg-ink-900/70 p-7 md:p-8">
              <p className="meta-label mb-5">Revenue drivers</p>
              <div className="flex flex-wrap items-center gap-3 font-display text-lg md:text-xl font-semibold">
                <span className="px-4 py-3 border border-white/15 bg-white/[0.03]">Electricity sold (kWh)</span>
                <span className="text-neon">×</span>
                <span className="px-4 py-3 border border-white/15 bg-white/[0.03]">Retail charging price</span>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="metallic-border bg-ink-900/70 p-7 md:p-8">
              <p className="meta-label mb-5">Profitability also depends on</p>
              <div className="flex flex-wrap gap-2">
                {costFactors.map((c) => (
                  <span key={c} className="px-3 py-2 border border-white/10 bg-white/[0.02] font-mono text-[11px] text-white/75">{c}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.16} className="flex items-start gap-4 p-6 bg-neon/[0.06] border border-neon/30" data-testid="no-guarantee">
              <IndianRupee className="w-5 h-5 text-neon flex-shrink-0 mt-0.5" />
              <p className="text-sm text-white/80 leading-relaxed">
                Halt & Charge does not promise a fixed income or guaranteed return. We encourage every prospective franchise
                partner to evaluate realistic utilization scenarios before investing.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="franchise-process">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-16" overline="Franchise enquiry process" title="Six steps from" highlight="enquiry to implementation." />
          <Steps steps={steps} testid="franchise-step" />
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="relative py-24 md:py-32 border-t border-white/5 scroll-mt-20" data-testid="franchise-faqs">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <SectionHeader overline="Franchise FAQs" title="Common" highlight="questions." />
          </div>
          <div className="lg:col-span-8">
            <FAQ items={faqs} testid="franchise-faq" />
          </div>
        </div>
      </section>

      <EnquirySection
        testid="franchise-enquiry"
        overline="Franchise enquiry"
        title="Request the Franchise"
        highlight="Information Pack."
        text="Share your investment budget, site availability and timeline. Our team will send you the franchise information pack and discuss the next steps."
        formTitle="Franchise enquiry"
        defaultType="franchise"
        submitLabel="Request the Information Pack"
      />
    </>
  );
}
