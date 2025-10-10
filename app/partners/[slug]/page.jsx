import Partners from '../../../components/Partners/Partners';
import { getPartnerByTag } from '../../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../../lib/metadata';
import { notFound } from 'next/navigation';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  try {
    const { slug } = params; // Remove await - params is synchronous in generateMetadata
    
    if (!slug) {
      console.warn('[Partners] No slug provided in params');
      return {
        title: 'Partner Not Found',
        description: 'The requested partner page could not be found'
      };
    }

    const tagId = Array.isArray(slug) ? slug[0] : slug;
    const partner = await getPartnerByTag(tagId);

    if (!partner) {
      return {
        title: 'Partner Not Found',
        description: 'The requested partner page could not be found'
      };
    }

    return generateMetadataFromContentful(
      partner.fields,
      "Partners",
      "Discover OpsGuru's strategic partnerships and technology alliances"
    );
  } catch (error) {
    console.error('[Partners] Error in generateMetadata:', error);
    return {
      title: 'Partner Error',
      description: 'There was an error loading the partner page'
    };
  }
};

export default async function PartnerPage({ params }) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      console.warn('[Partners] No slug provided in params');
      notFound();
    }

    const tagId = Array.isArray(slug) ? slug[0] : slug;
    const partner = await getPartnerByTag(tagId);

    if (!partner) {
      notFound();
    }

    return <Partners currentData={partner.fields} />;
  } catch (error) {
    console.error('[Partners] Error in PartnerPage:', error);
    notFound();
  }
}

// Remove generateStaticParams - let Next.js handle dynamic routes with ISR
// export async function generateStaticParams() {
//   return []
// }