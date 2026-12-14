export const groups = [];
export const packages = [];
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
let g;
function group(name, img, summary, question, answer) {
  g = { name, img, summary, question, answer, slug: slug(name), plans: [] };
  groups.push(g);
}
function plan(name, price, time, description, scope, extra, id, img) {
  const packageId = id || 101 + packages.length;
  const diagram = packageId >= 114 && packageId <= 123;
  const imgPath = diagram
    ? "packages/" + packageId + ".svg"
    : [
          102, 103, 104, 107, 108, 110, 111, 112, 113, 124, 125, 126, 128, 129,
          130, 131, 132, 135, 137, 138, 139, 141, 142, 143, 144, 9,
        ].includes(packageId)
      ? "packages/" + packageId + ".webp"
      : undefined;
  const p = {
    imgPath,
    diagram,
    id: packageId,
    name,
    price: price * 2,
    time,
    description,
    scope: scope.split("|"),
    extra,
    slug: slug(name),
    category: g.name,
    group: g.slug,
    img: img || g.img,
    code: "998714",
    rate: 18,
    service: true,
  };
  g.plans.push(p);
  packages.push(p);
}
group(
  "Periodic Services",
  9,
  "Compare routine maintenance plans against your last invoice and the schedule in your vehicle handbook.",
  "Which oil is included?",
  "Share the engine variant and model year. The workshop will confirm the grade, quantity and any price difference before opening a pack.",
);
const a =
    "Engine oil change|New oil filter|Fluid level check|Tyre pressure check",
  b =
    a +
    "|Air filter replacement|Brake inspection|Battery health check|Cabin vacuum";
