import Partners from '../../../../components/Partners/Partners'
import { getContentfulClient } from '../../../../lib/contentful';
import { getPageData } from '../../../../lib/getPageData'

export default async function PartnerPage({ params }) {
  const { locale, slug } = params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  const query = {
    content_type: 'partnerPage',              // adjust to your actual CT ID
    'metadata.tags.sys.id[all]': tagId,          // robust for single-tag match
    include: 3,
    limit: 5
  };

  const partnerRes = await client.getEntries(query);

  console.log('PARTNER PAGE tagId:', tagId, 'found:', partnerRes.items[0].fields || 0);

  if (!partnerRes.items?.length) {
    // Helpful debug: try the `[in]` form and log both
    const fallback = await client.getEntries({
      content_type: 'partnerPage',
      'metadata.tags.sys.id[in]': tagId,         // CSV if multiple
      include: 0,
      limit: 1
    });
    console.log('Fallback [in] count:', fallback.items?.length || 0);
    // Optionally render 404 or a friendly message
    return <div>No partner page found for tag “{tagId}”.</div>;
  }

  return (
    <Partners currentData={partnerRes.items[0].fields} />
  )
}

export async function generateStaticParams() {
  return []
}