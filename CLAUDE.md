# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development
npm run dev          # Start development server (localhost:3000)

# Build & Deployment
npm run build        # Production build
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## Architecture Overview

This is a **Next.js 15 App Router** website using **Contentful CMS** for content management. The site is deployed on Vercel and features GeoIP-based country detection for US/CA markets.

### Key Technical Decisions

1. **No Traditional Routing**: Pages are fetched by **Contentful tag IDs** (not slugs). Dynamic routes like `/solutions/[slug]` use the slug as a tag ID to query `metadata.tags.sys.id[all]` or `metadata.tags.sys.id[in]`.

2. **Country Detection**: Middleware (`middleware.js`) detects visitor country from Vercel's `request.geo.country`, maps it to US or CA (defaults to CA), and sets `x-country` header. The root layout reads this header and passes it to `CountryProvider`.

3. **Resilient Contentful Client**: `lib/contentful.js` exports `getContentfulClient()` with automatic retry logic. If a query returns 422 error for missing slug fields, it strips slug-related parameters and retries once. This prevents crashes when Contentful schema changes.

4. **Server Components by Default**: Most pages are async server components that fetch Contentful data at build/request time. Client components (`'use client'`) are used only for interactivity (forms, animations, context providers).

## Contentful Integration

### Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_SPACE_ID` - Contentful space ID
- `NEXT_PUBLIC_CDA_TOKEN` - Contentful delivery API token
- `NEXT_PUBLIC_ENVIRONMENT` - Contentful environment (defaults to "dev")
- `HUBSPOT_PORTAL_ID` - HubSpot portal for form submissions
- `HUBSPOT_FORM_GUID` - HubSpot form GUID
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` - Google reCAPTCHA v2 site key
- `RECAPTCHA_SECRET_KEY` - Google reCAPTCHA v2 secret key

### Content Model Patterns

Key content types:
- `homePage02` - Homepage content (no slug filtering, fetched by `-sys.updatedAt`)
- `solutionPage` - Solution pages queried by tag ID
- `insightsPage` - Insights landing page
- `insightsPageSections` - Individual blog posts (uses `fields.slug[match]`)
- `navigationMenu` - Header navigation
- `footer` - Footer content
- `legal` - Legal disclaimer

### Fetching Data

**Always use the resilient client:**
```javascript
import { getContentfulClient } from '@/lib/contentful'

const client = getContentfulClient()
const res = await client.getEntries({
  content_type: 'contentTypeName',
  include: 3,
  // Use tag-based queries for solutions/partners/industries
  'metadata.tags.sys.id[all]': tagId
})
```

**Important**: The `getHomePage02()` function fetches the most recently updated entry of `homePage02` content type without any slug filtering to avoid field mismatch errors.

## Dynamic Routes & Metadata

### Tag-Based Routing

Solutions, partners, and industries use tag IDs instead of slugs:

```javascript
// app/solutions/[slug]/page.jsx
export default async function Page({ params }) {
  const { slug } = await params
  const tagId = Array.isArray(slug) ? slug[0] : slug

  // Query by tag ID, not slug
  const res = await client.getEntries({
    content_type: 'solutionPage',
    'metadata.tags.sys.id[all]': tagId,
    include: 3
  })
}
```

### Metadata Generation

Use `generateMetadataFromContentful()` helper from `lib/metadata.js`:

```javascript
import { generateMetadataFromContentful } from '@/lib/metadata'

