import { NextResponse } from 'next/server'

export function middleware(request) {
  // Middleware is now empty - locale detection handled by /api/country
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
}