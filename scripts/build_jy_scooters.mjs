// Generates Sanity NDJSON for electric scooters JY-0026 – JY-0065 (source: Q1.docx, cleaned).
// Run: node scripts/build_jy_scooters.mjs
import fs from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "src", "sanity", "data", "jy0026-jy0065-electric-scooters.ndjson");

// ── Shared defaults ─────────────────────────────────────────────
const BASE60 = {
  battery: "60V 12Ah battery",
  charge: "3–5 hours",
  speed: "45 km/h",
  load: "200 kg",
  range: "35–55 km",
  slope: "Up to 40%",
  brakes: "Front & rear hydraulic disc brakes",
  motor: "60V 1500W brushless DC hub motor",
  motorShort: "60V 1500W",
  tires: "18 × 9.5-inch fat tires on steel hubs",
  size: "1756 × 750 × 1200 mm",
  packing: "1860 × 380 × 800 mm",
  wheels: "Two-wheel",
  drive: "Rear hub motor",
};
const MINI48 = {
  battery: "48V 12Ah removable lithium battery with carry case",
  removable: true,
  charge: "2–4 hours",
  speed: "25–30 km/h",
  load: "200 kg",
  range: "25–55 km",
  slope: "Up to 30%",
  brakes: "Front & rear mechanical disc brakes",
  motor: "48V 800W brushless DC hub motor",
  motorShort: "48V 800W",
  tires: "6-inch wheels on steel hubs",
  size: "1250 × 590 × 800 mm",
  packing: "1200 × 330 × 590 mm",
  wheels: "Two-wheel",
  drive: "Rear hub motor",
};
const TRIKE = {
  wheels: "Three-wheel (two rear wheels)",
  drive: "Mid-drive motor with rear axle",
  motor: "60V 1500W brushless mid-drive motor",
  size: "1860 × 960 × 1200 mm",
  packing: "1920 × 980 × 890 mm",
  nw: 100, gw: 110,
};
const SLIM = { size: "1860 × 360 × 1020 mm" };
const OPT_STD = ["front basket", "front and rear bags", "disc brake lock", "rearview mirrors", "Bluetooth music", "helmet"];
const OPT_MIRROR = ["front basket", "front and rear bags", "disc brake lock", "ghost-hand or retro round rearview mirrors", "Bluetooth music", "helmet"];
const EEC_STD = [
  "Removable lithium battery", "Front and rear dual shock absorbers", "Rear passenger footrest",
  "Rear backrest with storage box", "Car-style round headlight", "LCD speed and battery display",
  "Automotive-style one-key start", "Front, rear, left and right turn signals", "Brake light and running light",
  "Handlebar lock", "Kickstand power-off safety switch", "Alarm remote", "Rearview mirrors",
];

