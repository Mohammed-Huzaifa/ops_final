import { getContentfulClient } from '../../../../lib/contentful';

export default async function SolutionPage({ params }) {
  const { locale, slug } = await params;

  const client = getContentfulClient();
  const res = await client.getEntries({ content_type: "solutionPage" });

  console.log(res.items)

  // Find the matching page by slug or title
  const page = res.items.find(
    (item) => item.fields.slug === slug
  );

  if (!page) {
    // Return 404
    return <h1>404 - Page Not Found</h1>;
  }

  // Pick layout type
  const layoutType = page.fields.layoutType;

  // Example: choose a layout component dynamically
  let LayoutComponent;
  switch (layoutType) {
    case 1:
      LayoutComponent = require('../../../../layouts/SolutionLayout1').default;
      break;
    case 2:
      LayoutComponent = require('../../../../layouts/SolutionLayout2').default;
      break;
    case 3:
      LayoutComponent = require('../../../../layouts/SolutionLayout3').default;
      break;
    case 4:
      LayoutComponent = require('../../../../layouts/SolutionLayout4').default;
      break;
    default:
      LayoutComponent = () => <div>Invalid Layout</div>;
  }

  return (
    <LayoutComponent data={page.fields} />
  );
}

export async function generateStaticParams() {
  const client = getContentfulClient();
  const res = await client.getEntries({ content_type: "solutionPage" });

  return res.items.map((item) => ({
    slug: item.fields.slug || item.fields.internalTitle
  }));
}