plan(
  "Basic Car Service",
  2499,
  "2–3 hours",
  "For an oil change when the remaining scheduled items are already up to date.",
  a,
  "Air filter, brake work and cabin cleaning",
);
plan(
  "Standard Car Service",
  3999,
  "4–6 hours",
  "For a scheduled visit that also covers air filtration, brakes and the battery.",
  b,
  "Wheel alignment, balancing and replacement brake parts",
);
plan(
  "Comprehensive Car Service",
  5999,
  "6–8 hours",
  "For a longer service visit when cabin filtration and wheel care are also due.",
  b +
    "|Cabin filter replacement|Diagnostic scan|Wheel balancing|Alignment check",
  "Major repairs, alignment correction and new tyres",
);
plan(
  "Engine Carbon Cleaning",
  1999,
  "2 hours",
  "Request an intake assessment before choosing a cleaning method for your engine.",
  "Engine suitability check|Intake inspection|Approved cleaning treatment if suitable|Post-service idle check",
  "Injector replacement and engine dismantling",
);
group(
  "Vehicle Inspection",
  10,
  "Get an itemised view of visible wear before a trip or a used-car purchase.",
  "Can I bring a used car before buying it?",
  "Arrange permission from the owner and bring the service history. The report covers accessible areas and records any checks that could not be completed.",
);
plan(
  "Vehicle Inspection",
  699,
  "60–90 min",
  "For buyers and owners who want a prioritised list of findings before authorising repairs.",
  "Exterior and glass survey|Visible leaks and fluid levels|Lights and controls|Tyre wear and brake check|Diagnostic scan where supported|Written observations",
  "Dismantling, title verification and repairs",
);
group(
  "Car Insurance Claim",
  11,
  "Organise a damage estimate or review the paperwork needed for renewal.",
  "Who approves a claim?",
  "Your insurer makes the coverage and payment decision. Ask the insurer about survey requirements before authorising repairs.",
);
plan(
  "Insurance Claim Inspection",
  449,
  "45–60 min",
  "Bring your policy reference and incident photos for a workshop estimate.",
  "Damage photographs|Affected panel list|Parts and labour estimate|Document checklist",
  "Surveyor fees, claim approval and repair work",
);
plan(
  "Renew Car Insurance",
  0,
  "20 min",
  "Request a renewal paperwork review before the current policy expires.",
  "Expiry date review|Vehicle detail check|List of documents to take to your insurer",
  "Insurance premium, sale or issue of a policy",
);
group(
  "AC Service",
  12,
  "Choose a cooling check for weak airflow or a deeper visit for recurring cooling issues.",
  "Is a gas refill included?",
  "The technician first identifies the refrigerant and checks for leaks. Any refrigerant and leak repairs are quoted separately.",
);
plan(
  "Regular AC Service",
  999,
  "60 min",
  "Start here for a seasonal cooling check or dusty vents.",
  "Vent temperature reading|Blower settings check|Cabin filter inspection|Condenser surface clean",
  "Refrigerant, filter replacement and compressor repairs",
);
plan(
  "High Performance AC Service",
  2199,
  "2–3 hours",
  "For cooling that fades after a short drive or varies between vents.",
  "Vent and blower test|Pressure readings|Leak investigation|Accessible evaporator cleaning|Final temperature check",
  "Refrigerant, dashboard removal and replacement parts",
);
group(
  "Denting & Painting",
  13,
  "Select the damaged panel from the driver’s perspective. Compare single-panel refinishing with a complete repaint.",
  "Will the colour match the adjacent panel?",
  "The workshop checks the paint code and compares a sample in daylight. Faded paint or a pearl finish may require blending into neighbouring panels.",
);
for (const part of [
  "Front bumper",
  "Rear bumper",
  "Bonnet",
  "Boot lid (dicky)",
  "Right front door",
  "Left front door",
  "Right rear door",
  "Left rear door",
  "Right fender",
  "Left fender",
  "Right quarter panel",
  "Left quarter panel",
  "Right running board",
  "Left running board",
  "Full body",
]) {
  const full = part === "Full body";
  const note = part.includes("bumper")
    ? "Inspect plastic tabs and sensor openings"
    : part.includes("door")
      ? "Mask handles, glass and weather strips"
      : part.includes("running")
        ? "Check lower edge for corrosion"
        : part.includes("quarter")
          ? "Check the wheel arch and adjacent seams"
          : full
            ? "Agree exterior panel list and finish"
            : "Check edges and panel gaps";
  plan(
    part + " paint",
    full ? 34999 : part === "Bonnet" ? 3999 : 2499,
    full ? "7–10 days" : "1–2 days",
    full
      ? "For widespread fading or damage across several exterior panels."
      : "Refinish the " +
          part.toLowerCase() +
          " after a scrape, shallow dent or damaged clear coat.",
    note +
      "|Colour sample and approval|Minor dent preparation|Primer, colour and clear coat|Finish and edge inspection",
    "Structural repairs, rust treatment, new panels and " +
      (full ? "interior door jambs" : "adjacent panel blending"),
  );
}
group(
  "Brakes & Wheels",
  14,
  "Compare friction material and disc replacement by axle. Confirm the braking system fitted to your variant.",
  "Do I need pads or discs?",
  "The workshop measures pad wear and disc condition against your vehicle specification before recommending either job.",
);
plan(
  "Front brake pad set replacement",
  2299,
  "1–2 hours",
  "For worn front pads on both sides of one axle.",
  "Check front disc condition|Inspect caliper movement|Fit front pad set|Brake function check",
  "Disc replacement and hydraulic repairs",
);
plan(
  "Rear brake shoe set replacement",
  2599,
  "2 hours",
  "For cars with drum brakes at the rear.",
  "Drum inspection|Rear shoe set fitting|Parking brake check|Final function check",
  "Drums, cylinders and parking brake cable",
);
plan(
  "Front brake disc set replacement",
  4999,
  "2–3 hours",
  "For a pair of front discs after a thickness and wear assessment.",
  "Measure existing discs|Check hub surfaces|Fit both front discs|Inspect pad compatibility",
  "Pads, bearings and caliper replacement",
);
group(
  "Tyres & Wheel Care",
  15,
  "Compare tyre choices per wheel or book balancing and alignment for your current set.",
  "How do I confirm the right size?",
  "Share the full tyre size and vehicle variant. The workshop checks the required load and speed ratings before confirming stock.",
);
for (const [n, c, d] of [
  [
    "Assurance Duraplus 2",
    4199,
    "Compare a replacement for an existing Assurance set.",
  ],
  ["SecuraDrive", 4599, "Check availability for a matching SecuraDrive tyre."],
  ["Sturdo", 4899, "Request a size-specific Sturdo quote."],
])
  plan(
    n + " tyre fitting",
    c,
    "45 min",
    d + " Estimate covers one wheel.",
    "Size and rating confirmation|One tyre and fitting|Wheel balancing|Pressure check",
    "Alignment, additional tyres and sensor replacement",
  );