// ── Products (in model order) ───────────────────────────────────
const P = [
  { ...BASE60, model: "JY-0026",
    name: "60V 1500W Fat Tire Electric Scooter with Seat", slug: "60v-1500w-fat-tire-electric-scooter-with-seat",
    seo: "60V 1500W Fat Tire Scooter with Seat – OEM Factory",
    meta: "60V 1500W fat tire electric scooter with seat: 45 km/h, 35–55 km range, 200 kg load, 18x9.5\" tires, hydraulic disc brakes. OEM & wholesale.",
    size: "1750 × 750 × 1200 mm", packing: "1750 × 380 × 840 mm", nw: 58, gw: 65,
    intro: "This entry-level fat tire electric scooter with a full seat is the simplest way to get riders onto a 1500W cruiser platform. Its clean, accessory-ready layout keeps landed cost low for dealers while leaving room to up-sell backrests, baskets and smart locks.",
    susp: "A cushioned seat and wide fat tires absorb uneven pavement for a relaxed, upright ride.",
    std: ["Full-length cushioned seat", "Headlight", "Horn", "3-speed mode switch", "Battery level display"],
    opt: ["rear backrest", "front basket", "front and rear bags", "APP anti-theft lock with one-key start and alarm remote", "Bluetooth music", "helmet"],
    faq: ["Why choose the basic seated version over higher-spec models?", "It has the lowest landed cost in the 1500W range while keeping the same motor, battery, top speed and hydraulic brakes. Dealers can sell it as an entry model and offer backrests, baskets or the APP lock as paid upgrades."] },

  { ...BASE60, model: "JY-0027",
    name: "60V 1500W Electric Scooter with Rear Air Suspension", slug: "60v-1500w-electric-scooter-rear-air-suspension",
    seo: "60V 1500W Rear Air Suspension Scooter – OEM Factory",
    meta: "60V 1500W electric scooter with rear airbag suspension, angel-eye headlight, LCD and APP lock. 45 km/h, 200 kg load. OEM wholesale supply.",
    nw: 61, gw: 68,
    intro: "Built around twin rear airbag shock absorbers, this 60V 1500W scooter targets riders who want a smoother, more comfortable commute on rough city streets. A full lighting package, angel-eye headlight and APP anti-theft lock come fitted as standard.",
    susp: "Front dual shocks and twin rear airbag shock absorbers deliver a noticeably softer ride over cobblestones and speed bumps.",
    std: ["Rear dual airbag shock absorbers", "Front dual shock absorbers", "Angel-eye headlight", "Rear backrest", "LCD battery display", "Turn signals, brake light and running light", "APP anti-theft lock", "Horn", "3-speed mode switch"],
    opt: ["front basket", "front and rear bags", "disc brake lock", "rearview mirrors", "rear footrest", "Bluetooth music", "helmet"],
    faq: ["What is the benefit of the rear airbag shock absorbers?", "Air-sprung rear shocks absorb bumps more progressively than standard steel springs, so the ride stays comfortable even with a passenger or heavy load on board."] },

  { ...BASE60, model: "JY-0028",
    name: "60V 1500W Two-Seater Electric Scooter with Large Rear Seat", slug: "60v-1500w-two-seater-electric-scooter",
    seo: "60V 1500W Two-Seater Electric Scooter – Wholesale",
    meta: "60V 1500W two-seater electric scooter with integrated large rear seat, dual shocks, angel-eye light and APP lock. 45 km/h, 200 kg. Wholesale & OEM.",
    nw: 61, gw: 68,
    intro: "The integrated large rear seat turns this 60V 1500W fat tire scooter into a genuine two-seater for couples, parents with teens and short-hop ride sharing. The passenger seat is molded into the body with its own backrest rather than bolted on.",
    susp: "Front and rear dual shocks keep the scooter level and stable when carrying two adults.",
    std: ["Integrated large rear seat with backrest", "Front dual shock absorbers", "Rear dual shock absorbers", "Angel-eye headlight", "LCD battery display", "Turn signals, brake light and running light", "APP anti-theft lock", "Horn", "3-speed mode switch"],
    opt: ["front basket", "front and rear bags", "disc brake lock", "rearview mirrors", "rear footrest", "Bluetooth music", "helmet"],
    faq: ["Can it carry two adults?", "Yes. The integrated rear seat and backrest are designed for a passenger, and the frame is rated for a combined load of up to 200 kg."] },

  { ...BASE60, model: "JY-0029",
    name: "60V 1500W Electric Scooter with Vertical Shock and Rear Footrest", slug: "60v-1500w-electric-scooter-vertical-shock-footrest",
    seo: "60V 1500W Vertical Shock Scooter – OEM Supplier",
    meta: "60V 1500W electric scooter with vertical shock, rear passenger footrest, dual suspension, angel-eye light and APP lock. 45 km/h. OEM wholesale.",
    nw: 61, gw: 68,
    intro: "This version uses a vertical-mounted rear shock layout for firmer, more planted handling and adds rear passenger footrests, making it a strong choice for riders who regularly carry a second person.",
    susp: "A vertical-mounted shock layout with front and rear dual suspension keeps handling tight, while rear footrests give the passenger a secure stance.",
    std: ["Vertical-mounted rear shock layout", "Rear passenger footrest", "Front and rear dual suspension", "Rear backrest", "Angel-eye headlight", "LCD battery display", "Turn signals, brake light and running light", "APP anti-theft lock", "Horn", "3-speed mode switch"],
    opt: OPT_STD,
    faq: ["How does the vertical shock layout differ from the airbag version?", "Vertical shocks give firmer, sportier handling and stay stable in corners, while airbag shocks prioritise softness. Choose vertical shocks for spirited riding or heavier passengers."] },

  { ...BASE60, model: "JY-0030",
    name: "60V 1500W Dual Fork Electric Scooter with Adjustable Seat", slug: "60v-1500w-dual-fork-electric-scooter-adjustable-seat",
    seo: "60V 1500W Dual Fork Adjustable Seat Scooter – OEM",
    meta: "60V 1500W dual fork electric scooter with adjustable seat height, twist-grip LCD, slim 360 mm body, 45 km/h and 200 kg load. OEM & wholesale.",
    size: "1660 × 360 × 1020 mm", nw: 60, gw: 67,
    intro: "A slim dual-rod front fork and height-adjustable seat make this 60V 1500W scooter easy to fit to riders of different sizes. The narrow 360 mm body is easy to park and store, and every frame color is available.",
    susp: "A dual-rod front fork with quality shock absorbers keeps steering precise, and the seat height adjusts to suit different riders.",
    std: ["Adjustable seat height", "Dual-rod front fork shock absorber", "Slim 360 mm body", "Twist-grip LCD battery display", "Independent headlight", "Independent horn", "3-speed mode switch", "Full color range"],
    opt: ["rear backrest", "front basket", "front and rear bags", "anti-theft remote", "disc brake lock", "rearview mirrors", "rear footrest", "rear dual shocks", "turn signals", "Bluetooth music", "helmet"],
    faq: ["Who is the adjustable seat height for?", "It lets rental fleets and families share one scooter between shorter and taller riders, so everyone can reach the ground comfortably."] },

  { ...BASE60, model: "JY-0031",
    name: "60V 1500W Dual Fork Full Suspension Electric Scooter", slug: "60v-1500w-dual-fork-full-suspension-scooter",
    seo: "60V 1500W Dual Fork Full Suspension Scooter – OEM",
    meta: "60V 1500W dual fork full suspension electric scooter with rear dual shocks, large rear seat, LCD and turn signals. 45 km/h, 200 kg. Wholesale & OEM.",
    size: "1680 × 360 × 1020 mm", nw: 62, gw: 69,
    intro: "This is the full-suspension version of the dual fork platform: twin rear shocks and an integrated large rear seat are added to the slim 360 mm chassis, along with a complete turn-signal and brake-light package.",
    susp: "Dual-rod front forks and twin rear shocks give full suspension front and rear, and the adjustable seat flows into an integrated large rear seat.",
    std: ["Rear dual shock absorbers", "Dual-rod front fork shock absorber", "Integrated large rear seat", "Adjustable seat", "Twist-grip LCD battery display", "Turn signals, brake light and running light", "Independent headlight", "Independent horn", "3-speed mode switch", "Full color range"],
    opt: ["front basket", "front and rear bags", "anti-theft device", "disc brake lock", "rearview mirrors", "rear footrest", "Bluetooth music", "helmet"],
    faq: ["What is the difference from the adjustable-seat dual fork model?", "This version adds rear dual shocks, an integrated large rear seat, and turn signals, brake light and running light as standard equipment."] },

  { ...BASE60, model: "JY-0032",
    name: "60V 1500W Under-Floor Battery Scooter with Alloy Wheels", slug: "60v-1500w-under-floor-battery-scooter-alloy-wheels",
    seo: "60V 1500W Under-Floor Battery Scooter – OEM Factory",
    meta: "60V 1500W scooter with under-floor removable lithium battery, 18x10\" alloy wheels, rear airbag shocks and APP lock. 45 km/h, 200 kg. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery with case", removable: true,
    tires: "18 × 10-inch aluminum alloy wheels", size: "1780 × 750 × 1200 mm", nw: 61, gw: 68,
    intro: "The removable lithium battery sits under the floorboard, keeping weight low for stable handling while freeing up the seat area. Lightweight 18 × 10-inch aluminum alloy wheels and rear airbag suspension complete a premium specification.",
    susp: "A front shock and twin rear airbag shocks soak up bumps, and the low under-floor battery position keeps the center of gravity down for stable handling.",
    std: ["Under-floor removable lithium battery", "18 × 10-inch aluminum alloy wheels", "Rear dual airbag shocks", "Large rear backrest", "Car-style headlight", "Twist-grip LCD with speed, range and battery display", "Front shock absorber", "Turn signals, brake light and running light", "APP anti-theft lock", "Horn", "3-speed mode switch"],
    opt: ["front basket", "front and rear bags", "disc brake lock", "rearview mirrors", "rear footrest", "Bluetooth music", "helmet"],
    faq: ["Why is the battery mounted under the floor?", "Placing the removable lithium pack under the floorboard lowers the center of gravity for better stability and makes it quick to slide the battery out for indoor charging."] },

  { ...BASE60, model: "JY-0033",
    name: "60V 1500W Under-Seat Removable Battery Scooter", slug: "60v-1500w-under-seat-removable-battery-scooter",
    seo: "60V 1500W Under-Seat Battery Scooter – Wholesale",
    meta: "60V 1500W electric scooter with under-seat removable lithium battery, rear airbag shocks, angel-eye headlight and APP lock. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery with case", removable: true,
    size: "1780 × 750 × 1200 mm", nw: 61, gw: 67,
    intro: "Lift the seat and the 60V lithium battery comes out in its own carry case, so riders without a garage can charge indoors. Rear airbag shocks, passenger footrests and an angel-eye headlight are included.",
    susp: "A front shock and twin rear airbag shocks provide a soft ride, and rear footrests come fitted for the passenger.",
    std: ["Under-seat removable lithium battery", "Rear dual airbag shocks", "Rear passenger footrest", "Angel-eye headlight", "Rear backrest", "Front shock absorber", "LCD battery display", "Turn signals, brake light and running light", "APP anti-theft lock", "Horn", "3-speed mode switch"],
    opt: OPT_STD,
    faq: ["How do I remove the battery?", "Lift the seat to reach the battery compartment, unlock it, and lift the 60V 12Ah lithium pack out by its carry case for charging indoors."] },

  { ...BASE60, model: "JY-0034",
    name: "60V 1500W Classic Citycoco Electric Scooter", slug: "60v-1500w-classic-citycoco-electric-scooter",
    seo: "60V 1500W Classic Citycoco Scooter – OEM Factory",
    meta: "Classic 60V 1500W Citycoco electric scooter: fat 18x9.5\" tires, front & rear shocks, hydraulic disc brakes, 45 km/h, 200 kg load. OEM wholesale.",
    size: "1750 × 750 × 1200 mm", nw: 60, gw: 66,
    intro: "The classic Citycoco shape — wide fat tires, chopper-style handlebars and a long bench seat — in its most popular 60V 1500W configuration. It is the core volume model for dealers stocking cruiser-style electric scooters.",
    susp: "A front shock and rear dual shocks pair with the wide fat tires for the relaxed cruiser ride Citycoco scooters are known for.",
    std: ["Chopper-style handlebars", "Rear dual shock absorbers", "Front shock absorber", "Full color range", "Independent headlight", "Independent horn", "3-speed mode switch", "Battery level display"],
    opt: ["rear backrest", "front basket", "front and rear bags", "anti-theft device", "disc brake lock", "rearview mirrors", "rear footrest", "turn signals", "Bluetooth music", "helmet"],
    faq: ["What is a Citycoco scooter?", "Citycoco is the common name for chopper-style electric scooters with wide fat tires, a long seat and cruiser handlebars. They are popular for city cruising, tourism rental and short commutes."] },

  { ...BASE60, model: "JY-0035",
    name: "48V 800W Ladies Electric Scooter with 15-Inch Alloy Wheels", slug: "48v-800w-ladies-electric-scooter",
    seo: "48V 800W Ladies Electric Scooter – OEM Supplier",
    meta: "48V 800W ladies electric scooter with 15x6\" alloy wheels, dual shocks, strobe headlight and child seat option. 35 km/h, 40 km range. OEM wholesale.",
    battery: "48V 12Ah lithium battery", speed: "35 km/h", range: "35–40 km",
    tires: "15 × 6-inch aluminum hub wheels", motor: "48V 800W brushless DC hub motor", motorShort: "48V 800W",
    size: "1550 × 270 × 800 mm", packing: "1600 × 380 × 800 mm", nw: 50, gw: 55,
    intro: "A lighter, lower and more compact take on the cruiser scooter, designed for women and smaller riders. The 48V 800W drivetrain gives a calm 35 km/h top speed, and an optional child seat makes it practical for school runs.",
    susp: "Front and rear dual shocks deliver a soft, confidence-inspiring ride, and the low, compact frame is easy to mount and balance.",
    std: ["Low, compact step-through frame", "Front and rear dual shock absorbers", "Strobe headlight", "Lithium battery", "Horn", "3-speed mode switch", "Battery level display", "Full color range"],
    opt: ["rear seat", "backrest", "child seat", "front basket", "front and rear bags", "disc brake lock", "rearview mirrors", "Bluetooth music", "helmet"],
    faq: ["Is this scooter suitable for beginners and smaller riders?", "Yes. The 48V 800W motor keeps top speed to a manageable 35 km/h, and the low, compact 50 kg frame is easier to balance and park than full-size 1500W models."] },

  { ...BASE60, ...TRIKE, model: "JY-0036",
    name: "60V 1000W Three-Wheel Electric Scooter with Reverse Gear", slug: "60v-1000w-three-wheel-electric-scooter",
    seo: "60V 1000W Three-Wheel Electric Scooter – OEM",
    meta: "60V 1000W three-wheel electric scooter with mid-drive motor, reverse gear, rear hydraulic shocks and large backrest. 45 km/h, 200 kg. OEM wholesale.",
    motor: "60V 1000W brushless mid-drive motor", motorShort: "60V 1000W",
    intro: "Three wheels and a reverse gear make this 60V 1000W scooter the easiest model in the range to ride, park and maneuver. It suits older riders, beginners and anyone who wants cruiser style without having to balance at low speed.",
    susp: "Front dual shocks and rear dual hydraulic shocks smooth the ride, while the two rear wheels keep the scooter upright at a standstill — no balancing needed.",
    std: ["Forward and reverse gear", "Mid-drive motor", "Integrated large rear backrest", "Rear dual hydraulic shocks", "Front dual shock absorbers", "Headlight", "Horn", "Battery level display", "Full color range"],
    opt: ["front basket", "front and rear bags", "anti-theft device", "disc brake lock", "rearview mirrors", "angel-eye headlight", "turn signals", "Bluetooth music", "helmet"],
    faq: ["Why choose a three-wheel scooter?", "The two rear wheels keep the scooter standing on its own, so riders never need to balance at low speed or when stopped. Combined with reverse gear, it is ideal for seniors and beginners."] },

  { ...BASE60, model: "JY-0037",
    name: "60V 1500W Removable Battery Commuter Scooter", slug: "60v-1500w-removable-battery-commuter-scooter",
    seo: "60V 1500W Removable Battery Commuter Scooter – OEM",
    meta: "60V 1500W commuter scooter with removable lithium battery, car-style headlight, LCD speed display, airbag shocks and APP lock. 45 km/h. Wholesale.",
    battery: "60V 12Ah removable lithium battery with case", removable: true,
    size: "1780 × 750 × 1200 mm", nw: 61, gw: 67,
    intro: "Designed for daily commuting, this 60V 1500W scooter combines a removable lithium battery with a bright car-style headlight and an LCD that shows both speed and battery level. A large rear seat and passenger footrests make it practical for two.",
    susp: "A front shock and twin rear airbag shocks deliver a smooth commute, with rear footrests for a passenger.",
    std: ["Removable lithium battery", "Car-style headlight", "LCD speed and battery display", "Large rear seat", "Rear dual airbag shocks", "Rear passenger footrest", "Front shock absorber", "Turn signals, brake light and running light", "APP anti-theft lock"],
    opt: OPT_STD,
    faq: ["What makes this model suited to daily commuting?", "The removable battery can be charged at the office or at home, the car-style headlight improves night visibility, and the LCD shows real-time speed and battery level."] },

  { ...BASE60, model: "JY-0038",
    name: "60V 1500W Electric Scooter with Large Backrest", slug: "60v-1500w-electric-scooter-large-backrest",
    seo: "60V 1500W Large Backrest Electric Scooter – OEM",
    meta: "60V 1500W electric scooter with large rear backrest, fixed or removable battery, car headlight, airbag shocks and APP lock. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah battery (fixed or removable configuration)",
    size: "1780 × 750 × 1200 mm", nw: 61, gw: 67,
    intro: "A tall, padded rear backrest gives the passenger proper support on longer rides, and buyers can choose a fixed or removable battery on the same frame. Ghost-hand or retro round mirrors let dealers tailor the look to their market.",
    susp: "A front shock and twin rear airbag shocks combine with the large padded backrest for long-ride comfort.",
    std: ["Large padded rear backrest", "Rear dual airbag shocks", "Car-style headlight", "LCD speed and battery display", "Rear passenger footrest", "Front shock absorber", "Turn signals, brake light and running light", "APP anti-theft lock"],
    opt: ["removable battery configuration", ...OPT_MIRROR],
    faq: ["Can I choose between a fixed and a removable battery?", "Yes. This frame is offered in both configurations, so you can order the fixed battery for the lowest cost or the removable lithium version for riders who charge indoors."] },

  { ...BASE60, model: "JY-0039",
    name: "60V 1500W Keyless Start Electric Scooter with Trunk", slug: "60v-1500w-keyless-start-electric-scooter-trunk",
    seo: "60V 1500W Keyless Start Scooter with Trunk – OEM",
    meta: "60V 1500W keyless start electric scooter with rear trunk, stainless handlebar, dual shocks, car headlight and APP lock. 45 km/h. OEM & wholesale.",
    size: "1750 × 750 × 1200 mm", nw: 61, gw: 68,
    intro: "Keyless start, a lockable rear trunk and a stainless steel handlebar give this 60V 1500W scooter a premium, car-like ownership experience. Riders can stow a helmet or shopping in the trunk and start the scooter without a physical key.",
    susp: "Front and rear dual shocks keep the ride smooth, and a stainless steel handlebar adds durability and a premium finish.",
    std: ["Keyless start", "Rear storage trunk", "Stainless steel handlebar", "Car-style headlight", "Front dual shock absorbers", "Rear dual shock absorbers", "Rear backrest", "LCD battery display", "Turn signals, brake light and running light", "APP anti-theft lock", "Horn", "3-speed mode switch"],
    opt: ["removable lithium battery upgrade", "front basket", "front and rear bags", "disc brake lock", "ghost-hand or retro round rearview mirrors", "rear footrest", "Bluetooth music", "helmet"],
    faq: ["How does the keyless start work?", "The scooter powers on from the remote or APP without inserting a key. Combined with the APP anti-theft lock, it adds convenience and security for daily riders."] },

  { ...BASE60, model: "JY-0040",
    name: "48V 800W Compact Citycoco Scooter with 15-Inch Alloy Wheels", slug: "48v-800w-compact-citycoco-scooter",
    seo: "48V 800W Compact Citycoco Scooter – OEM Factory",
    meta: "48V 800W compact Citycoco scooter with 15x6\" alloy wheels, dual shocks, backrest and APP lock. 35 km/h, 40 km range, 200 kg load. OEM wholesale.",
    battery: "48V 12Ah battery (included)", speed: "35 km/h", range: "35–40 km",
    tires: "15 × 6-inch aluminum hub wheels", motor: "48V 800W brushless DC hub motor", motorShort: "48V 800W",
    size: "1500 × 800 × 1200 mm", packing: "1450 × 300 × 800 mm", nw: 51, gw: 56,
    intro: "All the Citycoco style in a smaller 1500 mm body. The 48V 800W drivetrain and 15-inch alloy wheels make it lighter and cheaper to ship than full-size models while still carrying two riders.",
    susp: "Front dual shocks and a rear shock keep the compact frame comfortable, with rear footrests and a backrest for a passenger.",
    std: ["Compact 1500 mm Citycoco body", "Rear backrest", "Rear passenger footrest", "APP anti-theft lock", "Front dual shock absorbers", "Rear shock absorber", "Independent brake light", "Headlight", "Horn", "Battery included"],
    opt: OPT_MIRROR,
    faq: ["How does the compact Citycoco compare to the 60V 1500W models?", "It is shorter, lighter at 51 kg and has a gentler 35 km/h top speed, which lowers the price, makes it easier to handle and lets more units fit in each container."] },

  { ...BASE60, model: "JY-0041",
    name: "60V 1500W Wide Wheel Citycoco with 12-Inch Alloy Rims", slug: "60v-1500w-wide-wheel-citycoco-18x12-alloy",
    seo: "60V 1500W Wide Wheel Citycoco 18x12\" – OEM Factory",
    meta: "60V 1500W wide wheel Citycoco with 18x12\" alloy rims, LED car headlight, dual shocks and mirrors. 45 km/h, 200 kg load. OEM wholesale supply.",
    battery: "60V 12Ah lithium battery", tires: "Extra-wide 18 × 12-inch aluminum alloy wheels",
    size: "1650 × 800 × 1200 mm", nw: 59, gw: 66,
    intro: "Extra-wide 18 × 12-inch aluminum alloy wheels give this premium Citycoco its muscular stance. An LED car-style headlight, mirrors and a full signal package are fitted at the factory, making it a showroom-ready flagship.",
    susp: "Front and rear dual shocks work with the extra-wide 12-inch rims for a planted, stable stance and bold road presence.",
    std: ["Extra-wide 18 × 12-inch alloy wheels", "LED car-style headlight", "Rearview mirrors", "Front dual shock absorbers", "Rear dual shock absorbers", "Lithium battery", "LCD battery display", "Front and rear turn signals, brake light and running light"],
    opt: ["removable battery", "front basket", "front and rear bags", "disc brake lock", "ghost-hand or retro round rearview mirrors", "rear footrest", "Bluetooth music", "helmet"],
    faq: ["What do the 18 × 12-inch wheels add?", "The extra-wide rims and tires increase grip and stability and give the scooter a bold, premium look that stands out on the showroom floor."] },

  { ...BASE60, ...SLIM, model: "JY-0042",
    name: "60V 1500W Single Fork Removable Battery Scooter", slug: "60v-1500w-single-fork-removable-battery-scooter",
    seo: "60V 1500W Single Fork Removable Scooter – OEM",
    meta: "60V 1500W single fork scooter with removable lithium battery, dual battery option, one-key start, storage backrest and APP lock. 45 km/h. OEM.",
    battery: "60V 12Ah removable lithium battery", removable: true, nw: 61, gw: 68,
    intro: "A distinctive single-sided front fork, automotive-style one-key start and a storage box built into the backrest set this removable-battery scooter apart. A second battery can be added for riders who need more range.",
    susp: "A single-sided front fork shock and rear dual airbag spring shocks balance sharp steering with a comfortable ride.",
    std: ["Single-sided front fork", "Removable lithium battery", "Automotive-style one-key start", "Rear backrest with storage box", "Rear dual airbag spring shocks", "Angel-eye headlight", "Rear passenger footrest", "LCD battery display", "Turn signals, brake light and running light", "APP anti-theft lock"],
    opt: ["dual battery", ...OPT_MIRROR],
    faq: ["Can I add a second battery?", "Yes. The single fork model supports an optional second removable battery for riders who need extra range between charges."] },

  { ...BASE60, ...SLIM, model: "JY-0043",
    name: "60V 1500W Dual Fork Removable Battery Scooter", slug: "60v-1500w-dual-fork-removable-battery-scooter",
    seo: "60V 1500W Dual Fork Removable Battery Scooter – OEM",
    meta: "60V 1500W dual fork scooter with removable lithium battery, round car headlight, one-key start, storage backrest and alarm remote. 45 km/h. Wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true, nw: 62, gw: 69,
    intro: "The dual fork partner to our single fork model, with a round car-style headlight, a twist-grip LCD showing speed and battery, and one-key start. The removable lithium battery and storage box backrest make it an easy-living commuter.",
    susp: "A dual-rod front fork and rear dual airbag spring shocks give stable, comfortable handling with a passenger.",
    std: ["Dual-rod front fork", "Removable lithium battery", "Car-style round headlight", "Automotive-style one-key start", "Twist-grip LCD speed and battery display", "Rear backrest with storage box", "Rear dual airbag spring shocks", "Rear passenger footrest", "Turn signals, brake light and running light", "APP anti-theft alarm remote"],
    opt: OPT_MIRROR,
    faq: ["Single fork or dual fork — which should I stock?", "The dual fork offers a more traditional look and extra front-end stability under load; the single fork has a more distinctive, modern style. Both share the same 60V 1500W drivetrain."] },

  { ...BASE60, model: "JY-0044",
    name: "60V 1500W Removable Battery Scooter with Backrest Storage Trunk", slug: "60v-1500w-scooter-backrest-storage-trunk",
    seo: "60V 1500W Scooter with Backrest Trunk – Wholesale",
    meta: "60V 1500W removable battery scooter with integrated backrest storage trunk, round car headlight, one-key start and APP lock. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery with case", removable: true,
    size: "1800 × 900 × 1200 mm", nw: 61, gw: 68,
    intro: "A large storage trunk built into the rear backrest gives this dual fork scooter real everyday carrying capacity — enough for a helmet, groceries or delivery items — while the removable battery keeps charging simple.",
    susp: "A front shock and rear dual airbag spring shocks keep the ride composed, even with the trunk loaded.",
    std: ["Integrated backrest storage trunk", "Removable lithium battery", "Automotive-style one-key start", "Car-style round headlight", "Twist-grip LCD speed and battery display", "Front shock absorber", "Rear dual airbag spring shocks", "Turn signals, brake light and running light", "APP anti-theft lock with alarm remote"],
    opt: OPT_MIRROR,
    faq: ["How much can the backrest trunk hold?", "The integrated trunk is sized for a full-face helmet or a bag of shopping, so riders can carry everyday items without fitting a separate top box."] },

  { ...BASE60, ...SLIM, model: "JY-0045",
    name: "60V 1500W Aluminum Alloy Scooter with Dual Battery Option", slug: "60v-1500w-aluminum-alloy-dual-battery-scooter",
    seo: "60V 1500W Alloy Dual Battery Scooter – OEM Factory",
    meta: "60V 1500W aluminum alloy scooter with electroplated dual forks, 18x10\" alloy wheels, removable battery and dual battery option. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery (dual battery optional)", removable: true,
    tires: "18 × 10-inch aluminum alloy wheels", nw: 61, gw: 68,
    intro: "Polished, electroplated aluminum alloy forks and 18 × 10-inch alloy wheels give this model a premium finish that resists corrosion. It ships with one removable battery and can be upgraded to two for longer daily distances.",
    susp: "Electroplated aluminum alloy dual-rod forks and rear dual airbag spring shocks combine strength, corrosion resistance and comfort.",
    std: ["Electroplated aluminum alloy dual-rod fork", "18 × 10-inch aluminum alloy wheels", "Single removable lithium battery", "Automotive-style one-key start", "Rear backrest with storage box", "Rear dual airbag spring shocks", "Car-style round headlight", "Twist-grip LCD speed and battery display", "Turn signals, brake light and running light", "APP anti-theft alarm remote"],
    opt: ["dual battery", ...OPT_MIRROR],
    faq: ["What does the electroplated aluminum alloy fork offer?", "It is lighter than steel, resists rust and corrosion, and has a bright premium finish that keeps its looks in coastal and humid climates."] },

  { ...BASE60, ...SLIM, model: "JY-0046", eec: true,
    name: "EEC COC 60V 1500W Dual Fork Electric Scooter", slug: "eec-coc-60v-1500w-dual-fork-electric-scooter",
    seo: "EEC COC 60V 1500W Dual Fork Scooter – OEM Factory",
    meta: "EEC COC 60V 1500W dual fork electric scooter for road registration: removable lithium battery, mirrors, handlebar lock, kickstand cut-off. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true, nw: 61, gw: 68,
    intro: "Built to EEC/COC homologation standards, this dual fork scooter is configured for markets where electric scooters must be road-registered. Four-corner turn signals, mirrors, a handlebar lock and a kickstand power-off switch are all included.",
    susp: "Front and rear dual shocks deliver a stable ride, and a handlebar lock plus kickstand power-off add the safety features road-legal markets expect.",
    std: ["Built to EEC/COC standards", "Dual-rod front fork", ...EEC_STD],
    opt: ["dual removable battery", "front basket", "front and rear bags", "disc brake lock", "Bluetooth music", "helmet"],
    faq: ["Can this scooter be road-registered?", "It is built to EEC/COC homologation standards with mirrors, four-corner signals, a handlebar lock and kickstand power-off. Registration rules vary by country, so contact JoyHand to confirm the documentation available for your market."] },

  { ...BASE60, ...SLIM, model: "JY-0047", eec: true,
    name: "EEC COC 60V 1500W Single Fork Electric Scooter", slug: "eec-coc-60v-1500w-single-fork-electric-scooter",
    seo: "EEC COC 60V 1500W Single Fork Scooter – OEM Factory",
    meta: "EEC COC 60V 1500W single fork electric scooter with removable lithium battery, handlebar lock, kickstand cut-off and mirrors. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true, nw: 61, gw: 68,
    intro: "The single fork version of our EEC/COC road-legal platform, pairing a modern single-sided front fork with the full homologation equipment set: mirrors, four-corner signals, handlebar lock and kickstand power-off.",
    susp: "A single-sided front fork with front and rear dual shocks gives a sporty yet stable ride, backed by a handlebar lock and kickstand power-off for safety.",
    std: ["Built to EEC/COC standards", "Single-sided front fork", ...EEC_STD],
    opt: ["dual removable battery", "front basket", "front and rear bags", "disc brake lock", "Bluetooth music", "helmet"],
    faq: ["What is the difference between the EEC single fork and dual fork models?", "They share the same EEC/COC equipment and 60V 1500W drivetrain. The single fork version has a more modern, sporty front end, while the dual fork offers a classic look."] },

  { ...BASE60, ...SLIM, model: "JY-0048",
    name: "60V 1500W Alloy Wheel Scooter with 12-Inch Upgrade Option", slug: "60v-1500w-alloy-wheel-scooter-12-inch-upgrade",
    seo: "60V 1500W Alloy Wheel Scooter, 12\" Option – OEM",
    meta: "60V 1500W dual fork scooter on 18x10\" alloy wheels with 12\" wide upgrade, removable battery, one-key start and alarm remote. 45 km/h. Wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true,
    tires: "18 × 10-inch aluminum alloy wheels (12-inch-wide upgrade available)", nw: 61, gw: 68,
    intro: "This dual fork model ships on 18 × 10-inch alloy wheels and offers an upgrade to 12-inch-wide alloy rims, letting importers stock one platform in two visual and price tiers.",
    susp: "A front shock and rear dual shocks are paired with 10-inch-wide alloy wheels, with 12-inch-wide wheels available as an upgrade.",
    std: ["18 × 10-inch aluminum alloy wheels", "Removable lithium battery", "Automotive-style one-key start", "Car-style round headlight", "Rear backrest with storage box", "Twist-grip LCD speed and battery display", "Front shock absorber", "Rear dual shock absorbers", "Rear passenger footrest", "Four-corner turn signals, brake light and running light", "Alarm remote"],
    opt: ["12-inch-wide aluminum alloy wheel upgrade", "dual removable battery", ...OPT_MIRROR],
    faq: ["Why offer a 12-inch wheel upgrade?", "Importers can sell the same scooter in two tiers: the 10-inch version at a sharper price and the 12-inch wide-wheel version as a premium, sportier-looking option."] },

  { ...BASE60, ...TRIKE, model: "JY-0049",
    name: "60V 1500W Three-Wheel Scooter with Alloy Wheels and Storage Box", slug: "60v-1500w-three-wheel-scooter-alloy-wheels",
    seo: "60V 1500W Three-Wheel Alloy Scooter – OEM Factory",
    meta: "60V 1500W three-wheel electric scooter with alloy wheels, removable battery, mid-drive motor, reverse gear and storage box backrest. OEM wholesale.",
    battery: "60V 12Ah removable battery (dual battery optional)", removable: true,
    tires: "18 × 10-inch aluminum alloy wheels",
    intro: "The upgraded 1500W version of our three-wheel scooter adds a removable battery, aluminum alloy wheels and a storage box built into the backrest — the most complete non-EEC three-wheeler in the range.",
    susp: "Front dual shocks and rear dual hydraulic shocks keep the three-wheel chassis composed on rough roads.",
    std: ["Aluminum alloy wheels", "Removable battery", "Rear backrest with storage box", "Forward and reverse gear", "Mid-drive motor", "Front dual shock absorbers", "Rear dual hydraulic shocks", "Front and rear turn signals", "Brake light", "Alarm remote", "Headlight", "Horn", "Battery level display"],
    opt: ["dual removable battery", ...OPT_STD],
    faq: ["How is this different from the 1000W three-wheel scooter?", "It upgrades to a 1500W mid-drive motor, a removable battery, aluminum alloy wheels, a storage box backrest and full turn signals for more power and practicality."] },

  { ...MINI48, model: "JY-0050",
    name: "48V 800W Lightweight Mini Electric Scooter", slug: "48v-800w-lightweight-mini-electric-scooter",
    seo: "48V 800W Lightweight Mini Scooter – OEM Supplier",
    meta: "48V 800W lightweight mini electric scooter, 30 kg, removable lithium battery, 6\" wheels, rear airbag shocks, 25–30 km/h. OEM & wholesale supply.",
    nw: 30, gw: 35,
    intro: "At just 30 kg, this mini cruiser scooter is the lightest model in the range. Small 6-inch wheels and a compact 1250 mm body make it easy to store in apartments and ideal for campus, resort and tourist rental.",
    susp: "Rear dual airbag shocks cushion the ride, and the 30 kg frame is light enough to lift into a car boot or carry upstairs.",
    std: ["30 kg lightweight frame", "Removable lithium battery", "Rear dual airbag shocks", "Rear backrest", "Footrest", "Front headlight", "Twist-grip battery display", "Brake light and running light", "Horn"],
    opt: ["APP anti-theft lock", "front shock absorber", ...OPT_STD],
    faq: ["How light is this mini scooter?", "It weighs 30 kg net, so most adults can lift it into a car boot or carry it up a few stairs, and its compact packing fits many units per container."] },

  { ...MINI48, model: "JY-0051",
    name: "48V 800W Compact Seated Scooter with Angel-Eye Headlight", slug: "48v-800w-compact-seated-scooter-angel-eye",
    seo: "48V 800W Compact Seated Scooter – OEM Factory",
    meta: "48V 800W compact seated electric scooter, 35–40 km/h, removable lithium battery, angel-eye headlight, turn signals and disc brakes. OEM & wholesale.",
    speed: "35–40 km/h", brakes: "Front & rear disc brakes", size: "1160 × 550 × 1000 mm", nw: 35, gw: 40,
    intro: "The fastest of our compact 48V models, reaching 35–40 km/h. A large seat with backrest, angel-eye headlight and turn signals make this small scooter feel like a full-size machine in a footprint just 1160 mm long.",
    susp: "A rear spring shock and a large padded seat with backrest keep short trips comfortable.",
    std: ["Large seat with backrest", "Angel-eye headlight", "Turn signals", "Removable lithium battery", "Rear spring shock absorber", "Footrest", "Battery level display", "Horn"],
    opt: ["APP anti-theft lock", ...OPT_MIRROR],
    faq: ["How fast is this compact scooter?", "It reaches 35–40 km/h, faster than our 30 km/h mini models, while keeping a compact 1160 mm body and a 35 kg net weight."] },

  { ...MINI48, model: "JY-0052", wheels: "Three-wheel (two rear wheels)",
    name: "48V 800W Mini Three-Wheel Electric Scooter with Reverse", slug: "48v-800w-mini-three-wheel-electric-scooter",
    seo: "48V 800W Mini Three-Wheel Scooter – OEM Supplier",
    meta: "48V 800W mini three-wheel electric scooter with reverse gear, removable lithium battery, angel-eye headlight and disc brakes. 35–40 km/h. OEM wholesale.",
    speed: "35–40 km/h", brakes: "Front & rear disc brakes", size: "1160 × 550 × 1000 mm", nw: 35, gw: 40,
    intro: "A compact three-wheeler with reverse gear, built for riders who want maximum stability in the smallest possible package. It stands up on its own and is easy to maneuver in tight spaces such as parking garages and narrow lanes.",
    susp: "A front shock and rear spring shock pair with the stable three-wheel layout, so riders never need to balance when stopping.",
    std: ["Forward and reverse gear", "Stable three-wheel layout", "Removable lithium battery", "Large seat with backrest", "Angel-eye headlight", "Front shock absorber", "Rear spring shock absorber", "Turn signals", "Footrest", "Battery level display", "Horn"],
    opt: ["APP anti-theft lock", ...OPT_STD],
    faq: ["Is the mini three-wheeler suitable for elderly riders?", "Yes. It stands on its own, has a reverse gear for easy parking, and its compact size and moderate speed make it approachable for seniors and new riders."] },

  { ...BASE60, ...SLIM, model: "JY-0053", eec: true,
    name: "EEC COC 60V 1500W Scooter with Triple Battery Option", slug: "eec-coc-60v-1500w-triple-battery-scooter",
    seo: "EEC COC 60V 1500W Triple Battery Scooter – OEM",
    meta: "EEC COC 60V 1500W scooter expandable to triple removable batteries, mobile APP one-key start, handlebar lock and mirrors. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery (expandable to 2 or 3 packs)", removable: true, nw: 61, gw: 68,
    intro: "This EEC/COC road-legal scooter adds smartphone APP control and a battery bay that expands from one to three removable lithium packs, making it the range-extending choice for long-distance commuters and delivery riders.",
    susp: "Front and rear dual shocks keep the ride stable with extra batteries on board, while the handlebar lock and kickstand power-off meet road-legal safety requirements.",
    std: ["Expandable battery bay (up to 3 packs)", "Mobile APP with one-key start and alarm", "Built to EEC/COC standards", ...EEC_STD.filter((s) => s !== "Alarm remote")],
    opt: ["dual removable battery", "triple battery upgrade", "front basket", "front and rear bags", "disc brake lock", "Bluetooth music", "helmet"],
    faq: ["How does the triple battery option extend range?", "The scooter ships with one removable 60V 12Ah lithium pack and can be upgraded to two or three. Each extra pack adds roughly the same range again, depending on load and riding style."] },

  { ...BASE60, model: "JY-0054",
    name: "60V 2000W Electric Motorcycle with 20Ah Lead-Acid Battery", slug: "60v-2000w-lead-acid-electric-motorcycle",
    seo: "60V 2000W Lead-Acid Electric Motorcycle – OEM",
    meta: "60V 2000W electric motorcycle with 20Ah lead-acid battery, 55–75 km range, reverse gear, one-key start, 12/10\" wheels. 45 km/h. OEM wholesale.",
    battery: "60V 20Ah lead-acid battery", range: "55–75 km",
    tires: "12-inch front and 10-inch rear wheels", motor: "60V 2000W brushless DC motor (aluminum alloy housing)", motorShort: "60V 2000W",
    size: "1850 × 730 × 1050 mm", packing: "1620 × 470 × 900 mm", nw: 110, gw: 116,
    intro: "A full-size electric motorcycle with a 2000W motor and a 60V 20Ah lead-acid battery, delivering 55–75 km of range at the lowest battery cost per kilometer. Reverse gear, one-key start and a three-mode LCD make it practical for daily commuting and light delivery work.",
    susp: "Front and rear shocks plus an integrated large rear seat make it a comfortable two-up commuter, and reverse gear helps when parking the heavier machine.",
    std: ["2000W aluminum alloy motor", "Reverse gear", "One-key start", "Integrated large rear seat", "LCD speed, battery and gear display", "Front and rear shock absorbers", "Power-off protection switch", "Front and rear turn signals", "Anti-theft device", "Rearview mirrors", "3-speed mode switch", "Rear passenger footrest"],
    opt: ["72V lead-acid or lithium battery upgrade", "EEC-compliant version", "front basket", "front and rear bags", "disc brake lock", "Bluetooth music", "helmet"],
    faq: ["Why choose lead-acid instead of lithium?", "Lead-acid batteries cost less up front and are easy to service and recycle locally. This model can be upgraded to 72V lead-acid or lithium if buyers prefer lighter weight or longer battery life."] },

  { ...BASE60, model: "JY-0055",
    name: "60V 1500W Electric Motorcycle with 12-Inch Hub Motor", slug: "60v-1500w-electric-motorcycle-12-inch-hub-motor",
    seo: "60V 1500W Electric Motorcycle 12\" Hub – OEM Factory",
    meta: "60V 1500W electric motorcycle with 12\" alloy hub motor, removable lithium battery, hydraulic forks and EEC 25 km/h option. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true,
    tires: "12-inch aluminum alloy wheels", motor: "60V 1500W brushless DC hub motor (12-inch aluminum alloy)",
    size: "2030 × 380 × 1090 mm", packing: "1840 × 380 × 770 mm", nw: 72, gw: 80,
    intro: "With a long 2030 mm body, hydraulic front forks and a 12-inch aluminum alloy hub motor, this model rides more like a light motorcycle than a scooter. An EEC version limited to 25 km/h is available for moped-class markets.",
    susp: "Dual-rod hydraulic front forks give motorcycle-grade handling, and the backlit LCD shows speed, range, battery and turn indicators at a glance.",
    std: ["12-inch aluminum alloy hub motor", "Front dual-rod hydraulic shock absorbers", "Removable 60V 12Ah lithium battery", "Backlit LCD with speed, range, battery and turn display", "Car-style round headlight", "Front, rear, left and right turn signals", "Brake light and running light", "Rearview mirrors", "Footrest"],
    opt: ["EEC-compliant version limited to 25 km/h", "2000W motor upgrade", "20Ah lithium battery upgrade", "Bluetooth music", "helmet"],
    faq: ["What is the EEC 25 km/h version?", "It is a speed-limited configuration built to EEC requirements for moped-class registration in markets where the 25 km/h category has lighter licensing rules."] },

  { ...BASE60, model: "JY-0056", wheels: "Sidecar three-wheel",
    name: "60V 1500W Sidecar Electric Scooter with Reverse Gear", slug: "60v-1500w-sidecar-electric-scooter",
    seo: "60V 1500W Sidecar Electric Scooter – OEM Factory",
    meta: "60V 1500W sidecar electric scooter with extended sidecar, reverse gear, angel-eye headlight and 15x6\" alloy hubs. 40 km/h, 200 kg. OEM wholesale.",
    battery: "60V 12Ah lead-acid battery", speed: "40 km/h", tires: "15 × 6-inch aluminum hub wheels",
    size: "1650 × 1120 × 1070 mm", packing: "1920 × 980 × 890 mm", nw: 72, gw: 80,
    intro: "A side-mounted passenger car turns this 60V 1500W cruiser into a head-turning three-wheeler for tourism rental, events and family rides. The upgraded sidecar is 20 cm longer than standard, and reverse gear makes it easy to park.",
    susp: "Front dual shocks and a rear single shock support the extended sidecar, which is 20 cm longer than the standard version for extra passenger space.",
    std: ["Extended sidecar (+20 cm)", "Forward and reverse gear", "Angel-eye headlight", "Front dual shock absorbers", "Rear single shock absorber", "Single rider seat", "Horn", "Battery level display", "Full color range"],
    opt: ["APP anti-theft lock with one-key start and alarm remote", "disc brake lock", "rearview mirrors", "integrated large rear backrest"],
    faq: ["Who is the sidecar scooter designed for?", "It is popular with tourism rental operators, event businesses and families, as it carries a passenger in the sidecar and attracts attention wherever it goes."] },

  { ...BASE60, ...TRIKE, model: "JY-0057",
    name: "60V 1500W Mid-Drive Three-Wheel Scooter with Hydraulic Suspension", slug: "60v-1500w-mid-drive-three-wheel-scooter",
    seo: "60V 1500W Mid-Drive Three-Wheel Scooter – OEM",
    meta: "60V 1500W mid-drive three-wheel scooter with front & rear hydraulic shocks, two-person backrest, removable battery and reverse gear. OEM wholesale.",
    battery: "60V 12Ah removable battery (dual battery optional)", removable: true,
    intro: "A 1500W mid-drive motor sends power through the rear axle for strong hill-climbing torque, while hydraulic shocks at both ends and a two-person backrest make this three-wheeler comfortable for rider and passenger alike.",
    susp: "Front and rear dual hydraulic shocks give the smoothest ride of our three-wheel range, and a two-person backrest supports both rider and passenger.",
    std: ["Front and rear dual hydraulic shocks", "Mid-drive motor", "Two-person rear backrest", "Removable battery", "Forward and reverse gear", "Angel-eye headlight", "Rear passenger footrest", "Front and rear turn signals", "Brake light", "APP anti-theft lock", "Horn", "Battery level display"],
    opt: ["dual removable battery", ...OPT_STD],
    faq: ["What are the advantages of a mid-drive motor?", "A mid-drive motor drives the rear axle through gearing, giving more torque for hills and heavier loads than a hub motor of similar power, and keeps weight centered."] },

  { ...BASE60, ...TRIKE, model: "JY-0058", eec: true,
    name: "EEC COC Two-Seater Three-Wheel Electric Scooter", slug: "eec-coc-two-seater-three-wheel-electric-scooter",
    seo: "EEC COC Two-Seater Three-Wheel Scooter – OEM",
    meta: "EEC COC two-seater three-wheel electric scooter, 60V 1500W, removable lithium battery, handlebar lock, kickstand cut-off and mirrors. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery (dual battery optional)", removable: true,
    motor: "60V 1500W brushless DC motor", drive: "Rear drive",
    intro: "This three-wheeler combines the stability of two rear wheels with the full EEC/COC equipment set, giving markets with road-registration rules a comfortable two-seater for seniors, couples and leisure riders.",
    susp: "Front and rear dual shocks and a two-person backrest provide comfort, while the handlebar lock and kickstand power-off meet road-legal safety requirements.",
    std: ["Two-person rear backrest", "Built to EEC/COC standards", "Removable lithium battery", "Front and rear dual shock absorbers", "Rear passenger footrest", "Car-style round headlight", "LCD speed and battery display", "Front, rear, left and right turn signals", "Brake light and running light", "Handlebar lock", "Kickstand power-off safety switch", "Anti-theft remote", "Rearview mirrors"],
    opt: ["dual removable battery", "front basket", "front and rear bags", "disc brake lock", "Bluetooth music", "helmet"],
    faq: ["Is the EEC three-wheeler suitable for two people?", "Yes. It has a two-person backrest, rear passenger footrests and a 200 kg load rating, combined with the stability of a three-wheel chassis."] },

  { ...BASE60, ...SLIM, model: "JY-0059", eec: true,
    name: "EEC COC 60V 1500W Alloy Wheel Electric Scooter", slug: "eec-coc-60v-1500w-alloy-wheel-electric-scooter",
    seo: "EEC COC 60V 1500W Alloy Wheel Scooter – OEM",
    meta: "EEC COC 60V 1500W electric scooter with 18x10\" alloy wheels, large rear seat, removable battery, one-key start and APP lock. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery (dual battery optional)", removable: true,
    tires: "18 × 10-inch aluminum alloy wheels", nw: 61, gw: 68,
    intro: "The premium EEC/COC model in the range, upgrading to 18 × 10-inch aluminum alloy wheels and a large rear seat while keeping the full road-legal safety package and an APP anti-theft lock.",
    susp: "Front and rear dual shocks and 18 × 10-inch alloy wheels provide a refined ride, with a large rear seat for a passenger.",
    std: ["18 × 10-inch aluminum alloy wheels", "Large rear seat", "APP anti-theft lock", "Built to EEC/COC standards", "Removable lithium battery", "Front and rear dual shock absorbers", "Rear passenger footrest", "Car-style round headlight", "LCD speed and battery display", "Automotive-style one-key start", "Handlebar lock", "Kickstand power-off safety switch", "Four-corner turn signals, brake light and running light", "Rearview mirrors"],
    opt: ["dual removable battery", "front basket", "front and rear bags", "disc brake lock", "Bluetooth music", "helmet"],
    faq: ["What makes this the premium EEC model?", "It adds 18 × 10-inch aluminum alloy wheels, a large rear seat and an APP anti-theft lock on top of the standard EEC/COC equipment."] },

  { ...BASE60, model: "JY-0060",
    name: "60V 2000W Electric Motorcycle with Reverse Gear", slug: "60v-2000w-electric-motorcycle-reverse-gear",
    seo: "60V 2000W Electric Motorcycle with Reverse – OEM",
    meta: "60V 2000W electric motorcycle with reverse gear, removable lithium battery, dual hydraulic shocks, LED headlight and 3000W option. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true,
    tires: "12-inch aluminum alloy wheels", motor: "60V 2000W brushless DC hub motor (12-inch aluminum alloy)", motorShort: "60V 2000W",
    size: "2030 × 380 × 1090 mm", packing: "1910 × 370 × 850 mm", nw: 72, gw: 80,
    intro: "Stepping up to a 2000W hub motor, this electric motorcycle adds reverse gear, dual hydraulic suspension and an LED headlight. A 3000W motor and 20Ah battery are available for buyers who want more performance.",
    susp: "Front and rear dual hydraulic spring shocks deliver motorcycle-grade damping, and the dual backlit LCD keeps speed, range and battery data easy to read.",
    std: ["Reverse gear", "Front and rear dual hydraulic spring shocks", "LED headlight", "Dual backlit LCD with speed, range, battery and turn display", "Removable 60V 12Ah lithium battery", "12-inch aluminum alloy hub motor", "Front, rear, left and right turn signals", "Brake light and running light", "Rearview mirrors", "Footrest"],
    opt: ["EEC-compliant version limited to 25 km/h", "3000W motor upgrade", "20Ah lithium battery upgrade", "Bluetooth music", "helmet"],
    faq: ["Can the motor be upgraded?", "Yes. A 3000W motor and a 20Ah lithium battery are available as factory upgrades for buyers who need more power and range."] },

  { ...BASE60, model: "JY-0061",
    name: "60V 2000W Electric Motorcycle with 10-Inch Alloy Wheels", slug: "60v-2000w-electric-motorcycle-10-inch-alloy-wheels",
    seo: "60V 2000W 10\" Alloy Wheel E-Motorcycle – OEM",
    meta: "60V 2000W electric motorcycle with 10\" alloy wheels, removable lithium battery, 20Ah lead-acid 70 km option and reverse gear. 45 km/h. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery", removable: true,
    tires: "10-inch aluminum alloy wheels", motor: "60V 2000W brushless DC hub motor (10-inch aluminum alloy)", motorShort: "60V 2000W",
    size: "2030 × 380 × 1090 mm", packing: "1910 × 370 × 850 mm", nw: 72, gw: 80,
    intro: "The second-generation version of our 2000W platform rides on 10-inch aluminum alloy wheels for nimble city handling. Alongside the standard removable lithium battery, a 60V 20Ah lead-acid version offers up to 70 km of range at lower cost.",
    susp: "Front and rear dual hydraulic spring shocks and compact 10-inch alloy wheels give quick, agile handling in city traffic.",
    std: ["10-inch aluminum alloy wheels", "Reverse gear", "Removable 60V 12Ah lithium battery", "Front and rear dual hydraulic spring shocks", "LED headlight", "Dual backlit LCD with speed, range, battery and turn display", "Front, rear, left and right turn signals", "Brake light and running light", "Rearview mirrors", "Footrest"],
    opt: ["60V 20Ah lead-acid version with up to 70 km range", "3000W motor upgrade", "20Ah lithium battery upgrade", "Bluetooth music", "helmet"],
    faq: ["What is the 70 km lead-acid option?", "Buyers can order a 60V 20Ah lead-acid battery instead of the standard 12Ah lithium pack, extending range to around 70 km at a lower battery cost."] },

  { ...BASE60, model: "JY-0062",
    name: "60V 2000W Long-Range Electric Motorcycle with 100 km Option", slug: "60v-2000w-long-range-electric-motorcycle",
    seo: "60V 2000W Long-Range Electric Motorcycle – OEM",
    meta: "60V 2000W long-range electric motorcycle: 30Ah battery option for 100 km, 3000W 70 km/h upgrade, reverse gear and hydraulic shocks. OEM wholesale.",
    battery: "60V 12Ah removable lithium battery (30Ah option)", removable: true,
    tires: "12-inch aluminum alloy wheels", motor: "60V 2000W brushless DC hub motor (12-inch aluminum alloy)", motorShort: "60V 2000W",
    size: "2030 × 400 × 1100 mm", packing: "1920 × 400 × 900 mm", nw: 72, gw: 80,
    intro: "Built for riders who cover long daily distances, this 2000W electric motorcycle can be ordered with a 60V 30Ah battery for up to 100 km per charge, or with a 3000W motor for top speeds up to 70 km/h.",
    susp: "Front and rear dual hydraulic spring shocks keep long rides comfortable, and the dual backlit LCD displays speed, range and battery level.",
    std: ["100 km range option with 60V 30Ah battery", "Reverse gear", "Front and rear dual hydraulic spring shocks", "LED headlight", "Dual backlit LCD with speed, range, battery and turn display", "Removable 60V 12Ah lithium battery", "12-inch aluminum alloy hub motor", "Front, rear, left and right turn signals", "Brake light and running light", "Rearview mirrors", "Footrest"],
    opt: ["60V 30Ah battery version with up to 100 km range", "3000W motor upgrade with up to 70 km/h top speed", "20Ah lithium battery upgrade", "Bluetooth music", "helmet"],
    faq: ["How can it reach 100 km of range?", "Ordering the 60V 30Ah battery option gives 2.5 times the capacity of the standard 12Ah pack, for up to 100 km per charge depending on load and speed."] },

  { ...BASE60, ...TRIKE, model: "JY-0063", eec: true,
    name: "EEC COC 60V 1500W Three-Wheel Electric Scooter", slug: "eec-coc-60v-1500w-three-wheel-electric-scooter",
    seo: "EEC COC 60V 1500W Three-Wheel Scooter – OEM",
    meta: "EEC COC 60V 1500W three-wheel electric scooter with mid-drive motor, alloy wheels, reverse gear, storage backrest and electronic lock. OEM wholesale.",
    battery: "60V 12Ah removable battery (dual battery optional)", removable: true,
    tires: "18 × 10-inch aluminum alloy wheels",
    intro: "The EEC/COC version of our 1500W mid-drive three-wheeler, built for markets that require road registration. It keeps the alloy wheels, storage box backrest and reverse gear while adding mirrors and an electronic anti-theft lock.",
    susp: "Front dual shocks and rear dual hydraulic shocks keep the three-wheel chassis stable, and an electronic anti-theft lock with one-key start secures the scooter when parked.",
    std: ["Built to EEC/COC standards", "Electronic anti-theft lock with one-key start and alarm remote", "Aluminum alloy wheels", "Mid-drive motor", "Forward and reverse gear", "Removable battery", "Rear backrest with storage box", "Front dual shock absorbers", "Rear dual hydraulic shocks", "Speed and battery display", "Front and rear turn signals", "Brake light", "Rearview mirrors"],
    opt: ["dual removable battery", "Bluetooth music", "front basket", "front and rear bags", "disc brake lock", "helmet"],
    faq: ["How does this differ from the EEC two-seater three-wheeler?", "This model uses a mid-drive motor, alloy wheels and a storage box backrest, while the two-seater focuses on passenger comfort with a two-person backrest."] },

  { ...BASE60, ...TRIKE, model: "JY-0064",
    name: "60V 1500W Three-Wheel Cargo Scooter with Large Rack", slug: "60v-1500w-three-wheel-cargo-scooter",
    seo: "60V 1500W Three-Wheel Cargo Scooter – OEM Factory",
    meta: "60V 1500W three-wheel cargo scooter with extra-large rear rack, mid-drive motor, removable battery and reverse gear. 200 kg load. OEM wholesale.",
    battery: "60V 12Ah removable battery (dual battery optional)", removable: true,
    intro: "An extra-large rear cargo rack turns this mid-drive three-wheeler into a practical workhorse for market traders, small shops and last-mile delivery, while the two-person backrest keeps it usable as a passenger scooter.",
    susp: "Front and rear dual hydraulic shocks carry loads smoothly, and the extra-large rear rack takes crates, boxes and delivery bags.",
    std: ["Extra-large rear cargo rack", "Mid-drive motor", "Forward and reverse gear", "Removable battery", "Front and rear dual hydraulic shocks", "Two-person rear backrest", "Rear passenger footrest", "Angel-eye headlight", "Front and rear turn signals", "Brake light", "Anti-theft remote", "Horn", "Battery level display"],
    opt: ["dual removable battery", ...OPT_STD],
    faq: ["What can I carry on the cargo rack?", "The extra-large rack is designed for crates, boxes and delivery bags. The total load including the rider is rated at up to 200 kg."] },

  { ...MINI48, model: "JY-0065",
    name: "48V 800W Mini Electric Scooter with Dual Suspension and Alarm", slug: "48v-800w-mini-scooter-dual-suspension-alarm",
    seo: "48V 800W Mini Scooter with Dual Suspension – OEM",
    meta: "48V 800W mini electric scooter with front & rear dual suspension, anti-theft alarm, LED headlight and removable lithium battery. 30 kg. OEM wholesale.",
    size: "1300 × 750 × 1000 mm", nw: 30, gw: 35,
    intro: "The upgraded mini model, adding front suspension, an LED headlight and a built-in anti-theft alarm to the 30 kg lightweight platform. It suits rental fleets that want low weight with extra comfort and security.",
    susp: "Front and rear dual shocks give this mini scooter a far smoother ride than rigid-fork designs, and a built-in anti-theft alarm protects it when parked.",
    std: ["Front and rear dual shock absorbers", "Built-in anti-theft alarm", "Front LED headlight", "Removable lithium battery", "Rear backrest", "Footrest", "Twist-grip battery display", "Brake light and running light", "Horn"],
    opt: OPT_STD,
    faq: ["How is this different from the lightweight mini scooter?", "It adds front suspension, a built-in anti-theft alarm and an LED headlight, while keeping the same 30 kg weight, 48V 800W motor and removable battery."] },
];

