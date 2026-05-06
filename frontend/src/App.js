import React, { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import HubConcept from "@/components/sections/HubConcept";
import SetupTimeline from "@/components/sections/SetupTimeline";
import Solutions from "@/components/sections/Solutions";
import FranchiseHorizontal from "@/components/sections/FranchiseHorizontal";
import Technology from "@/components/sections/Technology";
import Investment from "@/components/sections/Investment";
import Revenue from "@/components/sections/Revenue";
import Operations from "@/components/sections/Operations";
import Locations from "@/components/sections/Locations";
import HowItWorks from "@/components/sections/HowItWorks";
import Partnership from "@/components/sections/Partnership";
import WhyChoose from "@/components/sections/WhyChoose";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import GridBackground from "@/components/GridBackground";
import useLenis from "@/hooks/useLenis";

function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="App relative bg-ink text-white min-h-screen overflow-x-hidden">
      <LoadingScreen show={loading} />
      <GridBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <HubConcept />
        <SetupTimeline />
        <Solutions />
        <FranchiseHorizontal />
        <Technology />
        <Investment />
        <Revenue />
        <Operations />
        <Locations />
        <HowItWorks />
        <Partnership />
        <WhyChoose />
        <FinalCTA />
        <Footer />
      </main>
    </div>
  );
}

export default App;
