import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, ArrowUpRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FAQ from "@/components/site/FAQ";
import Note from "@/components/site/Note";
import CtaBand from "@/components/site/CtaBand";
import { ROUTES, contactHref } from "@/lib/site";

const guides = [
  "How to Start an EV Charging Franchise: A Practical Guide",
  "What Does It Cost to Develop an EV Charging Station?",
  "Understanding AC and DC EV Chargers",
  "How to Evaluate a Property for an EV Charging Station",
  "Understanding Electricity Costs for EV Charging Businesses",
  "What Businesses Should Know Before Installing EV Chargers",
  "EV Charging Infrastructure for Commercial Fleets",
  "Understanding Charging Station Operating Costs",
  "Key Questions to Ask Before Investing in an EV Charging Franchise",
  "How Software Integration Supports Charging Station Operations",
];

const faqs = [
  { q: "What does Halt & Charge do?", a: "We develop EV charging infrastructure and provide related implementation and managed services for businesses and partners." },
  { q: "Do you provide complete installation services?", a: "We coordinate the agreed infrastructure scope, including equipment deployment, electrical implementation and commissioning." },
  { q: "Can you help identify suitable charging locations?", a: "We can assess proposed locations and discuss site suitability. Commercial viability is not guaranteed." },
  { q: "Do you offer charging software integration?", a: "We support integration with compatible charging software and backend platforms, subject to the equipment and agreed service scope." },
  { q: "Do you provide maintenance?", a: "Maintenance support is available according to the applicable package, warranty conditions and service agreement." },
  { q: "Where does Halt & Charge provide services?", a: "Our business focus is across South India. Specific project availability depends on technical feasibility and commercial requirements." },
];

export default function Resources() {
  return (
    <>
      <Seo
        title="EV Charging Resources & FAQs | Halt & Charge"
        description="Guides and answers for entrepreneurs, property owners and businesses on EV charging franchises, AC vs DC chargers, site evaluation, costs and software integration."
      />
      <PageHero
        testid="resources-hero"
        overline="Resources & FAQs"
        title="EV Charging"
        highlight="Knowledge Centre."
        subtitle="Understand the Infrastructure Behind Electric Mobility"
        intro={["Our resource centre helps entrepreneurs, property owners and businesses understand EV charging infrastructure and make better-informed project decisions."]}
        primary={{ label: "Read the FAQs", to: "#faqs" }}
        watermark="LEARN"
      />

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="resources-guides">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <SectionHeader overline="Guides" title="Upcoming" highlight="guides." />
            <Note className="max-w-md">
              Our guides distinguish general guidance from site-specific estimates. For figures that apply to your site,
              speak to our team.
            </Note>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {guides.map((g, i) => (
              <motion.div
                key={g}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (i % 2) * 0.06, duration: 0.5 }}
                className="flex items-start gap-5 p-6 metallic-border bg-ink-900/60"
                data-testid={`guide-${i}`}
              >
                <span className="font-mono text-[11px] text-white/30 pt-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold leading-snug">{g}</h3>
                  <p className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase text-white/45">
                    <BookOpen className="w-3.5 h-3.5 text-neon" /> In preparation
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="relative py-24 md:py-32 border-t border-white/5 scroll-mt-20" data-testid="resources-faqs">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <SectionHeader overline="General FAQs" title="Frequently asked" highlight="questions." />
            <Link to={`${ROUTES.franchise}#faqs`} className="mt-8 inline-flex items-center gap-2 font-mono text-[12px] uppercase text-neon hover:text-white transition">
              Franchise FAQs <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={faqs} testid="general-faq" />
          </div>
        </div>
      </section>

      <CtaBand
        testid="resources-cta"
        overline="Still have questions?"
        title="Ask Our Team"
        highlight="a Question."
        text="Can't find what you're looking for? Send us your question and our team will get back to you."
        primary={{ label: "Ask Our Team a Question", to: contactHref("general") }}
      />
    </>
  );
}
