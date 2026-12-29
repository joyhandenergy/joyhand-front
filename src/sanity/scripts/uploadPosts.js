// Safe upload of NDJSON blog posts to Sanity WITHOUT touching images.
// Usage: npx sanity exec src/sanity/scripts/uploadPosts.js --with-user-token -- <file.ndjson> [--dry-run] [--drafts]
import fs from "fs";
import path from "path";
import { getCliClient } from "sanity/cli";

const args = process.argv.slice(2);
const file = args.find((a) => a.endsWith(".ndjson"));
const DRY = args.includes("--dry-run");
const DRAFTS = args.includes("--drafts");

const TEXT_FIELDS = [
  "title",
  "metaTitle",
  "metaDescription",
  "slug",
  "excerpt",
  "readTime",
  "publishedAt",
  "autoKeywordLinks",
  "relatedLinks",
  "body",
];

async function main() {
  if (!file) throw new Error("Pass the .ndjson file path.");
  const client = getCliClient({ apiVersion: "2024-01-01" });
  const docs = fs.readFileSync(path.resolve(file), "utf8").trim().split("\n").map((l) => JSON.parse(l));
  console.log(`${docs.length} post(s) | dataset: ${client.config().dataset} | ${DRY ? "DRY RUN" : "LIVE"}${DRAFTS ? " | as drafts" : ""}`);

  const existing = await client.fetch(`*[_type=="post"]{_id, "slug": slug.current}`);
  const bySlug = new Map(existing.map((e) => [e.slug, e]));

  for (const d of docs) {
    const id = DRAFTS ? `drafts.${d._id}` : d._id;
    const slugOwner = bySlug.get(d.slug.current);
    const sameDoc = !slugOwner || slugOwner._id.replace(/^drafts\./, "") === d._id;
    if (!sameDoc) {
      console.log(`  SKIP ${d.slug.current} – slug already used by ${slugOwner._id}`);
      continue;
    }
    const fields = Object.fromEntries(TEXT_FIELDS.filter((f) => d[f] !== undefined).map((f) => [f, d[f]]));
    if (DRY) { console.log(`  would upsert ${id} (${d.title})`); continue; }
    await client.transaction()
      .createIfNotExists({ _id: id, _type: "post" })
      .patch(id, (p) => p.set(fields))
      .commit();
    console.log(`  ✓ ${d.title}`);
  }
  console.log("Done. Upload cover image & publish in Studio → Posts.");
}

main().catch((e) => { console.error(e.message); process.exit(1); });
