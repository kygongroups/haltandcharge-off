// Categorized B2C (Home AC EV Chargers) and B2B (DC Fast Chargers & EV Infrastructure) FAQs
// used across Home, product/service pages, Resources, and FAQPage JSON-LD structured data.

export const HOME_AC_B2C_FAQS = [
  {
    q: "What is a Home AC EV charger and how is it better than a regular 15A socket?",
    a: "A Home AC EV charger (typically 3.3 kW, 7.4 kW, 11 kW, or 22 kW Type 2 wallbox) is a dedicated EV charging unit built for continuous, high-load daily charging. Unlike an ordinary 15A domestic socket, it provides faster charging, built-in surge and earth-fault protection, thermal monitoring, and weather-resistant housing.",
  },
  {
    q: "Which electric cars and two-wheelers work with Home AC EV chargers?",
    a: "Most electric cars sold in India—including models from Tata, MG, Hyundai, Mahindra, Kia, and BYD—use the standard Type 2 AC connector for home and workplace charging. Compatible sockets and AC charging set-ups can also be planned for electric two-wheelers and three-wheelers.",
  },
  {
    q: "How long does it take to charge an EV at home with an AC charger?",
    a: "Charging time depends on your EV battery size, the vehicle's onboard charger limit, and the charger rating. A 7.4 kW Home AC charger typically adds around 35–45 km of range per hour and can recharge most passenger EVs overnight in 5 to 8 hours.",
  },
  {
    q: "What electrical supply and sanctioned load do I need for a Home AC charger?",
    a: "A 3.3 kW or 7.4 kW Home AC EV charger works on a standard single-phase connection, while 11 kW and 22 kW AC chargers require a three-phase supply. During our site check, we inspect your electricity bill, sanctioned load, and wiring to ensure your home supply can safely support the charger.",
  },
  {
    q: "Can I install a Home AC EV charger in an apartment, villa, or gated community?",
    a: "Yes. AC chargers can be installed in independent houses, villas, and covered or open apartment parking bays. For apartments and RWAs, chargers can be wired to your individual meter or set up with smart RFID/app metering so electricity usage is billed accurately.",
  },
  {
    q: "Are Home AC EV chargers safe to use in rain, heat, and outdoor parking?",
    a: "Yes. Properly installed AC wallbox chargers feature weather-resistant enclosures along with dedicated MCB/RCCB protection, proper earthing, and automatic cut-offs for over-voltage, under-voltage, over-current, and overheating.",
  },
  {
    q: "What is included in Halt & Charge's Home AC EV charger installation?",
    a: "Our installation service covers a pre-installation site check, load verification, wall or pedestal mounting, dedicated cabling from your distribution board, earthing and safety switchgear, testing, and commissioning—with every item clearly confirmed in your quotation.",
  },
  {
    q: "How much does a Home AC EV charger and installation cost?",
    a: "The total cost depends on the charger capacity (3.3 kW, 7.4 kW, 11 kW, or 22 kW), distance from your meter or distribution panel, cabling, and any earthing or civil work required. We share a transparent, itemized quote after checking your parking spot.",
  },
  {
    q: "Do Home AC chargers include smart app controls, warranty, and after-sales support?",
    a: "Depending on the model selected, smart AC chargers support mobile app or RFID access, scheduled off-peak charging, and session energy logs. Every installation is backed by manufacturer warranty terms and local support from our team across South India.",
  },
];

