import React from "react";
import { Check } from "lucide-react";

export default function BulletList({ items, columns = 1, check = false, className = "" }) {
  return (
    <ul className={`grid gap-3 ${columns === 2 ? "sm:grid-cols-2 gap-x-8" : ""} ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm md:text-[15px] text-white/75 leading-relaxed">
          {check ? (
            <Check className="w-4 h-4 text-neon mt-1 flex-shrink-0" />
          ) : (
            <span className="mt-2.5 w-1.5 h-1.5 bg-neon rounded-full flex-shrink-0" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