plan(
  "Wheel alignment & balancing",
  1199,
  "60–90 min",
  "For uneven tyre wear or a steering wheel that sits off centre.",
  "Tread check|Four-wheel balance|Alignment readings|Available toe adjustment|Before and after report",
  "Suspension repairs and bent rim correction",
);
group(
  "Battery Replacement",
  16,
  "Check starting performance and compare compatible 12-volt battery options.",
  "Can I exchange my old battery?",
  "Ask for a separate exchange value after the workshop checks the old unit. No exchange discount is assumed here.",
);
plan(
  "Battery health test",
  299,
  "30 min",
  "For slow starts or repeated battery discharge.",
  "Terminal inspection|Battery load test|Charging output check|Test summary",
  "New battery and alternator repairs",
);
plan(
  "12V battery replacement",
  4999,
  "45 min",
  "Confirm capacity, terminal layout and fitment before ordering.",
  "Check tray dimensions|Confirm battery specification|Fit one compatible battery|Starting and charging check",
  "Battery registration, premium start-stop units and EV traction batteries",
);
group(
  "Glass Replacement",
  17,
  "Select the front or rear glass and tell us about cameras, heating elements or rain sensors.",
  "When can I collect my car?",
  "The fitting team confirms release time after checking the adhesive requirements and any camera calibration needed.",
);
for (const front of [true, false])
  plan(
    front ? "Front windshield replacement" : "Rear glass replacement",
    front ? 5999 : 4999,
    "3–5 hours",
    front
      ? "Match the windscreen to the mirror mount and camera housing."
      : "Match the rear window to the defogger and wiper layout.",
    "Glass specification check|Old glass removal|Bonding surface preparation|New glass and adhesive|" +
      (front
        ? "Seal and wiper inspection"
        : "Defogger connection and seal check"),
    "Camera calibration, rust repairs and new trim",
  );
group(
  "Body Parts",
  18,
  "Match damaged exterior parts to the exact model year, trim and mounting points.",
  "Is painting included with a bumper?",
  "The replacement estimate covers the part and fitting. Confirm the colour and request a separate paint estimate if needed.",
);
for (const [i, n] of [
  "Front bumper",
  "Rear bumper",
  "Headlight",
  "Rear taillight (body side)",
].entries())
  plan(
    n + " replacement",
    [4999, 4599, 3499, 2499][i],
    i < 2 ? "3–4 hours" : "1 hour",
    i < 2
      ? "Replace a cracked " +
          n.toLowerCase() +
          " after checking hidden mounting damage."
      : "Confirm left or right side and the lamp technology before ordering one assembly.",
    i < 2
      ? "Variant and sensor cut-out match|Remove damaged cover|Fit replacement bumper|Check panel gaps"
      : "Connector and housing check|Remove old lamp|Fit one matching assembly|Light function check",
    i < 2
      ? "Painting, reinforcement beam and parking sensors"
      : "Wiring repairs, control modules and the opposite lamp",
  );
