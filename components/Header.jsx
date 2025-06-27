import Link from 'next/link'
import RegionSwitcher from './RegionSwitcher'

export default function Header({ locale }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href={`/${locale}`} className="text-xl font-bold text-gray-900">
              OpsGuru
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href={`/${locale}/solutions`} className="text-gray-700 hover:text-gray-900">
              Solutions
            </Link>
            <Link href={`/${locale}/industries`} className="text-gray-700 hover:text-gray-900">
              Industries
            </Link>
            <Link href={`/${locale}/partners`} className="text-gray-700 hover:text-gray-900">
              Partners
            </Link>
            <Link href={`/${locale}/insights`} className="text-gray-700 hover:text-gray-900">
              Insights
            </Link>
            <Link href={`/${locale}/blog`} className="text-gray-700 hover:text-gray-900">
              Blog
            </Link>
            <Link href={`/${locale}/contact`} className="text-gray-700 hover:text-gray-900">
              Contact
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <RegionSwitcher currentLocale={locale} />
          </div>
        </div>
      </div>
    </header>
  )
}