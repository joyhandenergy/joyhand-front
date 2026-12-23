// Safe upload of NDJSON products to Sanity WITHOUT touching images.
// - New products are created; existing ones only get their TEXT fields updated.
// - mainImage / gallery / datasheet uploaded in Studio are never overwritten.
//
// Usage (from project root):
//   npx sanity exec src/sanity/scripts/uploadProducts.js --with-user-token -- <file.ndjson> [--dry-run] [--drafts] [--only=JY-0026,JY-0027]
import fs from "fs";
import path from "path";
import { getCliClient } from "sanity/cli";

const args = process.argv.slice(2);
const file = args.find((a) => a.endsWith(".ndjson"));
const DRY = args.includes("--dry-run");
const DRAFTS = args.includes("--drafts");
const only = (args.find((a) => a.startsWith("--only=")) || "").replace("--only=", "").split(",").filter(Boolean);

const TEXT_FIELDS = ["name", "model", "slug", "category", "shortDescription", "description", "keySpecs", "fullSpecs", "features", "seoTitle", "metaDescription", "faq"];

async function main() {
  if (!file) throw new Error("Pass the .ndjson file path.");
  const client = getCliClient({ apiVersion: "2024-01-01" });
  let docs = fs.readFileSync(path.resolve(file), "utf8").trim().split("\n").map((l) => JSON.parse(l));
  if (only.length) docs = docs.filter((d) => only.includes(d.model));
  console.log(`${docs.length} products | dataset: ${client.config().dataset} | ${DRY ? "DRY RUN" : "LIVE"}${DRAFTS ? " | as drafts" : ""}`);

  // Guard: slug must not already belong to a different document
  const existing = await client.fetch(`*[_type=="product"]{_id, "slug": slug.current, model}`);
  const bySlug = new Map(existing.map((e) => [e.slug, e]));
  const byModel = new Map(existing.map((e) => [e.model, e]));

  for (const d of docs) {
    const id = DRAFTS ? `drafts.${d._id}` : d._id;
    const slugOwner = bySlug.get(d.slug.current);
    const modelOwner = byModel.get(d.model);
    const sameDoc = (o) => !o || o._id.replace(/^drafts\./, "") === d._id;
    if (!sameDoc(slugOwner) || !sameDoc(modelOwner)) {
      console.log(`  SKIP ${d.model} – slug/model already used by ${(slugOwner || modelOwner)._id}`);
      continue;
    }
    const fields = Object.fromEntries(TEXT_FIELDS.filter((f) => d[f] !== undefined).map((f) => [f, d[f]]));
    if (DRY) { console.log(`  would upsert ${id} (${d.name})`); continue; }
    await client.transaction()
      .createIfNotExists({ _id: id, _type: "product" })
      .patch(id, (p) => p.set(fields))
      .commit();
    console.log(`  ✓ ${d.model} ${d.name}`);
  }
  console.log("Done. Upload images in Studio → Products → Media tab.");
}

main().catch((e) => { console.error(e.message); process.exit(1); });
