// Generates Sanity NDJSON for electric scooters JY-0075 – JY-0082 (cleaned, no MISSING text, no old model names).
// Run: node scripts/build_jy_scooters_batch2.mjs
import fs from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "src", "sanity", "data", "jy0075-jy0082-electric-scooters.ndjson");

const P = [
  {
    model: "JY-0075",
    name: "48V 500W Long-Range 14-Inch Electric Scooter (100 km)",
    slug: "48v-500w-long-range-14-inch-electric-scooter-100km",
    seo: "48V 500W 14\" Long-Range Scooter 100km – OEM",
    meta: "48V 500W long-range electric scooter with 14\" inflatable tires, 20Ah/25Ah lithium battery, 100 km range, 45 km/h & 150 kg load. OEM wholesale.",
    material: "Steel frame",
    motor: "48V 500W brushless motor",
    motorShort: "48V 500W",
    battery: "48V 20Ah / 25Ah lithium battery",
    wheel: "14-inch inflatable tires",
    brake: "Disc brake + electronic brake",
    gears: "3-speed (25 / 35 / 45 km/h)",
    light: "Front LED headlight + brake light",
    suspension: null,
    range: "100 km",
    speed: "45 km/h",
    load: "150 kg",
    charge: "5–10 hours",
    size: null,
    packing: "120 × 25 × 63 cm",
    weight: "31.5 kg / 35 kg",
    loading: "40HQ: 378 pcs",
    extraSpecs: [["Battery Options", "20Ah, 25Ah"]],
    intro: "Built for long-distance urban commuting and delivery fleets, this 48V 500W electric scooter pairs 14-inch inflatable tires with high-capacity 20Ah or 25Ah lithium battery options for up to 100 km per charge. A rigid steel frame supports 150 kg while keeping net weight at just 31.5 kg.",
    faq: ["What battery capacities are available on this 100 km scooter?", "It is offered with 48V 20Ah or 25Ah lithium battery packs, delivering up to 100 km of range depending on rider weight and speed mode."],
  },
  {
    model: "JY-0076",
    name: "48V 500W Urban 14-Inch Electric Scooter (18Ah)",
    slug: "48v-500w-urban-14-inch-electric-scooter-18ah",
    seo: "48V 500W 14\" Urban Electric Scooter – OEM",
    meta: "48V 500W urban electric scooter with 14\" inflatable tires, 18Ah lithium battery, 45 km/h, 45 km range & 150 kg payload. Factory OEM wholesale.",
    material: "Steel frame",
    motor: "48V 500W brushless motor",
    motorShort: "48V 500W",
    battery: "48V 18Ah lithium battery",
    wheel: "14-inch inflatable tires",
    brake: "Disc brake + electronic brake",
    gears: "3-speed (25 / 35 / 45 km/h)",
    light: "Front LED headlight + brake light",
    suspension: null,
    range: "45 km",
    speed: "45 km/h",
    load: "150 kg",
    charge: "5–10 hours",
    size: null,
    packing: "120 × 25 × 63 cm",
    weight: "31.1 kg / 34.6 kg",
    loading: "40HQ: 378 pcs",
    extraSpecs: [["Battery Option", "18Ah"]],
    intro: "A cost-optimized 14-inch urban commuter built on the same 150 kg-rated steel chassis, equipped with a 48V 500W brushless motor and 18Ah lithium battery. Reaching 45 km/h with a 45 km range and fitting 378 units per 40HQ container, it is tailored for high-volume dealer programs.",
    faq: ["How many units fit in a 40HQ container?", "Each unit packs into a compact 120 × 25 × 63 cm carton, allowing 378 scooters per 40HQ container."],
  },
  {
    model: "JY-0077",
    name: "48V 750W 16-Inch Oil-Brake Electric Scooter",
    slug: "48v-750w-16-inch-oil-brake-electric-scooter",
    seo: "48V 750W 16\" Oil-Brake Scooter – OEM Factory",
    meta: "48V 750W electric scooter with 16\" inflatable tires, oil + mechanical brakes, high-carbon alloy steel frame & 18Ah lithium. OEM & wholesale.",
    material: "High-carbon alloy steel pipe frame",
    motor: "48V 750W brushless motor",
    motorShort: "48V 750W",
    battery: "48V 18Ah lithium battery",
    wheel: "16-inch inflatable tires",
    brake: "Hydraulic oil brake + mechanical brake",
    gears: "3-speed (15 / 25 / 45 km/h)",
    light: null,
    suspension: null,
    range: "45 km",
    speed: "45 km/h",
    load: "120 kg",
    charge: "7–8 hours",
    size: "157 × 61.5 × 108 cm",
    packing: "160 × 31 × 75 cm",
    weight: "31.5 kg / 35 kg",
    loading: "40HQ: 161 pcs",
    extraSpecs: [["Battery Option", "18Ah"]],
    intro: "Rolling on large 16-inch inflatable tires with a high-carbon alloy steel pipe frame, this 48V 750W electric scooter delivers extra rollover stability over rough pavement. Dual hydraulic oil and mechanical brakes plus a 3-speed 15/25/45 km/h controller keep daily rides controlled and predictable.",
    faq: ["What advantage do 16-inch inflatable tires offer?", "Larger 16-inch wheels absorb potholes and pavement seams more smoothly than small scooter tires, improving comfort and directional stability."],
  },
  {
    model: "JY-0078",
    name: "48V 500W 10-Inch Dual-Shock Electric Scooter",
    slug: "48v-500w-10-inch-dual-shock-electric-scooter",
    seo: "48V 500W 10\" Dual-Shock Scooter – OEM Supply",
    meta: "48V 500W electric scooter with 10\" inflatable tires, front & rear suspension, 30 km/h, 45 km range, 10Ah/15Ah lithium & 410 pcs/40HQ. OEM.",
    material: "Steel frame",
    motor: "48V 500W brushless motor",
    motorShort: "48V 500W",
    battery: "48V 10Ah / 15Ah lithium battery",
    wheel: "10-inch inflatable tires",
    brake: "Front disc + electronic brake",
    gears: "3-speed (12 / 18 / 30 km/h)",
    light: "Front LED headlight + brake light",
    suspension: "Front & rear suspension",
    range: "45 km",
    speed: "30 km/h",
    load: "120 kg",
    charge: "3–4 hours",
    size: null,
    packing: "125 × 22 × 60 cm",
    weight: "23.5 kg / 28.5 kg",
    loading: "40HQ: 410 pcs",
    extraSpecs: [["Battery Options", "10Ah, 15Ah"]],
    intro: "At 23.5 kg net with front and rear suspension and 10-inch inflatable tires, this 48V 500W scooter balances comfort and portability. Fast 3–4 hour charging, 10Ah or 15Ah battery options, and 410-unit 40HQ container loading make it a strong fit for retail and commuter fleets.",
    faq: ["How fast does the 10-inch dual-shock model charge?", "A full charge takes only 3 to 4 hours, making it practical for daily commuters and quick fleet turnarounds."],
  },
  {
    model: "JY-0079",
    name: "60V 1200W 11-Inch Hydraulic Disc Electric Scooter",
    slug: "60v-1200w-11-inch-hydraulic-disc-scooter",
    seo: "60V 1200W 11\" Hydraulic Scooter 65km/h – OEM",
    meta: "60V 1200W electric scooter with 11\" tires, hydraulic disc brakes, front & rear spring suspension, 65 km/h & 100 km range. OEM wholesale.",
    material: "Steel frame",
    motor: "60V 1200W brushless motor",
    motorShort: "60V 1200W",
    battery: "60V 18Ah lithium battery",
    wheel: "11-inch inflatable tires",
    brake: "Hydraulic disc brakes (5–8 m braking distance)",
    gears: null,
    light: null,
    suspension: "Front & rear spring suspension",
    range: "100 km",
    speed: "65 km/h",
    load: "150 kg",
    charge: "6–7 hours",
    size: null,
    packing: "129 × 25 × 55 cm",
    weight: "23 kg / 28 kg",
    loading: null,
    extraSpecs: [["Max Torque", "31 N·m"], ["Climbing Capability", "Up to 25°"], ["Braking Distance", "5–8 m"], ["Battery Option", "18Ah"]],
    intro: "Designed for high-speed performance at a lightweight 23 kg, this 60V 1200W electric scooter reaches 65 km/h with 31 N·m of torque and up to 100 km of range. Front and rear spring suspension, 11-inch inflatable tires, and hydraulic disc brakes support riders up to 150 kg.",
    faq: ["What is the braking performance at higher speeds?", "It uses hydraulic disc brakes with a rated 5 to 8 meter braking distance, paired with front and rear spring suspension for stability."],
  },
  {
    model: "JY-0080",
    name: "36V 350W 8.5-Inch Lightweight Electric Scooter",
    slug: "36v-350w-8-5-inch-lightweight-electric-scooter",
    seo: "36V 350W 8.5\" Lightweight Scooter – OEM",
    meta: "36V 350W lightweight 15.5 kg electric scooter with 8.5\" inflatable tires, 7.8Ah lithium, 25 km/h, 25 km range & 650 pcs/40HQ. OEM wholesale.",
    material: "Steel frame",
    motor: "36V 350W brushless motor",
    motorShort: "36V 350W",
    battery: "36V 7.8Ah lithium battery",
    wheel: "8.5-inch inflatable tires",
    brake: "Disc brake + electronic brake",
    gears: "3-speed (10 / 15 / 25 km/h)",
    light: "Front LED headlight + brake light",
    suspension: null,
    range: "25 km",
    speed: "25 km/h",
    load: "120 kg",
    charge: "5 hours",
    size: "1176 × 486.5 × 1182 mm",
    packing: "1200 × 175 × 545 mm",
    weight: "15.5 kg / 18.5 kg",
    loading: "20FT: 260 pcs / 40HQ: 650 pcs",
    extraSpecs: [["Battery Option", "7.8Ah"]],
    intro: "Weighing just 15.5 kg net, this 36V 350W electric scooter is built for last-mile commuting, apartment living, and high-density container shipping. With 8.5-inch inflatable tires, a 25 km/h top speed, and 650 units per 40HQ container, it hits an accessible entry price point.",
    faq: ["Is this 350W scooter easy to carry and ship in bulk?", "Yes. At 15.5 kg net weight and a slim 1200 × 175 × 545 mm carton, it is easy to carry indoors and loads 260 pcs in a 20FT or 650 pcs in a 40HQ container."],
  },
  {
    model: "JY-0081",
    name: "48V 500W 11-Inch Vacuum Tire Electric Scooter",
    slug: "48v-500w-11-inch-vacuum-tire-electric-scooter",
    seo: "48V 500W 11\" Vacuum Tire Scooter – OEM",
    meta: "48V 500W electric scooter with 11\" vacuum tires, dual disc brakes, dual spring suspension, 45 km/h, 15Ah lithium & 4-mode gears. OEM.",
    material: "Steel + aluminum frame",
    motor: "48V 500W brushless motor",
    motorShort: "48V 500W",
    battery: "48V 15Ah lithium battery",
    wheel: "11-inch tubeless vacuum tires",
    brake: "Front & rear dual disc brakes",
    gears: "4-mode (6 km/h Pedestrian, 10 km/h Eco, 25 km/h Drive, 45 km/h Sport)",
    light: "Front LED headlight + brake light (turn signals optional)",
    suspension: "Front & rear spring suspension",
    range: "40–50 km",
    speed: "45 km/h",
    load: "120 kg",
    charge: "7.5 hours",
    size: "1355 × 700 × 1377 mm",
    packing: "1360 × 220 × 640 mm",
    weight: null,
    loading: "20FT: 120 pcs / 40HQ: 320 pcs",
    extraSpecs: [["Battery Option", "15Ah"], ["Optional Lighting", "Turn signals"]],
    intro: "Combining a steel-and-aluminum chassis with puncture-resistant 11-inch vacuum tires and dual spring suspension, this 48V 500W scooter handles rough urban streets at up to 45 km/h. Four speed modes including a 6 km/h pedestrian mode and front-and-rear dual disc brakes suit regulated city markets.",
    faq: ["What speed modes are included?", "It features four modes: 6 km/h Pedestrian, 10 km/h Eco, 25 km/h Drive, and 45 km/h Sport, plus optional turn signals."],
  },
  {
    model: "JY-0082",
    name: "36V 250W 9-Inch Drum-Brake Electric Scooter",
    slug: "36v-250w-9-inch-drum-brake-electric-scooter",
    seo: "36V 250W 9\" Drum-Brake Scooter – OEM Factory",
    meta: "36V 250W electric scooter with 9\" inflatable tires, front drum + electronic brake, rear spring shock, 30 km/h & 7.8Ah lithium. OEM wholesale.",
    material: "Steel frame",
    motor: "36V 250W brushless motor",
    motorShort: "36V 250W",
    battery: "36V 7.8Ah lithium battery",
    wheel: "9-inch inflatable tires",
    brake: "Front drum brake + rear electronic brake",
    gears: "4-mode (6 km/h Pedestrian, 10 km/h Eco, 25 km/h Drive, 30 km/h Sport)",
    light: "Front LED headlight + brake light (turn signals optional)",
    suspension: "Rear spring shock absorber",
    range: "30–40 km",
    speed: "30 km/h",
    load: "120 kg",
    charge: "4 hours",
    size: "1205 × 533 × 1258 mm",
    packing: null,
    weight: null,
    loading: null,
    extraSpecs: [["Battery Option", "7.8Ah"], ["Optional Lighting", "Turn signals"]],
    intro: "Built for low-maintenance fleet and commuter use, this 36V 250W electric scooter pairs a sealed front drum brake with a rear electronic brake and rear spring suspension. Nine-inch inflatable tires, 4-hour charging, and four speed modes deliver 30–40 km per charge.",
    faq: ["Why use a front drum brake with a rear electronic brake?", "Sealed drum brakes require minimal adjustment and resist dust and rain, making them ideal for daily commuter and rental fleets."],
  },
];

