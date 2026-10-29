import React from "react";
import SectionHeader from "@/components/site/SectionHeader";
import StationMap from "@/components/site/StationMap";

export default function GeoFocus() {
  return (
    <section id="network" data-testid="section-geo-focus" className="bg-soft border-y border-line py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeader
          overline="Where we work"
          title="Building EV charging"
          highlight="across South India."
          intro="Our first fast-charging stations are being built on Chennai's ECR, the Tirunelveli bypass and in Kodaikanal. We work with landowners, businesses and partners across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana and Puducherry."
        />
        <div className="mt-10">
          <StationMap />
        </div>
      </div>
    </section>
  );
}
