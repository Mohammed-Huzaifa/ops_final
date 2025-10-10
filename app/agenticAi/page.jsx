import AgenticAIPage from '../../components/AgenticAi/AgenticAI';
import { getContentfulClient } from '../../lib/contentful';
import { generateMetadataFromContentful } from '../../lib/metadata';

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 });
  const agenticAiData = agenticAiRes.items[0]?.fields;
  
  return generateMetadataFromContentful(
    agenticAiData,
    "Agentic AI",
    "Explore OpsGuru's Agentic AI solutions for autonomous business operations"
  );
};

export default async function AgenticAi() {
    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 })

    return (
        <AgenticAIPage currentData={agenticAiRes.items[0].fields} />
    )
}