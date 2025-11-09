import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key-change-in-production'

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Generate access token
export function generateAccessToken(userId: string, developerId?: string): string {
  return jwt.sign(
    { userId, developerId, type: 'access' },
    JWT_SECRET,
    { expiresIn: '15m' }
  )
}

// Generate refresh token
export function generateRefreshToken(userId: string): string {
  return jwt.sign(
    { userId, type: 'refresh' },
    JWT_REFRESH_SECRET,
    { expiresIn: '7d' }
  )
}

// Verify token
export function verifyToken(token: string, isRefresh = false): any {
  try {
    return jwt.verify(token, isRefresh ? JWT_REFRESH_SECRET : JWT_SECRET)
  } catch (error: any) {
    // Log the specific error for debugging
    if (error.name === 'TokenExpiredError') {
      console.error('Token expired:', error.expiredAt)
    } else if (error.name === 'JsonWebTokenError') {
      console.error('Invalid token:', error.message)
    } else {
      console.error('Token verification error:', error.message)
    }
    return null
  }
}

// Generate API key
export function generateAPIKey(): string {
  const prefix = 'sk_live_'
  const randomBytes = Array.from({ length: 40 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('')
  return prefix + randomBytes.toUpperCase()
}

