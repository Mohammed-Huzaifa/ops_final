import { getContentfulClient } from "../lib/contentful";

export default async function sitemap() {
  const url = process.env.NEXT_PUBLIC_BASE_URL;
  const client = getContentfulClient();

  const now = new Date();

  // Helper to map entries to sitemap objects
  const mapEntries = (items, buildPath) => {
    return (items || []).map((item) => ({
      url: url + buildPath(item),
      lastModified: new Date(item?.sys?.updatedAt || now),
      changeFrequency: "weekly",
      priority: 0.5,
    }));
  };

  // Fetch dynamic content in parallel
  const [solutionsRes, industriesRes, partnersRes, postsRes] = await Promise.all([
    client.getEntries({
      content_type: "solutionPage",
      select: "sys.updatedAt,fields.slug,metadata.tags",
      limit: 1000,
      include: 0,
    }),
    client.getEntries({
      content_type: "industriesPage",
      select: "sys.updatedAt,fields.slug,metadata.tags",
      limit: 1000,
      include: 0,
    }),
    client.getEntries({
      content_type: "partnerPage",
      select: "sys.updatedAt,fields.slug,metadata.tags",
      limit: 1000,
      include: 0,
    }),
    client.getEntries({
      content_type: "insightsPageSections",
      select: "sys.updatedAt,fields.slug",
      limit: 2000,
      include: 0,
    }),
  ]);

  // Derive slugs for routes that use metadata tag IDs as the public slug
  const extractTagSlug = (item) => {
    const tags = item?.metadata?.tags || [];
    // Prefer a kebab-case tag id when present; fallback to fields.slug
    const tagId = tags[0]?.sys?.id;
    return tagId || item?.fields?.slug;
  };

  const solutions = mapEntries(solutionsRes?.items, (item) => `/solutions/${extractTagSlug(item)}`);
  const industries = mapEntries(industriesRes?.items, (item) => `/solutions/${""}`) // placeholder to keep format
    .map((entry, idx) => ({
      ...entry,
      url: url + `/industries/${extractTagSlug(industriesRes?.items[idx])}`,
    }));
  const partners = mapEntries(partnersRes?.items, (item) => `/partners/${extractTagSlug(item)}`);
  const posts = mapEntries(postsRes?.items, (item) => `/post/${item?.fields?.slug}`);

  // Static routes
  const staticRoutes = [
    {
      url: url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: url + "/about-us", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: url + "/genAI", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: url + "/agenticAi", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: url + "/careers", lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: url + "/insights", lastModified: now, changeFrequency: "daily", priority: 0.6 },
    { url: url + "/privacy-policy", lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Combine and filter out any entries with missing slugs
  const all = [
    ...staticRoutes,
    ...solutions.filter((e) => e.url && !e.url.endsWith("/undefined")),
    ...industries.filter((e) => e.url && !e.url.endsWith("/undefined")),
    ...partners.filter((e) => e.url && !e.url.endsWith("/undefined")),
    ...posts.filter((e) => e.url && !e.url.endsWith("/undefined")),
  ];

  return all;
}
