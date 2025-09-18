// app/layout.jsx
import Footer from "../components/Footer";
import LegalLine from "../components/LegalLine";
import SmoothScroll from "../components/SmoothScroll";
import { getContentfulClient } from "../lib/contentful";
import { ContentfulProvider } from "../lib/ContentfulContext";
import HeaderLight from "../components/Home02/HeaderLight";
import Header from "../components/Header";
import "../styles/globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import { Providers } from "./providers";

// export const metadata = {
//   title: "OpsGuru",
//   description:
//     "A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS",
// };

export async function generateMetadata() {
  return {
    title: "OpsGuru",
    description: "Powering the Future of AI through Cloud Innovation",

    openGraph: {
      title: "OpsGuru",
      description: "Powering the Future of AI through Cloud Innovation",
      url: "https://opsguru.com",
      siteName: "OpsGuru",
      // images: [
      //   {
      //     url: "https://salt-storage-bucket.s3.us-east-1.amazonaws.com/stella-OG.png", // Must be an absolute URL
      //     width: 800,
      //     height: 600,
      //   },
      //   {
      //     url: "https://salt-storage-bucket.s3.us-east-1.amazonaws.com/stella-OG.png", // Must be an absolute URL
      //     width: 1800,
      //     height: 1600,
      //     alt: "Stella Artois",
      //   },
      // ],
      locale: "en",
      type: "website",
    },
  };
}

export default async function RootLayout({ children }) {
  const client = getContentfulClient();
  const [footerData, headerData, legalData, contactData] = await Promise.all([
    client.getEntries({ content_type: "footer", include: 3 }),
    // include:3 ensures we get navigationMenu -> menu (Menu Item) -> links (Link) -> icon (Asset)
    client.getEntries({ content_type: "navigationMenu", include: 3 }),
    client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe"),
    client.getEntry("6vNlhaoQOS6EgvmlV0KnS1"),
  ]);

  const headerEntry = headerData?.items?.[0] || null;

  console.log("CONTACT DATA", contactData);

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KF4MTC7L" />
      <body>
        <SmoothScroll>
          <ContentfulProvider>
            <Providers>
              <Header data={headerEntry} contactData={contactData} />
              {/* <HeaderLight data={headerEntry} /> */}
              {/* Prevent content from sitting under the fixed header */}
              <main className="">{children}</main>
              <Footer data={footerData.items[0].fields} />
              <LegalLine data={legalData.fields} />
            </Providers>
          </ContentfulProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
