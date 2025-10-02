import Partners from '../../../components/Partners/Partners'
import { getContentfulClient } from '../../../lib/contentful';

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export const metadata = { title: "Partners • OpsGuru" };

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

  let partnerRes = await client.getEntries(query);
  console.log('📊 Query 1 [all] results:', partnerRes.items?.length || 0);

  // Second try: any tag contains this ID
  if (!partnerRes.items?.length) {
    query = {
      content_type: 'partnerPage',
      'metadata.tags.sys.id[in]': tagId,
      include: 3,
      limit: 5
    };
    partnerRes = await client.getEntries(query);
    console.log('📊 Query 2 [in] results:', partnerRes.items?.length || 0);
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