// ── Builders ────────────────────────────────────────────────────
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const list = (arr) => (arr.length <= 1 ? arr.join("") : `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`);
let k = 0;
const key = (p) => `${p}${(++k).toString(36)}`;
const block = (text, style = "normal") => ({
  _type: "block", _key: key("b"), style, markDefs: [],
  children: [{ _type: "span", _key: key("s"), text, marks: [] }],
});
const kv = (prefix, i, specName, specValue) => ({ _key: `${prefix}${i + 1}`, specName, specValue });

function oemParagraph(p) {
  const base = `JoyHand supplies model ${p.model} factory-direct to dealers, importers and fleet operators. Frame colors, logo decals, seat trim and retail packaging can be customized, and each unit ships in a ${p.packing} carton (${p.gw} kg gross) for efficient mixed or full container loading.`;
  if (p.eec) return `${base} EEC/COC configurations are built to homologation standards for markets that require road registration; contact our export team to confirm documentation for your country.`;
  if (p.wheels.startsWith("Three") || p.wheels.startsWith("Sidecar")) return `${base} Three-wheel models are popular with senior mobility retailers, rental operators and light commercial users.`;
  if (p.motorShort.startsWith("48V")) return `${base} The compact size and light weight make it a strong fit for rental fleets, campus and resort operators.`;
  return base;
}

