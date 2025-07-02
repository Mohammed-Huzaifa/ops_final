import { getPageData } from '../../../../lib/getPageData'
import Careers from '../../../components/Careers/Careers'

export default async function CareersPage({ params }) {
  const { locale, slug } = params
  
  // Try to fetch insight data
  let pageData = null
  try {
    pageData = await getPageData({ locale, slug, pageType: 'insight' })
  } catch (error) {
    console.log('Using fallback content for insight page')
  }
  
  return (
    <Careers />
  )
}

export async function generateStaticParams() {
  return []
}