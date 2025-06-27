import { getPageData } from '../../../../lib/getPageData'
import dynamic from 'next/dynamic'

const layoutComponents = {
  'layout-1': dynamic(() => import('../../../../layouts/SolutionLayout1')),
  'layout-2': dynamic(() => import('../../../../layouts/SolutionLayout2')),
  'layout-3': dynamic(() => import('../../../../layouts/SolutionLayout3')),
  'layout-4': dynamic(() => import('../../../../layouts/SolutionLayout4')),
}

export default async function SolutionPage({ params }) {
  const { locale, slug } = params
  
  const LayoutComponent = layoutComponents['layout-1']
  
  return (
    <LayoutComponent locale={locale} slug={slug} />
  )
}

export async function generateStaticParams() {
  return []
}