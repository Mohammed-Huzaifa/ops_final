import AboutUsPage from '../../components/AboutUs/AboutUsPage';
import { getContentfulClient } from '../../lib/contentful';

export const metadata = { title: "About Us • OpsGuru" };

export default async function AboutPage() {


    // Try to fetch data from Contentful
    const client = getContentfulClient();

    const aboutUsRes = await client.getEntries({ content_type: 'aboutUsPage', include: 3 })

    return (
        <AboutUsPage currentData={aboutUsRes.items[0].fields} />
    )
}

export async function generateStaticParams() {
  return [
    { locale: 'us' },
    { locale: 'ca' },
  ]
}
