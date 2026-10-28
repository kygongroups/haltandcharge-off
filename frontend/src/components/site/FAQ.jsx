import React from "react";
import { Plus } from "lucide-react";

export default function FAQ({ items, testid = "faq" }) {
  return (
    <div className="border-t border-white/10" data-testid={testid}>
      {items.map((item, i) => (
        <details key={item.q} className="group border-b border-white/10" data-testid={`${testid}-item-${i}`}>
          <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg md:text-xl font-semibold text-white/90 group-hover:text-white transition">
              {item.q}
            </span>
            <span className="w-9 h-9 flex-shrink-0 flex items-center justify-center border border-white/15 group-open:border-neon/60 group-open:bg-neon/10 transition">
              <Plus className="w-4 h-4 text-neon transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>
          <p className="pb-6 pr-14 text-white/65 leading-relaxed max-w-3xl">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
