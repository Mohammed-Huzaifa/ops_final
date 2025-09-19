// CountryContext.js
'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

const CountryContext = createContext()

export function CountryProvider({ children }) {
  const searchParams = useSearchParams()
  const [country, setCountry] = useState('ca')
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const getInitialCountry = async () => {
      try {
        // Check URL parameter first
        const urlCountry = searchParams.get('country')?.toUpperCase()
        
        if (urlCountry && ['us', 'ca'].includes(urlCountry)) {
          setCountry(urlCountry)
          setIsInitialized(true)
          return
        }

        // Fallback to geo detection from API
        const response = await fetch('/api/country')
        const data = await response.json()
        setCountry(['us', 'ca'].includes(data.country) ? data.country : 'us')
        setIsInitialized(true)

        console.log('country', data.country)
      } catch (error) {
        console.error('Error fetching country:', error)
        setCountry('us')
        setIsInitialized(true)
      }
    }

    if (!isInitialized) {
      getInitialCountry()
    }
  }, [searchParams, isInitialized])

  // Simple state update without URL manipulation
  const updateCountry = (newCountry) => {
    setCountry(newCountry)
  }

  // Don't render children until we have determined the initial country
  if (!isInitialized) {
    return null // Or a loading spinner if preferred
  }

  return (
    <CountryContext.Provider value={{ country, setCountry: updateCountry }}>
      {children}
    </CountryContext.Provider>
  )
}

export function useCountry() {
  const context = useContext(CountryContext)
  if (context === undefined) {
    throw new Error('useCountry must be used within a CountryProvider')
  }
  return context
}