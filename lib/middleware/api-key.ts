import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Middleware to validate API key for v1 API routes
export async function validateAPIKey(request: NextRequest): Promise<{ valid: boolean; developerId?: string; error?: string }> {
  const apiKey = request.headers.get('x-api-key') || 
                 new URL(request.url).searchParams.get('api_key')

  if (!apiKey) {
    return { valid: false, error: 'API key required' }
  }

  try {
    const result = await db.query(
      'SELECT id FROM developers WHERE api_key = $1',
      [apiKey]
    )

    if (result.rows.length === 0) {
      return { valid: false, error: 'Invalid API key' }
    }

    return { valid: true, developerId: result.rows[0].id }
  } catch (error) {
    console.error('API key validation error:', error)
    return { valid: false, error: 'Internal server error' }
  }
}

