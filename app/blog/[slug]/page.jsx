import { getBlogPostBySlug } from "../../../lib/contentful";
import Post from "../../../components/PostPage/Post";
import { notFound } from "next/navigation";

// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  
  if (!slug) {
    console.error('No slug provided to BlogDetailPage');
    notFound();
  }

  try {
    const blogPost = await getBlogPostBySlug(slug);
    
    if (!blogPost) {
      console.warn(`Blog post not found for slug: ${slug}`);
      notFound();
    }

    console.log('BLOG POST:', blogPost);

    // Transform the data to match Post.jsx expectations
    // Post.jsx expects currentData.currentData structure
    const transformedData = {
      currentData: {
        postTitle: blogPost.fields?.postTitle || blogPost.fields?.title || 'Untitled Post',
        contents: blogPost.fields?.contents || blogPost.fields?.body || null,
        date: blogPost.fields?.date || blogPost.fields?.publishedDate || blogPost.sys?.createdAt || null,
        categoriesList: blogPost.fields?.categoriesList || blogPost.fields?.categories?.map(cat => cat.fields?.title || cat.fields?.name) || [],
        tagsList: blogPost.fields?.tagsList || blogPost.fields?.tags?.map(tag => tag.fields?.title || tag.fields?.name) || [],
        tags: blogPost.fields?.tags || [],
        categories: blogPost.fields?.categories || [],
        image: blogPost.fields?.image || blogPost.fields?.featuredImage || null,
        exercpt: blogPost.fields?.exercpt || blogPost.fields?.excerpt || null,
        slug: blogPost.fields?.slug || slug,
        video: blogPost.fields?.youTubeVideoUrl || null, // Add video field
        // Include the full post data for any additional fields Post.jsx might need
        ...blogPost.fields
      }
    };

    return <Post {...transformedData} />;
    
  } catch (error) {
    console.error(`Error loading blog post "${slug}":`, error);
    
    // Return a user-friendly error page instead of crashing
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post Not Available</h1>
          <p className="text-gray-600 mb-4">
            We're having trouble loading this blog post. Please try again later.
          </p>
          <a 
            href="/insights" 
            className="text-blue-600 hover:text-blue-800 underline"
          >
            ← Back to Insights
          </a>
        </div>
      </div>
    );
  }
}

export async function generateStaticParams() {
  // Return empty array to allow all slugs to be handled dynamically
  // In production, you might want to pre-generate popular posts
  return [];
}