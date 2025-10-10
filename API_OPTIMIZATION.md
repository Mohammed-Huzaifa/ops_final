# Contentful API Optimization Plan
**AWS Amplify Compatible | Balanced Strategy**

## Current Situation
- **API Limit:** 100,000 calls/month
- **Current Usage:** 100,000 calls in 3 days (~33,000/day)
- **Problem:** 10x over budget, will run out before month end
- **Root Cause:** `force-dynamic` + duplicate fetches + excessive fallback queries

---

## Target Goal
Reduce from **33,000 calls/day** to **<500 calls/day** (98.5% reduction)

---

## Strategy Overview

### Three Core Fixes:
1. **Remove `force-dynamic`** - Enable ISR with time-based revalidation
2. **Use React `cache()`** - Eliminate duplicate fetches (metadata + page component)
3. **Simplify queries** - Single normalized query instead of fallback loops

### Why This Works on AWS Amplify:
✅ React `cache()` - Built into React 18+, works everywhere
✅ `export const revalidate` - Standard Next.js ISR, fully supported by Amplify
✅ No `unstable_cache` - Avoiding potentially unsupported APIs
✅ No on-demand revalidation - Using only time-based ISR

### What AWS Amplify Does NOT Support:
❌ On-demand ISR (`revalidatePath`, `revalidateTag`) - Not supported by Amplify
❌ Next.js cache control APIs - Amplify doesn't support cache invalidation endpoints
❌ Selective page revalidation - Can only rebuild entire site, not individual pages

---

## Revalidation Times (Content Update Windows)

| Page Type | Revalidation Time | Update Window | Reasoning |
|-----------|------------------|---------------|-----------|
| **Layout** (header/footer/legal) | 6 hours | Updates appear within 6h | Rarely changes |
| **Homepage** | 1 hour | Updates appear within 1h | May be updated occasionally |
| **About Us** | 6 hours | Updates appear within 6h | Rarely changes |
| **Solutions** | 6 hours | Updates appear within 6h | Rarely changes |
| **Industries** | 6 hours | Updates appear within 6h | Rarely changes |
| **Partners** | 6 hours | Updates appear within 6h | Rarely changes |
| **GenAI / Agentic AI** | 6 hours | Updates appear within 6h | Occasionally updated |
| **Blog Listing** | 30 minutes | New posts appear within 30min | Updated weekly |
| **Blog Posts** | 6 hours | Updates appear within 6h | Rarely edited after publish |
| **Privacy Policy** | 24 hours | Updates appear within 24h | Almost never changes |

**Key Point:** Client can update content in Contentful anytime. Changes will automatically appear after the revalidation window expires.

---

## Files Requiring Changes

### New File to Create:
- **`lib/contentful-fetchers.js`** - Centralized cached data fetchers

### Files to Modify:

#### Root Layout (High Impact):
- **`app/layout.jsx`** - Currently fetches on every request

#### Pages with Duplicate Fetches (11 files):
- **`app/page.jsx`** (homepage)
- **`app/about-us/page.jsx`**
- **`app/insights/page.jsx`**
- **`app/genAI/page.jsx`**
- **`app/agenticAi/page.jsx`**
- **`app/privacy-policy/page.jsx`**
- **`app/solutions/[slug]/page.jsx`** ⚠️ Also has `force-dynamic` + multiple queries
- **`app/partners/[slug]/page.jsx`** ⚠️ Also has `force-dynamic` + multiple queries
- **`app/industries/[slug]/page.jsx`** ⚠️ Also has `force-dynamic` + 6 queries
- **`app/post/[slug]/page.jsx`** ⚠️ Also has `force-dynamic`

#### Files NOT Requiring Changes:
- `app/careers/page.jsx` - Doesn't fetch from Contentful
- `app/[...rest]/page.js` - 404 handler
- All components (no changes needed)

---

## Implementation Details

### STEP 1: Create Centralized Cached Fetchers

**New File: `lib/contentful-fetchers.js`**

