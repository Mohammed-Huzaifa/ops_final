import Partners from '../../../components/Partners/Partners'
import { getContentfulClient } from '../../../lib/contentful';
import { generateMetadataFromContentful } from '../../../lib/metadata';

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  
  // First try: exact tag match
  let query = {
    content_type: 'partnerPage',
    'metadata.tags.sys.id[all]': tagId,
    include: 3,
    limit: 5
  };

  let partnerRes = await client.getEntries(query);

  // Second try: any tag contains this ID
  if (!partnerRes.items?.length) {
    query = {
      content_type: 'partnerPage',
      'metadata.tags.sys.id[in]': tagId,
      include: 3,
      limit: 5
    };
    partnerRes = await client.getEntries(query);
  }
  
  const partnerData = partnerRes.items[0]?.fields;
  
  return generateMetadataFromContentful(
    partnerData,
    "Partners",
    "Discover OpsGuru's strategic partnerships and technology alliances"
  );
};

export default async function PartnerPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  
  // First try: exact tag match
  let query = {
    content_type: 'partnerPage',
    'metadata.tags.sys.id[all]': tagId,
    include: 3,
    limit: 5
  };

  let partnerRes = await client.getEntries(query);

  // Second try: any tag contains this ID
  if (!partnerRes.items?.length) {
    query = {
      content_type: 'partnerPage',
      'metadata.tags.sys.id[in]': tagId,
      include: 3,
      limit: 5
    };
    partnerRes = await client.getEntries(query);
  }

  // Third try: check if content type exists at all
  if (!partnerRes.items?.length) {
    const allContent = await client.getEntries({
      content_type: 'partnerPage',
      include: 0,
      limit: 10
    });
  }

  if (!partnerRes.items?.length) {
    return <div>No partner page found for tag "{tagId}". Check console for debugging info.</div>;
  }

  return (
    <Partners currentData={partnerRes.items[0].fields} />
  )
}

export async function generateStaticParams() {
  return []
}