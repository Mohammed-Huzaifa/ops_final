import { createClient } from "contentful";

export function getContentfulClient() {
  return createClient({
    space: process.env.NEXT_PUBLIC_SPACE_ID,
    accessToken: process.env.NEXT_PUBLIC_CDA_TOKEN,
    environment: process.env.NEXT_PUBLIC_ENVIRONMENT,
  });
}

// Fetch HomePage02 entry with linked HeroSection
export async function getHomePage02(preview = false) {
  const client = getContentfulClient()
  const res = await client.getEntries({
    content_type: 'homePage02',  // your new content model ID
    'fields.slug': 'home',
    include: 2, // pulls linked HeroSection
    limit: 1,
  })
  return res.items?.[0] || null
}