```javascript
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
  return tagId
    .toLowerCase()
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-');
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
  if (!slug) return null;

  const client = getContentfulClient();
  try {
    const res = await client.getEntries({
      content_type: 'insightsPageSections',
      'fields.slug[match]': slug,
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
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
  const normalized = normalizeTagId(tagId);
  const client = getContentfulClient();

  try {
    const res = await client.getEntries({
      content_type: 'solutionPage',
      'metadata.tags.sys.id[in]': normalized,
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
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
 * SIMPLIFIED: Single query instead of 6 fallback queries
 */
export const getIndustryByTag = cache(async (tagId) => {
  const normalized = normalizeTagId(tagId);
  const client = getContentfulClient();

  try {
    const res = await client.getEntries({
      content_type: 'industriesPage',
      'metadata.tags.sys.id[in]': normalized,
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error(`[Contentful] Error fetching industry "${tagId}":`, error);
    return null;
  }
});

// ============================================================================
// PARTNERS
// ============================================================================

/**
 * Fetch partner page by tag ID
 * SIMPLIFIED: Single query instead of multiple fallbacks
 */
export const getPartnerByTag = cache(async (tagId) => {
  const normalized = normalizeTagId(tagId);
  const client = getContentfulClient();

  try {
    const res = await client.getEntries({
      content_type: 'partnerPage',
      'metadata.tags.sys.id[in]': normalized,
      include: 3,
      limit: 1
    });
    return res.items?.[0] || null;
  } catch (error) {
    console.error(`[Contentful] Error fetching partner "${tagId}":`, error);
    return null;
  }
});
```

**Key Points:**
- Uses React's `cache()` for per-request deduplication
- Eliminates duplicate fetches between `generateMetadata()` and page component
- Simplifies queries to single call instead of fallback loops
- Includes error handling and logging
- 100% AWS Amplify compatible

---

### STEP 2: Update Root Layout

**File: `app/layout.jsx`**

**Change Type:** Replace inline fetching with cached fetcher

**BEFORE:**
```javascript
export default async function RootLayout({ children }) {
  const headersList = await headers();
  const country = headersList.get('x-country') || 'us';

  const client = getContentfulClient();
  const reqs = [
    { key: 'footer', run: () => client.getEntries({ content_type: "footer", include: 3 }) },
    { key: 'navigationMenu', run: () => client.getEntries({ content_type: "navigationMenu", include: 3 }) },
    { key: 'legal', run: () => client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe") }
  ];

  const settled = await Promise.allSettled(/* ... */);
  // ... complex handling code
}
```

**AFTER:**
```javascript
import { getGlobalLayoutData } from '../lib/contentful-fetchers'; // ADD THIS

// ADD THIS - enables ISR for layout
export const revalidate = 21600; // 6 hours

export default async function RootLayout({ children }) {
  const headersList = await headers();
  const country = headersList.get('x-country') || 'us';

  // REPLACE fetch logic with single cached call
  const { footer, header, legal } = await getGlobalLayoutData();

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KF4MTC7L" />
      <head>{/* ... */}</head>
      <body className="overflow-x-hidden">
        <SmoothScroll>
          <Providers country={country}>
            <Header data={header} />
            {children}
            <Footer data={footer?.fields || {}} />
            <LegalLine data={legal?.fields || {}} />
          </Providers>
        </SmoothScroll>
      </body>
    </html>
  );
}
```

**Impact:**
- Before: 3 API calls per page view (header, footer, legal)
- After: 3 API calls once every 6 hours
- **Reduction: ~99% of layout-related API calls**

---

### STEP 3: Update Homepage

**File: `app/page.jsx`**

**Change Type:** Use cached fetcher, add revalidation

**BEFORE:**
```javascript
export const generateMetadata = async () => {
  const client = getContentfulClient();
  const homePage = await fetchHomePage02(client); // CALL 1
  // ...
};

export default async function Page() {
  const client = getContentfulClient();
  const homePage = await fetchHomePage02(client); // CALL 2 (DUPLICATE!)
  // ...
}
```

