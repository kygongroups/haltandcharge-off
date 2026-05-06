import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowRight, MapPin, Phone, Globe, Check } from "lucide-react";

const investmentRanges = ["₹8 – 12L", "₹12 – 18L", "₹20L+"];

export default function FinalCTA() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    ownsLand: "yes",
    investment: investmentRanges[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    // No backend - simulate success
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
    setForm({ name: "", phone: "", email: "", city: "", ownsLand: "yes", investment: investmentRanges[0], message: "" });
  };

  return (
    <section id="contact" data-testid="section-final-cta" className="relative py-28 md:py-40 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid opacity-30" />
      <div className="absolute -top-40 -right-40 w-[60vw] h-[60vw] bg-neon/10 blur-[140px] rounded-full" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left side - massive heading */}
          <div className="lg:col-span-5">
            <p className="overline mb-5">// LET'S BUILD</p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[0.95] tracking-tight">
              <span className="text-gradient-metal">Start your</span>
              <br />
              <span className="text-gradient-neon">EV charging</span>
              <br />
              <span className="text-gradient-metal">hub today.</span>
            </h2>
            <p className="mt-6 text-white/65 max-w-md font-body">
              Join Halt & Charge and build a future-ready EV business. Submit your enquiry — our team will reach out within 24 hours.
            </p>

            <div className="mt-10 space-y-4 text-sm text-white/70 font-body">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-neon mt-1 flex-shrink-0" />
                <p>
                  Mars Venue, 5/577, Velachery Main Rd,<br />
                  VGP Layout, Medavakkam,<br />
                  Chennai, Tamil Nadu – 600100
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-neon" />
                <a href="tel:+919944000198" data-testid="contact-phone" className="hover:text-neon transition">+91 99440 00198</a>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-neon" />
                <a href="https://www.haltandcharge.com" data-testid="contact-website" className="hover:text-neon transition">www.haltandcharge.com</a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="metallic-border bg-ink-900/80 backdrop-blur-xl p-7 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-px bg-neon" />
              <p className="font-mono text-[10px] tracking-[0.32em] text-neon mb-6">// FRANCHISE ENQUIRY</p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="py-16 text-center"
                  >
                    <div className="w-16 h-16 mx-auto rounded-full bg-neon/20 border border-neon flex items-center justify-center mb-6">
                      <Check className="w-7 h-7 text-neon" />
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold mb-3">Enquiry Received.</h3>
                    <p className="text-white/65 max-w-sm mx-auto">
                      Our franchise team will contact you within 24 hours. Welcome to the EV future.
                    </p>
                  </motion.div>
                ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={onSubmit}
                  className="space-y-6"
                  data-testid="franchise-form"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field label="Full Name" testid="form-name">
                      <input required value={form.name} onChange={update("name")} type="text" placeholder="Your name" className="form-input" data-testid="input-name" />
                    </Field>
                    <Field label="Phone" testid="form-phone">
                      <input required value={form.phone} onChange={update("phone")} type="tel" placeholder="+91 ..." className="form-input" data-testid="input-phone" />
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field label="Email" testid="form-email">
                      <input required value={form.email} onChange={update("email")} type="email" placeholder="you@example.com" className="form-input" data-testid="input-email" />
                    </Field>
                    <Field label="City" testid="form-city">
                      <input required value={form.city} onChange={update("city")} type="text" placeholder="Chennai" className="form-input" data-testid="input-city" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field label="Do you own land/location?" testid="form-land">
                      <select value={form.ownsLand} onChange={update("ownsLand")} className="form-input" data-testid="input-land">
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                        <option value="exploring">Exploring</option>
                      </select>
                    </Field>
                    <Field label="Investment Range" testid="form-investment">
                      <select value={form.investment} onChange={update("investment")} className="form-input" data-testid="input-investment">
                        {investmentRanges.map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </Field>
                  </div>

                  <Field label="Message" testid="form-message">
                    <textarea rows="3" value={form.message} onChange={update("message")} placeholder="Tell us about your interest..." className="form-input resize-none" data-testid="input-message" />
                  </Field>

                  <button type="submit" data-testid="submit-franchise-form" className="btn-primary w-full sm:w-auto">
                    <Send className="w-4 h-4" />
                    Submit Franchise Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-white/40">
                    BY SUBMITTING, YOU AGREE TO BE CONTACTED BY HALT & CHARGE TEAM.
                  </p>
                </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          background: transparent;
          color: #fff;
          border: 0;
          border-bottom: 1px solid rgba(255,255,255,0.18);
          padding: 12px 0;
          font-family: 'Manrope', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 200ms ease;
        }
        .form-input:focus {
          border-bottom-color: #00FF66;
        }
        .form-input::placeholder { color: rgba(255,255,255,0.3); }
        select.form-input { background: #0A0C0A; }
        select.form-input option { background: #0A0C0A; color: #fff; }
      `}</style>
    </section>
  );
}

function Field({ label, children, testid }) {
  return (
    <label className="block" data-testid={testid}>
      <span className="font-mono text-[10px] tracking-[0.3em] text-white/45 uppercase block mb-2">{label}</span>
      {children}
    </label>
  );
}
