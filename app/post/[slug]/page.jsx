import Post from '../../../components/PostPage/Post';
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from '../../../lib/contentful';
import { generateMetadataFromContentful } from '../../../lib/metadata';
// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const blogPost = await getBlogPostBySlug(tagId);
  
  return generateMetadataFromContentful(
    blogPost?.fields,
    "Post",
    "Read the latest insights and articles from OpsGuru's cloud experts"
  );
};

export default async function PostPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const blogPost = await getBlogPostBySlug(tagId);


  if (!blogPost) {
    return notFound();
  }

  return (
    <Post currentData={blogPost?.fields} />
  )
}

export async function generateStaticParams() {
  return []
}