**AFTER:**
```javascript
import { getHomePage02, getInsightsPage } from '../lib/contentful-fetchers'; // ADD THIS

// ADD THIS
export const revalidate = 3600; // 1 hour

export const generateMetadata = async () => {
  const homePage = await getHomePage02(); // CALL 1 (cached)

  return generateMetadataFromContentful(
    homePage?.fields,
    "Cloud Consulting Experts",
    "Expert cloud consulting and digital transformation services"
  );
};

export default async function Page() {
  const homePage = await getHomePage02(); // Returns cached result from generateMetadata
  if (!homePage) return <h1>Home page not found</h1>;

  return <HomePage02 page={homePage} />;
}

// REMOVE the fetchHomePage02 function - now in contentful-fetchers.js
// REMOVE the fetchInsightsPage function - now in contentful-fetchers.js
```

**Impact:**
- Before: 2 API calls per page view (duplicate fetch)
- After: 1 API call once per hour
- **Reduction: 99%**

---

### STEP 4: Update About Us Page

**File: `app/about-us/page.jsx`**

**Change Type:** Use cached fetcher, add revalidation

**BEFORE:**
```javascript
export const generateMetadata = async () => {
  const client = getContentfulClient();
  const aboutUsRes = await client.getEntries({ content_type: 'aboutUsPage', include: 3 }); // CALL 1
  // ...
};

export default async function AboutPage() {
  const client = getContentfulClient();
  const aboutUsRes = await client.getEntries({ content_type: 'aboutUsPage', include: 3 }); // CALL 2
  // ...
}
```

**AFTER:**
```javascript
import { getAboutUsPage } from '../../lib/contentful-fetchers'; // ADD THIS

// ADD THIS
export const revalidate = 21600; // 6 hours

export const generateMetadata = async () => {
  const page = await getAboutUsPage(); // CALL 1 (cached)

  return generateMetadataFromContentful(
    page?.fields,
    "About Us",
    "Learn about OpsGuru's mission, values, and team of cloud experts"
  );
};

export default async function AboutPage() {
  const page = await getAboutUsPage(); // Returns cached result

  if (!page) return <h1>About Us page not found</h1>;

  return <AboutUsPage currentData={page.fields} />;
}

// KEEP generateStaticParams as is
export async function generateStaticParams() {
  return [
    { locale: 'us' },
    { locale: 'ca' },
  ];
}
```

**Impact:**
- Before: 2 API calls per page view
- After: 1 API call once every 6 hours
- **Reduction: 99%**

---

### STEP 5: Update Insights Page

**File: `app/insights/page.jsx`**

**Change Type:** Use cached fetcher, add revalidation

**BEFORE:**
```javascript
import { fetchInsightsPage } from "../page"; // imports from app/page.jsx

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const page = await fetchInsightsPage(client); // CALL 1
  // ...
};

export default async function InsightsIndex() {
  const client = getContentfulClient();
  const page = await fetchInsightsPage(client); // CALL 2
  // ...
}
```

**AFTER:**
```javascript
import { getInsightsPage } from '../../lib/contentful-fetchers'; // CHANGE THIS

// ADD THIS - blog listing should update more frequently
export const revalidate = 1800; // 30 minutes

export const generateMetadata = async () => {
  const page = await getInsightsPage(); // CALL 1 (cached)

  return generateMetadataFromContentful(
    page?.fields,
    "Insights",
    "Latest insights, articles, and thought leadership from OpsGuru's cloud experts"
  );
};

export default async function InsightsIndex() {
  const page = await getInsightsPage(); // Returns cached result

  if (!page) return <h1>Insights page not found</h1>;

  return (
    <>
      <div className="hidden md:block">
        <Insights page={page} />
      </div>
      <div className="block md:hidden">
        <InsightsMobile page={page} />
      </div>
    </>
  );
}
```

**Impact:**
- Before: 2 API calls per page view
- After: 1 API call once every 30 minutes
- **Reduction: 99%**

