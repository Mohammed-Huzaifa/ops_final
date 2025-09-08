import Industries from '../../../../components/Industries/Industries'
import { getPageData } from '../../../../lib/getPageData'

export default async function IndustryPage({ params }) {
  const { locale, slug } = params
  
  // Try to fetch industry data
  let pageData = null
  try {
    pageData = await getPageData({ locale, slug, pageType: 'industry' })
  } catch (error) {
    console.log('Using fallback content for industry page')
  }
  
  return (
    <Industries />
  )
}

export async function generateStaticParams() {
  return []
}