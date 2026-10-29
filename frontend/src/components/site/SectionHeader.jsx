import React from "react";
import Reveal from "@/components/site/Reveal";

export default function SectionHeader({ overline, title, highlight, intro, align = "left", className = "" }) {
  const center = align === "center";
  const paragraphs = intro ? (Array.isArray(intro) ? intro : [intro]) : [];
  return (
    <Reveal className={`${center ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      {overline && <p className="eyebrow mb-4">{overline}</p>}
      <h2 className="text-3xl md:text-4xl font-normal leading-tight tracking-tight text-fg text-balance">
        {title}
        {title && highlight && " "}
        {highlight && <span className="text-brand">{highlight}</span>}
      </h2>
      {paragraphs.map((p) => (
        <p key={p} className={`mt-5 text-lg text-fg-muted leading-relaxed max-w-2xl ${center ? "mx-auto" : ""}`}>
          {p}
        </p>
      ))}
    </Reveal>
  );
}