let k = 0;
const key = (p) => `${p}${(++k).toString(36)}`;
const block = (text, style = "normal") => ({
  _type: "block", _key: key("b"), style, markDefs: [],
  children: [{ _type: "span", _key: key("s"), text, marks: [] }],
});
const kv = (prefix, i, specName, specValue) => ({ _key: `${prefix}${i + 1}`, specName, specValue });

function build(p) {
  const description = [
    block(p.intro),
    block(`${p.motorShort} Motor & Lithium Battery`, "h3"),
    block(`Powered by a ${p.motor} and a ${p.battery}, this electric scooter reaches ${p.speed} with a range of ${p.range} per charge. Full charging takes ${p.charge}.${p.gears ? ` Speed control includes ${p.gears}.` : ""}`),
    block("Frame, Wheels & Braking", "h3"),
    block(`Constructed with a ${p.material.toLowerCase()} rated for ${p.load}, it rides on ${p.wheel.toLowerCase()}${p.suspension ? ` with ${p.suspension.toLowerCase()}` : ""} and stops via ${p.brake.toLowerCase()}.${p.light ? ` Lighting includes ${p.light.toLowerCase()}.` : ""}`),
    block(`OEM & Wholesale Supply – Model ${p.model}`, "h3"),
    block(`JoyHand supplies model ${p.model} factory-direct for B2B distributors, rental fleets, and private-label brands with custom colors, logo decals, and export packaging.`),
  ];

  const shortDescription = `${p.intro.split(". ")[0].replace(/\.$/, "")}. Equipped with a ${p.motor}, ${p.battery}, ${p.wheel.toLowerCase()}, and ${p.speed} top speed.`;

  const keySpecs = [
    ["Motor", p.motor],
    ["Battery", p.battery],
    ["Max Speed", p.speed],
    ["Range per Charge", p.range],
    ["Max Load", p.load],
    ["Charging Time", p.charge],
    ["Wheels & Tires", p.wheel],
    ["Brakes", p.brake],
  ].map(([n, v], i) => kv("ks", i, n, v));

  const fullSpecs = [
    ["Model", p.model],
    ["Frame Material", p.material],
    ...(p.suspension ? [["Suspension", p.suspension]] : []),
    ...(p.gears ? [["Speed Modes", p.gears]] : []),
    ...(p.light ? [["Lighting", p.light]] : []),
    ...(p.size ? [["Product Size", p.size]] : []),
    ...(p.packing ? [["Packing Size", p.packing]] : []),
    ...(p.weight ? [["Net / Gross Weight", p.weight]] : []),
    ...(p.loading ? [["Container Loading", p.loading]] : []),
    ...(p.extraSpecs || []),
    ["Available Colors", "Customizable upon request"],
  ].map(([n, v], i) => kv("fs", i, n, v));

  const features = [
    `${p.motor} with ${p.speed} top speed`,
    `${p.battery} delivering ${p.range} per charge`,
    p.wheel,
    p.brake,
    ...(p.suspension ? [p.suspension] : []),
    `${p.material} supporting up to ${p.load}`,
    "OEM colors, logos, and wholesale container packaging available",
  ];

  const faq = [
    [`What is the top speed and range of model ${p.model}?`, `It reaches up to ${p.speed} and covers ${p.range} per charge depending on rider weight, terrain, and speed mode.`],
    ["What battery and charging time does it have?", `It uses a ${p.battery} with a ${p.charge} charging time.`],
    p.faq,
    [`Can JoyHand customize branding for model ${p.model}?`, `Yes. Wholesale orders support custom frame colors, private-label decals, and export packaging.`],
  ].map(([question, answer], i) => ({ _key: `faq${i + 1}`, question, answer }));

  return {
    _id: `product-${p.slug}`,
    _type: "product",
    name: p.name,
    model: p.model,
    slug: { _type: "slug", current: p.slug },
    category: "electric-mobility",
    shortDescription,
    description,
    keySpecs,
    fullSpecs,
    features,
    seoTitle: p.seo,
    metaDescription: p.meta,
    faq,
  };
}

