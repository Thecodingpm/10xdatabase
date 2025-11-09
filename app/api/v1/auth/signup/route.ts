import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateAccessToken, generateRefreshToken } from '@/lib/utils/auth'
import { userSignupSchema } from '@/lib/validations/auth'

// This endpoint is for developers to use - their end users sign up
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
    const validatedData = userSignupSchema.parse(body)

    // Check if user already exists for this developer
    const existingUser = await db.query(
      'SELECT id FROM users WHERE email = $1 AND developer_id = $2',
      [validatedData.email, developer.id]
    )

    if (existingUser.rows.length > 0) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(validatedData.password)

    // Create user
    const userResult = await db.query(
      `INSERT INTO users (developer_id, email, password_hash, provider)
       VALUES ($1, $2, $3, 'email')
       RETURNING id, email, created_at`,
      [developer.id, validatedData.email, passwordHash]
    )

    const user = userResult.rows[0]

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
    }, { status: 201 })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    console.error('User signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

