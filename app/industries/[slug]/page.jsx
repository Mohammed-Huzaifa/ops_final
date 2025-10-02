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

export const metadata = { title: "Industries • OpsGuru" };

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const kebabTagId = camelToKebab(tagId);
  const camelTagId = kebabToCamel(tagId);
  // console.log("INDUSTRY PAGE slug:", slug, "tagId:", tagId, "kebabTagId:", kebabTagId, "camelTagId:", camelTagId)

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  // console.log('🔍 Searching for tagId:', tagId, 'and kebabTagId:', kebabTagId);
  
  // First try: exact tag match with original tagId
  let query = {
    content_type: 'industriesPage',
    'metadata.tags.sys.id[all]': tagId,
    include: 3,
    limit: 5
  };

  let industriesRes = await client.getEntries(query);
  console.log('📊 Query 1 [all] original results:', industriesRes.items?.length || 0);

  // Second try: exact tag match with kebab-case tagId
  if (!industriesRes.items?.length) {
    query = {
      content_type: 'industriesPage',
      'metadata.tags.sys.id[all]': kebabTagId,
      include: 3,
      limit: 5
    };
    industriesRes = await client.getEntries(query);
    console.log('📊 Query 2 [all] kebab results:', industriesRes.items?.length || 0);
  }

  // Third try: any tag contains original ID
  if (!industriesRes.items?.length) {
    query = {
      content_type: 'industriesPage',
      'metadata.tags.sys.id[in]': tagId,
      include: 3,
      limit: 5
    };
    industriesRes = await client.getEntries(query);
    console.log('📊 Query 3 [in] original results:', industriesRes.items?.length || 0);
  }

  // Fourth try: any tag contains kebab-case ID
  if (!industriesRes.items?.length) {
    query = {
      content_type: 'industriesPage',
      'metadata.tags.sys.id[in]': kebabTagId,
      include: 3,
      limit: 5
    };
    industriesRes = await client.getEntries(query);
    console.log('📊 Query 4 [in] kebab results:', industriesRes.items?.length || 0);
  }

  // Fifth try: any tag contains camelCase ID (in case original was kebab)
  if (!industriesRes.items?.length) {
    query = {
      content_type: 'industriesPage',
      'metadata.tags.sys.id[in]': camelTagId,
      include: 3,
      limit: 5
    };
    industriesRes = await client.getEntries(query);
    console.log('📊 Query 5 [in] camel results:', industriesRes.items?.length || 0);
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
