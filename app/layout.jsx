import Footer from '../components/Footer'
import LegalLine from '../components/LegalLine';
import { getContentfulClient } from '../lib/contentful';
import { ContentfulProvider } from '../lib/ContentfulContext';
import '../styles/globals.css'

export const metadata = {
  title: 'OpsGuru',
  description: 'A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS',
}

export default async function RootLayout({ children }) {
  const client = getContentfulClient();
  const footerData = await client.getEntries({
    content_type: "footer",
    include: 3,  // adjust depth as needed
  });

  const legalData = await client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe");

  return (
    <html lang="en">
      <body>
        <ContentfulProvider>
          {children}
          <Footer data={footerData.items[0].fields} />
          <LegalLine data={legalData.fields} />
        </ContentfulProvider>
      </body>
    </html>
  )
}