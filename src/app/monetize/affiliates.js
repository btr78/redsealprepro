// Amazon.ca affiliate configuration.
//
// Links are built as Amazon SEARCH urls rather than direct ASIN links. Two
// reasons: search links are permitted under the Associates operating
// agreement, and they never rot — an ASIN that goes out of stock becomes a
// dead link, whereas a search for "canadian electrical code" always resolves.
// When you have a specific product you want to push, add `asin` to the item
// and it takes priority.
//
// Set NEXT_PUBLIC_AMAZON_TAG to your Associates tracking id (e.g. "redseal-20").
// With it unset the shelf renders nothing at all, so the site is safe to ship
// before the account is approved.

export const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG || "";

export const amazonUrl = (item) => {
  if (!AMAZON_TAG) return null;
  const base = item.asin
    ? `https://www.amazon.ca/dp/${item.asin}`
    : `https://www.amazon.ca/s?k=${encodeURIComponent(item.search)}`;
  return `${base}${item.asin ? "?" : "&"}tag=${AMAZON_TAG}`;
};

// Per-trade gear. Kept short and genuinely relevant — a shelf of six things an
// apprentice actually needs converts far better than a wall of tools, and it
// keeps the page from reading like a catalogue.
const CODE_BOOK = {
  label: "Canadian Electrical Code, current edition",
  search: "canadian electrical code part 1",
  why: "Nearly every 309A and 442A question traces back to a CEC rule.",
};

export const AFFILIATES = {
  "309A": [
    CODE_BOOK,
    { label: "Electrician's multimeter", search: "fluke multimeter electrician", why: "Live-dead-live testing is on the exam and on the job." },
    { label: "Non-contact voltage tester", search: "non contact voltage tester", why: "First tool out of the pouch on any service call." },
    { label: "Conduit bender", search: "conduit bender 1/2 inch emt", why: "Bending math shows up in the Occupational Skills block." },
    { label: "Klein wire strippers", search: "klein wire strippers", why: "Standard apprentice kit." },
    { label: "Code-rated PPE / arc flash gloves", search: "arc flash gloves class 0", why: "CSA Z462 PPE categories are examinable." },
  ],
  "442A": [
    CODE_BOOK,
    { label: "PLC trainer kit", search: "plc trainer kit allen bradley", why: "The 442A leans hard on PLCs and industrial controls." },
    { label: "Clamp meter (true RMS)", search: "true rms clamp meter", why: "Motor and VFD troubleshooting." },
    { label: "Industrial motor controls textbook", search: "industrial motor controls textbook", why: "Covers the controls block in depth." },
    { label: "Process instrumentation handbook", search: "process instrumentation handbook", why: "Instrumentation is its own exam block." },
  ],
  "306A": [
    { label: "National Plumbing Code of Canada", search: "national plumbing code of canada", why: "The source for DWV, venting and sizing questions." },
    { label: "Pipe wrench set", search: "ridgid pipe wrench set", why: "Core plumbing kit." },
    { label: "Press tool / crimper", search: "propress crimping tool", why: "Modern joining methods appear in the materials block." },
    { label: "Plumbing math & pipe sizing guide", search: "plumbing pipe sizing guide book", why: "Sizing calculations are heavily weighted." },
    { label: "Backflow prevention reference", search: "backflow prevention manual", why: "Its own topic on the 306A." },
  ],
  "307A": [
    { label: "Pipe fitters handbook", search: "pipe fitters handbook", why: "Isometrics and layout, straight from the exam blueprint." },
    { label: "Pipe wrench set", search: "ridgid pipe wrench set", why: "Core fitting kit." },
    { label: "Welding helmet (auto-darkening)", search: "auto darkening welding helmet", why: "307A includes welding and joining." },
    { label: "Rigging & hoisting handbook", search: "rigging handbook crane", why: "Rigging is a full exam block." },
    { label: "Steam systems reference", search: "steam plant operation book", why: "Steam and condensate questions." },
  ],
  "310S": [
    { label: "OBD-II scan tool", search: "obd2 scanner professional", why: "Diagnostics questions assume scan data literacy." },
    { label: "Torque wrench set", search: "torque wrench set 1/2 drive", why: "Torque specs come up constantly." },
    { label: "Automotive technology textbook", search: "automotive technology textbook halderman", why: "The standard reference for the 310S syllabus." },
    { label: "Digital multimeter (automotive)", search: "automotive multimeter", why: "Electrical diagnosis block." },
    { label: "Socket set", search: "mechanic socket set metric sae", why: "Baseline apprentice kit." },
  ],
  "403A": [
    { label: "National Building Code of Canada", search: "national building code of canada", why: "Framing, spans and code questions reference it." },
    { label: "Framing square + speed square", search: "framing square speed square set", why: "Roof and stair layout math." },
    { label: "Carpentry textbook", search: "carpentry textbook canadian", why: "Covers the full 403A scope." },
    { label: "25' tape measure", search: "stanley fatmax tape measure 25", why: "Basic kit." },
    { label: "Laser level", search: "self leveling laser level", why: "Layout accuracy." },
  ],
  "430A": [
    { label: "Machinery's Handbook", search: "machinerys handbook", why: "The reference for tool and die theory and tables." },
    { label: "Micrometer set", search: "micrometer set 0-3 inch", why: "Precision measurement is the core of the trade." },
    { label: "Dial calipers", search: "dial caliper 6 inch", why: "Measurement and inspection questions." },
    { label: "Surface plate / gauge blocks", search: "gauge block set", why: "Metrology block." },
    { label: "GD&T reference", search: "geometric dimensioning and tolerancing book", why: "Blueprint interpretation." },
  ],
  "433A": [
    { label: "Machinery's Handbook", search: "machinerys handbook", why: "Standard millwright desk reference." },
    { label: "Dial indicator set", search: "dial indicator magnetic base set", why: "Shaft alignment is a major 433A topic." },
    { label: "Laser shaft alignment guide", search: "shaft alignment book", why: "Alignment theory and practice." },
    { label: "Bearing puller set", search: "bearing puller set", why: "Installation and removal questions." },
    { label: "Vibration analysis primer", search: "vibration analysis book", why: "Predictive maintenance block." },
    { label: "Rigging handbook", search: "rigging handbook crane", why: "Rigging and hoisting is examinable." },
  ],
  "456A": [
    { label: "CWB welding code reference", search: "CSA W59 welding code", why: "CWB codes are their own exam block." },
    { label: "Auto-darkening welding helmet", search: "auto darkening welding helmet", why: "Baseline kit for every process." },
    { label: "Welding gloves (TIG + MIG)", search: "welding gloves tig mig", why: "Process-specific PPE." },
    { label: "Welding symbols chart / guide", search: "welding symbols guide book", why: "Blueprint and symbol questions." },
    { label: "Welding metallurgy textbook", search: "welding metallurgy book", why: "Distortion and metallurgy topics." },
    { label: "Chipping hammer + wire brush", search: "welding chipping hammer wire brush", why: "SMAW basics." },
  ],
};

export const affiliatesFor = (code) => AFFILIATES[code] || [];
