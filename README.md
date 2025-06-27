# Next.js 15 + Contentful CMS Project

A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS featuring dynamic routing, GeoIP-based region detection, and flexible content management.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **CMS**: Contentful
- **Internationalization**: Built-in i18n routing
- **Deployment**: Vercel (recommended)

## Features

- 🌍 **Multi-region support** with automatic GeoIP detection
- 📱 **Responsive design** with Tailwind CSS
- 🎨 **Dynamic layouts** for solution pages
- 📝 **Rich content management** via Contentful
- 🔍 **SEO optimized** with dynamic meta tags
- 📊 **Blog system** with categories and filtering
- 🚀 **Performance optimized** with Next.js 15 features

## Project Structure

```
/app
  /[locale]                      # i18n route (e.g., /us, /ca)
    /page.jsx                    # Dynamic homepage (based on locale)
    /solutions
      /[slug]                    # Dynamic solution pages
        /page.jsx
    /industries
      /[slug]
        /page.jsx
    /partners
      /[slug]
        /page.jsx
    /insights
      /[slug]
        /page.jsx
    /blog
      /page.jsx                 # Blog list with filters
      /[slug]
        /page.jsx               # Blog detail page
    /contact
      /page.jsx
/layouts
  /SolutionLayout1.jsx
  /SolutionLayout2.jsx
  /SolutionLayout3.jsx
  /SolutionLayout4.jsx
/components
  /Header.jsx
  /Footer.jsx
  /RegionSwitcher.jsx
  /BlogFilter.jsx
  /ContactForm.jsx
  /RichTextRenderer.jsx
  ...
/lib
  contentful.js                 # Contentful client and fetchers
  getPageData.js
/styles
  globals.css
  tailwind.config.js
/middleware.ts                 # For GeoIP routing
```

## Environment Setup

Create a `.env.local` file in the root directory:

```env
# Contentful
CONTENTFUL_SPACE_ID=your_space_id
CONTENTFUL_ACCESS_TOKEN=your_access_token
CONTENTFUL_PREVIEW_ACCESS_TOKEN=your_preview_token

# Optional: GeoIP service
GEOIP_API_KEY=your_geoip_key
```

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd <project-name>

# Install dependencies
npm install

# Run development server
npm run dev
```

## Contentful Content Models

### Core Content Types

#### 1. HomePage

```json
{
  "locale": "us | ca",
  "hero": "reference",
  "sections": ["references"],
  "seo": "reference"
}
```

#### 2. SolutionPage

```json
{
  "title": "string",
  "slug": "string",
  "layoutType": "layout-1 | layout-2 | layout-3 | layout-4",
  "sections": ["references"],
  "seo": "reference"
}
```

#### 3. IndustryPage

```json
{
  "title": "string",
  "slug": "string",
  "body": "richText",
  "seo": "reference"
}
```

#### 4. PartnerPage

```json
{
  "name": "string",
  "slug": "string",
  "logo": "asset",
  "description": "richText",
  "seo": "reference"
}
```

#### 5. InsightPage

```json
{
  "title": "string",
  "slug": "string",
  "body": "richText",
  "publishedDate": "date",
  "seo": "reference"
}
```

#### 6. BlogPost

```json
{
  "title": "string",
  "slug": "string",
  "categories": ["reference (blogCategory)"],
  "tags": ["references (tag)"],
  "body": "richText",
  "author": "reference",
  "publishedDate": "date",
  "featuredImage": "asset",
  "seo": "reference"
}
```

#### 7. BlogCategory

```json
{
  "title": "string",
  "slug": "string"
}
```

#### 8. SEO Metadata

```json
{
  "metaTitle": "string",
  "metaDescription": "string",
  "ogImage": "asset"
}
```

## Key Implementation Notes

### Routing & Internationalization

- Routes are structured as `/[locale]/[page]` where locale is `us` or `ca`
- Middleware handles GeoIP detection and automatic locale routing
- All content is localized through Contentful's built-in localization

### Dynamic Layouts

Solution pages support 4 different layout types:

- `layout-1`: Standard layout
- `layout-2`: Feature-focused layout
- `layout-3`: Comparison layout
- `layout-4`: Case study layout

### Content Fetching

- Contentful client configured in `lib/contentful.js`
- Page data fetching utilities in `lib/getPageData.js`
- Rich text rendering handled by `RichTextRenderer` component

### SEO Implementation

- Dynamic meta tags generated from Contentful SEO fields
- Open Graph images served from Contentful assets
- Structured data for blog posts and pages

## Development Guidelines

### Component Structure

```jsx
// Example component structure
export default function ComponentName({ data, locale }) {
  return <div className="component-wrapper">{/* Component content */}</div>;
}
```

### Data Fetching Pattern

```jsx
// Page data fetching
export async function generateStaticParams() {
  // Generate static params for dynamic routes
}

export async function generateMetadata({ params }) {
  // Generate dynamic metadata
}

export default async function Page({ params }) {
  const data = await getPageData(params);
  return <PageComponent data={data} />;
}
```

### Styling Guidelines

- Use Tailwind utility classes
- Follow mobile-first responsive design
- Consistent spacing with Tailwind's spacing scale
- Custom components in `components/` directory

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables

Ensure all environment variables are configured in your deployment platform:

- `CONTENTFUL_SPACE_ID`
- `CONTENTFUL_ACCESS_TOKEN`
- `CONTENTFUL_PREVIEW_ACCESS_TOKEN`

## Performance Optimization

- **Image Optimization**: Use Next.js `Image` component for all images
- **Static Generation**: Most pages are statically generated at build time
- **Incremental Static Regeneration**: Content updates trigger page regeneration
- **Code Splitting**: Automatic code splitting with Next.js App Router

## Content Management Workflow

1. **Content Creation**: Create/edit content in Contentful
2. **Preview**: Use Contentful's preview mode for draft content
3. **Publishing**: Publish content triggers ISR rebuild
4. **Deployment**: Changes are reflected automatically

## Troubleshooting

### Common Issues

**Contentful Connection Issues**

- Verify environment variables are set correctly
- Check Contentful space ID and access tokens
- Ensure content models match the schema

**Routing Issues**

- Verify middleware configuration
- Check locale parameter handling
- Ensure dynamic routes are properly configured

**Build Errors**

- Check for missing dependencies
- Verify Contentful content structure
- Review TypeScript/JavaScript syntax

## Contributing

1. Create a feature branch from `main`
2. Make your changes following the project structure
3. Test locally with `npm run dev`
4. Submit a pull request with clear description

## Support

For technical issues or questions about the implementation, please refer to:

- [Next.js Documentation](https://nextjs.org/docs)
- [Contentful Documentation](https://www.contentful.com/developers/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

Built with ❤️ using Next.js 15, Tailwind CSS, and Contentful CMS
