// app/[locale]/page.jsx
import HomePage02 from "../components/Home02/page";
import { getContentfulClient } from "../lib/contentful";

export const generateMetadata = async () => {
  return {
    title: "OpsGuru: Cloud Consulting Experts",
  };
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
  const res = await client.getEntries({
    content_type: "insightsPage",
    include: 3,
    limit: 1,
  });
  return res?.items?.[0] || null;
}

export default async function Page() {
  const client = getContentfulClient();
  const homePage = await fetchHomePage02(client);
  if (!homePage) return <h1>Home page not found</h1>;
  return <HomePage02 page={homePage} />;
}