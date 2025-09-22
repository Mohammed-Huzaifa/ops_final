import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy';
import { getContentfulClient } from '../../lib/contentful';
import { getPageData } from '../../lib/getPageData'

export default async function PrivacyPolicyPage({ params }) {
  const { locale, slug } = await params;

  const client = getContentfulClient();

  const query = {
    content_type: 'privacyPolicy',
    limit: 1
  };

  const ppRes = await client.getEntries(query);

  return (
    <PrivacyPolicy currentData={ppRes.items[0].fields} />
  )
}

export async function generateStaticParams() {
  return []
}