// app/layout.jsx
import Footer from "../components/Footer";
import LegalLine from "../components/LegalLine";
import SmoothScroll from "../components/SmoothScroll";
import { getGlobalLayoutData } from "../lib/contentful-fetchers";
import HeaderLight from "../components/Home02/HeaderLight";
import Header from "../components/Header";
import "../styles/globals.css";
import { GoogleTagManager } from "@next/third-parties/google";
import { Providers } from "./providers";
// Removed headers import to avoid DYNAMIC_SERVER_USAGE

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
      icon: [
        { url: "/assets/images/favicon.svg", sizes: "32x32", type: "image/svg" },
        { url: "/assets/images/favicon.svg", sizes: "16x16", type: "image/svg" }
      ],
      shortcut: "/assets/images/favicon.svg",
      apple: "/assets/images/favicon.svg",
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

// Enable ISR for layout - revalidate every 6 hours
export const revalidate = 21600;

export default async function RootLayout({ children }) {
  // Use default country to avoid dynamic server usage
  // Country detection can be handled client-side if needed
  const country = 'us';

  // Fetch global layout data using cached fetcher
  const { footer, header, legal } = await getGlobalLayoutData();

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KF4MTC7L" />
      <head>
        <script
          type="text/javascript"
          id="hs-script-loader"
          async
          defer
          src="//js.hs-scripts.com/6237410.js"
        />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(ss) { 
              window.vtenl = window.vtenl || {}; 
              function setSettings() { 
                if (window.vtenl.settings) { return } 
                window.vtenl.settings = window.vtenlSettings || { enabled: true, hasConsent: true }; 
              } 
              window.vtenl.start = function() { 
                window.vtenl.settings.enabled = true; 
                window.vtenl.init(); 
              }; 
              window.vtenl.init = function() { 
                setSettings(); 
                if (!window.vtenl.settings.enabled || window.vtenl[ss]) { return } 
                fs = document.getElementsByTagName('script')[0]; 
                function ce(src) { 
                  var cs = document.createElement('script'); 
                  cs.src = src; 
                  cs.async = 1; 
                  fs.parentNode.insertBefore(cs, fs); 
                  window.vtenl[ss] = true; 
                }; 
                ce('https://api.enlyft.com/v1/vt/' + ss + '.js'); 
              }; 
              window.setTimeout(window.vtenl.init, 1000); 
            })('550f3da1-7b83-486c-9f06-83f4a9fc3ac9');`
          }}
        />
      </head>
      <body className="overflow-x-hidden">
        <SmoothScroll>
          <Providers country={country}>
            <Header data={header} />
            {children}
            <Footer data={footer?.fields || {}} />
            <LegalLine data={legal?.fields || {}} />
          </Providers>
        </SmoothScroll>
      </body>
    </html>
  );
}
