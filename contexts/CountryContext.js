// CountryContext.js
'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

const CountryContext = createContext()

export function CountryProvider({ children, initialCountry = 'us' }) {
  const searchParams = useSearchParams()
  const [country, setCountry] = useState(initialCountry.toLowerCase())
  const [isInitialized, setIsInitialized] = useState(true) // Always initialized now

  useEffect(() => {
    // Check URL parameter for country override
    const urlCountry = searchParams.get('country')?.toLowerCase()
    
    if (urlCountry && ['us', 'ca'].includes(urlCountry)) {
      setCountry(urlCountry)
    }
  }, [searchParams])

  // Simple state update without URL manipulation
  const updateCountry = (newCountry) => {
    setCountry(newCountry.toLowerCase())
  }

  // Always render children immediately - no blocking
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