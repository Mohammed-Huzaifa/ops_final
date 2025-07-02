import Home from '../../components/Home/Home'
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
    <Home />
  )
}

export async function generateStaticParams() {
  return [
    { locale: 'us' },
    { locale: 'ca' },
  ]
}