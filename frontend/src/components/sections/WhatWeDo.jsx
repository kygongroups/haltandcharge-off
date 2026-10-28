import React from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Network, Briefcase, PlugZap, Building2, Truck, MonitorCog, ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import { ROUTES } from "@/lib/site";

const useTilt = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-50, 50], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-50, 50], [-6, 6]), { stiffness: 200, damping: 20 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };
  return { rx, ry, onMove, onLeave };
};

const cards = [
  {
    icon: Network,
    tag: "INFRASTRUCTURE",
    title: "EV Charging Infrastructure Development",
    desc: "We coordinate site feasibility, infrastructure planning, electrical requirements, charger deployment and commissioning based on project needs.",
    cta: { label: "Explore Infrastructure Solutions", to: ROUTES.solutions },
  },
  {
    icon: Briefcase,
    tag: "FRANCHISE",
    title: "EV Charging Franchise",
    desc: "Explore a structured business opportunity with a defined infrastructure package, implementation support and agreed operational services.",
    cta: { label: "Become a Franchise Partner", to: ROUTES.franchise },
  },
  {
    icon: PlugZap,
    tag: "EPC",
    title: "Turnkey Charger Installation",
    desc: "We support businesses and property owners with charger selection, electrical infrastructure, installation and software integration.",
    cta: { label: "Request an Installation Consultation", to: ROUTES.epc },
  },
  {
    icon: Building2,
    tag: "PROPERTY",
    title: "Property Partnerships",
    desc: "We work with suitable landowners, hotels, resorts, restaurants and commercial properties to evaluate EV charging opportunities.",
    cta: { label: "Partner With Us", to: ROUTES.partner },
  },
  {
    icon: Truck,
    tag: "FLEET & CORPORATE",
    title: "Fleet & Corporate Charging",
    desc: "We help businesses evaluate charging infrastructure for fleet vehicles, employee parking, commercial operations and other business requirements.",
    cta: { label: "Discuss Fleet Charging", to: ROUTES.fleet },
  },
  {
    icon: MonitorCog,
    tag: "MANAGED SERVICES",
    title: "Managed Charging Services",
    desc: "We provide agreed software integration, operational monitoring, maintenance coordination and support services for deployed charging infrastructure.",
    cta: { label: "Explore Managed Services", to: `${ROUTES.solutions}#operations` },
  },
];

function TiltCard({ children, testid }) {
  const { rx, ry, onMove, onLeave } = useTilt();
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="relative h-full"
      data-testid={testid}
    >
      {children}
    </motion.div>
  );
}

export default function WhatWeDo() {
  return (
    <section id="what-we-do" data-testid="section-what-we-do" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-8 mb-14 items-end">
          <SectionHeader
            className="lg:col-span-7"
            overline="What we do"
            title="Complete EV Charging Solutions"
            highlight="Under One Roof."
          />
          <div className="lg:col-span-5 space-y-4 text-white/60 font-body leading-relaxed">
            <p>
              The development of an EV charging station involves more than installing a charger. It requires suitable
              planning, electrical infrastructure, equipment selection, software integration and operational readiness.
            </p>
            <p>
              Halt & Charge coordinates these essential elements to help customers move from an initial idea to a
              commissioned charging facility.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1200px]">
          {cards.map((c, i) => (
            <TiltCard key={c.title} testid={`service-card-${i}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
                className="relative h-full p-8 md:p-9 metallic-border bg-gradient-to-b from-ink-700/50 to-ink-900 overflow-hidden group min-h-[360px] flex flex-col"
              >
                <div className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full bg-neon/5 blur-3xl group-hover:bg-neon/10 transition" />
                <span className="font-mono text-[10px] tracking-[0.32em] text-neon mb-6 relative z-10">{c.tag}</span>
                <c.icon className="w-11 h-11 text-white mb-7 relative z-10" strokeWidth={1.2} />
                <h3 className="font-display text-2xl font-semibold mb-4 relative z-10 leading-snug">{c.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed relative z-10">{c.desc}</p>
                <div className="mt-auto pt-8 relative z-10">
                  <Link
                    to={c.cta.to}
                    className="pt-6 border-t border-white/10 flex items-center justify-between gap-4 font-mono text-[11px] uppercase text-white/70 hover:text-neon transition"
                    data-testid={`service-card-cta-${i}`}
                  >
                    <span>{c.cta.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-neon flex-shrink-0" />
                  </Link>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
