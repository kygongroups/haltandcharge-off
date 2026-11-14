import React, { useState } from "react";
import { Zap, Sofa, Coffee, Check } from "lucide-react";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/site/Reveal";

const ZONES = [
  {
    id: "charging",
    icon: Zap,
    title: "Charging zone",
    tag: "Included in the franchise package",
    desc: "The heart of the station. Drivers park under the canopy and plug in.",
    items: [
      "Covered canopy with a 120 kW DC fast charger",
      "Parking for two cars to charge at the same time",
      "Electrical panel and wiring",
      "A transformer, if your electricity supply needs one (confirmed in your quotation)",
    ],
  },
  {
    id: "lounge",
    icon: Sofa,
    title: "Comfort lounge",
    tag: "Optional, where the site allows",
    desc: "Many drivers wait 30 minutes or more while charging. A clean, comfortable place to sit makes them choose your station and come back.",
    items: ["Seating and a waiting area", "Clean restrooms", "Drinking water"],
  },
  {
    id: "refresh",
    icon: Coffee,
    title: "Refreshments",
    tag: "Optional, where the site allows",
    desc: "Tea, coffee and snacks give drivers something to do while they wait, and can bring more customers to your business.",
    items: ["Tea, coffee and snacks", "Vending machines for drinks and essentials", "Space for a small café if the plot allows"],
  },
];

// Plan colours follow the site theme (CSS variables in index.css). The road keeps its own fixed dark grey.
const v = (name, alpha) => `rgb(var(--${name})${alpha ? ` / ${alpha}` : ""})`;
const INK = {
  surface: v("surface"),
  ground: v("soft"),
  line: v("line"),
  border: v("line-strong"),
  shape: v("fg-subtle", 0.3),
  plot: v("fg-subtle", 0.6),
  detail: v("fg-soft"),
  text: v("fg"),
  brand: v("brand"),
  tint: v("brand-light"),
  onBrand: v("on-brand"),
};

const zoneStyle = (active) => ({
  fill: active ? INK.tint : INK.surface,
  stroke: active ? INK.brand : INK.border,
  strokeWidth: active ? 3 : 1.5,
});

function Badge({ x, y, n, active }) {
  return (
    <g>
      <circle cx={x} cy={y} r="18" fill={active ? INK.brand : INK.detail} />
      <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill={active ? INK.onBrand : INK.surface}>{n}</text>
    </g>
  );
}

