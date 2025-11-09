import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyPassword, generateAccessToken, generateRefreshToken } from '@/lib/utils/auth'
import { userLoginSchema } from '@/lib/validations/auth'

// This endpoint is for developers to use - their end users sign in
export async function POST(request: NextRequest) {
  try {
    // Get API key from header
    const apiKey = request.headers.get('x-api-key') || 
                   new URL(request.url).searchParams.get('api_key')

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key required' },
        { status: 401 }
      )
    }

    // Verify API key belongs to a developer
    const developerResult = await db.query(
      'SELECT id FROM developers WHERE api_key = $1',
      [apiKey]
    )

    if (developerResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid API key' },
        { status: 401 }
      )
    }

    const developer = developerResult.rows[0]

    // Parse and validate request body
    const body = await request.json()
    const validatedData = userLoginSchema.parse(body)

    // Find user
    const userResult = await db.query(
      'SELECT id, email, password_hash FROM users WHERE email = $1 AND developer_id = $2',
      [validatedData.email, developer.id]
    )

    if (userResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const user = userResult.rows[0]

    // Verify password
    const isValid = await verifyPassword(validatedData.password, user.password_hash)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Generate tokens
    const accessToken = generateAccessToken(user.id, developer.id)
    const refreshToken = generateRefreshToken(user.id)

    // Store session
    await db.query(
      `INSERT INTO sessions (user_id, developer_id, access_token, refresh_token, expires_at)
       VALUES ($1, $2, $3, $4, NOW() + INTERVAL '7 days')`,
      [user.id, developer.id, accessToken, refreshToken]
    )

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
      },
      access_token: accessToken,
      refresh_token: refreshToken,
    })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    console.error('User signin error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

