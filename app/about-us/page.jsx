import AboutUsPage from '../../components/AboutUs/AboutUsPage';
import { getAboutUsPage } from '../../lib/contentful-fetchers';
import { generateMetadataFromContentful } from '../../lib/metadata';

// Enable ISR - revalidate every 6 hours
export const revalidate = 21600;

export const generateMetadata = async () => {
  const page = await getAboutUsPage();

  return generateMetadataFromContentful(
    page?.fields,
    "About Us",
    "Learn about OpsGuru's mission, values, and team of cloud experts"
  );
};

export default async function AboutPage() {
  const page = await getAboutUsPage();

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">About Us page not found</h1>
          <p className="text-gray-600">We're working on getting this page ready. Please check back soon.</p>
        </div>
      </div>
    );
  }

  // Ensure we have fields and provide fallbacks for critical data
  const safeData = {
    heroSection: {
      fields: {
        heading: page.fields?.heroSection?.fields?.heading || "About OpsGuru",
        ctaText: page.fields?.heroSection?.fields?.ctaText || "",
        url: page.fields?.heroSection?.fields?.url || "",
        description: page.fields?.heroSection?.fields?.description || "Learn about our mission and values",
        button: page.fields?.heroSection?.fields?.button || "Learn More",
        subheading: page.fields?.heroSection?.fields?.subheading || "Our Story",
        subdescription: page.fields?.heroSection?.fields?.subdescription || "Discover what makes us different",
        media: page.fields?.heroSection?.fields?.media || null
      }
    },
    ourValuesSection: {
      fields: {
        heading: page.fields?.ourValuesSection?.fields?.heading || "Our Values",
        childItems: page.fields?.ourValuesSection?.fields?.childItems || []
      }
    },
    whatDifferentSection: {
      fields: {
        heading: page.fields?.whatDifferentSection?.fields?.heading || "What Makes Us Different",
        childItems: page.fields?.whatDifferentSection?.fields?.childItems || []
      }
    },
    ourTeamSection: {
      fields: {
        heading: page.fields?.ourTeamSection?.fields?.heading || "Our Team",
        childItems: page.fields?.ourTeamSection?.fields?.childItems || []
      }
    }
  };

  return <AboutUsPage currentData={safeData} />;
}

export async function generateStaticParams() {
  return [
    { locale: 'us' },
    { locale: 'ca' },
  ]
}
