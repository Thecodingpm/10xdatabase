import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyPassword, generateAccessToken, generateRefreshToken } from '@/lib/utils/auth'
import { developerLoginSchema } from '@/lib/validations/auth'
import { cookies } from 'next/headers'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = developerLoginSchema.parse(body)

    // Find developer
    const result = await db.query(
      'SELECT id, email, password_hash, full_name, api_key, plan FROM developers WHERE email = $1',
      [validatedData.email]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    const developer = result.rows[0]

    // Verify password
    const isValid = await verifyPassword(validatedData.password, developer.password_hash)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    // Generate tokens
    const accessToken = generateAccessToken(developer.id, developer.id)
    const refreshToken = generateRefreshToken(developer.id)

    // Store refresh token in database (optional, for token revocation)
    try {
      await db.query(
        `INSERT INTO sessions (user_id, developer_id, access_token, refresh_token, expires_at)
         VALUES ($1, $2, $3, $4, NOW() + INTERVAL '7 days')`,
        [developer.id, developer.id, accessToken, refreshToken]
      )
    } catch (sessionError: any) {
      // Session storage is optional, log but continue
      console.warn('Failed to store session:', sessionError.message)
    }

    // Set HTTP-only cookie for refresh token
    try {
      const cookieStore = await cookies()
      cookieStore.set('refresh_token', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      })

      // Set access token in cookie as well
      cookieStore.set('access_token', accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 15, // 15 minutes
        path: '/',
      })
    } catch (cookieError) {
      // Cookies might fail in some environments, but continue anyway
      console.warn('Failed to set cookies:', cookieError)
    }

    return NextResponse.json({
      developer: {
        id: developer.id,
        email: developer.email,
        fullName: developer.full_name,
        plan: developer.plan,
        apiKey: developer.api_key,
      },
      accessToken, // Also return in response for localStorage
    })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Login error:', error)
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    })
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    )
  }
}