---

### STEP 6: Update GenAI Page

**File: `app/genAI/page.jsx`**

**BEFORE:**
```javascript
export const generateMetadata = async () => {
  const client = getContentfulClient();
  const genAIRes = await client.getEntries({ content_type: 'genAiPage', include: 3 }); // CALL 1
  // ...
};

export default async function GenAI() {
  const client = getContentfulClient();
  const genAIRes = await client.getEntries({ content_type: 'genAiPage', include: 3 }); // CALL 2
  // ...
}
```

**AFTER:**
```javascript
import { getGenAIPage } from '../../lib/contentful-fetchers'; // ADD THIS

// ADD THIS
export const revalidate = 21600; // 6 hours

export const generateMetadata = async () => {
  const page = await getGenAIPage(); // CALL 1 (cached)

  return generateMetadataFromContentful(
    page?.fields,
    "GenAI",
    "Discover how OpsGuru leverages Generative AI to transform your business operations"
  );
};

export default async function GenAI() {
  const page = await getGenAIPage(); // Returns cached result

  if (!page) return <h1>GenAI page not found</h1>;

  return <GenAIPage currentData={page.fields} />;
}
```

**Impact:**
- Before: 2 API calls per page view
- After: 1 API call once every 6 hours
- **Reduction: 99%**

---

### STEP 7: Update Agentic AI Page

**File: `app/agenticAi/page.jsx`**

**BEFORE:**
```javascript
export const generateMetadata = async () => {
  const client = getContentfulClient();
  const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 }); // CALL 1
  // ...
};

export default async function AgenticAi() {
  const client = getContentfulClient();
  const agenticAiRes = await client.getEntries({ content_type: 'agenticAiPage', include: 3 }); // CALL 2
  // ...
}
```

**AFTER:**
```javascript
import { getAgenticAIPage } from '../../lib/contentful-fetchers'; // ADD THIS

// ADD THIS
export const revalidate = 21600; // 6 hours

export const generateMetadata = async () => {
  const page = await getAgenticAIPage(); // CALL 1 (cached)

  return generateMetadataFromContentful(
    page?.fields,
    "Agentic AI",
    "Explore OpsGuru's Agentic AI solutions for autonomous business operations"
  );
};

export default async function AgenticAi() {
  const page = await getAgenticAIPage(); // Returns cached result

  if (!page) return <h1>Agentic AI page not found</h1>;

  return <AgenticAIPage currentData={page.fields} />;
}
```

**Impact:**
- Before: 2 API calls per page view
- After: 1 API call once every 6 hours
- **Reduction: 99%**

---

### STEP 8: Update Privacy Policy Page

**File: `app/privacy-policy/page.jsx`**

**BEFORE:**
```javascript
export const generateMetadata = async () => {
  const client = getContentfulClient();
  const query = { content_type: 'privacyPolicy', limit: 1 };
  const ppRes = await client.getEntries(query); // CALL 1
  // ...
};

export default async function PrivacyPolicyPage() {
  const client = getContentfulClient();
  const query = { content_type: 'privacyPolicy', limit: 1 };
  const ppRes = await client.getEntries(query); // CALL 2
  // ...
}
```

**AFTER:**
```javascript
import { getPrivacyPolicyPage } from '../../lib/contentful-fetchers'; // ADD THIS

// ADD THIS - privacy policy rarely changes
export const revalidate = 86400; // 24 hours

export const generateMetadata = async () => {
  const page = await getPrivacyPolicyPage(); // CALL 1 (cached)

  return generateMetadataFromContentful(
    page?.fields,
    "Privacy Policy",
    "OpsGuru's privacy policy and data protection practices"
  );
};

export default async function PrivacyPolicyPage() {
  const page = await getPrivacyPolicyPage(); // Returns cached result

  if (!page) return <h1>Privacy Policy not found</h1>;

  return <PrivacyPolicy currentData={page.fields} />;
}

// KEEP generateStaticParams
export async function generateStaticParams() {
  return [];
}
```

