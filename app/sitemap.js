import { getContentfulClient } from "../lib/contentful";

// contentful.js page handling may effect how sitemap is generating pages

export default async function sitemap() {
  try {
    const url = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.opsguru.com';
    const client = getContentfulClient();

    const now = new Date();

    const mapEntries = (items, buildPath) => {
      return (items || []).map((item) => ({
        url: url + buildPath(item),
        lastModified: new Date(item?.sys?.updatedAt || now),
        changeFrequency: "weekly",
        priority: 0.5,
      }));
    };

    // Simple paginator to fetch all entries
    async function fetchAllEntries(query, pageSize = 1000) {
      let skip = 0;
      const all = [];
      while (true) {
        const res = await client.getEntries({ ...query, limit: pageSize, skip });
        const items = res?.items || [];
        all.push(...items);
        if (items.length < pageSize) break;
        skip += pageSize;
      }
      return all;
    }

    // Minimal selects to reduce payload
    const minimalSelect = "sys.updatedAt,fields.slug,metadata.tags";

    const [solutionsItems, industriesItems, partnersItems, postsItems] = await Promise.all([
      fetchAllEntries({ content_type: "solutionPage", select: minimalSelect }),
      fetchAllEntries({ content_type: "industriesPage", select: minimalSelect }),
      fetchAllEntries({ content_type: "partnerPage", select: minimalSelect }),
      fetchAllEntries({ content_type: "insightsPageSections", select: "sys.updatedAt,fields.slug" }),
    ]);

    const extractTagSlug = (item) => {
      if (!item) return null;
      const tags = item?.metadata?.tags || [];
      const tagId = tags[0]?.sys?.id;
      return tagId || item?.fields?.slug || null;
    };

    const solutions = mapEntries(solutionsItems, (item) => {
      const slug = extractTagSlug(item);
      return slug ? `/solutions/${slug}` : null;
    }).filter(Boolean);

    const industries = mapEntries(industriesItems, (item) => {
      const slug = extractTagSlug(item);
      return slug ? `/industries/${slug}` : null;
    }).filter(Boolean);

    const partners = mapEntries(partnersItems, (item) => {
      const slug = extractTagSlug(item);
      return slug ? `/partners/${slug}` : null;
    }).filter(Boolean);

    const posts = mapEntries(postsItems, (item) => {
      const slug = item?.fields?.slug;
      return slug ? `/post/${slug}` : null;
    }).filter(Boolean);

    const staticRoutes = [
      { url: url, lastModified: now, changeFrequency: "monthly", priority: 1 },
      { url: url + "/about-us", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
      { url: url + "/genAI", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: url + "/agenticAi", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: url + "/careers", lastModified: now, changeFrequency: "monthly", priority: 0.5 },
      { url: url + "/insights", lastModified: now, changeFrequency: "daily", priority: 0.6 },
      { url: url + "/privacy-policy", lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ];

    const all = [
      ...staticRoutes,
      ...solutions,
      ...industries,
      ...partners,
      ...posts,
    ];

    // Development-only dump for local runs
    if (process.env.NODE_ENV === 'development') {
      try {
        // eslint-disable-next-line no-console
        console.log('[sitemap] URLs count:', all.length);
        // eslint-disable-next-line no-console
        console.log('[sitemap] Sample URLs:', all.slice(0, 20));
      } catch (_) {}
    }

    return all;
  } catch (error) {
    console.error('Sitemap generation error:', error);
    const url = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.opsguru.com';
    const now = new Date();
    return [
      { url: url, lastModified: now, changeFrequency: "monthly", priority: 1 },
      { url: url + "/about-us", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
      { url: url + "/genAI", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: url + "/agenticAi", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: url + "/careers", lastModified: now, changeFrequency: "monthly", priority: 0.5 },
      { url: url + "/insights", lastModified: now, changeFrequency: "daily", priority: 0.6 },
      { url: url + "/privacy-policy", lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ];
  }
}
