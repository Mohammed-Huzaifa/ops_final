import Industries from '../../../components/Industries/Industries';
import { getContentfulClient } from '../../../lib/contentful';

export const dynamic = 'force-dynamic';
export const revalidate = 0; // disable ISR to avoid caching headers variation

// Helper functions to convert between camelCase and kebab-case
function camelToKebab(str) {
  return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function kebabToCamel(str) {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const kebabTagId = camelToKebab(tagId);
  const camelTagId = kebabToCamel(tagId);
  // console.log("INDUSTRY PAGE slug:", slug, "tagId:", tagId, "kebabTagId:", kebabTagId, "camelTagId:", camelTagId)

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  // console.log('🔍 Searching for tagId:', tagId, 'and kebabTagId:', kebabTagId);
  
  // Get all industries pages and filter client-side
  let query = {
    content_type: 'industriesPage',
    include: 3,
    limit: 100
  };

  let industriesRes = await client.getEntries(query);
  console.log('📊 Fetched all industries pages:', industriesRes.items?.length || 0);

  // Filter client-side to find pages with matching tags
  if (industriesRes.items?.length) {
    const filteredItems = industriesRes.items.filter(item => {
      const tags = item?.metadata?.tags || [];
      const tagIds = tags.map(tag => tag?.sys?.id).filter(Boolean);
      
      // Check if any of the tag IDs match our search terms
      return tagIds.includes(tagId) || 
             tagIds.includes(kebabTagId) || 
             tagIds.includes(camelTagId);
    });
    
    industriesRes = { ...industriesRes, items: filteredItems };
    console.log('📊 Filtered results:', industriesRes.items?.length || 0);
  }

  // Third try: check if content type exists at all
  if (!industriesRes.items?.length) {
    const allContent = await client.getEntries({
      content_type: 'industriesPage',
      include: 0,
    });
    console.log('📊 All industriesPage content:', allContent.items?.length || 0);
    console.log('📊 Available tags:', allContent.items?.map(item => 
      item.metadata?.tags?.map(tag => tag.sys.id)
    ) || []);
  }

  if (!industriesRes.items?.length) {
    return <div>No industry page found for tag "{tagId}". Check console for debugging info.</div>;
  }

  console.log(industriesRes.items[0].fields)

  return <Industries currentData={industriesRes.items[0].fields} />;
}

export async function generateStaticParams() {
  return []; // keeping your SSG behavior
}
