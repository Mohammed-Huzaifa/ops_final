import Footer from "../components/Footer";
import LegalLine from "../components/LegalLine";
import SmoothScroll from "../components/SmoothScroll";
import { getContentfulClient } from "../lib/contentful";
import { ContentfulProvider } from "../lib/ContentfulContext";
import { Roboto } from "next/font/google";
import "../styles/globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

// export const metadata = {
//   title: "OpsGuru",
//   description:
//     "A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS",
// };

export async function generateMetadata() {
  return {
    title: "OpsGuru",
    description:
      "Powering the Future of AI through Cloud Innovation",

    openGraph: {
      title: "OpsGuru",
      description:
        "Powering the Future of AI through Cloud Innovation",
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

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export default async function RootLayout({ children }) {
  const client = getContentfulClient();
  const footerData = await client.getEntries({
    content_type: "footer",
    include: 3, // adjust depth as needed
  });

  const legalData = await client.getEntry("2tcBw1PCfYgey58Mu6LpsD");

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KF4MTC7L"/>
      <body className={roboto.className}>
        <SmoothScroll>
          <ContentfulProvider>
            {children}
            <Footer data={footerData.items[0].fields} />
            <LegalLine data={legalData.fields} />
          </ContentfulProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
