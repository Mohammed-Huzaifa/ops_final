import Industries from '../../../components/Industries/Industries';
import { getIndustryByTag } from '../../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../../lib/metadata';
import { notFound } from 'next/navigation';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  try {
    const { slug } = params; // Remove await - params is synchronous in generateMetadata
    
    if (!slug) {
      console.warn('[Industries] No slug provided in params');
      return {
        title: 'Industry Not Found',
        description: 'The requested industry page could not be found'
      };
    }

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
  } catch (error) {
    console.error('[Industries] Error in generateMetadata:', error);
    return {
      title: 'Industry Error',
      description: 'There was an error loading the industry page'
    };
  }
};

export default async function IndustryPage({ params }) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      console.warn('[Industries] No slug provided in params');
      notFound();
    }

    const tagId = Array.isArray(slug) ? slug[0] : slug;
    const industry = await getIndustryByTag(tagId);

    if (!industry) {
      notFound();
    }

    return <Industries currentData={industry.fields} />;
  } catch (error) {
    console.error('[Industries] Error in IndustryPage:', error);
    notFound();
  }
}

// Remove generateStaticParams - let Next.js handle dynamic routes with ISR
// export async function generateStaticParams() {
//   return []; // keeping your SSG behavior
// }
