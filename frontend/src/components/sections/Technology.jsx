import React from "react";
import { Cable, SplitSquareHorizontal, ReceiptIndianRupee, Activity } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";
import Note from "@/components/site/Note";

// Keep these claims in step with what the selected charger and software platform actually support.
const FEATURES = [
  {
    icon: Cable,
    title: "Open standard (OCPP 1.6J / 2.0.1)",
    desc: "We use chargers and software that follow OCPP, the open industry standard. Your station isn't locked to one charger brand or one software company.",
  },
  {
    icon: SplitSquareHorizontal,
    title: "Smart power sharing",
    desc: "When two cars charge at once, the available power is shared between them automatically, so you get the most from your electricity connection without going over its limit.",
  },
  {
    icon: ReceiptIndianRupee,
    title: "Automatic billing and GST",
    desc: "Every charging session is billed automatically, with GST invoices and settlement reports, so there's no manual paperwork.",
  },
  {
    icon: Activity,
    title: "Remote monitoring and auto-recovery",
    desc: "Chargers are watched remotely. Many faults clear with an automatic or remote restart, and if they don't, our team is alerted to arrange a visit.",
  },
];

const GUNS = [
  { id: "Gun 1 · CCS2", status: "Charging", kw: "72 kW", dot: "bg-brand" },
  { id: "Gun 2 · CCS2", status: "Charging", kw: "48 kW", dot: "bg-brand" },
];

function SampleDashboard() {
  return (
    <div className="card p-5 md:p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]" aria-label="Example partner dashboard with sample data" data-testid="sample-dashboard">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-line">
        <p className="text-base font-medium text-fg">Partner dashboard</p>
        <span className="text-sm font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">Example screen · sample data</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { l: "Sessions today", v: "18" },
          { l: "Energy today", v: "312 kWh" },
          { l: "Chargers online", v: "1 / 1" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl bg-soft p-3">
            <p className="text-sm text-fg-subtle">{s.l}</p>
            <p className="mt-1 text-lg md:text-xl font-normal text-fg">{s.v}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-soft p-3">
        <p className="text-sm text-fg-subtle mb-2">Sessions in the last 24 hours</p>
        <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="w-full h-20" aria-hidden="true">
          <path d="M0,72 L40,58 L80,64 L120,42 L160,52 L200,30 L240,40 L280,22 L320,36 L360,16 L400,24 L400,90 L0,90 Z" className="fill-brand-soft" />
          <path d="M0,72 L40,58 L80,64 L120,42 L160,52 L200,30 L240,40 L280,22 L320,36 L360,16 L400,24" fill="none" className="stroke-brand" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="mt-4 rounded-xl border border-line p-3">
        <p className="text-sm text-fg-subtle">Power sharing · 120 kW charger</p>
        <div className="mt-2 flex h-3 rounded-full overflow-hidden" aria-hidden="true">
          <span className="bg-brand" style={{ width: "60%" }} />
          <span className="bg-brand-soft" style={{ width: "40%" }} />
        </div>
        <div className="mt-3 space-y-2">
          {GUNS.map((g) => (
            <div key={g.id} className="flex items-center justify-between text-[15px]">
              <span className="flex items-center gap-2 text-fg">
                <span className={`w-2.5 h-2.5 rounded-full ${g.dot}`} /> {g.id}
              </span>
              <span className="text-fg-muted">
                {g.status} · <strong className="text-fg">{g.kw}</strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Technology({ id = "technology" }) {
  return (
    <section id={id} data-testid="section-technology" className="scroll-mt-20 py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeader
          overline="Charging software"
          title="Smart software that"
          highlight="runs your station."
          intro="Behind every charger is software that starts sessions, takes payments, shares power and spots problems early. Here's what it does for you, in plain words."
        />
        <div className="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-7 relative lg:sticky lg:top-32">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 md:-inset-10 rounded-[32px]"
              style={{ background: "radial-gradient(60% 60% at 50% 50%, rgb(var(--brand) / 0.08), rgb(var(--brand) / 0))" }}
            />
            <div className="relative">
              <SampleDashboard />
            </div>
          </Reveal>
          <div className="lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {FEATURES.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 0.05} className="flex gap-4 py-6">
                  <span className="icon-tile">
                    <f.icon className="w-5 h-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-lg font-normal text-fg">{f.title}</h3>
                    <p className="mt-1.5 text-base text-fg-muted leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Note className="mt-6">
              Exact features depend on the charger model and software platform chosen for your station. They are listed in
              your proposal.
            </Note>
          </div>
        </div>
      </div>
    </section>
  );
}
