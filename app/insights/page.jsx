// app/insights/page.jsx
import Insights from "../../components/Insights/Insights";
import InsightsMobile from "../../components/Insights/Insights.mobile";
import { getInsightsPage } from "../../lib/contentful-fetchers";
import { generateMetadataFromContentful } from "../../lib/metadata";

// Enable ISR - revalidate every 30 minutes (blog listing updates more frequently)
export const revalidate = 1800;

export const generateMetadata = async () => {
  const page = await getInsightsPage();

  return generateMetadataFromContentful(
    page?.fields,
    "Insights",
    "Latest insights, articles, and thought leadership from OpsGuru's cloud experts"
  );
};

export default async function InsightsIndex() {
  const page = await getInsightsPage();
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