/**
 * Contentful Data Fetchers with React Cache
 *
 * Using React's cache() for request-level deduplication.
 * This eliminates duplicate fetches in generateMetadata() and page component.
 *
 * AWS Amplify Compatible: ✅ Uses only React cache(), no unstable APIs
 */

import { cache } from 'react';
import { getContentfulClient } from './contentful';

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Normalize tag IDs to lowercase kebab-case for consistent querying
 * Fixes the multiple query fallback issue
 */
export function normalizeTagId(tagId) {
  if (!tagId) return '';
  
  // Handle different input formats
  let normalized = String(tagId).toLowerCase();
  
  // If it's already kebab-case (contains hyphens), return as-is
  if (normalized.includes('-')) {
    return normalized;
  }
  
  // Convert camelCase to kebab-case
  normalized = normalized.replace(/([a-z0-9])([A-Z])/g, '$1-$2');
  
  // Replace spaces with hyphens
  normalized = normalized.replace(/\s+/g, '-');
  
  // Remove any special characters except hyphens
  normalized = normalized.replace(/[^a-z0-9-]/g, '');
  
  return normalized;
}

// ============================================================================
// GLOBAL LAYOUT DATA
// ============================================================================

/**
 * Fetch global layout data (header, footer, legal)
 * Called in root layout - will be cached during the render
 */
export const getGlobalLayoutData = cache(async () => {
  const client = getContentfulClient();

  try {
    const [footerRes, headerRes, legalData] = await Promise.allSettled([
      client.getEntries({ content_type: 'footer', include: 3 }),
      client.getEntries({ content_type: 'navigationMenu', include: 3 }),
      client.getEntry('3ltHVrZlQbb3Z4c1z0KIwe')
    ]);

    return {
      footer: footerRes.status === 'fulfilled' ? footerRes.value.items?.[0] : null,
      header: headerRes.status === 'fulfilled' ? headerRes.value.items?.[0] : null,
      legal: legalData.status === 'fulfilled' ? legalData.value : null
    };
  } catch (error) {
    console.error('[Contentful] Error fetching layout data:', error);
    return { footer: null, header: null, legal: null };
  }
});

// ============================================================================
// HOMEPAGE
// ============================================================================

export const getHomePage02 = cache(async () => {
  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'homePage02',
      include: 3,
      limit: 1,
      order: '-sys.updatedAt'
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error('[Contentful] Error fetching homepage:', error);
    return null;
  }
});

// ============================================================================
// ABOUT US
// ============================================================================

export const getAboutUsPage = cache(async () => {
  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'aboutUsPage',
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error('[Contentful] Error fetching about us:', error);
    return null;
  }
});

// ============================================================================
// GENAI
// ============================================================================

export const getGenAIPage = cache(async () => {
  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'genAiPage',
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error('[Contentful] Error fetching GenAI page:', error);
    return null;
  }
});

// ============================================================================
// AGENTIC AI
// ============================================================================

export const getAgenticAIPage = cache(async () => {
  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'agenticAiPage',
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error('[Contentful] Error fetching Agentic AI page:', error);
    return null;
  }
});

// ============================================================================
// PRIVACY POLICY
// ============================================================================

export const getPrivacyPolicyPage = cache(async () => {
  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'privacyPolicy',
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error('[Contentful] Error fetching privacy policy:', error);
    return null;
  }
});

// ============================================================================
// INSIGHTS / BLOG
// ============================================================================

/**
 * Fetch insights page with all posts
 * This is called in both app/page.jsx (fetchInsightsPage) and app/insights/page.jsx
 */
export const getInsightsPage = cache(async () => {
  const client = getContentfulClient();
  try {
    // Fetch page configuration
    const pageRes = await client.getEntries({
      content_type: 'insightsPage',
      include: 3,
      limit: 1
    });

    const insightsPage = pageRes?.items?.[0];
    if (!insightsPage) return null;

    // Fetch all posts (excluding privacy-policy)
    const postsRes = await client.getEntries({
      content_type: 'insightsPageSections',
      'fields.slug[ne]': 'privacy-policy',
      include: 3,
      order: '-sys.createdAt'
    });

    return {
      ...insightsPage,
      fields: {
        ...insightsPage.fields,
        posts: postsRes.items || []
      }
    };
  } catch (error) {
    console.error('[Contentful] Error fetching insights page:', error);
    return null;
  }
});

