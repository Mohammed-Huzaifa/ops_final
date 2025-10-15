import { getPageData } from '../../lib/getPageData'
import Careers from '../../components/Careers/Careers'
import { generateMetadataFromContentful } from '../../lib/metadata'

export const generateMetadata = async () => {
  return generateMetadataFromContentful(
    null,
    "Careers",
    "Join OpsGuru's team of cloud experts and help transform businesses through innovative technology solutions"
  );
};

export default function CareersPage() {
  return (
    <Careers />
  )
}

export async function generateStaticParams() {
  return []
}