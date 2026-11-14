import React from "react";

// Halfway into the 40px side padding of the 1280px content column.
const BEAM_OFFSET = "max(20px, calc((100vw - 1280px) / 2 + 20px))";

// Site-wide backdrop behind the content: a faint grid, soft green light and one thin grey beam.
// Shows through sections without their own background (cards and `bg-soft` sections sit on top of it).
export default function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgb(var(--brand)/0.07)_0%,_transparent_55%)]" />
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid-lines" />
      {/* Thin vertical beam in the right margin, so it never crosses text */}
      <div className="hidden md:block absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-fg/10 to-transparent" style={{ right: BEAM_OFFSET }} />
      {/* Bottom glow */}
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] rounded-full bg-brand/5 blur-[140px]" />
    </div>
  );
}
