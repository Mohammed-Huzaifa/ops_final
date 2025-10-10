import GenAIPage from '../../components/GenAI/GenAI';
import { getContentfulClient } from '../../lib/contentful';
import { generateMetadataFromContentful } from '../../lib/metadata';

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const genAIRes = await client.getEntries({ content_type: 'genAiPage', include: 3 });
  const genAIData = genAIRes.items[0]?.fields;
  
  return generateMetadataFromContentful(
    genAIData,
    "GenAI",
    "Discover how OpsGuru leverages Generative AI to transform your business operations"
  );
};

export default async function GenAI() {
    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const genAIRes = await client.getEntries({ content_type: 'genAiPage', include: 3 })

    return (
        <GenAIPage currentData={genAIRes.items[0].fields} />
    )
}
