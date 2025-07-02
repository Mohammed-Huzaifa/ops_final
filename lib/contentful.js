import { createClient } from "contentful";

export function getContentfulClient() {
  return createClient({
    space: process.env.NEXT_PUBLIC_SPACE_ID,
    accessToken: process.env.NEXT_PUBLIC_CDA_TOKEN,
    environment: process.env.NEXT_PUBLIC_ENVIRONMENT,
  });
}
