import Industries from '../../../components/Industries/Industries';
import { getIndustryByTag } from '../../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../../lib/metadata';
import { notFound } from 'next/navigation';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const industry = await getIndustryByTag(tagId);

  if (!industry) {
    return {
      title: 'Industry Not Found',
      description: 'The requested industry page could not be found'
    };
  }

  return generateMetadataFromContentful(
    industry.fields,
    "Industries",
    "Explore how OpsGuru serves various industries with specialized cloud solutions"
  );
};

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const industry = await getIndustryByTag(tagId);

  if (!industry) {
    notFound();
  }

  return <Industries currentData={industry.fields} />;
}

export async function generateStaticParams() {
  return []; // keeping your SSG behavior
}
