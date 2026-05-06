import React from "react";

const LOGO = "https://customer-assets.emergentagent.com/job_2f9dd385-cbe8-4e64-8d0d-0b7281bdf415/artifacts/17ohlebd_Halt_Charger_Logo.jpg";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative border-t border-white/5 py-14 bg-ink">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex items-start gap-4">
            <img src={LOGO} alt="Halt & Charge" className="w-14 h-14 object-cover rounded-sm ring-1 ring-white/10" />
            <div>
              <p className="font-display font-bold text-lg">HALT & CHARGE</p>
              <p className="font-mono text-[10px] tracking-[0.32em] text-neon mt-1">REDEFINING THE WAY YOU RECHARGE</p>
              <p className="text-sm text-white/55 mt-3 max-w-sm">
                EV charging station franchise & lifestyle hubs across Tamil Nadu and India.
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] tracking-[0.32em] text-white/45 mb-4">EXPLORE</p>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#about" className="hover:text-neon">About</a></li>
              <li><a href="#hubs" className="hover:text-neon">Hub Concept</a></li>
              <li><a href="#franchise" className="hover:text-neon">Franchise</a></li>
              <li><a href="#investment" className="hover:text-neon">Investment</a></li>
              <li><a href="#tech" className="hover:text-neon">Technology</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] tracking-[0.32em] text-white/45 mb-4">REACH US</p>
            <p className="text-sm text-white/70">+91 99440 00198</p>
            <p className="text-sm text-white/70">www.haltandcharge.com</p>
            <p className="text-xs text-white/45 mt-3">Mars Venue, Velachery Main Rd, Medavakkam, Chennai – 600100</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-[10px] tracking-[0.32em] text-white/35">
          <span>© {new Date().getFullYear()} HALT & CHARGE · ALL RIGHTS RESERVED</span>
          <span>EV CHARGING FRANCHISE · INDIA</span>
        </div>
      </div>
    </footer>
  );
}
