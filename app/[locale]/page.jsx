import Home from '../../components/Home/Home'
import { getContentfulClient } from '../../lib/contentful';


export default async function HomePage({ params }) {

  // Try to fetch data from Contentful
  const client = getContentfulClient();
  const homeRes = await client.getEntries({ content_type: "homePage", include: 3 });

  const headerRes = await client.getEntries({ content_type: "navigationMenu", include: 3 });

  const solutionsMenuRes = await client.getEntries({ 'metadata.tags.sys.id[in]': "solutionsNavMenu", include: 3 });
  const industriesMenuRes = await client.getEntries({ 'metadata.tags.sys.id[in]': "industriesNavMenu", include: 3 });
  const partnersMenuRes = await client.getEntries({ 'metadata.tags.sys.id[in]': "partnersNavMenu", include: 3 });

  const contactUsRes = await client.getEntries({ content_type: 'contactUs' })

  // console.log(homeRes.items[0].fields.trustedBrandsSection.fields.childItems)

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

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
