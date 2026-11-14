import React from "react";
import Reveal from "@/components/site/Reveal";

export default function Steps({ steps, testid = "step" }) {
  const cols = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[steps.length] || "lg:grid-cols-3";
  return (
    <ol className={`grid sm:grid-cols-2 ${cols} gap-4`}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.05} className="card p-6" data-testid={`${testid}-${i}`}>
          <span className="w-10 h-10 mb-4 flex items-center justify-center rounded-full bg-brand text-on-brand font-medium">
            {i + 1}
          </span>
          <h3 className="text-lg font-normal text-fg mb-2">{s.title}</h3>
          {s.desc && <p className="text-base text-fg-muted leading-relaxed">{s.desc}</p>}
        </Reveal>
      ))}
    </ol>
  );
}