const docs = P.map(build);
const problems = [];
const seen = { slug: new Set(), name: new Set(), seo: new Set(), meta: new Set(), model: new Set() };
const B2B = /\b(manufacturer|supplier|factory|oem|odm|wholesale)\b/i;

for (const p of P) {
  for (const f of Object.keys(seen)) {
    if (seen[f].has(p[f])) problems.push(`${p.model}: duplicate ${f}`);
    seen[f].add(p[f]);
  }
  if (p.seo.length > 54) problems.push(`${p.model}: seoTitle ${p.seo.length} chars (>54)`);
  if (!B2B.test(p.seo)) problems.push(`${p.model}: seoTitle lacks B2B keyword`);
  if (p.meta.length > 155 || p.meta.length < 120) problems.push(`${p.model}: meta ${p.meta.length} chars`);
  if (!B2B.test(p.meta)) problems.push(`${p.model}: meta lacks B2B keyword`);
  const raw = JSON.stringify(build(p));
  if (/missing|\b(c1 pro|st-rx|c2|explorer|k1|e9|e10|e7)\b|\$/i.test(raw)) problems.push(`${p.model}: contains MISSING, price, or old model name`);
}

fs.writeFileSync(OUT, docs.map((d) => JSON.stringify(d)).join("\n") + "\n", "utf8");
console.log(`Wrote ${docs.length} scooters -> ${path.relative(process.cwd(), OUT)}`);
console.table(P.map((p) => ({ model: p.model, slug: p.slug, title: p.seo.length, meta: p.meta.length })));
if (problems.length) { console.error("PROBLEMS:\n" + problems.join("\n")); process.exitCode = 1; } else console.log("All checks passed.");
