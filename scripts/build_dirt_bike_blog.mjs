// Generates Sanity NDJSON for the "Is a Dirt Bike a Motorcycle? / Dirt Bike vs. Motorcycle" blog post.
// Does NOT push to Sanity — run uploadBlogs or uploadPost when ready.
import fs from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "src", "sanity", "data", "blog-dirt-bike-vs-motorcycle.ndjson");

let k = 0;
const key = (p) => `${p}${(++k).toString(36)}`;

function para(parts) {
  const markDefs = [];
  const children = parts.map((part) => {
    if (typeof part === "string") {
      return { _type: "span", _key: key("s"), text: part, marks: [] };
    }
    const mKey = key("m");
    markDefs.push({ _type: "link", _key: mKey, href: part.href });
    return { _type: "span", _key: key("s"), text: part.text, marks: [mKey] };
  });
  return { _type: "block", _key: key("b"), style: "normal", markDefs, children };
}

const heading = (text, style = "h2") => ({
  _type: "block", _key: key("b"), style, markDefs: [],
  children: [{ _type: "span", _key: key("s"), text, marks: [] }],
});

const bullet = (parts) => ({ ...para(parts), listItem: "bullet", level: 1 });

const post = {
  _id: "post-is-a-dirt-bike-a-motorcycle-comparison",
  _type: "post",
  title: "Is a Dirt Bike a Motorcycle? Dirt Bike vs. Motorcycle Guide for Buyers & Dealers",
  metaTitle: "Is a Dirt Bike a Motorcycle? Dirt Bike vs Motorcycle",
  metaDescription: "Is a dirt bike a motorcycle? Compare dirt bike vs motorcycle specs, tires, suspension, and electric dirt motorcycle options for OEM & wholesale buyers.",
  slug: { _type: "slug", current: "is-a-dirt-bike-a-motorcycle-dirt-bike-vs-motorcycle" },
  excerpt: "Understand the real difference between a dirt bike and a street motorcycle—from frame geometry, suspension travel, and tire sizing to electric dirt motorcycle specs for fleet and wholesale buyers.",
  readTime: "6 min read",
  publishedAt: "2026-12-23T09:00:00.000Z",
  autoKeywordLinks: true,
  relatedLinks: [
    { _key: "rl1", label: "Electric Scooters & Motorcycles Wholesale Lineup", routePath: "/products/category/electric-motorcycles" },
    { _key: "rl2", label: "48V 1000W Entry Electric Dirt Bike (JY-0066)", customHref: "/products/48v-1000w-entry-electric-dirt-bike-removable-battery" },
    { _key: "rl3", label: "72V 2000W Pro Off-Road Electric Dirt Bike (JY-0072)", customHref: "/products/72v-2000w-pro-off-road-electric-dirt-bike-25ah" },
    { _key: "rl4", label: "72V 3000W Long-Range Electric Dirt Motorcycle (JY-0073)", customHref: "/products/72v-3000w-long-range-electric-dirt-bike-36ah" },
    { _key: "rl5", label: "72V 3000W High-Torque Electric Dirt Motorcycle (JY-0074)", customHref: "/products/72v-3000w-high-torque-electric-dirt-bike-31ah" },
    { _key: "rl6", label: "JoyHand ISO 9001 Manufacturing Facility", routePath: "/manufacturing" },
  ],
  body: [
    para([
      "One of the most common questions from new riders and powersports importers alike is simple: ",
      { text: "is a dirt bike a motorcycle", href: "/products/category/electric-motorcycles" },
      "? Technically, yes—a dirt bike is a specialized type of off-road motorcycle engineered for dirt trails, motocross tracks, gravel, and steep terrain rather than paved highways. However, when comparing a ",
      "dirt bike vs. motorcycle",
      " designed for street commuting, the differences in chassis weight, suspension, tires, gearing, and regulations are substantial."
    ]),
    heading("Is a Dirt Bike Considered a Motorcycle?"),
    para([
      "Yes. In engineering and manufacturing terms, every dirt bike is a two-wheeled motor vehicle, which places it inside the broader motorcycle family. What separates a ",
      "dirt bike motorcycle",
      " from a standard street motorcycle is where it is built to operate. Street motorcycles prioritize high-speed aerodynamic stability, passenger comfort, turn signals, mirrors, and road-legal lighting. A ",
      "motorcycle dirt bike",
      " strips away unnecessary street hardware to maximize ground clearance, low-end torque, and impact absorption."
    ]),
    heading("Dirt Bike vs. Motorcycle: 6 Key Differences"),
    bullet([
      "Weight & Frame Geometry: ",
      "A compact ",
      { text: "48V 1000W electric dirt bike", href: "/products/48v-1000w-entry-electric-dirt-bike-removable-battery" },
      " weighs around 40 kg, and even a high-output ",
      { text: "72V 3000W electric dirt motorcycle", href: "/products/72v-3000w-long-range-electric-dirt-bike-36ah" },
      " stays near 74–83 kg—far lighter than typical street motorcycles."
    ]),
    bullet([
      "Suspension Travel & Ground Clearance: ",
      "Dirt bikes use long-travel hydraulic or inverted forks and rear airbag/hydraulic shocks with 300–310 mm of ground clearance to clear rocks, ruts, and jumps."
    ]),
    bullet([
      "Tires & Wheel Sizes: ",
      "Off-road models run deep-tread knobby tires (such as 14\"/12\" pit bike sets or 17\"/14\" and 19\"/16\" enduro wheels), whereas street motorcycles use wider road-tread tires (like 12\" supermoto sets)."
    ]),
    bullet([
      "Torque vs. Top Speed: ",
      "Geared chain-drive dirt bikes (using 420 or KMC chains) multiply low-end torque—up to 350–360 N·m on 3000W models—for climbing 45° slopes rather than cruising at highway speeds."
    ]),
    bullet([
      "Braking & Weather Protection: ",
      "Trail models rely on front and rear hydraulic disc brakes and IPX6-sealed controllers/motors so mud and water splashes do not interrupt power delivery."
    ]),
    bullet([
      "Licensing & Road Registration: ",
      "Pure off-road dirt bikes are built for private land, trails, and off-road parks. Road-legal motorcycles require homologation features such as headlights, turn signals, mirrors, and regional certification (e.g., EEC/COC or DOT)."
    ]),
    heading("Where Electric Dirt Motorcycles Bridge the Gap"),
    para([
      "Modern electric powertrains have blurred the line between a trail dirt bike and a commuter motorcycle. For example, our ",
      { text: "72V 3000W High-Torque Electric Dirt Motorcycle", href: "/products/72v-3000w-high-torque-electric-dirt-bike-31ah" },
      " can be configured from the factory with 12-inch road supermoto tires for urban riding or 17\"/14\" and 19\"/16\" knobby tires for hard off-road trails—giving dealers one platform that serves both buyer segments."
    ]),
    para([
      "For youth riders, rental parks, and entry-level trail programs, mid-tier chain-drive models like our ",
      { text: "72V 2000W Pro Off-Road Electric Dirt Bike", href: "/products/72v-2000w-pro-off-road-electric-dirt-bike-25ah" },
      " offer 3-speed zero-start modes, IPX6 waterproofing, and heavy-duty hydraulic brakes with minimal maintenance compared to gas engines."
    ]),
    heading("Sourcing Electric Dirt Bikes & Motorcycles Factory-Direct"),
    para([
      "Whether your market demands lightweight pit bikes, IPX6 chain-drive trail bikes, or 8000W-peak electric dirt motorcycles, JoyHand manufactures every frame and battery pack under ",
      { text: "ISO 9001 quality control", href: "/manufacturing" },
      ". Explore our full ",
      { text: "electric scooters and motorcycles catalog", href: "/products/category/electric-motorcycles" },
      " or ",
      { text: "contact our export team", href: "/contact-us" },
      " for OEM colors, decal kits, and container loading quotes."
    ]),
  ],
};

// Validate
const errs = [];
if (post.metaTitle.length > 60) errs.push(`metaTitle too long: ${post.metaTitle.length}`);
if (post.metaDescription.length > 155) errs.push(`metaDescription too long: ${post.metaDescription.length}`);
if (/\$|fob|ningbo/i.test(JSON.stringify(post))) errs.push("Contains price reference");
if (errs.length) { console.error(errs); process.exit(1); }

fs.writeFileSync(OUT, JSON.stringify(post) + "\n", "utf8");
console.log(`Wrote blog post -> ${path.relative(process.cwd(), OUT)}`);
console.log(`metaTitle: ${post.metaTitle.length} chars | metaDescription: ${post.metaDescription.length} chars`);
