import Post from '../../../components/PostPage/Post';
import { getContentfulClient } from '../../../lib/contentful';

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export default async function PostPage({ params }) {
  const { locale, slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  const query = {
    content_type: 'insightsPageSections',              // adjust to your actual CT ID
    'metadata.tags.sys.id[all]': tagId,          // robust for single-tag match
    include: 3,
    limit: 5
  };

  const postRes = await client.getEntries(query);

  console.log('POST PAGE tagId:', tagId, 'found:', postRes.items[0]?.fields || 0);

  if (!postRes.items?.length) {
    // Helpful debug: try the `[in]` form and log both
    const fallback = await client.getEntries({
      content_type: 'insightsPageSections',
      'metadata.tags.sys.id[in]': tagId,         // CSV if multiple
      include: 0,
      limit: 1
    });
    console.log('Fallback [in] count:', fallback.items?.length || 0);
    // Optionally render 404 or a friendly message
    return <div>No post page found for tag “{tagId}”.</div>;
  }

  return (
    <Post currentData={postRes.items[0].fields} />
  )
}

export async function generateStaticParams() {
  return []
}