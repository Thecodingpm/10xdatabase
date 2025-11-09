import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    
    // Clear cookies
    cookieStore.delete('access_token')
    cookieStore.delete('refresh_token')
    cookieStore.delete('next-auth.session-token')
    cookieStore.delete('next-auth.csrf-token')
    
    return NextResponse.json({ success: true, message: 'Logged out successfully' })
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: 'Failed to logout' },
      { status: 500 }
    )
  }
}

