// app/solutions/[slug]/page.jsx
import Solutions from "../../../components/Solutions/Solutions";
import { getContentfulClient } from "../../../lib/contentful";

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export const metadata = { title: "Solutions • OpsGuru" };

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

  let solutionRes = await client.getEntries(query);
  console.log('📊 Query 1 [all] results:', solutionRes.items?.length || 0);

  // Second try: any tag contains this ID
  if (!solutionRes.items?.length) {
    query = {
      content_type: "solutionPage",
      "metadata.tags.sys.id[in]": tagId,
      include: 3,
      limit: 5,
    };
    solutionRes = await client.getEntries(query);
    console.log('📊 Query 2 [in] results:', solutionRes.items?.length || 0);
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
