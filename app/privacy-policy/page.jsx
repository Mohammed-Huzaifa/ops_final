import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy';
import { getContentfulClient } from '../../lib/contentful';
import { generateMetadataFromContentful } from '../../lib/metadata';

export const generateMetadata = async () => {
  const client = getContentfulClient();
  const query = {
    content_type: 'privacyPolicy',
    limit: 1
  };
  const ppRes = await client.getEntries(query);
  const privacyData = ppRes.items[0]?.fields;
  
  return generateMetadataFromContentful(
    privacyData,
    "Privacy Policy",
    "OpsGuru's privacy policy and data protection practices"
  );
};

export default async function PrivacyPolicyPage() {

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