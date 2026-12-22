import React from "react";
import Seo from "@/components/site/Seo";
import Hero from "@/components/sections/Hero";
import WaysToWork from "@/components/sections/WaysToWork";
import SiteFitChecker from "@/components/sections/SiteFitChecker";
import HubBlueprint from "@/components/sections/HubBlueprint";
import WhyChoose from "@/components/sections/WhyChoose";
import HowWeWork from "@/components/sections/HowWeWork";
import Technology from "@/components/sections/Technology";
import GeoFocus from "@/components/sections/GeoFocus";
import HomeFaq from "@/components/sections/HomeFaq";
import FinalCta from "@/components/sections/FinalCta";
import { ALL_FAQS } from "@/lib/faqs";

export default function Home() {
  return (
    <>
      <Seo
        title="Halt & Charge | EV Charging Stations & Franchise Across South India"
        description="Turn your land or property into an EV charging station. Halt & Charge checks your site, arranges the electricity connection, installs the charger and supports you after launch, across South India."
        faqItems={ALL_FAQS}
      />
      <Hero />
      <WaysToWork />
      <SiteFitChecker />
      <div className="bg-soft border-y border-line">
        <HubBlueprint />
      </div>
      <WhyChoose />
      <HowWeWork />
      <Technology />
      <GeoFocus />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
