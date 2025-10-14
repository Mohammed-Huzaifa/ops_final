// lib/contentful.js
import { createClient } from "contentful";

/**
 * Smart Contentful client:
 * - Uses your env names.
 * - Leaves your queries alone unless they 422 for slug; then it removes ONLY
 *   the slug parts and retries once (so pages don’t crash).
 * - getHomePage02() no longer filters by slug (fixes the gray/empty hero issue).
 */

/* ================= ENV ================= */
const SPACE =
  process.env.NEXT_PUBLIC_SPACE_ID ||
  process.env.CONTENTFUL_SPACE_ID ||
  process.env.NEXT_PUBLIC_CONTENTFUL_SPACE_ID;

// Determine if we're in production
const isProduction = process.env.NEXT_PUBLIC_ENVIRONMENT === 'master';

// Use CPA token for local/staging (non-production), CDA token for production
const TOKEN = isProduction
  ? (process.env.NEXT_PUBLIC_CDA_TOKEN ||
     process.env.CONTENTFUL_DELIVERY_TOKEN ||
     process.env.NEXT_PUBLIC_CONTENTFUL_DELIVERY_TOKEN ||
     process.env.CONTENTFUL_CDA_TOKEN)
  : (process.env.NEXT_PUBLIC_CPA_TOKEN ||
     process.env.NEXT_PUBLIC_CDA_TOKEN ||
     process.env.CONTENTFUL_DELIVERY_TOKEN ||
     process.env.NEXT_PUBLIC_CONTENTFUL_DELIVERY_TOKEN ||
     process.env.CONTENTFUL_CDA_TOKEN);

// Set appropriate host based on environment
const HOST = isProduction ? 'cdn.contentful.com' : 'preview.contentful.com';

// Log token type for debugging (only in development)
if (process.env.NEXT_PUBLIC_ENVIRONMENT === 'development') {
  console.log(`[Contentful] Environment: ${isProduction ? 'master' : 'local/staging'}`);
  console.log(`[Contentful] Using token: ${isProduction ? 'CDA' : 'CPA'} (${TOKEN ? 'found' : 'missing'})`);
  console.log(`[Contentful] Using host: ${HOST}`);
}

const ENVIRONMENT =
  process.env.NEXT_PUBLIC_ENVIRONMENT ||
  process.env.CONTENTFUL_ENV ||
  process.env.NEXT_PUBLIC_CONTENTFUL_ENV ||
  "dev";

/* ============== Base client ============== */
const BASE = createClient({
  space: SPACE,
  accessToken: TOKEN,
  environment: ENVIRONMENT,
  host: HOST,
});

/* ========== helpers for the one-time retry ========== */
const SLUGY_KEY_REGEX = /^fields\.[a-zA-Z0-9]*slug[a-zA-Z0-9]*(\[[^\]]+\])?$/i; // fields.slug / fields.postSlug[in]
const ANY_SLUGY_KEY_REGEX = /\.slug[a-zA-Z0-9]*(\[[^\]]+\])?$/i;                 // anykey.slug[...] defensive
const ORDER_TOKEN_REGEX = /^-?fields\.[a-zA-Z0-9]*slug[a-zA-Z0-9]*$/i;           // "-fields.slug"
const SELECT_TOKEN_REGEX = /^fields\.[a-zA-Z0-9]*slug[a-zA-Z0-9]*$/i;            // "fields.slug"

function statusOf(e) {
  return e?.response?.status ?? e?.sys?.status ?? e?.status ?? null;
}
function isSlug422(e) {
  const s = statusOf(e);
  const msg = (e && (e.message || String(e))) || "";
  return s === 422 || /No field with id ["']?.*slug.*["']? found/i.test(msg);
}

function stripSlugEverywhere(params) {
  const out = {};
  for (const [k, v] of Object.entries(params || {})) {
    // drop any key that references a slug-like field
    if (SLUGY_KEY_REGEX.test(k) || ANY_SLUGY_KEY_REGEX.test(k)) continue;

    if (k === "order" || k === "order[]") {
      const tokens = Array.isArray(v) ? v : String(v).split(",");
      const cleaned = tokens
        .map(String)
        .map((s) => s.trim())
        .filter(Boolean)
        .filter((t) => !ORDER_TOKEN_REGEX.test(t));
      if (cleaned.length) out[k] = Array.isArray(v) ? cleaned : cleaned.join(",");
      continue;
    }

    if (k === "select") {
      const parts = String(v)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .filter((t) => !SELECT_TOKEN_REGEX.test(t));
      if (parts.length) out[k] = parts.join(",");
      continue;
    }

    out[k] = v;
  }
  return out;
}

/* ========== resilient getEntries ========== */
async function getEntriesResilient(params = {}) {
  try {
    return await BASE.getEntries(params);
  } catch (err) {
    // Only do the cleanup+retry for slug-specific 422s
    if (!isSlug422(err)) throw err;
    const cleaned = stripSlugEverywhere(params);
    return await BASE.getEntries(cleaned);
  }
}

/* ============== Public API ============== */
export function getContentfulClient() {
  return { ...BASE, getEntries: getEntriesResilient };
}

/* ===== Specific fetchers (minimal + safe) =====
   IMPORTANT: HomePage02 no longer uses slug at all. We just take the most
   recently updated entry of content_type "homePage02". Nothing else changed.
*/
export async function getHomePage02(preview = false) {
  const client = getContentfulClient();
  const res = await client.getEntries({
    content_type: "homePage02",
    include: 3,
    limit: 1,
    order: "-sys.updatedAt",
  });
  return res.items?.[0] || null;
}

/* Keep your other stubs/signatures unchanged (no field changes) */
export async function getHomePage() { return null; }
export async function getSolutionPage() { return null; }
export async function getIndustryPage() { return null; }
export async function getPartnerPage() { return null; }
export async function getInsightPage() { return null; }
export async function getBlogPost() { return null; }
export async function getBlogPosts() { return []; }
export async function getBlogCategories() { return []; }

/* Insights post fetcher by slug - using fields.slug[match] syntax */
export async function getBlogPostBySlug(slug, preview = false) {
  if (!slug) {
    console.warn('getBlogPostBySlug: No slug provided');
    return null;
  }

  try {
    const client = getContentfulClient();
    
    const res = await client.getEntries({
      content_type: "insightsPageSections",
      "fields.slug[match]": slug,
      include: 3,
      limit: 1,
    });

    const post = res?.items?.[0] || null;
    
    if (!post) {
      console.warn(`No insights post found for slug: ${slug}`);
      return null;
    }

    return post;
  } catch (error) {
    console.error(`Error fetching insights post with slug "${slug}":`, error);
    return null;
  }
}

/* Optional ready-made client default export */
const client = getContentfulClient();
export default client;
