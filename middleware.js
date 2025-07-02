import { NextResponse } from 'next/server'

const locales = ['us', 'ca']
const defaultLocale = 'us'

function getLocale(request) {
  const acceptLanguage = request.headers.get('accept-language') || ''
  const detectedLocale = acceptLanguage.toLowerCase().includes('en-ca') ? 'ca' : 'us'
  
  const country = request.geo?.country?.toLowerCase()
  if (country === 'ca') return 'ca'
  if (country === 'us') return 'us'
  
  return detectedLocale
}

export function middleware(request) {
  const pathname = request.nextUrl.pathname
  
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  )
  
  if (pathnameIsMissingLocale) {
    const locale = getLocale(request)
    
    return NextResponse.redirect(
      new URL(`/${locale}${pathname}`, request.url)
    )
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
}