import React from "react";
import SectionHeader from "@/components/site/SectionHeader";
import Steps from "@/components/site/Steps";
import FAQ from "@/components/site/FAQ";
import Note from "@/components/site/Note";

const STEPS = [
  { title: "Check your current supply", desc: "We look at your electricity bill and meter to see your sanctioned load and how much of it is already used." },
  { title: "Work out what's needed", desc: "A 120 kW fast charger needs about 150 kVA. If your supply is smaller, we plan a load increase or a new connection." },
  { title: "Apply to the electricity board", desc: "We prepare and follow up the application with your electricity board (EB), under the EV charging category where available." },
  { title: "Transformer, if needed", desc: "Bigger connections often need their own transformer, set on a plinth or pole with safety fencing and clearances." },
  { title: "Panel, cables and earthing", desc: "We install the electrical panel, cables, safety devices and earthing that connect the supply to the charger." },
  { title: "Inspection and switch-on", desc: "The work is inspected and approved as required, the EB releases the connection, and we test and switch on the charger." },
];

export const POWER_FAQS = [
  {
    q: "Do I need a new transformer?",
    a: "Not always. It depends on how much spare capacity your current supply has. A 120 kW fast charger needs about 150 kVA. Sites that need more than the local low-tension (LT) limit usually need a high-tension (HT) connection with their own transformer. The limit differs from state to state, and we check it on the site visit.",
  },
  {
    q: "Who applies for the electricity connection?",
    a: "We prepare the paperwork and follow up with the electricity board for you. The connection is normally in the name of the site owner or franchise partner, who pays the electricity bills.",
  },
  {
    q: "Is there a special electricity tariff for EV charging?",
    a: "Most states have a separate tariff category for public EV charging stations, which is often lower than the normal commercial rate. We help you apply under the right category.",
  },
  {
    q: "How long does the connection take?",
    a: "It depends on the electricity board, the size of the connection and whether a transformer is needed. A small load increase can take a few weeks; a new HT connection usually takes longer. We give you a realistic timeline after the site visit.",
  },
  {
    q: "Who pays for the transformer and connection charges?",
    a: "Electricity board fees, deposits and any transformer or cabling work are set out in your quotation, so you know the full cost before you commit.",
  },
];

export default function PowerGuide() {
  return (
    <section id="power" data-testid="section-power-guide" className="scroll-mt-20 py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <SectionHeader
          overline="Electricity and grid connection"
          title="How power gets"
          highlight="to your charger."
          intro="The electricity connection is the part most landowners worry about. Here's how it works, step by step. We handle the technical work and the paperwork with you."
        />
        <div className="mt-10">
          <Steps steps={STEPS} testid="power-step" />
        </div>

        <div className="mt-14 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h3 className="text-2xl font-normal text-fg">Electricity and transformer questions</h3>
            <Note className="mt-5">General guidance only. Rules, limits and timelines differ by state and electricity board.</Note>
          </div>
          <div className="lg:col-span-8">
            <FAQ items={POWER_FAQS} testid="power-faq" />
          </div>
        </div>
      </div>
    </section>
  );
}
