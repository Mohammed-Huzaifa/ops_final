'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const ContactModalContext = createContext()

export function ContactModalProvider({ children }) {
  const [shouldOpenContactModal, setShouldOpenContactModal] = useState(false)

  // Check for localStorage flag on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const flag = localStorage.getItem('openContactModal')
      if (flag === 'true') {
        setShouldOpenContactModal(true)
        localStorage.removeItem('openContactModal')
      }
    }
  }, [])

  const openContactModal = () => setShouldOpenContactModal(true)
  const closeContactModal = () => setShouldOpenContactModal(false)

  return (
    <ContactModalContext.Provider 
      value={{ 
        shouldOpenContactModal, 
        openContactModal, 
        closeContactModal 
      }}
    >
      {children}
    </ContactModalContext.Provider>
  )
}

export function useContactModal() {
  const context = useContext(ContactModalContext)
  if (!context) {
    throw new Error('useContactModal must be used within a ContactModalProvider')
  }
  return context
}
