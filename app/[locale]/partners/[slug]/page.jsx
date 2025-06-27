import { getPageData } from '../../../../lib/getPageData'

export default async function PartnerPage({ params }) {
  const { locale, slug } = params
  
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">Partner: {slug}</h1>
      <p className="text-lg text-gray-600">Region: {locale?.toUpperCase()}</p>
    </div>
  )
}

export async function generateStaticParams() {
  return []
}