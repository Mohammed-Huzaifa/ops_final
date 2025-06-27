import {
  getHomePage,
  getSolutionPage,
  getIndustryPage,
  getPartnerPage,
  getInsightPage,
  getBlogPost,
  getBlogPosts,
  getBlogCategories,
} from './contentful'

export async function getPageData(params, preview = false) {
  const { locale, slug, pageType } = params
  
  switch (pageType) {
    case 'home':
      return await getHomePage(locale, preview)
      
    case 'solution':
      return await getSolutionPage(slug, preview)
      
    case 'industry':
      return await getIndustryPage(slug, preview)
      
    case 'partner':
      return await getPartnerPage(slug, preview)
      
    case 'insight':
      return await getInsightPage(slug, preview)
      
    case 'blog':
      if (slug) {
        return await getBlogPost(slug, preview)
      } else {
        const posts = await getBlogPosts(preview)
        const categories = await getBlogCategories(preview)
        return { posts, categories }
      }
      
    default:
      return null
  }
}

export function extractSEOData(page) {
  if (!page || !page.fields) return null
  
  const seo = page.fields.seo?.fields || {}
  const defaultTitle = page.fields.title || 'OpsGuru'
  const defaultDescription = page.fields.metaDescription || ''
  
  return {
    title: seo.metaTitle || defaultTitle,
    description: seo.metaDescription || defaultDescription,
    openGraph: {
      title: seo.metaTitle || defaultTitle,
      description: seo.metaDescription || defaultDescription,
      images: seo.ogImage ? [
        {
          url: `https:${seo.ogImage.fields.file.url}`,
          width: seo.ogImage.fields.file.details.image.width,
          height: seo.ogImage.fields.file.details.image.height,
        }
      ] : [],
    },
  }
}

export function formatDate(dateString) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function getReadingTime(text) {
  if (!text) return '1 min read'
  
  const wordsPerMinute = 200
  const words = text.split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  
  return `${minutes} min read`
}

export function truncateText(text, maxLength = 150) {
  if (!text || text.length <= maxLength) return text
  
  return text.substring(0, maxLength).trim() + '...'
}