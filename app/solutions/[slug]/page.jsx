// app/solutions/[slug]/page.jsx
import Solutions from "../../../components/Solutions/Solutions";
import { getContentfulClient } from "../../../lib/contentful";

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  // Primary query: by metadata tag id
  const query = {
    content_type: "solutionItem",         // use your Solutions content type ID
    "metadata.tags.sys.id[all]": tagId,     // exact tag match
    include: 4,
    limit: 1,
  };

  const solutionRes = await client.getEntries(query);
  console.log(
    "SOLUTION PAGE tagId:",
    tagId,
    "found:",
    solutionRes?.items?.[0]?.fields || 0
  );

  // Fallback: try [in] form if nothing returned
  if (!solutionRes?.items?.length) {
    const fallback = await client.getEntries({
      content_type: "solutionItem",
      "metadata.tags.sys.id[in]": tagId,
      include: 4,
      limit: 1,
    });
    console.log(
      "SOLUTION PAGE [fallback in] tagId:",
      tagId,
      "found:",
      fallback?.items?.[0]?.fields || 0
    );

    if (!fallback?.items?.length) {
      return <div>Solution page not found for tag “{tagId}”.</div>;
    }
    return <Solutions currentData={fallback.items[0].fields} />;
  }

  return <Solutions currentData={solutionRes.items[0].fields} />;
}

export async function generateStaticParams() {
  return []; // keep your SSG behavior the same
}
