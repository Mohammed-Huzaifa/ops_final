import Partners from '../../../components/Partners/Partners'
import { getContentfulClient } from '../../../lib/contentful';

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export default async function PartnerPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  console.log('🔍 Searching for tagId:', tagId);
  
  // First try: exact tag match
  let query = {
    content_type: 'partnerPage',
    'metadata.tags.sys.id[all]': tagId,
    include: 3,
    limit: 5
  };

  // Get all partner pages and filter client-side
  let query = {
    content_type: 'partnerPage',
    include: 3,
    limit: 100
  };

  let partnerRes = await client.getEntries(query);
  console.log('📊 Fetched all partner pages:', partnerRes.items?.length || 0);

  // Filter client-side to find pages with matching tags
  if (partnerRes.items?.length) {
    const filteredItems = partnerRes.items.filter(item => {
      const tags = item?.metadata?.tags || [];
      const tagIds = tags.map(tag => tag?.sys?.id).filter(Boolean);
      
      // Check if any of the tag IDs match our search terms
      return tagIds.includes(tagId);
    });
    
    partnerRes = { ...partnerRes, items: filteredItems };
    console.log('📊 Filtered results:', partnerRes.items?.length || 0);
  }

  // Third try: check if content type exists at all
  if (!partnerRes.items?.length) {
    const allContent = await client.getEntries({
      content_type: 'partnerPage',
      include: 0,
      limit: 10
    });
    console.log('📊 All partnerPage content:', allContent.items?.length || 0);
    console.log('📊 Available tags:', allContent.items?.map(item => 
      item.metadata?.tags?.map(tag => tag.sys.id)
    ) || []);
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