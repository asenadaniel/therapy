// Blog data layer. Reads posts from Sanity once it is connected (see README),
// and falls back to the sample posts in lib/posts.js until then.
import { client } from "../sanity/client";
import { isSanityConfigured } from "../sanity/env";
import { posts as samplePosts } from "./content";

const formatDate = (iso) =>
  /^\d{4}-\d{2}-\d{2}/.test(iso)
    ? new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
    : iso;

const fields = `
  "slug": slug.current,
  title,
  "category": coalesce(category, "Blog"),
  "author": coalesce(author, ""),
  "date": publishedAt,
  "excerpt": coalesce(excerpt, ""),
  "image": mainImage.asset->url,
  "imageAlt": coalesce(mainImage.alt, "")
`;

const listQuery = `*[_type == "post" && defined(slug.current) && publishedAt <= now()]
  | order(publishedAt desc){${fields}}`;

const oneQuery = `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0]{
  ${fields},
  body[]{..., _type == "image" => {..., "url": asset->url}}
}`;

// New or edited posts appear on the site within about a minute of pressing Publish.
const cache = { next: { revalidate: 60 } };

const fromSample = (p) => ({
  slug: p.slug,
  title: p.title,
  category: p.category,
  author: "",
  date: p.date,
  excerpt: p.excerpt,
  image: null,
  imageAlt: "",
  body: null,
  paragraphs: null,
});

export async function getPosts() {
  if (!isSanityConfigured) return samplePosts.map(fromSample);
  try {
    return ((await client.fetch(listQuery, {}, cache)) ?? []).map((p) => ({ ...p, date: formatDate(p.date) }));
  } catch (error) {
    console.error("Could not load posts from Sanity:", error);
    return [];
  }
}

export async function getPost(slug) {
  if (!isSanityConfigured) {
    const p = samplePosts.find((s) => s.slug === slug);
    return p ? fromSample(p) : null;
  }
  try {
    const p = await client.fetch(oneQuery, { slug }, cache);
    return p ? { ...p, date: formatDate(p.date) } : null;
  } catch (error) {
    console.error("Could not load post from Sanity:", error);
    return null;
  }
}

export async function getLatestPosts(n = 3) {
  return (await getPosts()).slice(0, n);
}