// Top-down example plan. Decorative for screen readers: the zone buttons beside it carry the same information.
function Plan({ active, onSelect }) {
  const zoneProps = (id) => ({ onClick: () => onSelect(id), onMouseEnter: () => onSelect(id), style: { cursor: "pointer" } });
  return (
    <svg viewBox="0 0 800 520" className="w-full h-auto" aria-hidden="true" data-testid="hub-plan">
      <defs>
        <marker id="hub-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#fff" />
        </marker>
      </defs>

      {/* Plot and road */}
      <rect x="20" y="20" width="760" height="400" rx="16" fill={INK.ground} stroke={INK.plot} strokeWidth="2" strokeDasharray="10 7" />
      <rect x="0" y="430" width="800" height="90" fill="#404040" />
      <line x1="0" y1="470" x2="800" y2="470" stroke="#fff" strokeWidth="3" strokeDasharray="30 22" opacity="0.7" />
      <text x="400" y="506" textAnchor="middle" fontSize="18" fontWeight="600" fill="#fff">Main road or highway</text>
      <line x1="110" y1="500" x2="110" y2="392" stroke="#fff" strokeWidth="4" markerEnd="url(#hub-arrow)" />
      <line x1="690" y1="392" x2="690" y2="500" stroke="#fff" strokeWidth="4" markerEnd="url(#hub-arrow)" />
      <text x="128" y="414" fontSize="17" fontWeight="600" fill={INK.detail}>Entry</text>
      <text x="672" y="414" textAnchor="end" fontSize="17" fontWeight="600" fill={INK.detail}>Exit</text>

      {/* Zone 1: charging */}
      <g {...zoneProps("charging")}>
        <rect x="36" y="96" width="446" height="288" rx="16" {...zoneStyle(active === "charging")} />
        {/* Transformer and panel */}
        <rect x="52" y="132" width="96" height="84" rx="6" fill={INK.ground} stroke={INK.detail} strokeWidth="2" strokeDasharray="5 4" />
        <path d="M100 148 L88 176 L104 176 L94 202" fill="none" className="stroke-amber-700 dark:stroke-amber-500" strokeWidth="4" strokeLinejoin="round" />
        <text x="100" y="236" textAnchor="middle" fontSize="15" fill={INK.detail}>Transformer</text>
        <text x="100" y="254" textAnchor="middle" fontSize="15" fill={INK.detail}>(if needed)</text>
        <rect x="70" y="282" width="60" height="62" rx="6" fill={INK.line} stroke={INK.detail} strokeWidth="2" />
        <line x1="82" y1="300" x2="118" y2="300" stroke={INK.detail} strokeWidth="2" />
        <line x1="82" y1="314" x2="118" y2="314" stroke={INK.detail} strokeWidth="2" />
        <text x="100" y="366" textAnchor="middle" fontSize="15" fill={INK.detail}>Panel</text>
        {/* Canopy, bays, cars and charger */}
        <rect x="172" y="116" width="294" height="252" rx="10" fill="none" stroke={INK.detail} strokeWidth="2" />
        <rect x="186" y="156" width="104" height="196" rx="6" fill={INK.surface} stroke={INK.border} strokeWidth="2" />
        <rect x="348" y="156" width="104" height="196" rx="6" fill={INK.surface} stroke={INK.border} strokeWidth="2" />
        <rect x="200" y="176" width="76" height="152" rx="22" fill={INK.shape} />
        <rect x="362" y="176" width="76" height="152" rx="22" fill={INK.shape} />
        <rect x="300" y="196" width="38" height="88" rx="6" fill={INK.text} />
        <rect x="307" y="208" width="24" height="18" rx="2" className="fill-[#00FF66] dark:fill-[#0B7A3B]" />
        <path d="M300 250 C 288 250, 284 236, 276 236" fill="none" stroke={INK.text} strokeWidth="3" />
        <path d="M338 250 C 350 250, 354 236, 362 236" fill="none" stroke={INK.text} strokeWidth="3" />
        <text x="319" y="144" textAnchor="middle" fontSize="16" fontWeight="600" fill={INK.text}>Charging canopy</text>
        <Badge x={64} y={110} n={1} active={active === "charging"} />
      </g>

      {/* Zone 2: lounge */}
      <g {...zoneProps("lounge")}>
        <rect x="508" y="40" width="252" height="176" rx="16" {...zoneStyle(active === "lounge")} />
        <text x="634" y="80" textAnchor="middle" fontSize="18" fontWeight="600" fill={INK.text}>Comfort lounge</text>
        <rect x="532" y="104" width="64" height="30" rx="10" fill={INK.shape} />
        <rect x="532" y="150" width="64" height="30" rx="10" fill={INK.shape} />
        <circle cx="634" cy="142" r="20" fill={INK.line} stroke={INK.detail} strokeWidth="2" />
        <rect x="676" y="104" width="62" height="76" rx="6" fill={INK.ground} stroke={INK.detail} strokeWidth="2" />
        <text x="707" y="148" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK.detail}>WC</text>
        <Badge x={536} y={54} n={2} active={active === "lounge"} />
      </g>

      {/* Zone 3: refreshments */}
      <g {...zoneProps("refresh")}>
        <rect x="508" y="236" width="252" height="148" rx="16" {...zoneStyle(active === "refresh")} />
        <text x="634" y="276" textAnchor="middle" fontSize="18" fontWeight="600" fill={INK.text}>Refreshments</text>
        <rect x="532" y="296" width="110" height="40" rx="6" fill={INK.line} stroke={INK.detail} strokeWidth="2" />
        <circle cx="560" cy="316" r="9" className="fill-amber-700 dark:fill-amber-500" />
        <circle cx="590" cy="316" r="9" className="fill-amber-700 dark:fill-amber-500" />
        <rect x="664" y="292" width="34" height="74" rx="4" fill={INK.text} />
        <rect x="704" y="292" width="34" height="74" rx="4" fill={INK.text} />
        <rect x="670" y="300" width="22" height="14" rx="2" className="fill-[#00FF66] dark:fill-[#0B7A3B]" />
        <rect x="710" y="300" width="22" height="14" rx="2" className="fill-[#00FF66] dark:fill-[#0B7A3B]" />
        <Badge x={536} y={250} n={3} active={active === "refresh"} />
      </g>
    </svg>
  );
}

export default function HubBlueprint() {
  const [active, setActive] = useState("charging");
  const zone = ZONES.find((z) => z.id === active);

  return (
    <section id="station-layout" data-testid="section-hub-blueprint" className="py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeader
          overline="Station layout"
          title="What a Halt & Charge station"
          highlight="looks like."
          intro="Our stations are planned around three zones. The charging zone is the core of our franchise package. A lounge and refreshments are added where the site allows. Tap a zone to see what's in it."
        />

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-7 card p-4 md:p-6">
            <Plan active={active} onSelect={setActive} />
            <p className="mt-3 text-sm text-fg-subtle">Example layout. Your layout depends on the plot, road access and electricity supply.</p>
          </Reveal>

          <div className="lg:col-span-5">
            <div role="tablist" aria-label="Station zones" className="grid grid-cols-3 gap-2">
              {ZONES.map((z, i) => (
                <button
                  key={z.id}
                  type="button"
                  role="tab"
                  aria-selected={z.id === active}
                  aria-controls="hub-zone-panel"
                  onClick={() => setActive(z.id)}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border-[1.5px] px-2 py-3 text-[15px] font-medium transition ${
                    z.id === active ? "border-brand bg-brand-light text-brand-dark" : "border-line bg-surface text-fg hover:border-fg-subtle"
                  }`}
                  data-testid={`hub-zone-${z.id}`}
                >
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm ${z.id === active ? "bg-brand text-on-brand" : "bg-fg-muted text-surface"}`}>{i + 1}</span>
                  {z.title}
                </button>
              ))}
            </div>

            <div id="hub-zone-panel" role="tabpanel" className="mt-4 card p-6 md:p-7" data-testid="hub-zone-panel">
              <div className="flex items-center gap-3">
                <span className="icon-tile">
                  <zone.icon className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="text-xl font-normal text-fg">{zone.title}</h3>
                  <p className="text-sm font-medium text-brand">{zone.tag}</p>
                </div>
              </div>
              <p className="mt-4 text-base text-fg-muted leading-relaxed">{zone.desc}</p>
              <ul className="mt-4 space-y-2.5">
                {zone.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-base text-fg">
                    <Check className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