/**
 * Fetch individual blog post by slug
 */
export const getBlogPostBySlug = cache(async (slug) => {
  if (!slug || typeof slug !== 'string') {
    console.warn('[Contentful] getBlogPostBySlug: Invalid slug provided:', slug);
    return null;
  }

  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'insightsPageSections',
      'fields.slug[match]': slug,
      include: 3,
      limit: 1
    });
    
    if (!res || !res.items) {
      console.warn(`[Contentful] getBlogPostBySlug: Invalid response for "${slug}"`);
      return null;
    }
    
    const blogPost = res.items[0];
    if (!blogPost) return null;
    
    // Process the blog post data to include videos array
    const processedData = {
      ...blogPost,
      fields: {
        ...blogPost.fields,
        // Map videos field to youTubeVideos for RichTextRenderer compatibility
        youTubeVideos: blogPost.fields?.videos || [],
        // Keep legacy youTubeVideoUrl for backward compatibility
        youTubeVideoUrl: blogPost.fields?.youTubeVideoUrl || blogPost.fields?.videoUrl
      }
    };
    
    return processedData;
  } catch (error) {
    console.error(`[Contentful] Error fetching blog post "${slug}":`, error);
    return null;
  }
});

// ============================================================================
// SOLUTIONS
// ============================================================================

/**
 * Fetch solution page by tag ID
 * SIMPLIFIED: Single query with normalized tag instead of multiple fallbacks
 */
export const getSolutionByTag = cache(async (tagId) => {
  if (!tagId || typeof tagId !== 'string') {
    console.warn('[Contentful] getSolutionByTag: Invalid tagId provided:', tagId);
    return null;
  }

  const normalized = normalizeTagId(tagId);
  
  if (!normalized) {
    console.warn('[Contentful] getSolutionByTag: Normalized tagId is empty for:', tagId);
    return null;
  }

  const client = getContentfulClient();

  try {
    const res = await client.getEntries({
      content_type: 'solutionPage',
      'metadata.tags.sys.id[in]': normalized,
      include: 3,
      limit: 1
    });
    
    if (!res || !res.items) {
      console.warn(`[Contentful] getSolutionByTag: Invalid response for "${tagId}"`);
      return null;
    }
    
    return res.items[0] || null;
  } catch (error) {
    console.error(`[Contentful] Error fetching solution "${tagId}":`, error);
    return null;
  }
});

// ============================================================================
// INDUSTRIES
// ============================================================================

/**
 * Fetch industry page by tag ID
 * PRODUCTION-SAFE: Enhanced queries only for specific problematic slugs
 */
export const getIndustryByTag = cache(async (tagId) => {
  if (!tagId || typeof tagId !== 'string') {
    console.warn('[Contentful] getIndustryByTag: Invalid tagId provided:', tagId);
    return null;
  }

  const normalized = normalizeTagId(tagId);
  
  if (!normalized) {
    console.warn('[Contentful] getIndustryByTag: Normalized tagId is empty for:', tagId);
    return null;
  }

  const client = getContentfulClient();

  try {
    // First try the simple, fast query (for most cases)
    const simpleQuery = {
      content_type: 'industriesPage',
      'metadata.tags.sys.id[in]': normalized,
      include: 3,
      limit: 1
    };

    const simpleRes = await client.getEntries(simpleQuery);
    
    if (simpleRes && simpleRes.items && simpleRes.items.length > 0) {
      return simpleRes.items[0];
    }

    // Only use enhanced queries for known problematic slugs
    const problematicSlugs = ['technology-saas-isv'];
    
    if (problematicSlugs.includes(tagId)) {
      return await getIndustryByTagEnhanced(tagId, normalized, client);
    }

    // For other slugs, try one more simple approach
    const fallbackQuery = {
      content_type: 'industriesPage',
      'metadata.tags.sys.id[all]': normalized,
      include: 3,
      limit: 1
    };

    const fallbackRes = await client.getEntries(fallbackQuery);
    
    if (fallbackRes && fallbackRes.items && fallbackRes.items.length > 0) {
      return fallbackRes.items[0];
    }

    return null;
    
  } catch (error) {
    console.error(`[Contentful] Error fetching industry "${tagId}":`, error);
    return null;
  }
});

/**
 * Enhanced query function for problematic slugs only
 */
