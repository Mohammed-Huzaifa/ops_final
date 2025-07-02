import Home from '../../components/Home/Home'
import { getContentfulClient } from '../../lib/contentful';


export default async function HomePage({ params }) {

  // Try to fetch data from Contentful
  const client = getContentfulClient();
  const res = await client.getEntries({ content_type: "homePage" });

  return (
    <Home />
  )
}

// export async function generateStaticParams() {
//   return [
//     { locale: 'us' },
//     { locale: 'ca' },
//   ]
// }
