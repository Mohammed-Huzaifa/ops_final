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
import { headers } from "next/headers";

export async function generateMetadata() {
  const title = "OpsGuru";
  const description = "Powering the Future of AI through Cloud Innovation";
  const ogDescription = "Powering the Future of AI through Cloud Innovation";

  const url = `https://opsguru.com/`;

  return {
    title,
    description,
    // Add favicon and other icons
    icons: {
      icon: "/home-section-1-image.png",
      shortcut: "/home-section-1-image.png",
      apple: "/home-section-1-image.png",
    },
    // Enhanced Twitter metadata
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: "https://salt-storage-bucket.s3.us-east-1.amazonaws.com/og-og.png",
          alt: "Powering the Future of AI through Cloud Innovation",
        },
      ],
    },
    // Enhanced OpenGraph metadata
    openGraph: {
      title,
      description: ogDescription,
      url,
      siteName: "OpsGuru",
      images: [
        {
          url: "https://salt-storage-bucket.s3.us-east-1.amazonaws.com/og-og.png",
          width: 1200,
          height: 630,
          alt: "Powering the Future of AI through Cloud Innovation",
        },
        {
          url: "https://salt-storage-bucket.s3.us-east-1.amazonaws.com/og-og.png",
          width: 1800,
          height: 945,
          alt: "Powering the Future of AI through Cloud Innovation",
        },
      ],
      type: "website",
    },
    // Additional metadata improvements
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function RootLayout({ children }) {
  // Get country from middleware headers
  const headersList = await headers();
  const country = headersList.get('x-country') || 'us';

  const client = getContentfulClient();
  const [footerData, headerData, legalData, contactData] = await Promise.all([
    client.getEntries({ content_type: "footer", include: 3 }),
    // include:3 ensures we get navigationMenu -> menu (Menu Item) -> links (Link) -> icon (Asset)
    client.getEntries({ content_type: "navigationMenu", include: 3 }),
    client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe"),
    client.getEntry("6vNlhaoQOS6EgvmlV0KnS1"),
  ]);

  const headerEntry = headerData?.items?.[0] || null;

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KF4MTC7L" />
      <body className="overflow-x-hidden">
        <SmoothScroll>
          <ContentfulProvider>
            <Providers country={country}>
              <Header data={headerEntry} contactData={contactData} />
              {children}
              <Footer data={footerData.items[0].fields} />
              <LegalLine data={legalData.fields} />
            </Providers>
          </ContentfulProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
