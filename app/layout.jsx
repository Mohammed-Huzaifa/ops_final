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
  // Debug: instrumented Contentful fetches
  const reqs = [
    {
      key: 'footer',
      meta: { type: 'getEntries', params: { content_type: 'footer', include: 3 } },
      run: () => client.getEntries({ content_type: "footer", include: 3 })
    },
    {
      key: 'navigationMenu',
      meta: { type: 'getEntries', params: { content_type: 'navigationMenu', include: 3 } },
      run: () => client.getEntries({ content_type: "navigationMenu", include: 3 })
    },
    {
      key: 'legal',
      meta: { type: 'getEntry', id: '3ltHVrZlQbb3Z4c1z0KIwe' },
      run: () => client.getEntry("3ltHVrZlQbb3Z4c1z0KIwe")
    },
    // {
    //   key: 'contact',
    //   meta: { type: 'getEntry', id: '6vNlhaoQOS6EgvmlV0KnS1' },
    //   run: () => client.getEntry("6vNlhaoQOS6EgvmlV0KnS1")
    // }
  ];

  const startedAt = Date.now();
  console.log('[CF] Starting fetch batch', { startedAt, country });

  const settled = await Promise.allSettled(
    reqs.map((r) => {
      const t = Date.now();
      console.log(`[CF] → start ${r.key}`, r.meta);
      return r.run().then((result) => ({ result, key: r.key, started: t, meta: r.meta }))
        .catch((err) => { throw { err, key: r.key, started: t, meta: r.meta }; });
    })
  );

  let footerData = null, headerData = null, legalData = null, contactData = null;
  settled.forEach((s, i) => {
    const k = reqs[i].key;
    if (s.status === 'fulfilled') {
      const ms = Date.now() - s.value.started;
      console.log(`[CF] ✓ ${k} success`, { ms, meta: s.value.meta, summary: k === 'navigationMenu' || k === 'footer' ? { items: s.value.result?.items?.length || 0 } : { id: s.value.result?.sys?.id } });
      if (k === 'footer') footerData = s.value.result;
      if (k === 'navigationMenu') headerData = s.value.result;
      if (k === 'legal') legalData = s.value.result;
      if (k === 'contact') contactData = s.value.result;
    } else {
      const ms = Date.now() - (s.reason?.started || startedAt);
      console.error(`[CF] ✗ ${k} failed`, { ms, meta: s.reason?.meta, error: s.reason?.err || s.reason });
    }
  });

  console.log('[CF] Fetch batch complete', { ms: Date.now() - startedAt });

  console.log('headerData', headerData);

  const headerEntry = headerData?.items?.[0] || null;

  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-KF4MTC7L" />
      <head>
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
          <ContentfulProvider>
            <Providers country={country}>
              <Header data={headerEntry}  />
              {children}
              <Footer data={footerData?.items?.[0]?.fields || {}} />
              <LegalLine data={legalData?.fields || {}} />
            </Providers>
          </ContentfulProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
