import Insights from '../../../../components/Insights/Insights'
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
    <Insights />
  )
}

export async function generateStaticParams() {
  return []
}