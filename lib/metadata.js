// lib/metadata.js
import { documentToPlainTextString } from '@contentful/rich-text-plain-text-renderer';

/**
 * Extract title and description from Contentful data for metadata
 * @param {Object} data - Contentful data (either item.fields or just fields)
 * @param {string} fallbackTitle - Fallback title if no title found
 * @param {string} fallbackDescription - Fallback description if no description found
 * @returns {Object} - { title, description }
 */
export function extractMetadata(data, fallbackTitle = 'OpsGuru', fallbackDescription = '') {
  if (!data) {
    return {
      title: fallbackTitle,
      description: fallbackDescription
    };
  }

  // Handle both item.fields and direct fields
  const fields = data.fields || data;

  // Extract title - try multiple common field names and nested structures
  let title = fields.title || 
              fields.heading || 
              fields.postTitle || 
              fields.pageTitle || 
              fields.name || 
              null;

  // Try nested structures (common patterns in this codebase)
  if (!title) {
    // Try heroSection.fields.heading
    title = fields.heroSection?.fields?.heading ||
           fields.hero?.fields?.heading ||
           fields.hero?.fields?.headingLine1 ||
           // Try other common nested patterns
           fields.heroSection?.fields?.title ||
           fields.hero?.fields?.title ||
           null;
  }

  // Extract description/subheading - try multiple common field names and nested structures
  let description = fields.description || 
                   fields.subheading || 
                   fields.metaDescription || 
                   fields.excerpt || 
                   fields.summary || 
                   null;

  // Try nested structures for description
  if (!description) {
    description = fields.heroSection?.fields?.description ||
                 fields.hero?.fields?.description ||
                 fields.heroSection?.fields?.subheading ||
                 fields.hero?.fields?.subheading ||
                 null;
  }

  // Handle rich text fields by converting to plain text
  if (description && typeof description === 'object' && description.nodeType === 'document') {
    try {
      description = documentToPlainTextString(description);
    } catch (error) {
      console.warn('Error converting rich text to plain text:', error);
      description = null;
    }
  }

  // Handle title if it's rich text
  if (title && typeof title === 'object' && title.nodeType === 'document') {
    try {
      title = documentToPlainTextString(title);
    } catch (error) {
      console.warn('Error converting title rich text to plain text:', error);
      title = null;
    }
  }

  // Clean up the text (remove extra whitespace, HTML tags if any)
  if (title) {
    title = title.replace(/\s+/g, ' ').trim();
    // Remove HTML tags if any
    title = title.replace(/<[^>]*>/g, '');
    // Add "- OpsGuru" suffix if not already present
    if (!title.toLowerCase().includes('opsguru')) {
      title = `${title} - OpsGuru`;
    }
  }
  if (description) {
    description = description.replace(/\s+/g, ' ').trim();
    // Remove HTML tags if any
    description = description.replace(/<[^>]*>/g, '');
    // Limit description length for SEO
    if (description.length > 160) {
      description = description.substring(0, 157) + '...';
    }
  }

  return {
    title: title || fallbackTitle,
    description: description || fallbackDescription
  };
}

/**
 * Generate Next.js metadata object from Contentful data
 * @param {Object} data - Contentful data
 * @param {string} fallbackTitle - Fallback title
 * @param {string} fallbackDescription - Fallback description
 * @returns {Object} - Next.js metadata object
 */
export function generateMetadataFromContentful(data, fallbackTitle = 'OpsGuru', fallbackDescription = '') {
  const { title, description } = extractMetadata(data, fallbackTitle, fallbackDescription);
  
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      // Don't override the image - let it use the default from layout
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      // Don't override the image - let it use the default from layout
    },
  };
}
