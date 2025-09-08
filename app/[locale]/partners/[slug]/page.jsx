import Partners from '../../../../components/Partners/Partners'
import { getPageData } from '../../../../lib/getPageData'

export default async function PartnerPage({ params }) {
  const { locale, slug } = params
  
  return (
    <Partners />
  )
}

export async function generateStaticParams() {
  return []
}