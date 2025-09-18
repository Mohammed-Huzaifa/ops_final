import AboutUsPage from '../../../components/AboutUs/AboutUsPage';
import AgenticAIPage from '../../../components/AgenticAi/AgenticAI';
import GenAIPage from '../../../components/GenAI/GenAI';
import { getContentfulClient } from '../../../lib/contentful';


export default async function AgenticAi({ params }) {
    const { locale } = params;
    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 })

    console.log("agenticAiPage", agenticAiRes.items[0].fields)

    return (
        <AgenticAIPage locale={locale} currentData={agenticAiRes.items[0].fields} />
    )
}

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
