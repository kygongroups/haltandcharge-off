import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, LandPlot, Hotel, Fuel, Building2, Truck, Network, ArrowRight } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import { ROUTES } from "@/lib/site";

const segments = [
  { icon: Briefcase, label: "Entrepreneurs and franchise investors" },
  { icon: LandPlot, label: "Landowners and commercial property owners" },
  { icon: Hotel, label: "Hotels, resorts and hospitality businesses" },
  { icon: Fuel, label: "Restaurants, fuel stations and roadside businesses" },
  { icon: Building2, label: "Commercial real-estate developers" },
  { icon: Truck, label: "Corporate offices and fleet operators" },
  { icon: Network, label: "Businesses planning their own charging networks" },
];

export default function WhoWeServe() {
  return (
    <section data-testid="section-who-we-serve" className="relative py-28 md:py-40 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <SectionHeader overline="Who we serve" title="EV Charging Solutions for" highlight="Different Business Needs." />
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          {segments.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.6 }}
              className="flex items-center gap-5 p-6 metallic-border bg-ink-900/60 backdrop-blur"
              data-testid={`segment-${i}`}
            >
              <span className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-neon/10 border border-neon/30">
                <s.icon className="w-5 h-5 text-neon" strokeWidth={1.5} />
              </span>
              <span className="font-display text-lg font-semibold leading-snug">{s.label}</span>
            </motion.div>
          ))}
          <Link
            to={ROUTES.contact}
            className="flex items-center justify-between gap-5 p-6 bg-neon text-black hover:bg-neon-400 transition group"
            data-testid="segment-cta"
          >
            <span className="font-display text-lg font-semibold leading-snug">Not sure where you fit? Talk to our team.</span>
            <ArrowRight className="w-5 h-5 flex-shrink-0 group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </div>
    </section>
  );
}
