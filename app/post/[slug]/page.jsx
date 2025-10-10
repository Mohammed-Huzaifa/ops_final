import Post from '../../../components/PostPage/Post';
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from '../../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../../lib/metadata';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  try {
    const { slug } = params; // Remove await - params is synchronous in generateMetadata
    
    if (!slug) {
      console.warn('[Blog] No slug provided in params');
      return {
        title: 'Post Not Found',
        description: 'The requested blog post could not be found'
      };
    }

    const tagId = Array.isArray(slug) ? slug[0] : slug;
    const blogPost = await getBlogPostBySlug(tagId);

    if (!blogPost) {
      return {
        title: 'Post Not Found',
        description: 'The requested blog post could not be found'
      };
    }

    return generateMetadataFromContentful(
      blogPost.fields,
      "Post",
      "Read the latest insights and articles from OpsGuru's cloud experts"
    );
  } catch (error) {
    console.error('[Blog] Error in generateMetadata:', error);
    return {
      title: 'Post Error',
      description: 'There was an error loading the blog post'
    };
  }
};

export default async function PostPage({ params }) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      console.warn('[Blog] No slug provided in params');
      notFound();
    }

    const tagId = Array.isArray(slug) ? slug[0] : slug;
    const blogPost = await getBlogPostBySlug(tagId);

    if (!blogPost) {
      notFound();
    }

    return <Post currentData={blogPost.fields} />;
  } catch (error) {
    console.error('[Blog] Error in PostPage:', error);
    notFound();
  }
}

// Remove generateStaticParams - let Next.js handle dynamic routes with ISR
// export async function generateStaticParams() {
//   return []
// }