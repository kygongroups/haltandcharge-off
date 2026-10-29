import React from "react";
import { Check } from "lucide-react";

export default function BulletList({ items, columns = 1, check = false, className = "" }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2 gap-x-8" : ""} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base text-fg-muted leading-relaxed">
          {check ? (
            <Check className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" strokeWidth={2.5} />
          ) : (
            <span className="mt-2.5 w-2 h-2 bg-brand rounded-full flex-shrink-0" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
