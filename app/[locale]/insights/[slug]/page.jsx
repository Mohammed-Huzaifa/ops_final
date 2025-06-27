import { getPageData } from '../../../../lib/getPageData'

export default async function InsightPage({ params }) {
  const { locale, slug } = params
  
  // Try to fetch insight data
  let pageData = null
  try {
    pageData = await getPageData({ locale, slug, pageType: 'insight' })
  } catch (error) {
    console.log('Using fallback content for insight page')
  }
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">
        {pageData?.fields?.title || `Insight: ${slug}`}
      </h1>
      <p className="text-lg text-gray-600">Region: {locale?.toUpperCase()}</p>
      {!pageData && (
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800">
            This insight page is using fallback content. Configure Contentful to see actual content.
          </p>
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  return []
}