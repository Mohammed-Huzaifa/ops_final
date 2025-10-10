import AgenticAIPage from '../../components/AgenticAi/AgenticAI';
import { getAgenticAIPage } from '../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../lib/metadata';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async () => {
  const page = await getAgenticAIPage();

  return generateMetadataFromContentful(
    page?.fields,
    "Agentic AI",
    "Explore OpsGuru's Agentic AI solutions for autonomous business operations"
  );
};

export default async function AgenticAi() {
  const page = await getAgenticAIPage();

  if (!page) return <h1>Agentic AI page not found</h1>;

  return <AgenticAIPage currentData={page.fields} />;
}