import React from "react";
import { Info } from "lucide-react";

export default function Note({ children, title, className = "" }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border border-brand-soft bg-brand-light px-4 py-3.5 ${className}`}>
      <Info className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
      <p className="text-[15px] text-fg-muted leading-relaxed">
        {title && <strong className="text-fg font-medium">{title} </strong>}
        {children}
      </p>
    </div>
  );
}
