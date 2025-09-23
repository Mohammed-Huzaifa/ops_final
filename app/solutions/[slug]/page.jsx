import Solutions from "../../../components/Solutions/Solutions";
import { getContentfulClient } from "../../../lib/contentful";
import { getPageData } from "../../../lib/getPageData";

export default async function SolutionPage({ params }) {
  const { slug } = params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const client = getContentfulClient();

  const query = {
    content_type: "solutionPage", // adjust to your actual CT ID
    "metadata.tags.sys.id[all]": tagId, // robust for single-tag match
    include: 3,
    limit: 5,
  };

  const solutionRes = await client.getEntries(query);

<<<<<<< HEAD
  console.log(
    "SOLUTION PAGE tagId:",
    tagId,
    "found:",
    solutionRes.items[0].fields || 0
  );
=======
  console.log('SOLUTION PAGE tagId:', tagId, 'found:', solutionRes.items?.[0]?.fields || 0);

>>>>>>> ab2cc1b (bugs fixed)

  if (!solutionRes.items?.length) {
    // Helpful debug: try the `[in]` form and log both
    const fallback = await client.getEntries({
      content_type: "solutionPage",
      "metadata.tags.sys.id[in]": tagId, // CSV if multiple
      include: 0,
      limit: 1,
    });
    console.log("Fallback [in] count:", fallback.items?.length || 0);
    // Optionally render 404 or a friendly message
    return <div>No solution page found for tag “{tagId}”.</div>;
  }

  return <Solutions currentData={solutionRes.items[0].fields} />;
}

export async function generateStaticParams() {
  return [];
}
