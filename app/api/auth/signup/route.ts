import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateAPIKey } from '@/lib/utils/auth'
import { developerSignupSchema } from '@/lib/validations/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = developerSignupSchema.parse(body)

    // Check if developer already exists
    const existingDeveloper = await db.query(
      'SELECT id FROM developers WHERE email = $1',
      [validatedData.email]
    )

    if (existingDeveloper.rows.length > 0) {
      return NextResponse.json(
        { error: 'Developer with this email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const passwordHash = await hashPassword(validatedData.password)

    // Generate API key
    const apiKey = generateAPIKey()

    // Create developer
    const result = await db.query(
      `INSERT INTO developers (email, password_hash, full_name, api_key)
       VALUES ($1, $2, $3, $4)
       RETURNING id, email, full_name, api_key, plan, created_at`,
      [validatedData.email, passwordHash, validatedData.fullName, apiKey]
    )

    const developer = result.rows[0]

    return NextResponse.json({
      developer: {
        id: developer.id,
        email: developer.email,
        fullName: developer.full_name,
        plan: developer.plan,
        createdAt: developer.created_at,
      },
      apiKey: developer.api_key, // Return API key on signup
    }, { status: 201 })
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

