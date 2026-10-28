import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ScanSearch, Cable, PlugZap, HardHat, MonitorCog, BadgeCheck, Wrench, ArrowUpRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import BulletList from "@/components/site/BulletList";
import Note from "@/components/site/Note";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import { ROUTES, contactHref } from "@/lib/site";

const solutions = [
  {
    id: "feasibility",
    icon: ScanSearch,
    title: "Site Feasibility & Infrastructure Planning",
    intro: "A suitable charging site requires more than available parking space.",
    listTitle: "Our assessment can consider",
    items: [
      "Site access and vehicle movement",
      "Parking layout and charger placement",
      "Available electrical infrastructure",
      "Sanctioned load and additional power requirements",
      "Expected charging demand and utilization",
      "Equipment configuration and expansion potential",
      "Preliminary project costs and commercial feasibility",
    ],
    note: "The scope of assessment depends on the project and information available.",
  },
  {
    id: "electrical",
    icon: Cable,
    title: "Electrical Infrastructure Development",
    intro: "We coordinate the electrical requirements necessary for charging equipment deployment.",
    listTitle: "Services may include",
    items: [
      "Electrical infrastructure assessment",
      "Load and power requirement planning",
      "Electrical panel and cabling coordination",
      "Earthing and protection requirements",
      "Utility coordination and connection planning",
      "Transformer or upstream infrastructure coordination, where required",
      "Testing and commissioning coordination",
    ],
    note: "Final design and execution are subject to technical assessment, applicable standards and the relevant approvals.",
  },
  {
    id: "chargers",
    icon: PlugZap,
    title: "EV Charger Procurement & Deployment",
    intro: "We help identify charging equipment appropriate to the project.",
    listTitle: "Depending on requirements, the solution may include",
    items: [
      "DC fast charging systems",
      "AC charging systems",
      "Commercial and workplace charging",
      "Fleet charging infrastructure",
      "Suitable two-wheeler charging solutions",
    ],
    note: "Equipment selection depends on vehicle compatibility, available power, intended utilization, site configuration, budget and supplier availability.",
  },
  {
    id: "epc",
    icon: HardHat,
    title: "Civil & Electrical EPC Coordination",
    intro: "We coordinate the agreed infrastructure implementation scope, including applicable civil works, electrical installation, equipment placement and site readiness.",
    note: "The exact scope and responsibilities are defined in the project proposal.",
    link: { label: "Charger Installation & EPC", to: ROUTES.epc },
  },
  {
    id: "software",
    icon: MonitorCog,
    title: "Software & Charging Management Integration",
    intro: "Compatible charging equipment can be integrated with the selected charging software and backend platform.",
    listTitle: "Depending on the platform and agreement, services may support",
    items: [
      "Charging-session management",
      "Charger status visibility",
      "Usage and session reporting",
      "User access and payment workflows",
      "Operational monitoring",
      "Service and fault reporting",
    ],
    note: "Specific features depend on equipment compatibility, software functionality and the contracted scope.",
    visual: true,
  },
  {
    id: "commissioning",
    icon: BadgeCheck,
    title: "Testing & Commissioning",
    intro: "We coordinate the applicable checks and commissioning activities required before handover.",
    body: "The process includes confirming installation readiness, equipment configuration, integration requirements and agreed handover documentation.",
  },
  {
    id: "operations",
    icon: Wrench,
    title: "Operations & Maintenance",
    intro: "Our managed services can include agreed operational support, troubleshooting coordination, maintenance planning and annual maintenance contracts.",
    note: "Service levels, response times, warranty responsibilities and exclusions are established in the relevant agreement.",
    link: { label: "Discuss managed services", to: contactHref("managed") },
  },
];

