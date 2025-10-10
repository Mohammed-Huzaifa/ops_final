// app/[locale]/page.jsx
import HomePage02 from "../components/Home02/page";
import { getContentfulClient } from "../lib/contentful";
import { generateMetadataFromContentful } from "../lib/metadata";

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const homePage = await fetchHomePage02(client);
  
  return generateMetadataFromContentful(
    homePage?.fields,
    "Cloud Consulting Experts",
    "Expert cloud consulting and digital transformation services"
  );
};

// HOME fetcher
export async function fetchHomePage02(client) {
  const res = await client.getEntries({
    content_type: "homePage02",
    include: 3,
    limit: 1,
  });
  return res?.items?.[0] || null;
}

// INSIGHTS fetcher (exported so Insights route can reuse it)
export async function fetchInsightsPage(client) {
  try {
    // Fetch the insights page configuration
    const pageRes = await client.getEntries({
      content_type: "insightsPage",
      include: 3,
      limit: 1,
    });
    
    const insightsPage = pageRes?.items?.[0] || null;
    if (!insightsPage) {
      console.warn('No insights page found');
      return null;
    }

    // Fetch all insights posts excluding privacy-policy
    const postsRes = await client.getEntries({
      content_type: "insightsPageSections",
      "fields.slug[ne]": "privacy-policy",
      include: 3,
      order: "-sys.createdAt", // Most recent first
    });

    const posts = postsRes?.items || [];

    // Attach the posts to the insights page structure
    // Insights.jsx expects pf.posts to be the array of posts
    const enhancedInsightsPage = {
      ...insightsPage,
      fields: {
        ...insightsPage.fields,
        posts: posts // This is what Insights.jsx looks for in pf.posts
      }
    };

    return enhancedInsightsPage;
  } catch (error) {
    console.error('Error fetching insights page:', error);
    return null;
  }
}

export default async function Page() {
  const client = getContentfulClient();
  const homePage = await fetchHomePage02(client);
  if (!homePage) return <h1>Home page not found</h1>;
  
  return <HomePage02 page={homePage} />;
}