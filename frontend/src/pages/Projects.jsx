import React from "react";
import { Link } from "react-router-dom";
import { PlugZap, HardHat, FileText, MessagesSquare, MapPinned, CircleDashed, ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FeatureCard from "@/components/site/FeatureCard";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { contactHref } from "@/lib/site";

const STATUS = {
  operational: { label: "Operational", cls: "text-neon border-neon/40 bg-neon/10" },
  development: { label: "Under Development", cls: "text-amber-300 border-amber-300/40 bg-amber-300/10" },
  planned: { label: "Planned", cls: "text-white/70 border-white/20 bg-white/5" },
};

// Publish only verified, authorized projects. Shape:
// { title, status: "operational" | "development" | "planned", summary, config, image?, location? }
// Show `location` only for operational stations.
const projects = [];

const showcase = [
  { icon: PlugZap, title: "Completed Installations", desc: "Project scope, charger configuration, implementation details and verified photographs." },
  { icon: HardHat, title: "Infrastructure Development", desc: "Approved projects currently undergoing implementation, clearly labelled as in progress." },
  { icon: FileText, title: "Technical Case Studies", desc: "Project challenges, infrastructure requirements, decisions made and lessons learned." },
  { icon: MessagesSquare, title: "Partner Success Stories", desc: "Verified experiences and feedback from customers and business partners, published with their permission." },
  { icon: MapPinned, title: "Commissioned Charging Stations", desc: "Once stations are live, we will publish their verified location, available charging facilities, operating status and other relevant information." },
];

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects & Case Studies | Halt & Charge"
        description="Verified EV charging infrastructure projects, installations and case studies by Halt & Charge, each labelled with its accurate status."
      />
      <PageHero
        testid="projects-hero"
        overline="Projects & case studies"
        title="Our Infrastructure"
        highlight="Journey."
        subtitle="Turning EV Charging Opportunities Into Real Infrastructure"
        intro={[
          "This section showcases verified projects, installations and infrastructure developments undertaken by Halt & Charge.",
          "Our objective is to demonstrate the work involved in developing charging infrastructure, from planning and implementation to commissioning.",
        ]}
        watermark="PROJECTS"
      />

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="projects-list">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <SectionHeader overline="Project status" title="Every project," highlight="accurately labelled." />
            <div className="flex flex-wrap gap-2" data-testid="status-legend">
              {Object.values(STATUS).map((s) => (
                <span key={s.label} className={`font-mono text-[10px] uppercase px-3 py-2 border ${s.cls}`}>{s.label}</span>
              ))}
            </div>
          </div>

          {projects.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((p, i) => (
                <Reveal key={p.title} delay={(i % 3) * 0.08} className="metallic-border bg-ink-900/70 overflow-hidden" data-testid={`project-${i}`}>
                  {p.image && <img src={p.image} alt={p.title} className="w-full aspect-[16/10] object-cover" loading="lazy" />}
                  <div className="p-7">
                    <span className={`inline-block font-mono text-[10px] uppercase px-3 py-1.5 border mb-5 ${STATUS[p.status].cls}`}>
                      {STATUS[p.status].label}
                    </span>
                    <h3 className="font-display text-xl font-semibold mb-2">{p.title}</h3>
                    {p.status === "operational" && p.location && <p className="text-sm text-neon mb-2">{p.location}</p>}
                    <p className="text-sm text-white/60 leading-relaxed">{p.summary}</p>
                    {p.config && <p className="mt-4 font-mono text-[11px] text-white/45">{p.config}</p>}
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="relative metallic-border bg-ink-900/60 p-10 md:p-16 text-center overflow-hidden" data-testid="projects-empty">
              <div className="absolute inset-0 bg-cyber-grid opacity-40" />
              <div className="relative">
                <CircleDashed className="w-12 h-12 text-neon mx-auto mb-6 animate-[spin_12s_linear_infinite]" strokeWidth={1.2} />
                <h3 className="font-display text-2xl md:text-3xl font-semibold mb-4">Our first verified projects will be published here.</h3>
                <p className="text-white/60 max-w-xl mx-auto leading-relaxed">
                  We publish projects only once they are verified and authorized, each with an accurate status. Proposed
                  locations are never listed as operating stations.
                </p>
                <Link to={contactHref("infrastructure")} className="btn-primary mt-8">
                  Discuss Your Project <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/5" data-testid="projects-showcase">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <SectionHeader className="mb-14" overline="What we will showcase" title="Evidence of" highlight="real infrastructure." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {showcase.map((s, i) => (
              <FeatureCard key={s.title} {...s} index={i} delay={(i % 3) * 0.08} testid={`showcase-${i}`} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        testid="projects-cta"
        title={projects.length ? "Discuss a" : "Discuss Your"}
        highlight={projects.length ? "Similar Project." : "Project."}
        text="Planning a charging facility, an installation at your property or fleet infrastructure? Our team is ready to understand your requirements."
        primary={{ label: projects.length ? "Discuss a Similar Project" : "Discuss Your Project", to: contactHref("infrastructure") }}
      />
    </>
  );
}
