import AboutUsPage from '../../components/AboutUs/AboutUsPage';
import { getAboutUsPage } from '../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../lib/metadata';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async () => {
  const page = await getAboutUsPage();

  return generateMetadataFromContentful(
    page?.fields,
    "About Us",
    "Learn about OpsGuru's mission, values, and team of cloud experts"
  );
};

export default async function AboutPage() {
  const page = await getAboutUsPage();

  if (!page) return <h1>About Us page not found</h1>;

  return <AboutUsPage currentData={page.fields} />;
}

export async function generateStaticParams() {
  return [
    { locale: 'us' },
    { locale: 'ca' },
  ]
}
