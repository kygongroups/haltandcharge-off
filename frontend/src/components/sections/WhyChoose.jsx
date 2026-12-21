import React from "react";
import { Check, LandPlot, Wallet, Store, ScanSearch, FileSignature, Handshake } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";

// Who does what on a franchise station, in the same terms as the Franchise page.
const YOU = [
  { icon: LandPlot, text: "Provide a suitable site, owned or leased" },
  { icon: Wallet, text: "Pay for the package and the electricity bills" },
  { icon: Store, text: "Run the station day to day, with our guidance" },
];

const US = [
  "Check the site and plan the layout",
  "Prepare the electricity board (EB) paperwork and follow it up",
  "Supply and install the charger, canopy and panel",
  "Set up the charging software for payments and monitoring",
  "Test everything and switch the station on",
  "2-year maintenance support and guidance after launch, as agreed",
];

const PROMISES = [
  { icon: FileSignature, title: "Clear costs, no surprises", desc: "Before work starts, we explain what's included, what isn't, who pays for what and what support you get." },
  { icon: ScanSearch, title: "Planned for your site", desc: "Every site is different. We look at your space, power supply, traffic and budget before suggesting anything." },
  { icon: Handshake, title: "Support after launch", desc: "We stay with you after the station opens, with 2-year maintenance support and guidance as agreed in your contract." },
];

export default function WhyChoose() {
  return (
    <section id="why-us" data-testid="section-why-choose" className="py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeader
          overline="Why Halt & Charge"
          title="You bring the site."
          highlight="We take care of the rest."
          intro="A charging station usually means dealing with a charger supplier, an electrical contractor, the electricity board, a software company and a maintenance team. With us, it's one team and one number to call."
        />

        <Reveal className="mt-12 card overflow-hidden grid lg:grid-cols-12" data-testid="who-does-what">
          <div className="lg:col-span-5 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-line">
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-fg-subtle">What you do</p>
            <ul className="mt-6 space-y-5">
              {YOU.map((item) => (
                <li key={item.text} className="flex items-start gap-4">
                  <span className="icon-tile">
                    <item.icon className="w-5 h-5" />
                  </span>
                  <span className="pt-2 text-base md:text-lg text-fg leading-snug">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 p-6 md:p-10 bg-brand-light/60">
            <p className="text-sm font-medium uppercase tracking-[0.08em] text-brand-dark">What we do</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {US.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-brand text-on-brand flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-base text-fg leading-snug">{text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 pt-5 border-t border-brand-soft text-sm text-fg-muted">
              Shown for a franchise station. The exact split is set out in your agreement.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-8 md:gap-10">
          {PROMISES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05} className="flex gap-4" data-testid={`why-card-${i}`}>
              <p.icon className="w-6 h-6 mt-0.5 text-brand flex-shrink-0" strokeWidth={1.8} />
              <div>
                <h3 className="text-lg text-fg">{p.title}</h3>
                <p className="mt-1.5 text-base text-fg-muted leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
