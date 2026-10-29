import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/site/Seo";
import { ROUTES } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Halt & Charge" description="The page you are looking for could not be found." />
      <section className="min-h-[80svh] flex items-center bg-soft pt-28 pb-20" data-testid="not-found">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <p className="eyebrow mb-5">Error 404</p>
          <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-fg">
            Sorry, we can't find <span className="text-brand">that page.</span>
          </h1>
          <p className="mt-5 text-lg text-fg-muted max-w-md">It may have moved, or the link may be wrong.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to={ROUTES.home} className="btn-primary">Back to home <ArrowRight className="w-4 h-4" /></Link>
            <Link to={ROUTES.contact} className="btn-secondary">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
