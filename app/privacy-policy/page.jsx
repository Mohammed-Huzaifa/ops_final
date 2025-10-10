import PrivacyPolicy from '../../components/PrivacyPolicy/PrivacyPolicy';
import { getPrivacyPolicyPage } from '../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../lib/metadata';

// Enable ISR - revalidate every 24 hours (rarely changes)
export const revalidate = 86400;

export const generateMetadata = async () => {
  const page = await getPrivacyPolicyPage();

  return generateMetadataFromContentful(
    page?.fields,
    "Privacy Policy",
    "OpsGuru's privacy policy and data protection practices"
  );
};

export default async function PrivacyPolicyPage() {
  const page = await getPrivacyPolicyPage();

  if (!page) return <h1>Privacy Policy not found</h1>;

  return <PrivacyPolicy currentData={page.fields} />;
}

export async function generateStaticParams() {
  return []
}