import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plug, Wrench, Smartphone, BarChart3, Megaphone, Headphones, MapPinned } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  { icon: Plug, title: "EV Chargers", desc: "Own brand AC & DC chargers." },
  { icon: Wrench, title: "Hub Setup Support", desc: "From civil to commissioning." },
  { icon: Smartphone, title: "Mobile App Access", desc: "Branded driver app integration." },
  { icon: BarChart3, title: "Software Dashboard", desc: "Live monitoring & revenue tracking." },
  { icon: Megaphone, title: "Branding & Marketing", desc: "Launch and growth campaigns." },
  { icon: Headphones, title: "Technical Support", desc: "24×7 partner assistance." },
  { icon: MapPinned, title: "Location & Execution", desc: "Site selection to go-live." },
];

export default function FranchiseHorizontal() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      const totalScroll = track.scrollWidth - window.innerWidth + 80;

      const tween = gsap.to(track, {
        x: () => `-${totalScroll}px`,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="franchise"
      ref={sectionRef}
      data-testid="section-franchise-horizontal"
      className="relative h-screen overflow-hidden border-t border-white/5"
    >
      {/* Outline mega text bg */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
        <h2
          className="font-display font-black tracking-tight text-[24vw] leading-none whitespace-nowrap"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.05)",
          }}
        >
          FRANCHISE
        </h2>
      </div>

      {/* Header */}
      <div className="absolute top-24 md:top-28 left-5 md:left-10 right-5 md:right-10 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="overline mb-3">// WHAT YOU GET</p>
          <h3 className="font-display text-3xl md:text-5xl font-bold tracking-tight">
            <span className="text-gradient-metal">Franchise</span>{" "}
            <span className="text-gradient-neon">Opportunity.</span>
          </h3>
        </div>
        <p className="max-w-md text-white/60 text-sm md:text-base">
          Start your own EV charging hub with full support from Halt & Charge — drag to scroll →
        </p>
      </div>

      {/* Track */}
      <div className="absolute inset-0 flex items-center pt-32">
        <div ref={trackRef} className="flex gap-6 px-5 md:px-10 will-change-transform">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              data-testid={`franchise-benefit-${i}`}
              className="flex-shrink-0 w-[78vw] sm:w-[440px] h-[420px] md:h-[460px] metallic-border bg-ink-900/80 backdrop-blur p-8 md:p-10 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 font-mono text-[10px] tracking-[0.3em] text-white/30 m-6">
                0{i + 1}
              </div>
              <div className="absolute -bottom-1/3 -right-1/4 w-2/3 h-2/3 rounded-full bg-neon/0 group-hover:bg-neon/10 blur-3xl transition duration-700" />
              <div className="relative h-full flex flex-col">
                <div className="w-14 h-14 mb-8 flex items-center justify-center bg-neon/10 border border-neon/30 rounded-sm">
                  <b.icon className="w-6 h-6 text-neon" strokeWidth={1.4} />
                </div>
                <h4 className="font-display text-3xl md:text-4xl font-semibold mb-5">{b.title}</h4>
                <p className="text-white/60 text-base leading-relaxed">{b.desc}</p>
                <div className="mt-auto pt-8 border-t border-white/10 flex justify-between items-center">
                  <span className="font-mono text-[10px] tracking-[0.32em] text-white/40">INCLUDED</span>
                  <span className="text-neon">→</span>
                </div>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-[80vw] sm:w-[440px] h-[420px] md:h-[460px] flex items-center justify-center">
            <a href="#contact" className="btn-primary text-lg" data-testid="franchise-end-cta">
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
