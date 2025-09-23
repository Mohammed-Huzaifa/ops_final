import AgenticAIPage from '../../components/AgenticAi/AgenticAI';
import { getContentfulClient } from '../../lib/contentful';


export default async function AgenticAi() {
    
    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 })

    console.log("agenticAiPage", agenticAiRes.items?.[0]?.fields)

    return (
        <AgenticAIPage currentData={agenticAiRes.items[0].fields} />
    )
}

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
