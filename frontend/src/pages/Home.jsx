import React from "react";
import Seo from "@/components/site/Seo";
import Hero from "@/components/sections/Hero";
import PathFinder from "@/components/sections/PathFinder";
import WhatWeDo from "@/components/sections/WhatWeDo";
import WhyChoose from "@/components/sections/WhyChoose";
import WhoWeServe from "@/components/sections/WhoWeServe";
import HowWeWork from "@/components/sections/HowWeWork";
import GeoFocus from "@/components/sections/GeoFocus";
import CtaBand from "@/components/site/CtaBand";
import { ROUTES } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Seo
        title="Halt & Charge | EV Charging Infrastructure Development & Managed Services"
        description="Halt & Charge helps businesses, entrepreneurs, property owners and fleet operators develop EV charging infrastructure across South India — from site feasibility and EPC to software integration and managed services."
      />
      <Hero />
      <PathFinder />
      <WhatWeDo />
      <WhyChoose />
      <WhoWeServe />
      <HowWeWork />
      <GeoFocus />
      <CtaBand
        testid="home-final-cta"
        overline="Let's talk"
        title="Have an EV Charging"
        highlight="Opportunity in Mind?"
        text="Whether you are planning an EV charging franchise, evaluating a property, installing chargers or developing fleet infrastructure, our team is ready to understand your requirements."
        primary={{ label: "Get a Consultation", to: ROUTES.contact }}
        secondary={{ label: "Contact Our Team", to: ROUTES.contact }}
      />
    </>
  );
}
