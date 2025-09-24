// Allow dynamic rendering
export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({ params }) {
  const { slug } = await params
  
  return (
    <div className="min-h-screen p-8">
      <article className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Blog Post: {slug}</h1>
        {/* <p className="text-lg text-gray-600 mb-8">Region: {locale?.toUpperCase()}</p> */}
        <div className="prose prose-lg">
          <p>Blog content will be loaded here</p>
        </div>
      </article>
    </div>
  )
}

export async function generateStaticParams() {
  return []
}