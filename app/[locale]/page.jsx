import Home from '../../components/Home/Home'
import { getContentfulClient } from '../../lib/contentful';


export default async function HomePage({ params }) {

  // Try to fetch data from Contentful
  const client = getContentfulClient();
  const res = await client.getEntries({ content_type: "homePage" });

  const headerRes = await client.getEntries({ content_type: "navigationMenu", include: 3 });

  // console.log(headerRes.items[0].fields.menu[2].fields.links)

  console.log('SOLUTIONS', res.items[0].fields.solutionsSection.fields.childItems)

  return (
    <Home data={res.items[0].fields} headerData={headerRes.items[0].fields} />
  )
}

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
