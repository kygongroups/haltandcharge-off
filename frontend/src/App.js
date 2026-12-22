import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingScreen from "@/components/LoadingScreen";
import GridBackground from "@/components/GridBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import ScrollManager from "@/components/site/ScrollManager";
import StickyContact from "@/components/site/StickyContact";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Solutions from "@/pages/Solutions";
import Franchise from "@/pages/Franchise";
import Partner from "@/pages/Partner";
import EPC from "@/pages/EPC";
import Fleet from "@/pages/Fleet";
import Projects from "@/pages/Projects";
import Resources from "@/pages/Resources";
import FAQPage from "@/pages/FAQPage";
import Drivers from "@/pages/Drivers";
import Contact from "@/pages/Contact";
import Legal from "@/pages/Legal";
import NotFound from "@/pages/NotFound";
import useLenis from "@/hooks/useLenis";
import { ROUTES } from "@/lib/site";

function Shell() {
  // The brand intro plays only when landing on the homepage, so campaign landing pages open instantly.
  const [loading, setLoading] = useState(() => window.location.pathname === ROUTES.home);
  useLenis();

  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 2400);
    return () => clearTimeout(t);
  }, [loading]);

  return (
    <div className="App relative bg-page text-fg min-h-screen overflow-x-hidden">
      <LoadingScreen show={loading} />
      <GridBackground />
      <ScrollManager />
      <Navbar />
      <div className="relative z-10">
        <main>
          <Routes>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.about} element={<About />} />
            <Route path={ROUTES.solutions} element={<Solutions />} />
            <Route path={ROUTES.franchise} element={<Franchise />} />
            <Route path={ROUTES.partner} element={<Partner />} />
            <Route path={ROUTES.epc} element={<EPC />} />
            <Route path={ROUTES.fleet} element={<Fleet />} />
            <Route path={ROUTES.projects} element={<Projects />} />
            <Route path={ROUTES.resources} element={<Resources />} />
            <Route path={ROUTES.faq} element={<FAQPage />} />
            <Route path="/faqs" element={<FAQPage />} />
            <Route path={ROUTES.drivers} element={<Drivers />} />
            <Route path={ROUTES.contact} element={<Contact />} />
            <Route path={ROUTES.legal} element={<Legal />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <StickyContact />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
