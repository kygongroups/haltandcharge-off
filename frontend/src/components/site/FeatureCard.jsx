import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/site/Reveal";

export default function FeatureCard({ icon: Icon, title, desc, cta, delay = 0, testid, children }) {
  return (
    <Reveal delay={delay} className="card h-full p-6 md:p-7 flex flex-col" data-testid={testid}>
      {Icon && (
        <span className="icon-tile mb-5">
          <Icon className="w-6 h-6" strokeWidth={1.8} />
        </span>
      )}
      <h3 className="text-xl font-normal leading-snug text-fg mb-2">{title}</h3>
      {desc && <p className="text-base text-fg-muted leading-relaxed">{desc}</p>}
      {children}
      {cta && (
        <Link to={cta.to} className="mt-auto pt-5 inline-flex items-center gap-2 font-medium text-brand hover:text-brand-dark">
          {cta.label}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </Reveal>
  );
}
