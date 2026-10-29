import React from "react";
import { Link } from "react-router-dom";
import { PlugZap, FileText, MessagesSquare, MapPinned, Construction, ArrowRight, MapPin, Zap, Car } from "lucide-react";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import SectionHeader from "@/components/site/SectionHeader";
import FeatureCard from "@/components/site/FeatureCard";
import Reveal from "@/components/site/Reveal";
import CtaBand from "@/components/site/CtaBand";
import StationMap from "@/components/site/StationMap";
import { contactHref } from "@/lib/site";
import { STATIONS, STATION_STATUS } from "@/lib/stations";

// Stations come from lib/stations.js, which also drives the network maps. Publish only sites the client has approved.
const projects = STATIONS;

const showcase = [
  { icon: PlugZap, title: "Finished installations", desc: "What we built, which chargers were used, and real photos of the site." },
  { icon: FileText, title: "Project stories", desc: "The challenges on each site, what we decided and what we learned." },
  { icon: MessagesSquare, title: "Partner experiences", desc: "Real feedback from our customers and partners, shared with their permission." },
  { icon: MapPinned, title: "Open charging stations", desc: "Once stations are open, their location, chargers and opening hours." },
];

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects | Halt & Charge"
        description="EV charging projects and installations by Halt & Charge, each clearly labelled as open, being built or planned."
      />
      <PageHero
        testid="projects-hero"
        overline="Our projects"
        title="Our work,"
        highlight="shown honestly."
        intro={[
          "The charging stations we're building and running, each with its real status. Photos and details are added as each station is finished.",
        ]}
      />

      <section className="py-16 md:py-24" data-testid="projects-list">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeader overline="Project status" title="Every project," highlight="clearly labelled." />
            <div className="flex flex-wrap gap-2" data-testid="status-legend">
              {Object.values(STATION_STATUS).map((s) => (
                <span key={s.label} className={`text-sm font-medium px-3 py-1.5 rounded-full border ${s.cls}`}>{s.label}</span>
              ))}
            </div>
          </div>

          {projects.length ? (
            <div className="mt-10 grid lg:grid-cols-12 gap-6 items-start">
              <ul className="lg:col-span-7 space-y-4">
                {projects.map((p, i) => (
                  <Reveal as="li" key={p.id} delay={i * 0.05} className="card p-6 md:p-7" data-testid={`project-${i}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="text-xl md:text-2xl font-normal text-fg">{p.name}</h3>
                      <span className={`text-sm font-medium px-3 py-1 rounded-full border ${STATION_STATUS[p.status].cls}`}>
                        {STATION_STATUS[p.status].label}
                      </span>
                    </div>
                    <p className="mt-2 flex items-start gap-2 text-base text-fg-muted">
                      <MapPin className="w-4 h-4 mt-1 text-brand flex-shrink-0" /> {p.place}
                    </p>
                    <p className="mt-4 text-base text-fg leading-relaxed">{p.summary}</p>
                    <div className="mt-5 pt-5 border-t border-line flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-soft border border-line px-3 py-1 text-[15px] text-fg">
                        <Zap className="w-4 h-4 text-brand" /> {p.power}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-soft border border-line px-3 py-1 text-[15px] text-fg">
                        <Car className="w-4 h-4 text-brand" /> {p.bays} cars charge at once
                      </span>
                    </div>
                  </Reveal>
                ))}
              </ul>
              <Reveal className="lg:col-span-5 lg:sticky lg:top-28" delay={0.1}>
                <StationMap showList={false} />
              </Reveal>
            </div>
          ) : (
            <Reveal className="mt-10 card p-8 md:p-14 text-center" data-testid="projects-empty">
              <span className="icon-tile mx-auto">
                <Construction className="w-6 h-6" />
              </span>
              <h3 className="mt-5 text-2xl md:text-3xl font-normal text-fg">Our first projects will appear here soon.</h3>
              <p className="mt-3 text-lg text-fg-muted max-w-xl mx-auto leading-relaxed">
                We only show projects once they're verified and approved for publishing, each with its real status. We never
                show a planned site as an open station.
              </p>
              <Link to={contactHref("infrastructure")} className="btn-primary mt-8">
                Discuss your project <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-soft py-16 md:py-24" data-testid="projects-showcase">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <SectionHeader overline="Coming to this page" title="What you'll" highlight="find here." />
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {showcase.map((s, i) => (
              <FeatureCard key={s.title} {...s} delay={(i % 3) * 0.05} testid={`showcase-${i}`} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        testid="projects-cta"
        title={projects.length ? "Planning something similar?" : "Planning a charging project?"}
        text="Whether it's a charging station, chargers at your property or fleet charging, our team is happy to talk it through."
        primary={{ label: "Discuss your project", to: contactHref("infrastructure") }}
      />
    </>
  );
}