export const generateMetadata = async ({ params }) => {
  const data = await fetchPageData(params)
  return generateMetadataFromContentful(
    data?.fields,
    'Fallback Title',
    'Fallback description'
  )
}
```

This utility:
- Extracts title/description from common field patterns (hero sections, nested fields)
- Converts rich text to plain text
- Handles both direct fields and `item.fields` structures
- Adds "- OpsGuru" suffix to titles
- Limits descriptions to 160 characters for SEO

## Component Structure

### Layout Hierarchy

```
RootLayout (app/layout.jsx)
├─ Fetches global Contentful data (header, footer, legal)
├─ Sets up CountryProvider with server-detected country
├─ SmoothScroll wrapper (Lenis smooth scrolling)
└─ Header → Page Content → Footer → LegalLine
```

### Client-Side State

- **CountryProvider** (`contexts/CountryContext.js`): Manages country state (US/CA), checks URL `?country=` parameter for overrides
- **ContactModal**: Global contact form modal with reCAPTCHA validation, HubSpot integration
- **Suspense boundaries**: Used in `Providers` to prevent hydration issues

### Rich Text Rendering

`RichTextRenderer.jsx` handles Contentful rich text with custom styling:
- Supports embedded assets (images)
- YouTube video embedding via `[#insert-video]` marker
- Contact links (`/contact`) trigger modal instead of navigation
- Custom typography matching design system (TestSöhne font)

## Styling & Design System

### Tailwind Configuration

- Custom colors defined in `tailwind.config.js`
- Mobile-first responsive design
- Custom font: **TestSöhne** (loaded from `public/assets/fonts/`)
- Utility classes for gradients, animations, and layout

### Animation Libraries

- **Framer Motion** - Component animations
- **GSAP** - Advanced scroll animations
- **Lenis** (`@studio-freight/lenis`) - Smooth scrolling

## Special Features

### Contact Flow

1. `/contact` redirects to `/?openContact=true` (middleware)
2. URL parameter opens `ContactModal`
3. Form submits to `/api/contact` route
4. API validates reCAPTCHA and submits to HubSpot
5. Success shows confirmation with optional Contentful media

### Redirects (next.config.js)

- `/careers` → External BambooHR careers page (permanent)
- `/blog/*` → `/insights/*` (permanent)

### GeoIP Detection

Middleware adds `x-country` header based on Vercel's geo data. Only US and CA are supported; all other countries default to CA.

## Common Pitfalls

1. **Slug vs Tag ID**: Don't query by `fields.slug` for solutions/partners/industries. Use `metadata.tags.sys.id[all]` with the tag ID from the URL parameter.

2. **Contentful 422 Errors**: If you get "No field with id 'slug' found", the resilient client should auto-retry. If it persists, check that the content type schema matches your query.

3. **HomePage Data**: Use `getHomePage02()` or query without slug filtering. The homepage content type doesn't use slugs.

4. **Country Context**: Server-detected country is passed to client via `CountryProvider`. Don't try to detect country client-side on initial load.

5. **Rich Text Fields**: Always convert rich text to plain text for metadata using `documentToPlainTextString` from `@contentful/rich-text-plain-text-renderer`.

6. **Dynamic Rendering**: Pages with dynamic Contentful queries use `export const dynamic = 'force-dynamic'` to ensure fresh data.

## File Organization

```
/app
  /[...rest]/page.js          # Catch-all 404 handler
  /page.jsx                   # Homepage (fetches homePage02)
  /about-us/page.jsx          # Static pages
  /insights/page.jsx          # Blog listing
  /post/[slug]/page.jsx       # Blog post detail (uses slug)
  /solutions/[slug]/page.jsx  # Solution pages (uses tag ID)
  /industries/[slug]/page.jsx # Industry pages (uses tag ID)
  /partners/[slug]/page.jsx   # Partner pages (uses tag ID)
  /layout.jsx                 # Root layout with global fetches
  /providers.js               # Client-side providers wrapper

/components
  /Home02/                    # Homepage components
  /Solutions/                 # Solution page layouts
  /Industries/                # Industry page layouts
  /Partners/                  # Partner page layouts
  /PostPage/                  # Blog post components
  /Insights/                  # Blog listing components
  /Shared/                    # Reusable components (cards, rails, etc.)
  /RichTextRenderer.jsx       # Contentful rich text renderer
  /ContactModal.jsx           # Global contact form

/layouts
  /SolutionLayout1-4.jsx      # Layout variants for solution pages

/lib
  /contentful.js              # Contentful client with retry logic
  /metadata.js                # Metadata extraction utilities
  /getPageData.js             # Page data fetching utilities

/contexts
  /CountryContext.js          # Country state management
  /ContactModalContext.js     # Contact modal state

/styles
  /globals.css                # Global styles and Tailwind imports
```

## Testing & Debugging

### Contentful Debugging

The root layout logs timing for all Contentful fetches. Check server logs for:
```
[CF] ✓ footer fetched (123ms)
[CF] ✗ navigationMenu failed (456ms) { error details }
```

### Local Development

1. Copy `.env.local.example` to `.env.local`
2. Fill in Contentful credentials
3. Run `npm install` then `npm run dev`
4. Set `DISABLE_RECAPTCHA=true` for local testing without reCAPTCHA

### Build Warnings

If you see warnings about missing fields during build, check that:
- Content exists in Contentful for the queried content type
- Tag IDs in URLs match actual Contentful tag IDs
- Include depth is sufficient (usually `include: 3`)

## Deployment

Deployed on **Vercel** with automatic deployments from `main` branch.

### Environment Variables on Vercel

Ensure all `.env.local` variables are set in Vercel project settings. The site requires:
- Contentful credentials
- HubSpot credentials
- reCAPTCHA keys
- Any API keys for external services

### Caching & ISR

- Most pages use Next.js static generation
- `dynamic = 'force-dynamic'` on pages requiring fresh Contentful data
- Contentful updates may take up to build time to reflect (trigger redeployment or use Preview API for drafts)
