// app/[locale]/insights/page.jsx
import Insights from "../../components/Insights/Insights";
import InsightsMobile from "../../components/Insights/Insights.mobile";
import { getContentfulClient } from "../../lib/contentful";
import { fetchInsightsPage } from "../page"; // reuses the centralized fetcher
import { generateMetadataFromContentful } from "../../lib/metadata";

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const page = await fetchInsightsPage(client);
  
  return generateMetadataFromContentful(
    page?.fields,
    "Insights",
    "Latest insights, articles, and thought leadership from OpsGuru's cloud experts"
  );
};

export default async function InsightsIndex() {
  const client = getContentfulClient();
  const page = await fetchInsightsPage(client);
  if (!page) return <h1>Insights page not found</h1>;
  
  return (
    <>
      {/* Desktop version - hidden on mobile */}
      <div className="hidden md:block">
        <Insights page={page} />
      </div>
      
      {/* Mobile version - hidden on desktop */}
      <div className="block md:hidden">
        <InsightsMobile page={page} />
      </div>
    </>
  );
}