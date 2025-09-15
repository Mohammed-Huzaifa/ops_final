// app/[locale]/page.jsx
import HomePage02 from "../../components/Home02/page";
import { getContentfulClient } from "../../lib/contentful";

export default async function Page() {
  const client = getContentfulClient();

  // Fetch the homePage02 entry with slug = "home"
  const homeRes = await client.getEntries({
    content_type: "homePage02",
    "fields.slug": "home",
    include: 3,
    limit: 1,
  });

  const page = homeRes.items[0];
  if (!page) return <h1>Home page not found</h1>;

  return (
    <Home
      currentData={homeRes.items[0].fields}
      headerData={headerRes.items[0].fields}
      contactData={contactUsRes.items[0].fields}
      solutionsMenuData={solutionsMenuRes.items[0].fields}
      industriesMenuData={industriesMenuRes.items[0].fields}
      partnersMenuData={partnersMenuRes.items[0].fields}
    />
  )
}
