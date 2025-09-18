import AboutUsPage from '../../../components/AboutUs/AboutUsPage';
import GenAIPage from '../../../components/GenAI/GenAI';
import { getContentfulClient } from '../../../lib/contentful';


export default async function GenAI({ params }) {

    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const genAIRes = await client.getEntries({ content_type: 'genAiPage', include: 3 })

    console.log("GEN AI", genAIRes.items[0].fields)

    return (
        <GenAIPage currentData={genAIRes.items[0].fields} />
    )
}

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
