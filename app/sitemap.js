import { getContentfulClient } from "../lib/contentful";

export default async function sitemap() {
  try {
    const url = process.env.NEXT_PUBLIC_BASE_URL || 'https://opsguru.com';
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

    // Fetch dynamic content in parallel with error handling
    const [solutionsRes, industriesRes, partnersRes, postsRes] = await Promise.allSettled([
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

    // Extract successful results, fallback to empty arrays for failed requests
    const solutionsData = solutionsRes.status === 'fulfilled' ? solutionsRes.value : { items: [] };
    const industriesData = industriesRes.status === 'fulfilled' ? industriesRes.value : { items: [] };
    const partnersData = partnersRes.status === 'fulfilled' ? partnersRes.value : { items: [] };
    const postsData = postsRes.status === 'fulfilled' ? postsRes.value : { items: [] };

    // Derive slugs for routes that use metadata tag IDs as the public slug
    const extractTagSlug = (item) => {
      if (!item) return null;
      const tags = item?.metadata?.tags || [];
      // Prefer a kebab-case tag id when present; fallback to fields.slug
      const tagId = tags[0]?.sys?.id;
      return tagId || item?.fields?.slug;
    };

    const solutions = mapEntries(solutionsData?.items || [], (item) => {
      const slug = extractTagSlug(item);
      return slug ? `/solutions/${slug}` : null;
    }).filter(Boolean);

    const industries = mapEntries(industriesData?.items || [], (item) => {
      const slug = extractTagSlug(item);
      return slug ? `/industries/${slug}` : null;
    }).filter(Boolean);

    const partners = mapEntries(partnersData?.items || [], (item) => {
      const slug = extractTagSlug(item);
      return slug ? `/partners/${slug}` : null;
    }).filter(Boolean);

    const posts = mapEntries(postsData?.items || [], (item) => {
      const slug = item?.fields?.slug;
      return slug ? `/post/${slug}` : null;
    }).filter(Boolean);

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

    // Combine all routes
    const all = [
      ...staticRoutes,
      ...solutions,
      ...industries,
      ...partners,
      ...posts,
    ];

    return all;
  } catch (error) {
    console.error('Sitemap generation error:', error);
    
    // Return minimal sitemap on error
    const url = process.env.NEXT_PUBLIC_BASE_URL || 'https://opsguru.com';
    const now = new Date();
    
    return [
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
  }
}