function build(p) {
  const batteryShort = p.battery.replace(/\s*\(.*\)$/, "");
  const cap_ = (p.battery.match(/\d+Ah/) || [""])[0];
  const chem = /lead-acid/i.test(p.battery) ? "Lead-Acid" : /lithium/i.test(p.battery) ? "Lithium" : "";
  const batteryHeading = `${p.removable ? "Removable " : ""}${cap_} ${chem} Battery`.replace(/\s+/g, " ");
  const removableNote = p.removable ? " The battery lifts out so riders can charge it indoors or swap in a spare." : "";
  const driveNote = p.drive.startsWith("Mid")
    ? "is mounted mid-frame and drives the rear axle through a reduction for extra hill-climbing torque"
    : "delivers smooth, quiet, maintenance-free drive";
  const description = [
    block(p.intro),
    block(`${p.motorShort} Motor & ${batteryHeading}`, "h3"),
    block(`The ${p.motor} ${driveNote}, powered by a ${p.battery}. Top speed is ${p.speed} with a typical range of ${p.range} per charge, and a full recharge takes ${p.charge} using the included 100–240V charger.${removableNote}`),
    block("Chassis, Suspension & Braking", "h3"),
    block(`${p.susp} It rolls on ${p.tires.charAt(0).toLowerCase() + p.tires.slice(1)} and stops on ${p.brakes.toLowerCase()}. The frame carries up to ${p.load}, climbs gradients of ${p.slope.toLowerCase()}, measures ${p.size} and weighs ${p.nw} kg net.`),
    block("Standard Equipment & Optional Upgrades", "h3"),
    block(`Standard equipment includes: ${p.std.map((s) => s.charAt(0).toLowerCase() + s.slice(1)).join("; ")}. Factory options include ${list(p.opt)}, so each order can be tailored to local market preferences.`),
    block(`OEM & Wholesale Supply – Model ${p.model}`, "h3"),
    block(oemParagraph(p)),
  ];

  const shortDescription = `${p.intro.split(". ")[0].replace(/\.$/, "")}. Powered by a ${p.motorShort} motor and ${batteryShort}, it reaches ${p.speed}, covers ${p.range} per charge and carries up to ${p.load}.`;

  const keySpecs = [
    ["Motor", p.motor], ["Battery", p.battery], ["Max Speed", p.speed], ["Range per Charge", p.range],
    ["Max Load", p.load], ["Charging Time", p.charge], ["Wheels & Tires", p.tires], ["Brakes", p.brakes],
  ].map(([n, v], i) => kv("ks", i, n, v));

  const fullSpecs = [
    ["Model", p.model], ["Product Size (L × W × H)", p.size], ["Packing Size", p.packing],
    ["Net / Gross Weight", `${p.nw} kg / ${p.gw} kg`], ["Wheel Configuration", p.wheels], ["Drive Type", p.drive],
    ["Charger Input", "100–240V AC"], ["Climbing Capability", p.slope],
    ["Standard Equipment", p.std.join(", ")], ["Optional Upgrades", p.opt.map(cap).join(", ")],
    ["Available Colors", "Customizable upon request"], ["OEM Customization", "Logo decals, colors, seat trim and packaging"],
    ["40HQ Container Capacity", "Available upon request"],
  ].map(([n, v], i) => kv("fs", i, n, v));

  const distinct = p.std.slice(0, 4);
  const has = (re) => distinct.some((d) => re.test(d));
  const features = [
    ...distinct,
    `${p.motorShort} brushless motor with ${p.speed} top speed`,
    has(/battery/i) ? `${p.range} range per charge, ${p.charge} recharge` : `${batteryShort} delivering ${p.range} per charge`,
    ...(has(/wheel|rim/i) ? [] : [cap(p.tires)]),
    p.brakes,
    `${p.load} maximum load capacity`,
    "OEM colors, logos and packaging for wholesale orders",
  ];

  const faq = [
    [`What is the top speed and range of the ${p.name}?`, `It reaches up to ${p.speed} and covers ${p.range} per charge, depending on rider weight, terrain and speed mode. The frame is rated for a maximum load of ${p.load}.`],
    p.removable
      ? ["Is the battery removable and how long does charging take?", `Yes. The ${p.battery.replace(/removable /i, "")} lifts out for indoor charging and recharges fully in ${p.charge} with the included 100–240V charger.`]
      : ["What battery does it use and how long does charging take?", `It uses a ${p.battery} that recharges fully in ${p.charge} with the included 100–240V charger.`],
    p.faq,
    ["What optional accessories are available?", `Factory options include ${list(p.opt)}.`],
    [`Does JoyHand offer OEM customization and wholesale orders for model ${p.model}?`, `Yes. JoyHand supplies model ${p.model} factory-direct with custom frame colors, logo decals and branded packaging. Each unit is packed in a ${p.packing} carton for efficient container loading.`],
  ].map(([question, answer], i) => ({ _key: `faq${i + 1}`, question, answer }));

  return {
    _id: `product-${p.slug}`, _type: "product",
    name: p.name, model: p.model, slug: { _type: "slug", current: p.slug }, category: "electric-mobility",
    shortDescription, description, keySpecs, fullSpecs, features,
    seoTitle: p.seo, metaDescription: p.meta, faq,
  };
}

