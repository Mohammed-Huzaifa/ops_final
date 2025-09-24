import { getPageData } from '../../lib/getPageData'
import BlogFilter from '../../components/BlogFilter'

export default async function BlogListPage() {
  // Get locale from country API instead of params
  let locale = 'us' // default fallback
  try {
    const countryResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/country`, {
      cache: 'no-store'
    })
    if (countryResponse.ok) {
      const countryData = await countryResponse.json()
      locale = countryData.country === 'CA' ? 'ca' : 'us'
    }
  } catch (error) {
    console.log('Failed to fetch country, using default locale:', error)
  }
  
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