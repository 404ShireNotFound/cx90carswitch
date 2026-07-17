/* =====================================================================
   Vehicle Switch Analysis — shared data
   All figures are estimates as of July 2026. Cash purchase assumed.
   Re-verify pricing and the actual CX-90 trade-in offer before deciding.
   ===================================================================== */

const FIXED = {
  ownedVehicle: "2025 Mazda CX-90 (mild-hybrid I-6)",
  annualMiles: 13000,
  cx90Mpg: 25,
  gasPrice: 3.95,
  cx90FuelYr: 2054,          // (13,000 / 25) × $3.95
  salesTaxRate: 0.06,        // PA, on price gap after trade-in credit
  titleReg: 200,
};

// CX-90 trade-in value by trade year (confirmed with Jared)
const TRADE_IN = { 2026: 39000, 2027: 34000, 2028: 30000 };

// Candidate models. price26 = 2026 price w/ destination; prices inflate ~3%/yr.
// saveYr = combined annual saving (fuel + estimated insurance).
// ratings (0-10) are subjective editorial scores for the weighting tool.
const MODELS = [
  {
    id: "rav4",
    name: "Toyota RAV4 Hybrid",
    trim: "XLE Premium AWD",
    powertrain: "Hybrid",
    mpg: 39,
    price26: 38950,
    saveYr: 1037,
    fuelSaveYr: 737,
    klass: "Compact SUV",
    downsize: true,
    meetsGoal: true,
    resale: "Strong",
    discount: "Minimal",
    accent: "#E07A5F",
    ratings: { fuel: 10, size: 9, drive: 7, luxury: 7 },
    blurb: "The efficiency and economics leader. Highest mpg, lowest cash to switch, rock-solid resale — but it's in high demand, so expect little room to haggle.",
    pros: [
      "Best fuel economy of the group — 39 mpg combined",
      "Lowest net cash to switch in 2026 (~$150)",
      "Excellent resale value and proven reliability",
      "A true compact downsize from the CX-90",
    ],
    cons: [
      "Supply-constrained (freshly redesigned, hybrid-only) — minimal discount room",
      "Interior materials feel less premium than the Mazda",
      "Ride is a touch firmer and noisier than rivals",
    ],
  },
  {
    id: "cx50",
    name: "Mazda CX-50 Hybrid",
    trim: "Premium",
    powertrain: "Hybrid",
    mpg: 38,
    price26: 39645,
    saveYr: 1003,
    fuelSaveYr: 703,
    klass: "Compact SUV",
    downsize: true,
    meetsGoal: true,
    resale: "Good",
    discount: "Moderate",
    accent: "#C25B3F",
    ratings: { fuel: 9.5, size: 8.5, drive: 9.5, luxury: 9.5 },
    blurb: "Nearly the same economics as the RAV4, but the nicest cabin and the best driving feel here. Staying in the Mazda family may also make the trade simpler.",
    pros: [
      "Near-identical economics to the RAV4 — 38 mpg combined",
      "Best-in-class driving dynamics and the most premium interior",
      "Same-brand trade-in may streamline the deal",
      "Some discount room (~$1,000–$1,200 off MSRP)",
    ],
    cons: [
      "Resale slightly behind the RAV4 and Forester",
      "Less rear-seat and cargo room than the Forester",
      "Hybrid system is newer to Mazda's lineup",
    ],
  },
  {
    id: "forester",
    name: "Subaru Forester Hybrid",
    trim: "Limited Hybrid",
    powertrain: "Hybrid",
    mpg: 35,
    price26: 40000,
    saveYr: 887,
    fuelSaveYr: 587,
    klass: "Compact SUV",
    downsize: true,
    meetsGoal: true,
    resale: "Strong",
    discount: "High",
    accent: "#6B8E7B",
    ratings: { fuel: 8.5, size: 8, drive: 7.5, luxury: 7.5 },
    blurb: "The most room to negotiate and the strongest projected resale — with a roomy, practical, great-visibility cabin. The trade-off is the lowest mpg of the three hybrids.",
    pros: [
      "Most discount room of the group (~$2,000–$3,400 off)",
      "Top projected resale (JD Power #1 compact SUV, 2025)",
      "Outstanding visibility and a roomy, practical cabin",
      "Standard all-wheel drive",
    ],
    cons: [
      "Weakest hybrid mpg of the three (35 combined)",
      "Highest analog price → longest payback (~1.4 yr in 2026)",
      "Less engaging to drive; some CVT drone under load",
    ],
  },
  {
    id: "outback",
    name: "Subaru Outback",
    trim: "Premium (gas)",
    powertrain: "Gas only",
    mpg: 27,
    price26: 36445,
    saveYr: 350,
    fuelSaveYr: 152,
    klass: "Midsize wagon",
    downsize: false,
    meetsGoal: false,
    resale: "Strong",
    discount: "Moderate",
    accent: "#9B8579",
    ratings: { fuel: 5, size: 4, drive: 8, luxury: 7.5 },
    blurb: "Considered and ruled out. It's a comfortable, well-built cruiser, but there's no hybrid, 27 mpg barely beats the CX-90, and it's a midsize — not the smaller car we're after.",
    pros: [
      "Comfortable long-distance cruiser with generous cargo",
      "Strong resale and standard all-wheel drive",
      "Actually returns cash at trade in 2026 (cheapest sticker)",
    ],
    cons: [
      "No hybrid offered — 27 mpg only barely beats the CX-90's 25",
      "It's a midsize wagon, NOT a downsize — fails the core goal",
      "Fuel savings are trivial (~$152/yr)",
    ],
  },
];

/* ---- scenario math (mirrors compute.py) ---- */
function priceForYear(price26, year) {
  return Math.round(price26 * Math.pow(1.03, year - 2026));
}
function scenario(model, year) {
  const price = priceForYear(model.price26, year);
  const gap = price - TRADE_IN[year];
  const tax = FIXED.salesTaxRate * Math.max(gap, 0);
  const netCash = Math.round(gap + tax + FIXED.titleReg);
  const payback = netCash > 0 ? +(netCash / model.saveYr).toFixed(1) : null;
  // cost of waiting vs. trading in 2026
  const gap26 = priceForYear(model.price26, 2026) - TRADE_IN[2026];
  const netCash26 = Math.round(gap26 + FIXED.salesTaxRate * Math.max(gap26, 0) + FIXED.titleReg);
  const forgone = model.saveYr * (year - 2026);
  const costOfWaiting = Math.round(netCash - netCash26 + forgone);
  return { year, price, gap, netCash, payback, forgone, costOfWaiting };
}
const YEARS = [2026, 2027, 2028];

const RATING_FACTORS = [
  { key: "fuel",   label: "Fuel Efficiency" },
  { key: "size",   label: "Smaller Size" },
  { key: "drive",  label: "Drive / Ride Quality" },
  { key: "luxury", label: "Cabin Luxury" },
];

function fmt(n) {
  const s = Math.abs(n).toLocaleString("en-US");
  return (n < 0 ? "−$" : "$") + s;
}
