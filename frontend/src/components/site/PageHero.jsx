import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
});

// CTA targets starting with "#" scroll within the page; anything else is a route.
function HeroCta({ cta, primary }) {
  const cls = primary ? "btn-primary" : "btn-secondary";
  const content = (
    <>
      {cta.label}
      {primary && <ArrowRight className="w-4 h-4" />}
    </>
  );
  return cta.to.startsWith("#") ? (
    <a href={cta.to} className={cls} data-testid={cta.testid}>{content}</a>
  ) : (
    <Link to={cta.to} className={cls} data-testid={cta.testid}>{content}</Link>
  );
}

export default function PageHero({ overline, title, highlight, subtitle, intro = [], primary, secondary, aside, testid }) {
  return (
    <section data-testid={testid} className="relative border-b border-line pt-32 pb-16 md:pt-40 md:pb-20">
      <div className={`max-w-[1280px] mx-auto px-5 md:px-10 ${aside ? "grid lg:grid-cols-12 gap-10 lg:gap-12 items-center" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "max-w-3xl"}>
          {overline && (
            <motion.p {...fade(0.05)} className="eyebrow mb-5">
              {overline}
            </motion.p>
          )}
          <motion.h1 {...fade(0.1)} className="text-4xl sm:text-5xl font-normal leading-[1.1] tracking-tight text-fg">
            {title}
            {highlight && <span className="block text-brand">{highlight}</span>}
          </motion.h1>
          {subtitle && (
            <motion.p {...fade(0.15)} className="mt-5 text-xl md:text-2xl font-normal text-fg">
              {subtitle}
            </motion.p>
          )}
          {intro.map((p, i) => (
            <motion.p key={p} {...fade(0.2 + i * 0.05)} className="mt-4 max-w-2xl text-lg text-fg-muted leading-relaxed">
              {p}
            </motion.p>
          ))}
          {(primary || secondary) && (
            <motion.div {...fade(0.3)} className="mt-8 flex flex-col sm:flex-row gap-3">
              {primary && <HeroCta cta={primary} primary />}
              {secondary && <HeroCta cta={secondary} />}
            </motion.div>
          )}
        </div>
        {aside && (
          <motion.div {...fade(0.3)} className="lg:col-span-5">
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
