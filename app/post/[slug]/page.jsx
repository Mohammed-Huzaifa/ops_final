import Post from '../../../components/PostPage/Post';
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from '../../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../../lib/metadata';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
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
};

export default async function PostPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const blogPost = await getBlogPostBySlug(tagId);

  if (!blogPost) {
    notFound();
  }

  return <Post currentData={blogPost.fields} />;
}

export async function generateStaticParams() {
  return []
}