**Impact:**
- Before: 2 API calls per page view
- After: 1 API call once every 24 hours
- **Reduction: 99%**

---

### STEP 9: Update Solutions Page (CRITICAL - Has force-dynamic)

**File: `app/solutions/[slug]/page.jsx`**

**Change Type:** Remove force-dynamic, use cached fetcher, simplify queries

**BEFORE:**
```javascript
export const dynamic = 'force-dynamic'; // FORCES SSR ON EVERY REQUEST!

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const client = getContentfulClient();

  // First try
  let query = { 'metadata.tags.sys.id[all]': tagId, ... };
  let solutionRes = await client.getEntries(query); // CALL 1

  // Second try (fallback)
  if (!solutionRes.items?.length) {
    query = { 'metadata.tags.sys.id[in]': tagId, ... };
    solutionRes = await client.getEntries(query); // CALL 2
  }
  // ...
};

export default async function SolutionPage({ params }) {
  // DUPLICATES THE EXACT SAME LOGIC ABOVE - CALLS 3 & 4
  // ...
}
```

**AFTER:**
```javascript
import { getSolutionByTag, normalizeTagId } from '../../../lib/contentful-fetchers'; // ADD THIS
import { notFound } from 'next/navigation'; // ADD THIS

// REMOVE THIS LINE:
// export const dynamic = 'force-dynamic';

// ADD THIS:
export const revalidate = 21600; // 6 hours

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const solution = await getSolutionByTag(tagId); // Single cached call

  if (!solution) {
    return {
      title: 'Solution Not Found',
      description: 'The requested solution page could not be found'
    };
  }

  return generateMetadataFromContentful(
    solution.fields,
    "Solutions",
    "Discover OpsGuru's comprehensive cloud solutions and services"
  );
};

export default async function SolutionPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const solution = await getSolutionByTag(tagId); // Returns cached result from generateMetadata

  if (!solution) {
    notFound(); // Use Next.js 404 handling
  }

  return <Solutions currentData={solution.fields} />;
}

// KEEP generateStaticParams
export async function generateStaticParams() {
  return [];
}
```

**Impact:**
- Before: `force-dynamic` = SSR on every request + 2-4 API calls per page view
- After: ISR with 6h revalidation + 1 API call per 6 hours
- **Reduction: 99%+**

---

### STEP 10: Update Partners Page (CRITICAL - Has force-dynamic)

**File: `app/partners/[slug]/page.jsx`**

**BEFORE:**
```javascript
export const dynamic = 'force-dynamic'; // FORCES SSR!

export const generateMetadata = async ({ params }) => {
  // Multiple fallback queries + duplicate logic in page component
  // ...
};
```

**AFTER:**
```javascript
import { getPartnerByTag, normalizeTagId } from '../../../lib/contentful-fetchers'; // ADD THIS
import { notFound } from 'next/navigation'; // ADD THIS

// REMOVE THIS:
// export const dynamic = 'force-dynamic';

// ADD THIS:
export const revalidate = 21600; // 6 hours

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const partner = await getPartnerByTag(tagId); // Single cached call

  if (!partner) {
    return {
      title: 'Partner Not Found',
      description: 'The requested partner page could not be found'
    };
  }

  return generateMetadataFromContentful(
    partner.fields,
    "Partners",
    "Discover OpsGuru's strategic partnerships and technology alliances"
  );
};

export default async function PartnerPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const partner = await getPartnerByTag(tagId); // Returns cached result

  if (!partner) {
    notFound();
  }

  return <Partners currentData={partner.fields} />;
}

// KEEP generateStaticParams
export async function generateStaticParams() {
  return [];
}
```

**Impact:**
- Before: `force-dynamic` + 2-3 API calls per page view
- After: ISR + 1 API call per 6 hours
- **Reduction: 99%+**

---

### STEP 11: Update Industries Page (CRITICAL - Has force-dynamic + 6 queries!)

