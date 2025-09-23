import Industries from '../../../components/Industries/Industries';
import { getContentfulClient } from '../../../lib/contentful';

export const dynamic = 'force-dynamic';
export const revalidate = 0; // disable ISR to avoid caching headers variation

export default async function IndustryPage({ params }) {
  const { slug } = params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  console.log("INDUSTRY PAGE slug:", slug, tagId)

  const client = getContentfulClient();

  const query = {
    content_type: 'industriesPage',              // adjust to your actual CT ID
    'metadata.tags.sys.id[all]': tagId,          // robust for single-tag match
    include: 3,
    limit: 5
  };

  const industriesRes = await client.getEntries(query);

  console.log('INDUSTRIES PAGE tagId:', tagId, 'found:', industriesRes.items?.[0]?.fields?.sections?.[0] || 0);

  if (!industriesRes.items?.length) {
    // Helpful debug: try the `[in]` form and log both
    const fallback = await client.getEntries({
      content_type: 'industriesPage',
      'metadata.tags.sys.id[in]': tagId,         // CSV if multiple
      include: 0,
      limit: 1
    });
    console.log('Fallback [in] count:', fallback.items?.length || 0);
    // Optionally render 404 or a friendly message
    return <div>No industry page found for tag “{tagId}”.</div>;
  }

  console.log(industriesRes.items)

  return <Industries currentData={industriesRes.items[0].fields} />;
}

export async function generateStaticParams() {
  return []; // keeping your SSG behavior
}
