import Footer from "../components/Footer";
import LegalLine from "../components/LegalLine";
import SmoothScroll from "../components/SmoothScroll";
import { getContentfulClient } from "../lib/contentful";
import { ContentfulProvider } from "../lib/ContentfulContext";
// import { Roboto } from "next/font/google";
import "../styles/globals.css";

export const metadata = {
  title: "OpsGuru",
  description:
    "A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS",
};

// const roboto = Roboto({
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "700"],
// });

export default async function RootLayout({ children }) {
  const client = getContentfulClient();
  const footerData = await client.getEntries({
    content_type: "footer",
    include: 3, // adjust depth as needed
  });

  const legalData = await client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe");

  return (
    <html lang="en">
      {/* className={roboto.className} */}
      <body >
        <SmoothScroll>
          <ContentfulProvider>
            {children}
            {/* <Footer data={footerData.items[0].fields} /> */}
            {/* <LegalLine data={legalData.fields} /> */}
          </ContentfulProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