async function getIndustryByTagEnhanced(tagId, normalized, client) {
  try {
    // Get all industries to search through
    const allIndustries = await client.getEntries({
      content_type: 'industriesPage',
      include: 0,
      limit: 100
    });
    
    if (!allIndustries || !allIndustries.items) {
      return null;
    }
    
    // Look for exact tag matches first
    const exactMatches = allIndustries.items.filter(item => {
      const itemTags = item.metadata?.tags?.map(tag => tag.sys.id) || [];
      return itemTags.includes(tagId) || itemTags.includes(normalized);
    });
    
    if (exactMatches.length > 0) {
      return exactMatches[0];
    }
    
    // Look for slug field matches
    const slugMatches = allIndustries.items.filter(item => {
      const slug = item.fields?.slug || item.fields?.pageSlug;
      return slug === tagId || slug === normalized;
    });
    
    if (slugMatches.length > 0) {
      return slugMatches[0];
    }
    
    // For technology-saas-isv specifically, try partial matching
    if (tagId === 'technology-saas-isv') {
      const partialMatches = allIndustries.items.filter(item => {
        const itemTags = item.metadata?.tags?.map(tag => tag.sys.id) || [];
        return itemTags.some(tag => {
          const tagLower = tag.toLowerCase();
          
          // Must contain all three parts: technology, saas, isv
          return tagLower.includes('technology') && 
                 tagLower.includes('saas') && 
                 tagLower.includes('isv');
        });
      });
      
      if (partialMatches.length > 0) {
        return partialMatches[0];
      }
    }
    
    return null;
    
  } catch (error) {
    console.error(`[Contentful] Enhanced query error for "${tagId}":`, error);
    return null;
  }
}

// ============================================================================
// PARTNERS
// ============================================================================

/**
 * Fetch partner page by tag ID
 * SIMPLIFIED: Single query instead of multiple fallbacks
 */
export const getPartnerByTag = cache(async (tagId) => {
  if (!tagId || typeof tagId !== 'string') {
    console.warn('[Contentful] getPartnerByTag: Invalid tagId provided:', tagId);
    return null;
  }

  const normalized = normalizeTagId(tagId);
  
  if (!normalized) {
    console.warn('[Contentful] getPartnerByTag: Normalized tagId is empty for:', tagId);
    return null;
  }

  const client = getContentfulClient();

  try {
    const res = await client.getEntries({
      content_type: 'partnerPage',
      'metadata.tags.sys.id[in]': normalized,
      include: 3,
      limit: 1
    });
    
    if (!res || !res.items) {
      console.warn(`[Contentful] getPartnerByTag: Invalid response for "${tagId}"`);
      return null;
    }
    
    return res.items[0] || null;
  } catch (error) {
    console.error(`[Contentful] Error fetching partner "${tagId}":`, error);
    return null;
  }
});

/**
 * Validate that an industry page is the correct one for the given tagId
 */
function validateIndustryPage(industryPage, tagId) {
  if (!industryPage) return false;
  
  // Check if the page has the exact tag we're looking for
  const pageTags = industryPage.metadata?.tags?.map(tag => tag.sys.id) || [];
  const hasExactTag = pageTags.includes(tagId);
  
  // Check slug fields
  const pageSlug = industryPage.fields?.slug || industryPage.fields?.pageSlug;
  const hasMatchingSlug = pageSlug === tagId;
  
  // If we have exact tag or matching slug, that's good enough
  if (hasExactTag || hasMatchingSlug) {
    return true;
  }
  
  // For technology-saas-isv, also check for partial tag matches
  if (tagId === 'technology-saas-isv') {
    const hasPartialTag = pageTags.some(tag => {
      const tagLower = tag.toLowerCase();
      return tagLower.includes('technology') && 
             tagLower.includes('saas') && 
             tagLower.includes('isv');
    });
    
    if (hasPartialTag) {
      return true;
    }
    
    // Check page content as last resort
    const heroTitle = industryPage.fields?.hero?.fields?.heading || 
                     industryPage.fields?.heroSection?.fields?.heading || '';
    const titleLower = heroTitle.toLowerCase();
    
    const isRelevantContent = titleLower.includes('technology') || 
                             titleLower.includes('saas') || 
                             titleLower.includes('isv') ||
                             titleLower.includes('software');
    
    if (isRelevantContent) {
      return true;
    }
  }
  
  return false;
}
