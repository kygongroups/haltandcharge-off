import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, PlugZap, Truck } from "lucide-react";
import { ROUTES } from "@/lib/site";

const paths = [
  { icon: Briefcase, label: "I want to start an EV charging franchise", to: ROUTES.franchise },
  { icon: PlugZap, label: "I want to install chargers at my property", to: ROUTES.epc },
  { icon: Truck, label: "I want charging infrastructure for my business", to: ROUTES.fleet },
];

export default function PathFinder() {
  return (
    <section data-testid="section-path-finder" className="relative py-16 md:py-20 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-8 items-center">
        <p className="lg:col-span-4 text-white/70 leading-relaxed">
          Whether you want to start an EV charging franchise, install chargers at your property or develop charging
          infrastructure for your business, we help you explore the right solution for your requirements.
        </p>
        <div className="lg:col-span-8 grid sm:grid-cols-3 gap-3">
          {paths.map((p, i) => (
            <motion.div
              key={p.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <Link
                to={p.to}
                data-testid={`path-${i}`}
                className="h-full flex flex-col gap-5 p-5 metallic-border bg-ink-900/70 hover:bg-neon/[0.06] transition group"
              >
                <p.icon className="w-5 h-5 text-neon" />
                <span className="font-display text-base font-semibold leading-snug">{p.label}</span>
                <ArrowRight className="mt-auto w-4 h-4 text-white/40 group-hover:text-neon group-hover:translate-x-1 transition" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