// ── Validate & write ────────────────────────────────────────────
const docs = P.map(build);
const problems = [];
const seen = { slug: new Set(), name: new Set(), seo: new Set(), meta: new Set(), model: new Set() };
const B2B = /\b(manufacturer|supplier|factory|oem|odm|wholesale)\b/i;
for (const p of P) {
  for (const f of Object.keys(seen)) {
    if (seen[f].has(p[f])) problems.push(`${p.model}: duplicate ${f} "${p[f]}"`);
    seen[f].add(p[f]);
  }
  if (p.seo.length > 54) problems.push(`${p.model}: seoTitle ${p.seo.length} chars (>54)`);
  if (!B2B.test(p.seo)) problems.push(`${p.model}: seoTitle lacks B2B keyword`);
  if (p.meta.length > 155) problems.push(`${p.model}: meta ${p.meta.length} chars (>155)`);
  if (p.meta.length < 120) problems.push(`${p.model}: meta ${p.meta.length} chars (<120)`);
  if (!B2B.test(p.meta)) problems.push(`${p.model}: meta lacks B2B keyword`);
  if (/certified|harley|ai-generated/i.test(JSON.stringify(build(p)))) problems.push(`${p.model}: contains banned word`);
}
if (P.length !== 40) problems.push(`Expected 40 products, got ${P.length}`);

fs.writeFileSync(OUT, docs.map((d) => JSON.stringify(d)).join("\n") + "\n", "utf8");
console.log(`Wrote ${docs.length} products -> ${path.relative(process.cwd(), OUT)}`);
console.table(P.map((p) => ({ model: p.model, slug: p.slug, title: p.seo.length, meta: p.meta.length })));
if (problems.length) { console.log("PROBLEMS:\n" + problems.join("\n")); process.exitCode = 1; } else console.log("All checks passed.");
