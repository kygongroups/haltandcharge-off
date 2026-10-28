import React from "react";
import Reveal from "@/components/site/Reveal";

export default function SectionHeader({ overline, title, highlight, intro, align = "left", className = "" }) {
  const center = align === "center";
  const paragraphs = intro ? (Array.isArray(intro) ? intro : [intro]) : [];
  return (
    <Reveal className={`${center ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {overline && <p className="overline mb-5">{overline}</p>}
      <h2 className="font-display text-[34px] md:text-5xl lg:text-[56px] font-bold leading-[1.05] tracking-tight">
        {title && <span className="text-gradient-metal">{title}</span>}
        {title && highlight && " "}
        {highlight && <span className="text-gradient-neon">{highlight}</span>}
      </h2>
      {paragraphs.map((p) => (
        <p key={p} className={`mt-6 text-white/65 font-body leading-relaxed max-w-2xl ${center ? "mx-auto" : ""}`}>
          {p}
        </p>
      ))}
    </Reveal>
  );
}
