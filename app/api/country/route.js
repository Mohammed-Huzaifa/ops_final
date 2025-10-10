import { NextResponse } from 'next/server'

export async function GET(request) {
  try {
    // Get country from request headers (set by middleware)
    const country = request.headers.get('x-country') || 'CA' // Default to Canada as requested
    
    return NextResponse.json({ country }, { status: 200 })
  } catch (error) {
    console.error('Country API error:', error)
    return NextResponse.json({ country: 'CA' }, { status: 200 }) // Default to Canada on error
  }
}
