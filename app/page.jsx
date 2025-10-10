// app/page.jsx
import HomePage02 from "../components/Home02/page";
import { getHomePage02 } from "../lib/contentful-fetchers";
import { generateMetadataFromContentful } from "../lib/metadata";

// Enable ISR for homepage - revalidate every 1 hour
export const revalidate = 3600;

export const generateMetadata = async () => {
  const homePage = await getHomePage02();

  return generateMetadataFromContentful(
    homePage?.fields,
    "Cloud Consulting Experts",
    "Expert cloud consulting and digital transformation services"
  );
};

export default async function Page() {
  const homePage = await getHomePage02();
  if (!homePage) return <h1>Home page not found</h1>;

  return <HomePage02 page={homePage} />;
}