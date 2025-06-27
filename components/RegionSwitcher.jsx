'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function RegionSwitcher({ currentLocale }) {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  
  const regions = [
    { code: 'us', name: 'United States', flag: '🇺🇸' },
    { code: 'ca', name: 'Canada', flag: '🇨🇦' },
  ]
  
  const currentRegion = regions.find(r => r.code === currentLocale) || regions[0]
  
  const handleRegionChange = (regionCode) => {
    const currentPath = window.location.pathname
    const newPath = currentPath.replace(`/${currentLocale}`, `/${regionCode}`)
    router.push(newPath)
    setIsOpen(false)
  }
  
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
      >
        <span>{currentRegion.flag}</span>
        <span>{currentRegion.name}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            {regions.map((region) => (
              <button
                key={region.code}
                onClick={() => handleRegionChange(region.code)}
                className="flex items-center space-x-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <span>{region.flag}</span>
                <span>{region.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}