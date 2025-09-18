// app/api/country/route.js
import { NextResponse } from 'next/server'

// Enable edge runtime for production
export const runtime = 'edge'

export async function GET(request) {
  // Check if we're in development
  const isDevelopment = process.env.NODE_ENV === 'development'
  
  let country
  
  if (isDevelopment) {
    // For local development, randomly assign country or use env variable
    country = process.env.MOCK_COUNTRY || ['US', 'CA'][Math.floor(Math.random() * 2)]
  } else {
    // In production, use Vercel's Edge Runtime geo detection
    country = request.geo?.country || 'US'
  }
  
  // Ensure we only return US or CA
  const mappedCountry = ['US', 'CA'].includes(country) ? country : 'US'
  
  // Add cache control headers to prevent stale responses
  const response = NextResponse.json({ 
    country: mappedCountry,
    environment: isDevelopment ? 'development' : 'production'
  })
  
  response.headers.set('Cache-Control', 'no-store')
  
  return response
}