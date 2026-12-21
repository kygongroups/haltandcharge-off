import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, FileSignature, Briefcase, HardHat, PlugZap, Truck, Car } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";
import { ROUTES } from "@/lib/site";

// Same inclusions and wording as the Franchise page.
const FRANCHISE_INCLUDES = [
  "120 kW DC fast charger",
  "Charging canopy",
  "Electrical panel",
  "EB connection",
  "Installation",
  "Charging software set-up",
  "2-year maintenance support",
];

const PROPERTY_OPTIONS = [
  { icon: FileSignature, title: "Lease your space to us", desc: "On agreed terms" },
  { icon: Briefcase, title: "Run it as a franchise", desc: "With our support" },
  { icon: HardHat, title: "We build it for you", desc: "On your property" },
];

const BUSINESS_LINKS = [
  { icon: PlugZap, title: "Charger installation", desc: "Chargers at your own premises", to: ROUTES.epc },
  { icon: Truck, title: "Fleet and office charging", desc: "Company vehicles and staff parking", to: ROUTES.fleet },
];

function TileLink({ to, children, testid }) {
  return (
    <Link to={to} data-testid={testid} className="group/link inline-flex items-center gap-2 text-base font-medium text-brand hover:text-brand-dark">
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  );
}

const tile = "card h-full p-6 md:p-8 flex flex-col transition-shadow duration-300 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.15)]";

export default function WaysToWork() {
  return (
    <section id="ways-to-work" data-testid="section-ways-to-work" className="scroll-mt-20 bg-soft border-y border-line py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            overline="Ways to work with us"
            title="Whatever you have in mind,"
            highlight="we handle the technical side."
            intro="Run your own station, put land you already own to use, or get chargers for your business. Pick the option closest to you."
          />
          <Link to={ROUTES.solutions} className="btn-secondary self-start md:self-auto flex-shrink-0" data-testid="ways-all-services">
            See all services
          </Link>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-4 md:gap-5">
          {/* Franchise */}
          <Reveal className="lg:col-span-12">
            <div className={`${tile} relative overflow-hidden lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center`} data-testid="path-franchise">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-32 w-96 h-96 rounded-full"
                style={{ background: "radial-gradient(closest-side, rgb(var(--brand) / 0.08), rgb(var(--brand) / 0))" }}
              />
              <div className="relative">
                <p className="text-[15px] font-medium text-brand">EV charging franchise</p>
                <h3 className="mt-2 text-2xl md:text-[32px] font-normal leading-tight tracking-tight text-fg">
                  Start your own EV charging business
                </h3>
                <p className="mt-3 max-w-lg text-base md:text-lg text-fg-muted leading-relaxed">
                  A ready package to open your own fast-charging station. You bring the site, we bring everything needed to get
                  it running. No technical knowledge needed.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link to={ROUTES.franchise} className="btn-primary" data-testid="path-franchise-cta">
                    See the franchise package <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a href="#site-check" className="text-base text-fg-muted hover:text-fg underline-offset-4 hover:underline">
                    Or check your site first
                  </a>
                </div>
              </div>

              <div className="relative mt-8 lg:mt-0 rounded-xl border border-line bg-page p-5 md:p-7">
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pb-5 border-b border-line">
                  <div>
                    <p className="text-sm text-fg-subtle">Franchise Investment</p>
                    <p className="mt-1 text-5xl md:text-[56px] font-normal leading-none tracking-tight text-fg">
                      ₹25<span className="text-3xl md:text-4xl text-fg-muted"> lakh</span>
                    </p>
                  </div>
                  <p className="text-sm text-fg-subtle">Subject to quotation and agreement</p>
                </div>
                <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {FRANCHISE_INCLUDES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] text-fg leading-snug">
                      <Check className="w-4 h-4 mt-0.5 text-brand flex-shrink-0" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Land or property */}
          <Reveal className="lg:col-span-6" delay={0.05}>
            <div className={tile} data-testid="path-property">
              <p className="text-[15px] font-medium text-brand">Land or property owners</p>
              <h3 className="mt-2 text-2xl font-normal leading-snug tracking-tight text-fg">Have land or a property?</h3>
              <p className="mt-2 text-base text-fg-muted leading-relaxed">
                A plot on a main road, a hotel, restaurant, fuel station or car park. Choose how you'd like to work with us.
              </p>
              <ul className="mt-5 grid sm:grid-cols-3 gap-2">
                {PROPERTY_OPTIONS.map((o) => (
                  <li key={o.title} className="flex sm:block items-center gap-3 rounded-lg border border-line bg-page p-3">
                    <o.icon className="w-5 h-5 text-fg-muted flex-shrink-0" />
                    <div>
                      <p className="sm:mt-2 text-[15px] text-fg leading-snug">{o.title}</p>
                      <p className="mt-0.5 text-[13px] text-fg-subtle leading-snug">{o.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <TileLink to={ROUTES.partner} testid="path-property-cta">Partner with us</TileLink>
              </div>
            </div>
          </Reveal>

          {/* Business and fleet */}
          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className={tile} data-testid="path-business">
              <p className="text-[15px] font-medium text-brand">Businesses and fleets</p>
              <h3 className="mt-2 text-2xl font-normal leading-snug tracking-tight text-fg">Need chargers for your business?</h3>
              <p className="mt-2 text-base text-fg-muted leading-relaxed">
                We help choose the right chargers, set up the electricals and install everything, planned around your vehicles and
                working hours.
              </p>
              <div className="mt-5 -mx-2 divide-y divide-line">
                {BUSINESS_LINKS.map((l) => (
                  <Link key={l.to} to={l.to} className="group/row flex items-center gap-3 px-2 py-3 rounded-lg hover:bg-soft transition-colors">
                    <span className="icon-tile">
                      <l.icon className="w-5 h-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-base text-fg">{l.title}</span>
                      <span className="block text-sm text-fg-subtle">{l.desc}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-fg-subtle transition group-hover/row:text-brand group-hover/row:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          {/* EV drivers */}
          <Reveal className="lg:col-span-12" delay={0.1}>
            <div className="card px-6 py-5 md:px-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-6" data-testid="path-driver">
              <span className="icon-tile">
                <Car className="w-5 h-5" />
              </span>
              <p className="flex-1 text-base md:text-lg text-fg">
                Drive an EV? <span className="text-fg-muted">Our first stations are being built on Chennai's ECR, the Tirunelveli bypass and in Kodaikanal. We'll let you know when they open.</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link to={`${ROUTES.drivers}#notify`} className="btn-secondary">Get notified</Link>
                <TileLink to={ROUTES.drivers}>Charging guide</TileLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
