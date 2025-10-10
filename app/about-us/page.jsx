import AboutUsPage from '../../components/AboutUs/AboutUsPage';
import { getContentfulClient } from '../../lib/contentful';
import { generateMetadataFromContentful } from '../../lib/metadata';

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const aboutUsRes = await client.getEntries({ content_type: 'aboutUsPage', include: 3 });
  const aboutUsData = aboutUsRes.items[0]?.fields;
  
  return generateMetadataFromContentful(
    aboutUsData,
    "About Us",
    "Learn about OpsGuru's mission, values, and team of cloud experts"
  );
};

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
