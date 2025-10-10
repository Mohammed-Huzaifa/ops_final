// app/solutions/[slug]/page.jsx
import Solutions from "../../../components/Solutions/Solutions";
import { getSolutionByTag } from "../../../lib/contentful-fetchers";
import { generateMetadataFromContentful } from "../../../lib/metadata";
import { notFound } from 'next/navigation';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const solution = await getSolutionByTag(tagId);

  if (!solution) {
    return {
      title: 'Solution Not Found',
      description: 'The requested solution page could not be found'
    };
  }

  return generateMetadataFromContentful(
    solution.fields,
    "Solutions",
    "Discover OpsGuru's comprehensive cloud solutions and services"
  );
};

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const solution = await getSolutionByTag(tagId);

  if (!solution) {
    notFound();
  }

  return <Solutions currentData={solution.fields} />;
}

export async function generateStaticParams() {
  return []; // keep your SSG behavior the same
}
