import { redirect } from 'next/navigation';
import AgenticAIPage from '../../components/AgenticAi/AgenticAI';
import { getContentfulClient } from '../../lib/contentful';

export const metadata = { title: "Agentic AI • OpsGuru" };

export default async function AgenticAi() {
    redirect('/');
    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 })

    return (
        <AgenticAIPage currentData={agenticAiRes.items[0].fields} />
    )
}