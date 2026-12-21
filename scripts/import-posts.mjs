// Copies the sample blog posts from lib/content.js into Sanity (one time).
// Usage:  node scripts/import-posts.mjs          (imports)
//         node scripts/import-posts.mjs --dry    (just shows what it would do)
// Needs in .env.local: NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_WRITE_TOKEN (an Editor token).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dry = process.argv.includes("--dry");

// Read .env.local
if (fs.existsSync(".env.local")) {
  for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;
if (!projectId) { console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local"); process.exit(1); }
if (!dry && !token) { console.error("Missing SANITY_WRITE_TOKEN in .env.local (see the steps in the README)."); process.exit(1); }

// lib/content.js is plain JS without a "type": "module" setting, so load a copy as .mjs
const tmp = path.join(os.tmpdir(), `content-import-${Date.now()}.mjs`);
fs.copyFileSync("lib/content.js", tmp);
const { posts } = await import(pathToFileURL(tmp).href);
fs.unlinkSync(tmp);

const key = () => Math.random().toString(36).slice(2, 12);
const docs = posts.map((p) => {
  const when = new Date(`${p.date} 12:00 UTC`);
  return {
    _id: `post-${p.slug}`.slice(0, 120), // fixed id: running the script twice updates instead of duplicating
    _type: "post",
    title: p.title,
    slug: { _type: "slug", current: p.slug },
    category: p.category || "Blog",
    publishedAt: Number.isNaN(when.getTime()) ? new Date().toISOString() : when.toISOString(),
    excerpt: p.excerpt,
    body: [{ _type: "block", _key: key(), style: "normal", markDefs: [], children: [{ _type: "span", _key: key(), text: p.excerpt, marks: [] }] }],
  };
});

if (dry) { console.log(JSON.stringify(docs, null, 2)); console.log(`\nDry run: ${docs.length} posts would be imported into ${projectId}/${dataset}.`); process.exit(0); }

const res = await fetch(`https://${projectId}.api.sanity.io/v2025-01-01/data/mutate/${dataset}`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ mutations: docs.map((d) => ({ createOrReplace: d })) }),
});
if (!res.ok) { console.error("Sanity said:", res.status, await res.text()); process.exit(1); }
console.log(`Done. ${docs.length} posts imported into Sanity. Open /studio to add images and edit the text.`);
