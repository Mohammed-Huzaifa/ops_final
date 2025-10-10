import GenAIPage from '../../components/GenAI/GenAI';
import { getGenAIPage } from '../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../lib/metadata';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async () => {
  const page = await getGenAIPage();

  return generateMetadataFromContentful(
    page?.fields,
    "GenAI",
    "Discover how OpsGuru leverages Generative AI to transform your business operations"
  );
};

export default async function GenAI() {
  const page = await getGenAIPage();

  if (!page) return <h1>GenAI page not found</h1>;

  return <GenAIPage currentData={page.fields} />;
}