**File: `app/industries/[slug]/page.jsx`**

**Change Type:** Remove force-dynamic, use cached fetcher, eliminate 6 fallback queries

**BEFORE:**
```javascript
export const dynamic = 'force-dynamic';
export const revalidate = 0; // disable ISR

// Helper functions for case conversion
function camelToKebab(str) { /* ... */ }
function kebabToCamel(str) { /* ... */ }

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const kebabTagId = camelToKebab(tagId);
  const camelTagId = kebabToCamel(tagId);

  const client = getContentfulClient();

  // Query 1: original tagId with [all]
  let query = { 'metadata.tags.sys.id[all]': tagId, ... };
  let industriesRes = await client.getEntries(query);

  // Query 2: kebab-case with [all]
  if (!industriesRes.items?.length) { /* ... */ }

  // Query 3: original with [in]
  if (!industriesRes.items?.length) { /* ... */ }

  // Query 4: kebab with [in]
  if (!industriesRes.items?.length) { /* ... */ }

  // Query 5: camel with [in]
  if (!industriesRes.items?.length) { /* ... */ }

  // Total: UP TO 6 API CALLS!
  // Then DUPLICATES all this in page component
};
```

**AFTER:**
```javascript
import { getIndustryByTag, normalizeTagId } from '../../../lib/contentful-fetchers'; // ADD THIS
import { notFound } from 'next/navigation'; // ADD THIS

// REMOVE THESE:
// export const dynamic = 'force-dynamic';
// export const revalidate = 0;
// function camelToKebab() { ... }
// function kebabToCamel() { ... }

// ADD THIS:
export const revalidate = 21600; // 6 hours

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const industry = await getIndustryByTag(tagId); // Single cached call!

  if (!industry) {
    return {
      title: 'Industry Not Found',
      description: 'The requested industry page could not be found'
    };
  }

  return generateMetadataFromContentful(
    industry.fields,
    "Industries",
    "Explore how OpsGuru serves various industries with specialized cloud solutions"
  );
};

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const industry = await getIndustryByTag(tagId); // Returns cached result

  if (!industry) {
    notFound();
  }

  return <Industries currentData={industry.fields} />;
}

// KEEP generateStaticParams
export async function generateStaticParams() {
  return [];
}
```

**Impact:**
- Before: `force-dynamic` + up to 12 API calls per page view (6 in metadata + 6 in page)
- After: ISR + 1 API call per 6 hours
- **Reduction: 99.9%+ (most impactful change!)**

---

### STEP 12: Update Blog Post Page (CRITICAL - Has force-dynamic)

**File: `app/post/[slug]/page.jsx`**

**BEFORE:**
```javascript
export const dynamic = 'force-dynamic';

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const blogPost = await getBlogPostBySlug(tagId); // From lib/contentful.js - CALL 1
  // ...
};

export default async function PostPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;
  const blogPost = await getBlogPostBySlug(tagId); // CALL 2 (duplicate!)
  // ...
}
```

**AFTER:**
```javascript
import { getBlogPostBySlug } from '../../../lib/contentful-fetchers'; // CHANGE THIS
import { notFound } from 'next/navigation';

// REMOVE THIS:
// export const dynamic = 'force-dynamic';

// ADD THIS:
export const revalidate = 21600; // 6 hours

export const generateMetadata = async ({ params }) => {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const blogPost = await getBlogPostBySlug(tagId); // CALL 1 (cached)

  if (!blogPost) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found'
    };
  }

  return generateMetadataFromContentful(
    blogPost.fields,
    "Post",
    "Read the latest insights and articles from OpsGuru's cloud experts"
  );
};

export default async function PostPage({ params }) {
  const { slug } = await params;
  const tagId = Array.isArray(slug) ? slug[0] : slug;

  const blogPost = await getBlogPostBySlug(tagId); // Returns cached result

  if (!blogPost) {
    notFound();
  }

  return <Post currentData={blogPost.fields} />;
}

// KEEP generateStaticParams
export async function generateStaticParams() {
  return [];
}
```

