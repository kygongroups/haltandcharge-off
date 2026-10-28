import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import { ROUTES } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Halt & Charge" description="The page you are looking for could not be found." />
      <section className="relative min-h-[80svh] flex items-center pt-28 pb-20" data-testid="not-found">
        <div className="absolute inset-0 bg-cyber-grid opacity-40" />
        <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
          <p className="overline mb-6">404</p>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight">
            <span className="text-gradient-metal">Page not</span> <span className="text-gradient-neon">found.</span>
          </h1>
          <p className="mt-6 text-white/65 max-w-md">The page you're looking for doesn't exist or has moved.</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link to={ROUTES.home} className="btn-primary">Back to Home <ArrowRight className="w-4 h-4" /></Link>
            <Link to={ROUTES.contact} className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
