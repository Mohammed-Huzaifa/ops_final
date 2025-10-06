import { getPageData } from '../../lib/getPageData'
import Careers from '../../components/Careers/Careers'

export default async function CareersPage({ params }) {
  const { slug } = await params
  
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
  }
  
  // Try to fetch insight data
  let pageData = null
  try {
    pageData = await getPageData({ locale, slug, pageType: 'insight' })
  } catch (error) {
  }
  
  return (
    <Careers />
  )
}

export async function generateStaticParams() {
  return []
}