// Sanity connection settings. Set these in .env.local (see .env.local.example).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

// Until a project ID is set, the blog shows the sample posts from lib/posts.js.
export const isSanityConfigured = Boolean(projectId);
