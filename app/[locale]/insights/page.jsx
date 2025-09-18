// app/[locale]/insights/page.jsx
import Insights from "../../../components/Insights/Insights";
import { getContentfulClient } from "../../../lib/contentful";
import { fetchInsightsPage } from "../page"; // reuses the centralized fetcher

export const metadata = { title: "Insights • OpsGuru" };

export default async function InsightsIndex() {
  const client = getContentfulClient();
  const page = await fetchInsightsPage(client);
  if (!page) return <h1>Insights page not found</h1>;
  return <Insights page={page} />; // same pattern as Home: <HomePage02 page={homePage} />
}
