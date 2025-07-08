import Home from '../../components/Home/Home'
import { getContentfulClient } from '../../lib/contentful';


export default async function HomePage({ params }) {

  // Try to fetch data from Contentful
  const client = getContentfulClient();
  const res = await client.getEntries({ content_type: "homePage" });

  const headerRes = await client.getEntries({ content_type: "navigationMenu", include: 3 });

  const solutionsMenuRes = await client.getEntries({ 'metadata.tags.sys.id[in]': "solutionsNavMenu", include: 3 });
  const industriesMenuRes = await client.getEntries({ 'metadata.tags.sys.id[in]': "industriesNavMenu", include: 3 });

  const contactUsRes = await client.getEntries({ content_type: 'contactUs' })

  console.log(industriesMenuRes.items[0].fields.banner.fields.file.url)

  return (
    <Home
      headerData={headerRes.items[0].fields}
      contactData={contactUsRes.items[0].fields}
      solutionsMenuData={solutionsMenuRes.items[0].fields}
      industriesMenuData={industriesMenuRes.items[0].fields}
    />
  )
}

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
