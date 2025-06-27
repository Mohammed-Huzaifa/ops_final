import '../styles/globals.css'

export const metadata = {
  title: 'OpsGuru',
  description: 'A modern, internationalized website built with Next.js 15, Tailwind CSS, and Contentful CMS',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}