group(
  "Clutch & Transmission",
  19,
  "Discuss slipping, a heavy pedal or difficult gear selection before choosing a clutch kit.",
  "Does this cover automatic gearboxes?",
  "This package is for a conventional manual transmission. Share the gearbox type for a separate assessment of automatic or dual-clutch systems.",
);
plan(
  "Clutch set replacement",
  7999,
  "6–8 hours",
  "For a manual car with confirmed clutch wear.",
  "Pedal and linkage assessment|Clutch plate and pressure plate|Release bearing replacement|Flywheel inspection|Engagement check",
  "Flywheel, hydraulic cylinders and gearbox overhaul",
);
group(
  "Mechanical & Electrical",
  20,
  "Choose the system that best matches the workshop diagnosis. Uncertain about the cause? Start with a vehicle inspection.",
  "What if the fault is elsewhere?",
  "The workshop can revise the estimate after diagnosis. Ask to review the findings before any additional work starts.",
);
for (const [n, c, d, t] of [
  [
    "Steering rack",
    5499,
    "Steering play, knocks or visible fluid loss",
    "Rack play assessment|Boot and seal check|Agreed rack repair|Steering movement check",
  ],
  [
    "Starter motor",
    2399,
    "Intermittent cranking or a click at startup",
    "Battery and cable test|Starter bench inspection|Agreed starter repair|Repeat start test",
  ],
  [
    "Front axle",
    3499,
    "Clicking on turns or damage to a joint boot",
    "Identify affected side|Joint and boot inspection|One-side axle repair|Movement check",
  ],
  [
    "Alternator",
    2999,
    "Charging warning or recurring low battery",
    "Charging output test|Belt and connector inspection|Agreed alternator repair|Loaded output retest",
  ],
])
  plan(
    n + " repair",
    c,
    "3–6 hours",
    d + ". Confirm the cause before replacing the assembly.",
    t,
    "Full assembly replacement, unrelated faults and additional parts",
  );
group(
  "Car Detailing & Spa",
  4,
  "Choose a wash, cabin treatment or paint finish. Match the package to the surfaces you want treated.",
  "Should I choose polish, ceramic or film?",
  "Polish addresses fine surface marks. Ceramic adds a coating that makes routine cleaning easier. Film places a physical layer over agreed panels.",
);
for (const [id, n, c, t, d, s, e, img] of [
  [
    1,
    "Foam wash",
    499,
    "45 min",
    "Remove road dust and light grime between detailing visits.",
    "Pre-rinse|Foam wash|Wheel faces|Hand drying",
    "Interior cleaning and polishing",
    1,
  ],
  [
    2,
    "Interior deep clean",
    1499,
    "3 hours",
    "For dust in upholstery, spills or dirty floor mats.",
    "Vacuum cabin|Spot test upholstery|Clean seats and mats|Dashboard and vents|Drying check",
    "Roof lining and permanent stain removal",
    2,
  ],
  [
    3,
    "Paint protection film",
    14851,
    "1–2 days",
    "Request matte film for agreed panels. Confirm the coverage area before booking.",
    "Panel mapping|Surface preparation|Film application|Edge inspection",
    "Full-car coverage and repainting",
    3,
  ],
  [
    4,
    "Rubbing & polish",
    2499,
    "4 hours",
    "A single-stage machine polish for fine swirls and dull gloss paint.",
    "Wash and surface prep|Test patch|Machine polish|Finish inspection",
    "Deep scratch repair and matte finishes",
    4,
  ],
  [
    5,
    "Ceramic coating",
    9999,
    "1–2 days",
    "Add a protective finish to prepared exterior paint.",
    "Wash and decontamination|Surface wipe|Ceramic application|Curing and care notes",
    "Paint correction and protective film",
    5,
  ],
  [
    9,
    "Wash & interior combo",
    1799,
    "4 hours",
    "Combine a cabin clean with an exterior wash in one appointment.",
    "Foam wash|Wheel cleaning|Seat and carpet clean|Vent and dashboard wipe|Final drying",
    "Polish and coating",
    1,
  ],
])
  plan(n, c, t, d, s, e, id, img);
