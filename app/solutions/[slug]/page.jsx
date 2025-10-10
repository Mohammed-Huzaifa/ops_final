// app/solutions/[slug]/page.jsx
import Solutions from "../../../components/Solutions/Solutions";
import { getContentfulClient } from "../../../lib/contentful";
import { generateMetadataFromContentful } from "../../../lib/metadata";

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  
  const client = getContentfulClient();
  
  // Try multiple query approaches for better debugging
  let query = {
    content_type: "solutionPage",
    "metadata.tags.sys.id[all]": tagId,
    include: 3,
    limit: 5,
  };

  let solutionRes = await client.getEntries(query);

  // Second try: any tag contains this ID
  if (!solutionRes.items?.length) {
    query = {
      content_type: "solutionPage",
      "metadata.tags.sys.id[in]": tagId,
      include: 3,
      limit: 5,
    };
    solutionRes = await client.getEntries(query);
  }
  
  const solutionData = solutionRes.items[0]?.fields;
  
  return generateMetadataFromContentful(
    solutionData,
    "Solutions",
    "Discover OpsGuru's comprehensive cloud solutions and services"
  );
};

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Try multiple query approaches for better debugging
  
  // First try: exact tag match
  let query = {
    content_type: "solutionPage",
    "metadata.tags.sys.id[all]": tagId,
    include: 3,
    limit: 5,
  };

  let solutionRes = await client.getEntries(query);

  // Second try: any tag contains this ID
  if (!solutionRes.items?.length) {
    query = {
      content_type: "solutionPage",
      "metadata.tags.sys.id[in]": tagId,
      include: 3,
      limit: 5,
    };
    solutionRes = await client.getEntries(query);
  }

  // Third try: check if content type exists at all
  if (!solutionRes.items?.length) {
    const allContent = await client.getEntries({
      content_type: "solutionPage",
      include: 0,
      limit: 10,
    });
  }

  if (!solutionRes.items?.length) {
    return <div>No solution page found for tag "{tagId}". Check console for debugging info.</div>;
  }

  return <Solutions currentData={solutionRes.items[0].fields} />;
}

export async function generateStaticParams() {
  return []; // keep your SSG behavior the same
}
