import { NextResponse } from 'next/server'

// Test endpoint to verify environment variables
export async function GET() {
  return NextResponse.json({
    hasGoogleClientId: !!process.env.GOOGLE_CLIENT_ID,
    hasGoogleClientSecret: !!process.env.GOOGLE_CLIENT_SECRET,
    hasNextAuthUrl: !!process.env.NEXTAUTH_URL,
    hasNextAuthSecret: !!process.env.NEXTAUTH_SECRET,
    googleClientId: process.env.GOOGLE_CLIENT_ID?.substring(0, 20) + '...',
    nextAuthUrl: process.env.NEXTAUTH_URL,
  })
}

