import { createClient } from 'contentful'

// Check if Contentful credentials are provided
const hasContentfulConfig = process.env.CONTENTFUL_SPACE_ID && process.env.CONTENTFUL_ACCESS_TOKEN

// Create mock client for development without Contentful
const mockClient = {
  getEntries: async () => ({ items: [] }),
  getEntry: async () => null,
}

let client = mockClient
let previewClient = mockClient

// Only create real clients if credentials are provided
if (hasContentfulConfig) {
  try {
    client = createClient({
      space: process.env.CONTENTFUL_SPACE_ID,
      accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
    })

    if (process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN) {
      previewClient = createClient({
        space: process.env.CONTENTFUL_SPACE_ID,
        accessToken: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN,
        host: 'preview.contentful.com',
      })
    }
  } catch (error) {
    console.warn('Failed to initialize Contentful client:', error)
    client = mockClient
    previewClient = mockClient
  }
}

export function getClient(preview = false) {
  if (!hasContentfulConfig) {
    console.warn('Contentful credentials not configured. Using mock data.')
    return mockClient
  }
  return preview ? previewClient : client
}

export async function getHomePage(locale, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'homePage',
      'fields.locale': locale,
      limit: 1,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching homepage:', error)
    return null
  }
}

export async function getSolutionPage(slug, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'solutionPage',
      'fields.slug': slug,
      limit: 1,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching solution page:', error)
    return null
  }
}

export async function getIndustryPage(slug, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'industryPage',
      'fields.slug': slug,
      limit: 1,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching industry page:', error)
    return null
  }
}

export async function getPartnerPage(slug, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'partnerPage',
      'fields.slug': slug,
      limit: 1,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching partner page:', error)
    return null
  }
}

export async function getInsightPage(slug, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'insightPage',
      'fields.slug': slug,
      limit: 1,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching insight page:', error)
    return null
  }
}

export async function getBlogPost(slug, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'blogPost',
      'fields.slug': slug,
      limit: 1,
      include: 2,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}

export async function getBlogPosts(preview = false, categorySlug = null) {
  const client = getClient(preview)
  
  try {
    const query = {
      content_type: 'blogPost',
      order: '-fields.publishedDate',
      include: 2,
    }
    
    if (categorySlug) {
      const category = await getBlogCategory(categorySlug, preview)
      if (category) {
        query['fields.categories.sys.id'] = category.sys.id
      }
    }
    
    const entries = await client.getEntries(query)
    
    return entries.items
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
}

export async function getBlogCategory(slug, preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'blogCategory',
      'fields.slug': slug,
      limit: 1,
    })
    
    return entries.items[0] || null
  } catch (error) {
    console.error('Error fetching blog category:', error)
    return null
  }
}

export async function getBlogCategories(preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'blogCategory',
      order: 'fields.title',
    })
    
    return entries.items
  } catch (error) {
    console.error('Error fetching blog categories:', error)
    return []
  }
}

export async function getAllSolutionSlugs(preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'solutionPage',
      select: 'fields.slug',
    })
    
    return entries.items.map(item => item.fields.slug)
  } catch (error) {
    console.error('Error fetching solution slugs:', error)
    return []
  }
}

export async function getAllIndustrySlugs(preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'industryPage',
      select: 'fields.slug',
    })
    
    return entries.items.map(item => item.fields.slug)
  } catch (error) {
    console.error('Error fetching industry slugs:', error)
    return []
  }
}

export async function getAllPartnerSlugs(preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'partnerPage',
      select: 'fields.slug',
    })
    
    return entries.items.map(item => item.fields.slug)
  } catch (error) {
    console.error('Error fetching partner slugs:', error)
    return []
  }
}

export async function getAllInsightSlugs(preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'insightPage',
      select: 'fields.slug',
    })
    
    return entries.items.map(item => item.fields.slug)
  } catch (error) {
    console.error('Error fetching insight slugs:', error)
    return []
  }
}

export async function getAllBlogSlugs(preview = false) {
  const client = getClient(preview)
  
  try {
    const entries = await client.getEntries({
      content_type: 'blogPost',
      select: 'fields.slug',
    })
    
    return entries.items.map(item => item.fields.slug)
  } catch (error) {
    console.error('Error fetching blog slugs:', error)
    return []
  }
}