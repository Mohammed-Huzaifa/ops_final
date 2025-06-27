import { getPageData } from '../../lib/getPageData'

export default async function HomePage({ params }) {
  const { locale } = params
  
  // Try to fetch data from Contentful
  let pageData = null
  try {
    pageData = await getPageData({ locale, pageType: 'home' })
  } catch (error) {
    console.log('Using fallback content for homepage')
  }
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to OpsGuru</h1>
      <p className="text-lg text-gray-600">Region: {locale?.toUpperCase()}</p>
      {!pageData && (
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800">
            This page is using fallback content. Configure Contentful to see actual content.
          </p>
        </div>
      )}
    </div>
  )
}

export async function generateStaticParams() {
  return [
    { locale: 'us' },
    { locale: 'ca' },
  ]
}