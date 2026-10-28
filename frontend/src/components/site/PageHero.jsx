import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fade = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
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

export default function PageHero({ overline, title, highlight, subtitle, intro = [], primary, secondary, watermark, aside, testid }) {
  return (
    <section data-testid={testid} className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[55vw] h-[55vw] bg-neon/10 blur-[140px] rounded-full pointer-events-none" />
      {watermark && (
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center select-none">
          <span
            className="font-display font-black tracking-tight text-[20vw] leading-[0.8] whitespace-nowrap"
            style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}
          >
            {watermark}
          </span>
        </div>
      )}

      <div className={`relative max-w-[1400px] mx-auto px-5 md:px-10 ${aside ? "grid lg:grid-cols-12 gap-12 items-center" : ""}`}>
        <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
          {overline && (
            <motion.p {...fade(0.1)} className="overline mb-6">
              {overline}
            </motion.p>
          )}
          <motion.h1
            {...fade(0.2)}
            className="font-display text-[40px] sm:text-5xl lg:text-[64px] font-extrabold leading-[1.02] tracking-tight"
          >
            <span className="text-gradient-metal">{title}</span>
            {highlight && (
              <>
                {" "}
                <span className="text-gradient-neon">{highlight}</span>
              </>
            )}
          </motion.h1>
          {subtitle && (
            <motion.p {...fade(0.3)} className="mt-6 font-display text-xl md:text-2xl font-medium text-white/85">
              {subtitle}
            </motion.p>
          )}
          {intro.map((p, i) => (
            <motion.p key={p} {...fade(0.35 + i * 0.05)} className="mt-5 max-w-2xl text-base md:text-lg text-white/65 leading-relaxed">
              {p}
            </motion.p>
          ))}
          {(primary || secondary) && (
            <motion.div {...fade(0.5)} className="mt-9 flex flex-col sm:flex-row gap-3">
              {primary && <HeroCta cta={primary} primary />}
              {secondary && <HeroCta cta={secondary} />}
            </motion.div>
          )}
        </div>
        {aside && (
          <motion.div {...fade(0.45)} className="lg:col-span-5">
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
