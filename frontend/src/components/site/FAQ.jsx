import React from "react";
import { Plus } from "lucide-react";

export default function FAQ({ items, testid = "faq" }) {
  return (
    <div className="card divide-y divide-line px-5 md:px-7" data-testid={testid}>
      {items.map((item, i) => (
        <details key={item.q} className="group" data-testid={`${testid}-item-${i}`}>
          <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="text-lg font-normal text-fg">{item.q}</span>
            <span className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-full bg-brand-light text-brand">
              <Plus className="w-5 h-5 transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>
          <p className="pb-5 pr-4 md:pr-14 text-base text-fg-muted leading-relaxed max-w-3xl">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
