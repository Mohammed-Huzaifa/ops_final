import { createClient } from "contentful";

export function getContentfulClient() {
  return createClient({
    space: process.env.NEXT_PUBLIC_SPACE_ID,
    accessToken: process.env.NEXT_PUBLIC_CDA_TOKEN,
    environment: process.env.NEXT_PUBLIC_ENVIRONMENT,
  });
}

// Existing
export async function getHomePage02(preview = false) {
  const client = getContentfulClient();
  const res = await client.getEntries({
    content_type: "homePage02",
    "fields.slug": "home",
    include: 2,
    limit: 1,
  });
  return res.items?.[0] || null;
}

/* ──────────────────────────────────────────────────────────────────────────
   TEMP STUBS — add real implementations later as needed
   These keep getPageData.js imports valid and silence build warnings.
   Return shapes are intentionally minimal.
────────────────────────────────────────────────────────────────────────── */

export async function getHomePage(/* preview = false */) {
  return null;
}

export async function getSolutionPage(/* { slug }, preview = false */) {
  return null;
}

export async function getIndustryPage(/* { slug }, preview = false */) {
  return null;
}

export async function getPartnerPage(/* { slug }, preview = false */) {
  return null;
}

export async function getInsightPage(/* { slug }, preview = false */) {
  return null;
}

export async function getBlogPost(/* { slug }, preview = false */) {
  return null;
}

export async function getBlogPosts(/* { page, pageSize }, preview = false */) {
  return [];
}

export async function getBlogCategories(/* preview = false */) {
  return [];
}
