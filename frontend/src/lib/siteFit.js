// Site-fit options and the quick first-impression check, shared by the homepage checker and the enquiry form.
// Plain-language feedback only: no income, ROI or payback figures (PRD content rules). Thresholds are rough
// guides for a 120 kW DC set-up; every site is confirmed on a visit.

export const SITE_TYPES = [
  { value: "highway", label: "Land on a highway or main road", setup: "dc" },
  { value: "fuel", label: "Fuel station", setup: "dc" },
  { value: "mall", label: "Mall or commercial parking", setup: "mixed" },
  { value: "retail", label: "Shop, restaurant or café", setup: "retail" },
  { value: "hotel", label: "Hotel or resort", setup: "destination" },
  { value: "city", label: "Land or building in a town or city", setup: "dc" },
  { value: "depot", label: "Office, factory or fleet depot", setup: "fleet" },
  { value: "other", label: "Something else / not sure", setup: "general" },
];

export const PLOT_SIZES = [
  { value: "small", label: "Less than 1,000 sq ft", hint: "About 1–2 car spaces" },
  { value: "medium", label: "1,000 – 3,000 sq ft", hint: "A few car spaces" },
  { value: "large", label: "3,000 – 10,000 sq ft", hint: "A large plot or car park" },
  { value: "xl", label: "More than 10,000 sq ft", hint: "About ¼ acre or more" },
  { value: "unknown", label: "Not sure", hint: "We can check it for you" },
];

export const POWER_LEVELS = [
  { value: "low", label: "Normal shop or home supply (under 50 kVA)" },
  { value: "mid", label: "Commercial supply (50 – 150 kVA)" },
  { value: "high", label: "150 kVA or more" },
  { value: "ht", label: "Own transformer or HT connection" },
  { value: "unknown", label: "Not sure" },
];

export const optionLabel = (options, value) => options.find((o) => o.value === value)?.label || "";

const SETUPS = {
  dc: {
    title: "DC fast charging station",
    desc: "One 120 kW DC fast charger with parking for two cars, the same set-up as our franchise package. Suits places where drivers stop for a short break.",
  },
  mixed: {
    title: "Fast chargers plus AC chargers",
    desc: "DC fast chargers for quick top-ups, and slower AC chargers for customers who park for a few hours.",
  },
  destination: {
    title: "AC chargers for guests, with an optional fast charger",
    desc: "Guests charge overnight or during a meal on slower AC chargers. A DC fast charger can be added if you are on a busy road.",
  },
  retail: {
    title: "AC or DC charging, depending on how long customers stay",
    desc: "If customers stay under an hour and you are on a busy road, a DC fast charger suits best. For longer stays, AC chargers are enough.",
  },
  fleet: {
    title: "Fleet and staff charging",
    desc: "Chargers sized to your vehicles and shift timings, so they are charged and ready when you need them.",
  },
  general: {
    title: "We'll suggest a set-up after a short chat",
    desc: "Tell us a little about the place and how people use it, and our team will suggest what fits.",
  },
};

const LOCATION = {
  highway: ["good", "Highways and main roads are where drivers most need fast charging."],
  fuel: ["good", "Drivers already stop at fuel stations, so charging fits in naturally."],
  mall: ["good", "Shoppers park for a while, which suits charging."],
  hotel: ["good", "Guests stay for hours, which suits slower, lower-cost charging."],
  retail: ["check", "Works best if you are on a busy road or customers stay a while."],
  city: ["check", "Depends on traffic and parking nearby. We'll look at the area."],
  depot: ["good", "Charging where your vehicles already park is usually the simplest option."],
  other: ["unknown", "Tell us more about the place and we'll take a look."],
};

function spaceCheck(plot, setup) {
  if (!plot || plot === "unknown") return ["unknown", "Not sure of the size? Share a map pin and we'll check it."];
  if (plot === "small") return ["check", "A small space. It may fit one charger in an existing parking spot. We'd check how cars get in and out."];
  if (plot === "medium") return ["good", setup === "dc" ? "Enough room for a fast charger with two parking spaces." : "Enough room for a few chargers."];
  if (plot === "large") return ["good", "Room for several chargers and a waiting area."];
  return ["good", "Room for a full charging hub: several chargers, a waiting lounge and refreshments."];
}

function powerCheck(power, setup) {
  if (!power || power === "unknown") {
    return ["unknown", "Not sure? Look for “sanctioned load” or “contract demand” on your electricity bill, or we can check it on a visit."];
  }
  const big = power === "high" || power === "ht";
  if (setup === "dc" || setup === "mixed") {
    if (big) return ["good", "Your supply looks big enough for a 120 kW fast charger, which needs about 150 kVA. We'll confirm how much is free."];
    if (power === "mid") return ["check", "A 120 kW fast charger needs about 150 kVA, so your supply will likely need an upgrade. That's common, and we handle the electricity board (EB) application."];
    return ["check", "You'll need a new or upgraded electricity connection, and possibly a transformer. That's common for charging stations, and we help plan it."];
  }
  if (setup === "fleet") {
    if (power === "low") return ["check", "Enough for a few slow chargers. Larger fleets usually need a supply upgrade."];
    return ["good", "A good starting point. We'll size the chargers to your vehicles and shifts."];
  }
  if (power === "low") return ["check", "May be enough for one or two AC chargers, depending on what else runs on the supply."];
  if (power === "mid") return ["good", "Enough for several AC chargers. A fast charger may need an upgrade."];
  return ["good", "Enough for AC chargers, and likely a fast charger too."];
}

const toCheck = (key, label, [status, text]) => ({ key, label, status, text });

// Returns null until a site type is chosen. `location` (a map link or address) is optional and only used by the form.
export function assessSite({ site, plot, power, location }) {
  const type = SITE_TYPES.find((t) => t.value === site);
  if (!type) return null;

  const checks = [
    toCheck("location", "Location", LOCATION[type.value]),
    toCheck("space", "Space", spaceCheck(plot, type.setup)),
    toCheck("power", "Electricity", powerCheck(power, type.setup)),
  ];
  if (location !== undefined) {
    checks.push(
      toCheck(
        "pin",
        "Map pin",
        location.trim()
          ? ["good", "Thanks. We'll use this to check road access and the nearest electricity line."]
          : ["unknown", "Add a Google Maps link or address so we can check road access."],
      ),
    );
  }

  const unknown = checks.filter((c) => c.status === "unknown").length;
  const toReview = checks.filter((c) => c.status === "check").length;
  const headline =
    unknown >= 2 ? "We need a few more details" : toReview ? "Promising, with a few things to check" : "Looks like a good fit";

  return {
    headline,
    setup: SETUPS[type.setup],
    checks,
    enquiryType: type.setup === "fleet" ? "fleet" : "property",
  };
}

// One-line summary saved with the enquiry, so the team sees what the visitor was told.
export const fitSummary = (fit) =>
  `${fit.headline}. Suggested: ${fit.setup.title}. ${fit.checks
    .map((c) => `${c.label}: ${{ good: "OK", check: "to check", unknown: "unknown" }[c.status]}`)
    .join(", ")}.`;
