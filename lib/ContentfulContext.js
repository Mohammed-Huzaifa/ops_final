// // context/ContentfulContext.js

// 'use client'
// import { createContext, useContext, useEffect, useState } from 'react'
// import { getContentfulClient } from './contentful'

// const ContentfulContext = createContext()

// export function ContentfulProvider({ children }) {
//   const [contactData, setContactData] = useState(null)

//   useEffect(() => {
//     const fetchData = async () => {
//       const client = getContentfulClient()
//       const contactUsRes = await client.getEntries({ content_type: 'contactUs' })
//       setContactData(contactUsRes.items[0].fields)

//       console.log("CONTACT US", contactUsRes.items[0].fields)
//     }

//     fetchData()
//   }, [])

//   return (
//     <ContentfulContext.Provider value={{ contactData }}>
//       {children}
//     </ContentfulContext.Provider>
//   )
// }

// export function useContentful() {
//   return useContext(ContentfulContext)
// }

// context/ContentfulContext.js
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { getContentfulClient } from './contentful'

const ContentfulContext = createContext()

export function ContentfulProvider({ children }) {
  const [contactData, setContactData] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      const client = getContentfulClient()
      const contactUsRes = await client.getEntries({ content_type: 'contactUs' })
      setContactData(contactUsRes.items[0]?.fields || null)
      // console.log("CONTACT US", contactUsRes.items[0]?.fields)
    }
    fetchData()
  }, [])

  return (
    <ContentfulContext.Provider value={{ contactData }}>
      {children}
    </ContentfulContext.Provider>
  )
}

export function useContentful() {
  return useContext(ContentfulContext)
}