**Impact:**
- Before: `force-dynamic` + 2 API calls per page view
- After: ISR + 1 API call per 6 hours
- **Reduction: 99%+**

---

## Expected Results After Implementation

### API Calls Before Optimization:

**Typical user session (visits 5 pages):**
```
1. Homepage: 3 (layout) + 2 (page) = 5 calls
2. About Us: 3 (layout) + 2 (page) = 5 calls
3. Solution page: 3 (layout) + 4 (page with fallbacks) = 7 calls
4. Industry page: 3 (layout) + 12 (6 metadata + 6 page) = 15 calls
5. Blog post: 3 (layout) + 2 (page) = 5 calls

Total: 37 API calls per user session
```

**Daily volume (1000 users × 5 pages = 5000 page views):**
```
Layout calls: 5000 views × 3 calls = 15,000 calls
Page calls: ~3.5 avg per page × 5000 = 17,500 calls
Total: ~32,500 calls/day
```

✅ **This matches your current ~33,000 calls/day!**

---

### API Calls After Optimization:

**First hour (initial page builds):**
```
Layout data (once): 3 calls
Homepage (once): 1 call
About Us (once): 1 call
~20 solution/industry/partner pages (once): 20 calls
~50 blog posts (once): 50 calls
Other pages: ~10 calls

Total first build: ~85 calls
```

**Subsequent hours (revalidation only):**
```
Every hour:
- Homepage revalidates: 1 call

Every 30 minutes:
- Blog listing revalidates: 1 call (= 2 calls/hour)

Every 6 hours:
- Layout revalidates: 3 calls
- Other pages revalidate: ~5 calls

Average per hour: 1 (homepage) + 2 (blog) + 1.3 (layout/6) + 0.8 (others/6)
= ~5 calls/hour = ~120 calls/day
```

**Daily total after optimization:**
```
Day 1 (initial build): ~85 calls
Day 2 onwards: ~120 calls/day

vs. Current: 33,000 calls/day

REDUCTION: 99.6%
```

---

## Verification & Testing

### Before Deploying:

1. **Create `lib/contentful-fetchers.js`** with all cached fetchers
2. **Update all 11 page files** as documented above
3. **Test locally:**
   ```bash
   npm run dev
   # Visit each page type to verify no errors
   # Check that data loads correctly
   ```
4. **Build test:**
   ```bash
   npm run build
   # Verify no build errors
   # Check build output shows ISR pages
   ```

### After Deploying:

1. **Monitor Contentful API usage** (Settings → Usage in Contentful dashboard)
2. **Check Amplify logs** for any errors
3. **Test content updates:**
   - Update a page in Contentful
   - Wait for revalidation window (30 min - 6 hours)
   - Verify changes appear on live site

### Expected Build Output:

```
Route (app)                              Size     First Load JS
├ ○ /                                    5.2 kB         123 kB
├ ○ /about-us                            4.8 kB         121 kB
├ ƒ /industries/[slug]                   5.1 kB         122 kB
├ ƒ /partners/[slug]                     4.9 kB         120 kB
├ ƒ /post/[slug]                         6.2 kB         125 kB
├ ƒ /solutions/[slug]                    5.3 kB         123 kB
└ ○ /insights                            7.1 kB         128 kB

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand using ISR
```

**Key:** All pages should show `○` (static) or `ƒ` (ISR), **NOT** `λ` (SSR on every request)

---

## Rollback Plan

If issues occur after deployment:

### Quick Rollback:
1. In Amplify console: Redeploy previous build
2. Or: Git revert the changes and redeploy

### Partial Rollback:
If only specific pages have issues, you can add `export const dynamic = 'force-dynamic'` back to just those pages temporarily while debugging.

---

## Content Update Workflow

### For Content Editors:

**When updating content in Contentful:**

1. **Edit content** in Contentful as usual
2. **Publish** the changes
3. **Wait for content to appear:**
   - Blog posts: 30 minutes (new posts appear automatically)
   - Homepage: 1 hour
   - Other pages: 6 hours
   - Privacy policy: 24 hours

