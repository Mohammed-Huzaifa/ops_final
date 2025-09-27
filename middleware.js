import { NextResponse } from 'next/server'

export function middleware(request) {
  // Get country from request headers (Vercel provides geo info)
  const country = request.geo?.country || 'US'
  
  // Only allow US or CA, default to US
  const mappedCountry = ['US', 'CA'].includes(country) ? country : 'US'
  
  // Create response and add country header
  const response = NextResponse.next()
  response.headers.set('x-country', mappedCountry)
  
  return response
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
}