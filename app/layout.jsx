// app/layout.jsx
import Footer from "../components/Footer";
import LegalLine from "../components/LegalLine";
import SmoothScroll from "../components/SmoothScroll";
import { getContentfulClient } from "../lib/contentful";
import { ContentfulProvider } from "../lib/ContentfulContext";
import HeaderLight from "../components/Home02/HeaderLight";
import Header from "../components/Header";
import "../styles/globals.css";

export const metadata = {
  title: "OpsGuru",
  description:
    "A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS",
};

export default async function RootLayout({ children }) {
  const client = getContentfulClient();
  const [footerData, headerData, legalData] = await Promise.all([
    client.getEntries({ content_type: "footer", include: 3 }),
    // include:3 ensures we get navigationMenu -> menu (Menu Item) -> links (Link) -> icon (Asset)
    client.getEntries({ content_type: "navigationMenu", include: 3 }),
    client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe"),
  ]);

  const headerEntry = headerData?.items?.[0] || null;

  return (
    <html lang="en">
      <body>
        <SmoothScroll>
          <ContentfulProvider>
            <Header data={headerEntry} />
            {/* <HeaderLight data={headerEntry} /> */}
            {/* Prevent content from sitting under the fixed header */}
            <main className="">
              {children}
            </main>
            <Footer data={footerData.items[0].fields} />
            <LegalLine data={legalData.fields} />
          </ContentfulProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