export const DC_FAST_B2B_FAQS = [
  {
    q: "What is the difference between AC chargers and DC fast chargers for businesses?",
    a: "AC chargers (7.4 kW–22 kW) are cost-effective for long-dwell locations like offices, hotels, and staff parking where vehicles stay for hours. DC fast chargers (30 kW, 60 kW, 120 kW+) bypass the car's onboard converter to deliver high-power CCS2 charging—taking many EVs from 20% to 80% in 30 to 60 minutes for highway hubs, fuel stations, and commercial fleets.",
  },
  {
    q: "What are the site and space requirements for a commercial DC fast charging station?",
    a: "A standard 120 kW DC fast-charging hub needs around 1,000 sq ft or more for two charging bays and a canopy, safe entry and exit from a busy road or highway, and good visibility. Properties with nearby restrooms, food, or retail—such as hotels, restaurants, and fuel stations—perform especially well.",
  },
  {
    q: "What electricity supply and EB connection are required for DC fast chargers?",
    a: "A 120 kW DC fast charger typically requires around 150 kVA of power capacity. If your existing low-tension (LT) supply does not have enough spare load, a load upgrade or a high-tension (HT) connection with a dedicated transformer is planned. Halt & Charge prepares and follows up the electricity board (EB) paperwork and EV tariff application for you.",
  },
  {
    q: "How much does an EV charging franchise or commercial DC station cost?",
    a: "Halt & Charge's standard 120 kW DC fast-charger Franchise Investment is ₹25 lakh, covering the charger, canopy, electrical panel, EB connection coordination, installation, charging software set-up, and 2-year maintenance support. Final GST and any site-specific works such as a transformer are confirmed in your quotation and agreement.",
  },
  {
    q: "What B2B partnership models does Halt & Charge offer for landowners and businesses?",
    a: "Landowners, hotels, fuel stations, malls, and commercial operators can choose from four flexible models: invest and run an EV charging franchise, lease parking space to us, hire us for turnkey EPC charger installation, or explore custom revenue-sharing arrangements across South India.",
  },
  {
    q: "How does a commercial EV charging station generate revenue, and is income guaranteed?",
    a: "Station revenue equals units of electricity sold (kWh) multiplied by your charging tariff, minus electricity bills, land rent, staffing, maintenance, taxes, payment fees, and any financing costs. Income is never guaranteed—it depends on real driver traffic and utilization—and we help you assess site viability honestly before you invest.",
  },
  {
    q: "What does Halt & Charge's turnkey EV charging EPC service include?",
    a: "Our end-to-end EPC (Engineering, Procurement, and Construction) service covers site feasibility, electrical load design, charger procurement, panels, cabling, earthing, civil works where agreed, EB connection coordination, OCPP software integration, safety testing, and final commissioning.",
  },
  {
    q: "How do OCPP charging software, UPI payments, and fleet management work?",
    a: "Compatible chargers connect via OCPP to central charging software that handles remote start/stop, UPI and digital payments, automatic GST receipts, smart power sharing between vehicles, fault alerts, and fleet usage reporting.",
  },
  {
    q: "What maintenance, uptime support, and AMC options are available after launch?",
    a: "Franchise packages include 2-year maintenance support as agreed, and our managed services team offers remote diagnostics, preventive maintenance, spare-part coordination, and Annual Maintenance Contracts (AMCs) for commercial hubs, workplaces, and EV fleets.",
  },
];

export const ALL_FAQS = [...HOME_AC_B2C_FAQS, ...DC_FAST_B2B_FAQS];

export const FAQ_CATEGORIES = [
  {
    id: "b2c-home-ac",
    number: "01",
    badge: "B2C • Residential & Personal EV",
    title: "Home AC EV Chargers – B2C FAQs",
    description: "Everything homeowners, apartment residents, and individual EV drivers need to know about AC wallbox chargers, home load requirements, safety, and installation.",
    items: HOME_AC_B2C_FAQS,
    ctaPrompt: "Need help choosing or installing a Home AC EV charger?",
    enquireLabel: "Enquire Now",
    enquireType: "epc",
  },
  {
    id: "b2b-dc-infra",
    number: "02",
    badge: "B2B • Commercial, Fleet & Franchise",
    title: "DC Fast Chargers & EV Infrastructure – B2B FAQs",
    description: "Answers for franchise investors, landowners, hotels, fleets, and businesses planning 60 kW–120 kW+ DC fast chargers, EB connections, EPC, and OCPP software.",
    items: DC_FAST_B2B_FAQS,
    ctaPrompt: "Planning a DC fast charger, fleet depot, or EV franchise?",
    enquireLabel: "Enquire Now",
    enquireType: "infrastructure",
  },
];
