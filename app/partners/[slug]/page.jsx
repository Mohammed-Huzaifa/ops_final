import Partners from '../../../components/Partners/Partners';
import { getPartnerByTag } from '../../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../../lib/metadata';
import { notFound } from 'next/navigation';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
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
};

export default async function PartnerPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const partner = await getPartnerByTag(tagId);

  if (!partner) {
    notFound();
  }

  return <Partners currentData={partner.fields} />;
}

export async function generateStaticParams() {
  return []
}