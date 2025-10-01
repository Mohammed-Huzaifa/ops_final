// app/solutions/[slug]/page.jsx
import Solutions from "../../../components/Solutions/Solutions";
import { getContentfulClient } from "../../../lib/contentful";

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  console.log('🔍 Searching for tagId:', tagId);
  
  // First try: exact tag match
  let query = {
    content_type: "solutionPage",
    "metadata.tags.sys.id[all]": tagId,
    include: 3,
    limit: 5,
  };

  // Get all solution pages and filter client-side
  let query = {
    content_type: "solutionPage",
    include: 3,
    limit: 100
  };

  let solutionRes = await client.getEntries(query);
  console.log('📊 Fetched all solution pages:', solutionRes.items?.length || 0);

  // Filter client-side to find pages with matching tags
  if (solutionRes.items?.length) {
    const filteredItems = solutionRes.items.filter(item => {
      const tags = item?.metadata?.tags || [];
      const tagIds = tags.map(tag => tag?.sys?.id).filter(Boolean);
      
      // Check if any of the tag IDs match our search terms
      return tagIds.includes(tagId);
    });
    
    solutionRes = { ...solutionRes, items: filteredItems };
    console.log('📊 Filtered results:', solutionRes.items?.length || 0);
  }

  // Third try: check if content type exists at all
  if (!solutionRes.items?.length) {
    const allContent = await client.getEntries({
      content_type: "solutionPage",
      include: 0,
      limit: 10,
    });
    console.log('📊 All solutionPage content:', allContent.items?.length || 0);
    console.log('📊 Available tags:', allContent.items?.map(item => 
      item.metadata?.tags?.map(tag => tag.sys.id)
    ) || []);
  }

  if (!solutionRes.items?.length) {
    return <div>No solution page found for tag "{tagId}". Check console for debugging info.</div>;
  }

  return <Solutions currentData={solutionRes.items[0].fields} />;
}

export async function generateStaticParams() {
  return []; // keep your SSG behavior the same
}
