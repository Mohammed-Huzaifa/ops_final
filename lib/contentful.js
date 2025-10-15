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

// Determine environment robustly
const vercelEnv = process.env.VERCEL_ENV; // 'production' | 'preview' | 'development'
const nodeEnv = process.env.NODE_ENV; // 'production' | 'development' | 'test'
const explicitPreview = process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW === 'true' || process.env.CONTENTFUL_PREVIEW === 'true';

// Production if Vercel env is production OR NODE_ENV is production and not explicit preview
const isProduction = (vercelEnv === 'production' || nodeEnv === 'production') && !explicitPreview;

// Choose token: CDA for production, CPA for non-production/preview if provided
const CDA_TOKEN =
  process.env.CONTENTFUL_DELIVERY_TOKEN ||
  process.env.NEXT_PUBLIC_CONTENTFUL_DELIVERY_TOKEN ||
  process.env.NEXT_PUBLIC_CDA_TOKEN ||
  process.env.CONTENTFUL_CDA_TOKEN;

const CPA_TOKEN =
  process.env.CONTENTFUL_PREVIEW_TOKEN ||
  process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW_TOKEN ||
  process.env.NEXT_PUBLIC_CPA_TOKEN;

// Decide API host and token coherently
// Prefer Preview API locally/preview if preview token exists; fallback to Delivery
const preferPreview = !isProduction || explicitPreview || vercelEnv === 'preview';

let HOST;
let TOKEN;

if (preferPreview && CPA_TOKEN) {
  HOST = 'preview.contentful.com';
  TOKEN = CPA_TOKEN;
} else {
  HOST = 'cdn.contentful.com';
  TOKEN = CDA_TOKEN;
}

// Log token type for debugging (only in development)
if (process.env.NODE_ENV === 'development') {
  console.log(`[Contentful] Env: vercel=${vercelEnv} node=${nodeEnv} explicitPreview=${explicitPreview}`);
  console.log(`[Contentful] Using ${HOST.includes('preview') ? 'Preview (CPA)' : 'Delivery (CDA)'} API`);
  console.log(`[Contentful] Host: ${HOST} | Token present: ${TOKEN ? 'yes' : 'no'}`);
  if (preferPreview && !CPA_TOKEN) {
    console.warn('[Contentful] Preview preferred but preview token missing. Falling back to Delivery API.');
  }
}

const ENVIRONMENT =
  process.env.CONTENTFUL_ENV ||
  process.env.NEXT_PUBLIC_CONTENTFUL_ENV ||
  process.env.NEXT_PUBLIC_ENVIRONMENT ||
  (isProduction ? 'master' : 'dev');

/* ============== Base client (with fallbacks) ============== */
let BASE;
if (!SPACE || !TOKEN) {
  const missing = [!SPACE ? 'SPACE' : null, !TOKEN ? 'TOKEN' : null].filter(Boolean).join(', ');
  const warn = `[Contentful] Missing required ${missing}. Using stub client returning empty results.`;
  if (typeof console !== 'undefined') console.warn(warn);
  BASE = {
    // Minimal stub to satisfy calls safely in dev/misconfig
    async getEntries() { return { items: [] }; },
    async getEntry() { return null; },
    async getAsset() { return null; }
  };
} else {
  BASE = createClient({
    space: SPACE,
    accessToken: TOKEN,
    environment: ENVIRONMENT,
    host: HOST,
  });
}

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

/* ========== resilient getEntry ========== */
async function getEntryResilient(entryId) {
  try {
    return await BASE.getEntry(entryId);
  } catch (err) {
    console.warn('[Contentful] getEntry failed:', err?.message || err);
    return null;
  }
}

/* ============== Public API ============== */
export function getContentfulClient() {
  return { ...BASE, getEntries: getEntriesResilient, getEntry: getEntryResilient };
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
