import { NextRequest, NextResponse } from 'next/server'
import { auth } from '../[...nextauth]/route'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session || !session.developer) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    // Store developer info in localStorage via client-side redirect
    // We'll use a special page that handles this
    const developerData = {
      id: session.developer.id,
      email: session.developer.email,
      fullName: session.developer.fullName,
      plan: session.developer.plan,
      apiKey: session.developer.apiKey,
      avatarUrl: session.developer.avatarUrl,
    }

    // Store access token if available
    if (session.accessToken) {
      // We'll pass this via URL params to the callback page
      const callbackUrl = new URL('/auth/callback', request.url)
      callbackUrl.searchParams.set('token', session.accessToken)
      callbackUrl.searchParams.set('developer', JSON.stringify(developerData))
      return NextResponse.redirect(callbackUrl)
    }

    return NextResponse.redirect(new URL('/dashboard', request.url))
  } catch (error) {
    console.error('Auth callback error:', error)
    return NextResponse.redirect(new URL('/login', request.url))
  }
}

