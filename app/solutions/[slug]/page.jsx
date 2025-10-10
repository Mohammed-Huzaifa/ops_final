// app/solutions/[slug]/page.jsx
import Solutions from "../../../components/Solutions/Solutions";
import { getSolutionByTag } from "../../../lib/contentful-fetchers";
import { generateMetadataFromContentful } from "../../../lib/metadata";
import { notFound } from 'next/navigation';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  try {
    const { slug } = params; // Remove await - params is synchronous in generateMetadata
    
    if (!slug) {
      console.warn('[Solutions] No slug provided in params');
      return {
        title: 'Solution Not Found',
        description: 'The requested solution page could not be found'
      };
    }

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
  } catch (error) {
    console.error('[Solutions] Error in generateMetadata:', error);
    return {
      title: 'Solution Error',
      description: 'There was an error loading the solution page'
    };
  }
};

export default async function SolutionPage({ params }) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      console.warn('[Solutions] No slug provided in params');
      notFound();
    }

    const tagId = Array.isArray(slug) ? slug[0] : slug;
    const solution = await getSolutionByTag(tagId);

    if (!solution) {
      notFound();
    }

    return <Solutions currentData={solution.fields} />;
  } catch (error) {
    console.error('[Solutions] Error in SolutionPage:', error);
    notFound();
  }
}

// Remove generateStaticParams - let Next.js handle dynamic routes with ISR
// export async function generateStaticParams() {
//   return []; // keep your SSG behavior the same
// }
