import Post from '../../../components/PostPage/Post';
import { getContentfulClient } from '../../../lib/contentful';

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export default async function PostPage({ params }) {
  const { locale, slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Get all insights posts and filter client-side
  const query = {
    content_type: 'insightsPageSections',
    include: 3,
    limit: 100
  };

  const allPostsRes = await client.getEntries(query);
  console.log('POST PAGE fetched all posts:', allPostsRes.items?.length || 0);

  // Filter client-side to find posts with matching tags
  const filteredItems = allPostsRes.items?.filter(item => {
    const tags = item?.metadata?.tags || [];
    const tagIds = tags.map(tag => tag?.sys?.id).filter(Boolean);
    
    // Check if any of the tag IDs match our search terms
    return tagIds.includes(tagId);
  }) || [];

  const postRes = { ...allPostsRes, items: filteredItems };
  console.log('POST PAGE tagId:', tagId, 'found:', postRes.items?.length || 0);

  if (!postRes.items?.length) {
    // Optionally render 404 or a friendly message
    return <div>No post page found for tag "{tagId}".</div>;
  }

  return (
    <Post currentData={postRes.items[0].fields} />
  )
}

export async function generateStaticParams() {
  return []
}