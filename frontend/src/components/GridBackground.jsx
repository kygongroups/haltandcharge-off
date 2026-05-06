import React from "react";

export default function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,255,102,0.06)_0%,_transparent_55%)]" />
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-50" />
      {/* Vertical beams */}
      <div className="absolute left-[18%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon/20 to-transparent" />
      <div className="absolute right-[14%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      {/* Bottom glow */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] rounded-full bg-neon/10 blur-[140px]" />
    </div>
  );
}
