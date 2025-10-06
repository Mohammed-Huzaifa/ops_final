import GenAIPage from '../../components/GenAI/GenAI';
import { getContentfulClient } from '../../lib/contentful';

export const metadata = { title: "GenAI • OpsGuru" };

export default async function GenAI() {
    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const genAIRes = await client.getEntries({ content_type: 'genAiPage', include: 3 })

    return (
        <GenAIPage currentData={genAIRes.items[0].fields} />
    )
}
