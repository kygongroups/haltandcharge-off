import React from "react";
import { Info } from "lucide-react";

export default function Note({ children, title, className = "" }) {
  return (
    <div className={`flex items-start gap-3 border-l-2 border-neon/50 bg-neon/[0.04] px-4 py-3 ${className}`}>
      <Info className="w-4 h-4 text-neon mt-0.5 flex-shrink-0" />
      <p className="text-sm text-white/65 leading-relaxed">
        {title && <strong className="text-white/90 font-semibold">{title} </strong>}
        {children}
      </p>
    </div>
  );
}