export default function Solutions() {
  return (
    <>
      <Seo
        title="EV Charging Infrastructure Solutions | Halt & Charge"
        description="Site feasibility, electrical infrastructure, EV charger procurement, civil & electrical EPC, software integration, commissioning and operations & maintenance — coordinated by Halt & Charge."
      />
      <PageHero
        testid="solutions-hero"
        overline="Our solutions"
        title="Complete EV Charging"
        highlight="Infrastructure Solutions."
        subtitle="From Planning and Deployment to Ongoing Support"
        intro={["Halt & Charge helps businesses plan, implement and support EV charging infrastructure through a coordinated set of technical and operational services."]}
        primary={{ label: "Discuss Your Requirements", to: contactHref("infrastructure") }}
        secondary={{ label: "Fleet & Corporate Charging", to: ROUTES.fleet }}
        watermark="SOLUTIONS"
      />

      <section className="relative py-20 md:py-28 border-t border-white/5" data-testid="solutions-list">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12">
          {/* Sticky index */}
          <nav className="hidden lg:block lg:col-span-3" aria-label="Solutions">
            <div className="sticky top-32 space-y-1">
              {solutions.map((s, i) => (
                <a key={s.id} href={`#${s.id}`} className="flex items-center gap-4 py-2.5 text-sm text-white/55 hover:text-neon transition">
                  <span className="font-mono text-[10px] text-white/30">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              ))}
            </div>
          </nav>

          <div className="lg:col-span-9 space-y-6">
            {solutions.map((s, i) => (
              <Reveal key={s.id} id={s.id} className="scroll-mt-28 metallic-border bg-ink-900/70 backdrop-blur p-7 md:p-10" data-testid={`solution-${s.id}`}>
                <div className={s.visual ? "grid xl:grid-cols-2 gap-10" : ""}>
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="w-12 h-12 flex items-center justify-center bg-neon/10 border border-neon/30">
                        <s.icon className="w-5 h-5 text-neon" strokeWidth={1.5} />
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.32em] text-white/40">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">{s.title}</h2>
                    <p className="text-white/70 leading-relaxed max-w-2xl">{s.intro}</p>
                    {s.body && <p className="mt-4 text-white/60 leading-relaxed max-w-2xl">{s.body}</p>}
                    {s.items && (
                      <div className="mt-7">
                        <p className="meta-label mb-4">{s.listTitle}</p>
                        <BulletList items={s.items} columns={s.visual ? 1 : 2} />
                      </div>
                    )}
                    {s.note && <Note className="mt-7">{s.note}</Note>}
                    {s.link && (
                      <Link to={s.link.to} className="mt-7 inline-flex items-center gap-2 font-mono text-[12px] uppercase text-neon hover:text-white transition">
                        {s.link.label} <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}
                  </div>
                  {s.visual && <SampleDashboard />}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        testid="solutions-cta"
        title="Discuss Your Infrastructure"
        highlight="Requirements."
        text="Share your site, objectives and timeline. Our team will review your requirements and discuss a suitable scope."
        primary={{ label: "Discuss Your Infrastructure Requirements", to: contactHref("infrastructure") }}
        secondary={{ label: "Request an EPC Consultation", to: ROUTES.epc }}
      />
    </>
  );
}

function SampleDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      className="self-center relative border border-white/10 bg-ink p-5 shadow-[0_30px_80px_-20px_rgba(0,255,102,0.15)]"
      aria-label="Illustrative charging management interface with sample data"
      data-testid="sample-dashboard"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-neon" />
        </div>
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/40">CHARGING MANAGEMENT</span>
        <span className="font-mono text-[9px] px-2 py-1 border border-white/15 text-white/50">SAMPLE DATA</span>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { l: "Chargers", v: "4 / 4" },
          { l: "Sessions", v: "18" },
          { l: "Energy", v: "312 kWh" },
        ].map((s) => (
          <div key={s.l} className="bg-white/[0.02] border border-white/5 p-3">
            <p className="font-mono text-[9px] tracking-[0.2em] text-white/40 mb-1 uppercase">{s.l}</p>
            <p className="font-display text-lg font-semibold">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/[0.02] border border-white/5 p-3 mb-4">
        <p className="font-mono text-[9px] tracking-[0.2em] text-white/40 mb-2">SESSIONS · 24H</p>
        <svg viewBox="0 0 400 100" className="w-full h-20">
          <defs>
            <linearGradient id="sample-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00FF66" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#00FF66" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,80 L40,64 L80,70 L120,48 L160,58 L200,36 L240,46 L280,26 L320,40 L360,20 L400,28 L400,100 L0,100 Z" fill="url(#sample-g)" />
          <path d="M0,80 L40,64 L80,70 L120,48 L160,58 L200,36 L240,46 L280,26 L320,40 L360,20 L400,28" fill="none" stroke="#00FF66" strokeWidth="2" />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { id: "DC-01", st: "Charging" },
          { id: "DC-02", st: "Available" },
          { id: "AC-03", st: "Charging" },
          { id: "AC-04", st: "Fault reported" },
        ].map((c) => (
          <div key={c.id} className="bg-white/[0.02] border border-white/5 p-3 flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-white/50">{c.id}</p>
              <p className="text-sm">{c.st}</p>
            </div>
            <span className={`w-2 h-2 rounded-full ${c.st === "Charging" ? "bg-neon animate-pulse" : c.st === "Available" ? "bg-white/40" : "bg-amber-400"}`} />
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[9px] text-white/35">ILLUSTRATIVE INTERFACE · FEATURES DEPEND ON THE SELECTED PLATFORM</p>
    </motion.div>
  );
}