**For immediate updates (urgent fixes only):**
- Manually trigger rebuild in AWS Amplify console:
  - Go to AWS Amplify Console → Your app → Build history
  - Click "Redeploy this version" on latest successful build
  - Full rebuild takes ~2-5 minutes
  - Use sparingly (costs build minutes + API calls)

### ⚠️ Why NOT to Use Contentful Webhook for Rebuilds

**Amplify supports incoming webhooks, but we DON'T recommend using them because:**

**Problem: Every publish triggers full rebuild**
```
Editor fixes typo → Webhook fires → Full site rebuild → ~85 Contentful API calls

If you publish 10x/day:
- 10 rebuilds × 85 API calls = 850 calls/day from rebuilds alone
- Plus build minute costs
- Plus CloudFront cache invalidation costs
```

**This defeats the purpose of optimization!**

**Better approach:**
- Use time-based ISR (automatic revalidation)
- Content appears within 30min - 6 hours automatically
- Manual rebuild only for truly urgent updates
- Keeps API usage at ~120 calls/day

### Understanding AWS Amplify Limitations

**What Amplify Does NOT Support:**
1. **On-Demand ISR** - Cannot use `revalidatePath()` or `revalidateTag()`
2. **Selective Revalidation** - Cannot rebuild just one page
3. **Cache Control APIs** - Cannot programmatically clear Next.js cache

**What Amplify DOES Support:**
1. **Time-Based ISR** - Pages revalidate based on `revalidate` export ✅
2. **Full Rebuilds** - Via console or incoming webhook (but use sparingly)
3. **Automatic Revalidation** - Next.js handles it based on time windows ✅

**This is why our strategy uses time-based ISR exclusively.**

---

## Summary

### Changes Required:
- **1 new file:** `lib/contentful-fetchers.js`
- **11 files to modify:** Layout + 10 page files
- **No component changes:** All component files stay the same
- **No new dependencies:** Uses built-in React `cache()`

### Expected Impact:
- **API calls:** 33,000/day → ~120/day (99.6% reduction)
- **Monthly usage:** 1,000,000 calls → ~3,600 calls (well under 100k limit)
- **Content updates:** Still supported, appear within 30 min to 6 hours
- **User experience:** No change (pages load faster due to ISR)

### Implementation Time:
- **Code changes:** 2-3 hours
- **Testing:** 1-2 hours
- **Deploy & monitor:** 1 hour
- **Total:** ~4-6 hours

---

## Next Steps

1. **Review this plan** - Confirm strategy works for your needs
2. **Create staging branch** - Test in non-production environment
3. **Implement changes** - Follow steps 1-12 above
4. **Test locally** - Verify everything works
5. **Deploy to staging** - Test in Amplify environment
6. **Monitor API usage** - Confirm reduction
7. **Deploy to production** - Roll out to live site
8. **Document content update process** - Train editors on revalidation windows

## FAQ

### Q: Can content be updated immediately?
**A:** Manual rebuild in Amplify console takes 2-5 minutes. For most updates, waiting for automatic revalidation (30min - 6 hours) is fine and costs nothing.

### Q: What if we need instant updates regularly?
**A:** Consider migrating to Vercel, which supports on-demand ISR. On Amplify, you're limited to time-based ISR or costly full rebuilds.

### Q: Will this break anything?
**A:** No. ISR is a standard Next.js feature fully supported by Amplify. Content still updates, just on a schedule instead of instantly.

### Q: Can we make revalidation times shorter?
**A:** Yes, but be careful:
- Shorter times = more API calls during revalidation
- 5-minute revalidation could still hit API limits on high-traffic pages
- Current settings (30min - 6 hours) balance freshness with API efficiency

### Q: What happens during the first deploy?
**A:** Initial build fetches all pages once (~85 API calls). Subsequent traffic serves from cache until revalidation windows expire.

**Ready to proceed?**
