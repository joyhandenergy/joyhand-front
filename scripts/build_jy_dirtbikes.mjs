// Generates Sanity NDJSON for electric dirt bikes JY-0066 – JY-0074 (cleaned, no prices, no old model codes).
// Run: node scripts/build_jy_dirtbikes.mjs
import fs from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "src", "sanity", "data", "jy0066-jy0074-electric-dirt-bikes.ndjson");

const M_BASE = {
  suspension: "Hydraulic front fork & hydraulic rear shock absorber",
  brakes: "Heavy-duty hydraulic disc brakes",
  tires: "Front 14\" × 2.5\", Rear 12\" × 3.0\" off-road tires",
  rideMode: "3-speed zero-start",
  drivetrain: "Chain drive (420 heavy-duty chain)",
  frame: "Reinforced steel frame",
  waterproof: "IPX6",
  riderHeight: "120–185 cm",
  seatHeight: "720 mm",
  wheelbase: "1100 mm",
  handlebarWidth: "720 mm",
  load: "130 kg",
  size: "1550 × 680 × 940 mm",
  packingNote: "Handlebar, front wheel & rear shock bolt removed; export carton + pearl cotton",
};

const P = [
  {
    model: "JY-0066",
    name: "48V 1000W Entry-Level Electric Dirt Bike with Removable Battery",
    slug: "48v-1000w-entry-electric-dirt-bike-removable-battery",
    seo: "48V 1000W Electric Dirt Bike 20Ah – OEM Factory",
    meta: "48V 1000W (2200W peak) electric dirt bike with 20Ah removable lithium battery, 65 km/h, 40 km range, hydraulic disc brakes. OEM & wholesale.",
    motor: "48V 1000W brushless hub motor (2200W peak)",
    motorShort: "48V 1000W",
    battery: "48V 20Ah removable lithium battery",
    removable: true,
    charger: "5.0A fast charger, 5 hours",
    range: "40 km",
    speed: "65 km/h",
    load: "120 kg",
    weight: "40 kg",
    frame: "Welded high-strength iron frame",
    tires: "Front 80/100-12\", Rear 80/100-10\" knobby tires",
    brakes: "Front & rear hydraulic disc brakes",
    suspension: "Telescopic aluminum hydraulic front fork + adjustable hydraulic rear shock",
    seatHeight: "680 mm",
    wheelbase: "960 mm",
    size: "1370 × 700 × 940 mm",
    packing: "1280 × 290 × 665 mm",
    containerQty: "20HQ: 108 pcs / 40HQ: 270 pcs",
    packingNote: "Handlebar & front tire removed; export carton + iron frame",
    intro: "Designed as an agile, lightweight 40 kg trail machine, this 48V 1000W electric dirt bike delivers up to 2200W peak power and a 65 km/h top speed. Its removable 48V 20Ah lithium battery and compact 680 mm seat height make it ideal for youth riders, pit bike fleets, and off-road rental operators.",
    extraSpecs: [],
    faq: ["How does the removable 48V 20Ah battery help riders and fleets?", "The 48V 20Ah lithium pack lifts out for convenient indoor charging or quick battery swaps between trail sessions, recharging fully in about 5 hours."],
  },
  {
    ...M_BASE,
    model: "JY-0067",
    name: "48V 1300W Chain-Drive Electric Dirt Bike 23.4Ah",
    slug: "48v-1300w-chain-drive-electric-dirt-bike-23ah",
    seo: "48V 1300W Chain-Drive Dirt Bike – OEM Factory",
    meta: "48V 1300W (3000W peak) chain-drive electric dirt bike with 23.4Ah lithium, 55 km/h, IPX6 waterproofing & hydraulic brakes. OEM wholesale.",
    motor: "48V 1300W (3000W peak) brushless QS gearbox motor",
    motorShort: "48V 1300W",
    battery: "48V 23.4Ah lithium-ion battery",
    charger: "48V 5A charger, 7–8 hours",
    speed: "55 km/h",
    range: "50–65 km",
    extraSpecs: [["Controller", "48V 70A"], ["Waterproof Rating", "IPX6"], ["Recommended Rider Height", "120–185 cm"], ["Handlebar Width", "720 mm"], ["Drivetrain", "420 heavy-duty chain drive"], ["Ride Mode", "3-speed zero-start"]],
    intro: "Built around a 48V 1300W brushless gearbox motor (3000W peak) and a heavy-duty 420 chain drive, this IPX6-waterproof electric dirt bike gives dealers an approachable 55 km/h trail platform. A 23.4Ah lithium pack and 48V 70A controller provide smooth, controllable torque for riders from 120 to 185 cm tall.",
    faq: ["Why does this model use a 420 chain drive with a gearbox motor?", "Pairing a geared QS motor with a 420 heavy-duty chain multiplies low-end torque for dirt climbs and simplifies sprocket ratio tuning."],
  },
  {
    ...M_BASE,
    model: "JY-0068",
    name: "60V 1600W Chain-Drive Electric Dirt Bike 27Ah",
    slug: "60v-1600w-chain-drive-electric-dirt-bike-27ah",
    seo: "60V 1600W Chain-Drive Dirt Bike – OEM Factory",
    meta: "60V 1600W (3500W peak) chain-drive electric dirt bike with 27Ah lithium, 65 km/h, 80A controller, IPX6 & hydraulic brakes. OEM wholesale.",
    motor: "60V 1600W (3500W peak) brushless QS gearbox motor",
    motorShort: "60V 1600W",
    battery: "60V 27Ah lithium-ion battery",
    charger: "60V 5A charger, 7–8 hours",
    speed: "65 km/h",
    range: "60–75 km",
    extraSpecs: [["Controller", "60V 80A"], ["Waterproof Rating", "IPX6"], ["Recommended Rider Height", "120–185 cm"], ["Handlebar Width", "720 mm"], ["Drivetrain", "420 heavy-duty chain drive"], ["Ride Mode", "3-speed zero-start"]],
    intro: "Stepping up to a 60V 1600W gearbox motor (3500W peak) and an 80A controller, this mid-tier chain-drive electric dirt bike reaches 65 km/h with stronger hill-climbing pull. Its 60V 27Ah lithium battery and IPX6 sealed electronics handle wet trails and longer off-road sessions.",
    faq: ["What does the 60V 27Ah upgrade add over the 48V version?", "You get higher top speed (65 km/h vs 55 km/h), 3500W peak output via a 60V 80A controller, and extra watt-hour capacity for longer trail rides."],
  },
  {
    ...M_BASE,
    model: "JY-0069",
    name: "72V 2000W Chain-Drive Electric Dirt Bike 25Ah",
    slug: "72v-2000w-chain-drive-electric-dirt-bike-25ah",
    seo: "72V 2000W Chain-Drive Dirt Bike – OEM Factory",
    meta: "72V 2000W (4500W peak) electric dirt bike with 25Ah lithium, 75 km/h, 420 chain drive & optional 17\"/14\" wheels. OEM & wholesale supply.",
    motor: "72V 2000W (4500W peak) brushless QS gearbox motor",
    motorShort: "72V 2000W",
    battery: "72V 25Ah lithium-ion battery",
    charger: "72V 5A charger, 7–8 hours",
    speed: "75 km/h",
    range: "60–75 km",
    tires: "Front 14\" × 2.5\", Rear 12\" × 3.0\" (optional Front 70/100-17\", Rear 90/100-14\")",
    extraSpecs: [["Controller", "72V 80A"], ["Waterproof Rating", "IPX6"], ["Recommended Rider Height", "120–185 cm"], ["Handlebar Width", "720 mm"], ["Drivetrain", "420 heavy-duty chain drive"], ["Optional Wheel Upgrade", "Front 70/100-17\", Rear 90/100-14\""]],
    intro: "Delivering 4500W peak power and a 75 km/h top speed, this 72V 2000W chain-drive dirt bike bridges compact pit bikes and full-size trail machines. Buyers can order standard 14\"/12\" wheels or upgrade to 17\"/14\" off-road tires for taller ground clearance.",
    faq: ["Can I order this 72V 2000W dirt bike with larger 17-inch and 14-inch wheels?", "Yes. Standard units ship with 14-inch front and 12-inch rear tires, and a 17-inch front / 14-inch rear off-road wheel package is available as a factory option."],
  },
  {
    ...M_BASE,
    model: "JY-0070",
    name: "48V 1300W IPX6 Trail Electric Dirt Bike 23.4Ah",
    slug: "48v-1300w-ipx6-trail-electric-dirt-bike-23ah",
    seo: "48V 1300W IPX6 Trail Dirt Bike – OEM Supplier",
    meta: "48V 1300W (3000W peak) IPX6 trail electric dirt bike with 23.4Ah lithium, 55 km/h, 70A controller & hydraulic suspension. OEM wholesale.",
    motor: "48V 1300W (3000W peak) brushless QS gearbox motor",
    motorShort: "48V 1300W",
    battery: "48V 23.4Ah lithium-ion battery",
    charger: "48V 5A charger, 7–8 hours",
    speed: "55 km/h",
    range: "50–65 km",
    extraSpecs: [["Controller", "48V 70A"], ["Waterproof Rating", "IPX6"], ["Recommended Rider Height", "120–185 cm"], ["Handlebar Width", "720 mm"], ["Drivetrain", "420 heavy-duty chain drive"], ["Ride Mode", "3-speed zero-start"]],
    intro: "Configured with alternate bodywork styling on our proven 48V 1300W IPX6 trail chassis, this model gives dealers a second visual SKU in the 55 km/h youth-and-adult class. Its 48V 23.4Ah lithium battery, 3-speed zero-start mode, and hydraulic suspension suit off-road parks and family trail riders.",
    faq: ["Is this IPX6 trail dirt bike suitable for wet or muddy riding?", "Yes. With an IPX6 waterproof rating, heavy-duty hydraulic disc brakes, and a sealed 48V 70A controller, it handles splashes, mud, and wet trail conditions."],
  },
  {
    ...M_BASE,
    model: "JY-0071",
    name: "60V 1600W Off-Road Sport Electric Dirt Bike 27Ah",
    slug: "60v-1600w-off-road-sport-electric-dirt-bike-27ah",
    seo: "60V 1600W Off-Road Sport Dirt Bike – Wholesale",
    meta: "60V 1600W (3500W peak) off-road sport electric dirt bike, 27Ah lithium, 65 km/h, hydraulic suspension & 420 chain drive. Wholesale OEM.",
    motor: "60V 1600W (3500W peak) brushless QS gearbox motor",
    motorShort: "60V 1600W",
    battery: "60V 27Ah lithium-ion battery",
    charger: "60V 5A charger, 7–8 hours",
    speed: "65 km/h",
    range: "60–75 km",
    extraSpecs: [["Controller", "60V 80A"], ["Waterproof Rating", "IPX6"], ["Recommended Rider Height", "120–185 cm"], ["Handlebar Width", "720 mm"], ["Drivetrain", "420 heavy-duty chain drive"], ["Ride Mode", "3-speed zero-start"]],
    intro: "Featuring sport-series plastics over a 60V 1600W (3500W peak) QS gearbox powertrain, this off-road electric dirt bike hits 65 km/h with crisp 3-speed zero-start throttle response. A 60V 27Ah lithium battery and 130 kg load-rated steel frame deliver reliable endurance for intermediate trail riders.",
    faq: ["What rider height and weight does this 60V 1600W sport dirt bike support?", "With a 720 mm seat height and reinforced steel frame, it fits riders from 120 to 185 cm tall and supports a maximum load of 130 kg."],
  },
  {
    ...M_BASE,
    model: "JY-0072",
    name: "72V 2000W Pro Off-Road Electric Dirt Bike 25Ah",
    slug: "72v-2000w-pro-off-road-electric-dirt-bike-25ah",
    seo: "72V 2000W Pro Off-Road Dirt Bike – OEM Supply",
    meta: "72V 2000W (4500W peak) pro off-road electric dirt bike with 25Ah lithium, 75 km/h, IPX6 & 17\"/14\" wheel option. Factory OEM wholesale.",
    motor: "72V 2000W (4500W peak) brushless QS gearbox motor",
    motorShort: "72V 2000W",
    battery: "72V 25Ah lithium-ion battery",
    charger: "72V 5A charger, 7–8 hours",
    speed: "75 km/h",
    range: "60–75 km",
    tires: "Front 14\" × 2.5\", Rear 12\" × 3.0\" (optional Front 70/100-17\", Rear 90/100-14\")",
    extraSpecs: [["Controller", "72V 80A"], ["Waterproof Rating", "IPX6"], ["Recommended Rider Height", "120–185 cm"], ["Handlebar Width", "720 mm"], ["Drivetrain", "420 heavy-duty chain drive"], ["Optional Wheel Upgrade", "Front 70/100-17\", Rear 90/100-14\""]],
    intro: "Built in pro-series bodywork for high-output trail performance, this 72V 2000W electric dirt bike peaks at 4500W and reaches 75 km/h. Equipped with a 72V 25Ah lithium pack, 80A controller, and optional 17\"/14\" knobby tires, it gives distributors a flagship 72V model with distinct styling.",
    faq: ["How fast does the 72V 2000W Pro Off-Road model go?", "It reaches up to 75 km/h with 4500W peak motor output and a 72V 80A controller, with three selectable speed modes for different skill levels."],
  },
  {
    model: "JY-0073",
    name: "72V 3000W Long-Range Electric Dirt Motorcycle 36Ah 100 km",
    slug: "72v-3000w-long-range-electric-dirt-bike-36ah",
    seo: "72V 3000W Electric Dirt Motorcycle 100km – OEM",
    meta: "72V 3000W (7000W peak) electric dirt motorcycle with 36Ah removable lithium, 100 km range, 350 N·m torque & inverted fork. OEM factory.",
    motor: "72V 3000W (7000W peak) air-cooled PMSM brushless motor",
    motorShort: "72V 3000W",
    battery: "72V 36Ah removable lithium battery",
    removable: true,
    charger: "72V 6.0A fast charger, 6 hours",
    range: "100 km",
    speed: "75 km/h",
    load: "80 kg",
    weight: "74.5 kg",
    frame: "Welded steel & iron frame",
    tires: "Front 70/100-17\", Rear 90/100-14\" off-road tires",
    brakes: "Front & rear hydraulic disc brakes",
    suspension: "Front inverted hydraulic fork + rear airbag shock absorber",
    seatHeight: "820 mm",
    wheelbase: "1200 mm",
    size: "1780 × 380 × 1050 mm",
    packing: "1500 × 410 × 890 mm",
    containerQty: "20HQ: 40 pcs / 40HQ: 126 pcs",
    packingNote: "Handlebar & front tire removed; export carton + iron frame",
    extraSpecs: [["Rear Wheel Torque", "350 N·m"], ["Transmission", "KMC chain drive (adjustable speed)"], ["Handlebar Width", "765 mm"], ["Ground Clearance", "300 mm"], ["Climbing Capability", "Up to 45°"]],
    intro: "Engineered for endurance trail riding, this 72V 3000W (7000W peak) permanent-magnet synchronous electric dirt bike pairs a massive 72V 36Ah removable lithium battery with 350 N·m of rear-wheel torque. Full 17\"/14\" off-road wheels, an inverted hydraulic front fork, and 300 mm ground clearance deliver up to 100 km per charge.",
    faq: ["Is an electric dirt bike a motorcycle, and why does this model reach 100 km?", "A dirt bike is an off-road motorcycle built for trails rather than street highways—with higher ground clearance (300 mm), knobby 17\"/14\" tires, and long-travel suspension. Its 72V 36Ah removable lithium pack and PMSM motor deliver up to 100 km per charge."],
  },
  {
    model: "JY-0074",
    name: "72V 3000W High-Torque Electric Dirt Motorcycle 31Ah 360 N·m",
    slug: "72v-3000w-high-torque-electric-dirt-bike-31ah",
    seo: "72V 3000W High-Torque Dirt Motorcycle – OEM",
    meta: "72V 3000W (8000W peak) electric dirt motorcycle with 31Ah removable lithium, 360 N·m torque, adjustable inverted fork & 12\"/17\"/19\" wheels. OEM.",
    motor: "72V 3000W (8000W peak) air-cooled PMSM brushless motor",
    motorShort: "72V 3000W",
    battery: "72V 31Ah removable lithium battery",
    removable: true,
    charger: "72V 6.0A fast charger, 5 hours",
    range: "90 km",
    speed: "75 km/h",
    load: "125 kg",
    weight: "83 kg",
    frame: "Welded iron frame",
    tires: "Front 90/90-12\", Rear 110/70-12\" road (optional 70/100-17\" & 90/100-14\" or 70/100-19\" & 90/100-16\" off-road)",
    brakes: "Front & rear hydraulic disc brakes",
    suspension: "Fully adjustable 45×48×735 mm inverted hydraulic fork + 325 mm 1200 lb rear airbag shock",
    seatHeight: "820 mm",
    wheelbase: "1200 mm",
    size: "1650 × 1000 × 380 mm / 1840 × 1140 × 400 mm",
    packing: "1550 × 400 × 780 mm",
    containerQty: "20HQ: 60 pcs / 40HQ: 129 pcs",
    packingNote: "Handlebar, front wheel & rear shock removed; export carton + iron frame",
    extraSpecs: [["Rear Wheel Torque", "360 N·m"], ["Transmission", "KMC chain drive"], ["Handlebar Width", "765 mm"], ["Ground Clearance", "310 mm"], ["Climbing Capability", "Up to 45°"]],
    intro: "At the top of our off-road lineup, this 72V 3000W (8000W peak) electric dirt bike produces 360 N·m of rear-wheel torque with a 125 kg payload rating and 310 mm ground clearance. Fully adjustable inverted forks, a 1200 lb rear airbag shock, and three wheel options (12\" supermoto, 17\"/14\", or 19\"/16\" enduro) let dealers configure it for street or hard trail.",
    faq: ["Dirt bike vs motorcycle: what wheel configurations are available on this model?", "Unlike a standard street motorcycle, this dirt bike motorcycle supports three setups: 12-inch road supermoto tires (90/90-12 front, 110/70-12 rear) for street-style riding, or 17\"/14\" and 19\"/16\" knobby off-road wheels for hard trails."],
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
  const removableNote = p.removable ? " The lithium pack is removable for convenient indoor charging or quick battery swaps." : "";
  const description = [
    block(p.intro),
    block(`${p.motorShort} Powertrain & Lithium Battery`, "h3"),
    block(`Powered by a ${p.motor} and a ${p.battery}, this electric dirt motorcycle reaches ${p.speed} with a range of ${p.range} per charge. Recharging takes ${p.charger}.${removableNote}`),
    block("Suspension, Brakes & Chassis", "h3"),
    block(`Equipped with ${p.suspension.toLowerCase()} and ${p.brakes.toLowerCase()}, it rolls on ${p.tires.toLowerCase()}. The ${p.frame.toLowerCase()} supports up to ${p.load} with a ${p.seatHeight} seat height and ${p.wheelbase} wheelbase.`),
    block(`OEM & Wholesale Supply – Model ${p.model}`, "h3"),
    block(`JoyHand supplies model ${p.model} factory-direct to electric dirt bike, dirt bike motorcycle, and motorcycle dirt bike dealers, off-road parks, and distributors with custom frame colors, decal kits, and export packaging (${p.packingNote}).`),
  ];

  const shortDescription = `${p.intro.split(". ")[0].replace(/\.$/, "")}. Built with a ${p.motor}, ${p.battery}, ${p.brakes.toLowerCase()}, and ${p.speed} top speed.`;

  const keySpecs = [
    ["Motor", p.motor],
    ["Battery", p.battery],
    ["Max Speed", p.speed],
    ["Range per Charge", p.range],
    ["Max Load", p.load],
    ["Charging Time", p.charger],
    ["Wheels & Tires", p.tires],
    ["Brakes", p.brakes],
  ].map(([n, v], i) => kv("ks", i, n, v));

  const fullSpecs = [
    ["Model", p.model],
    ["Suspension", p.suspension],
    ["Frame", p.frame],
    ["Seat Height", p.seatHeight],
    ["Wheelbase", p.wheelbase],
    ...(p.weight ? [["Vehicle Weight", p.weight]] : []),
    ["Vehicle Size", p.size],
    ...(p.packing ? [["Packing Size", p.packing]] : []),
    ...(p.containerQty ? [["Container Loading", p.containerQty]] : []),
    ["Packing Note", p.packingNote],
    ...(p.extraSpecs || []),
    ["Available Colors", "Customizable upon request"],
  ].map(([n, v], i) => kv("fs", i, n, v));

  const features = [
    `${p.motor} delivering ${p.speed} top speed`,
    `${p.battery} with ${p.range} range per charge`,
    p.suspension,
    p.brakes,
    p.tires,
    `${p.frame} supporting up to ${p.load}`,
    "OEM colors, decal kits, and wholesale export packaging available",
  ];

  const faq = [
    [`What is the top speed and range of model ${p.model}?`, `It reaches up to ${p.speed} and covers ${p.range} per charge depending on terrain, rider weight, and speed mode.`],
    ["What battery and charger are included?", `It comes with a ${p.battery} and a ${p.charger}.${removableNote}`],
    p.faq,
    [`Can JoyHand customize colors and branding for model ${p.model}?`, `Yes. Factory-direct wholesale orders support custom frame colors, graphics, and export crating (${p.packingNote}).`],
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
  if (/\$|fob|ningbo|\b(dq1|m5-|m7-|w1\b|w2\b)/i.test(raw)) problems.push(`${p.model}: contains price or old model code`);
}

fs.writeFileSync(OUT, docs.map((d) => JSON.stringify(d)).join("\n") + "\n", "utf8");
console.log(`Wrote ${docs.length} dirt bikes -> ${path.relative(process.cwd(), OUT)}`);
console.table(P.map((p) => ({ model: p.model, slug: p.slug, title: p.seo.length, meta: p.meta.length })));
if (problems.length) { console.error("PROBLEMS:\n" + problems.join("\n")); process.exitCode = 1; } else console.log("All checks passed.");
