import { redirect } from 'next/navigation'

export default async function BlogListPage() {
  // Redirect to insights page
  redirect('/insights')
}