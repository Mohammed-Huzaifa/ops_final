import Post from '../../../components/PostPage/Post';
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from '../../../lib/contentful';
// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export const metadata = { title: "Post • OpsGuru" };

export default async function PostPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const blogPost = await getBlogPostBySlug(tagId);

  // console.log('POST PAGE tagId:', tagId, 'found:', blogPost?.fields || 0);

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