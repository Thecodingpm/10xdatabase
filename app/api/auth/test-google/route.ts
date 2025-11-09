import { NextResponse } from 'next/server'

// Simple test to verify Google OAuth credentials
export async function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET
  const nextAuthSecret = process.env.NEXTAUTH_SECRET
  const nextAuthUrl = process.env.NEXTAUTH_URL

  return NextResponse.json({
    hasClientId: !!clientId,
    hasClientSecret: !!clientSecret,
    hasNextAuthSecret: !!nextAuthSecret,
    hasNextAuthUrl: !!nextAuthUrl,
    clientIdPrefix: clientId?.substring(0, 20) + '...',
    clientSecretPrefix: clientSecret?.substring(0, 10) + '...',
    nextAuthUrl: nextAuthUrl,
    // Check if credentials look valid
    clientIdValid: clientId?.includes('.apps.googleusercontent.com'),
    clientSecretValid: clientSecret?.startsWith('GOCSPX-'),
  })
}

