import { getPageData } from '../../../lib/getPageData'
import BlogFilter from '../../../components/BlogFilter'

export default async function BlogListPage({ params }) {
  const { locale } = params
  
  // Try to fetch blog data
  let data = { posts: [], categories: [] }
  try {
    const result = await getPageData({ locale, pageType: 'blog' })
    if (result) data = result
  } catch (error) {
    console.log('Using fallback content for blog')
  }
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      <BlogFilter />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {data.posts.length > 0 ? (
          data.posts.map((post) => (
            <div key={post.sys.id} className="border rounded-lg p-4">
              <h3 className="font-semibold">{post.fields.title}</h3>
            </div>
          ))
        ) : (
          <p className="text-gray-600">No blog posts available. Configure Contentful to add content.</p>
        )}
      </div>
    </div>
  )
}