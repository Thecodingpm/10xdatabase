import NextAuth, { NextAuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'
import { db } from '@/lib/db'
import { generateAccessToken, generateAPIKey } from '@/lib/utils/auth'

// Validate environment variables
if (!process.env.GOOGLE_CLIENT_ID) {
  console.error('❌ GOOGLE_CLIENT_ID is missing!')
}
if (!process.env.GOOGLE_CLIENT_SECRET) {
  console.error('❌ GOOGLE_CLIENT_SECRET is missing!')
}
if (!process.env.NEXTAUTH_SECRET) {
  console.error('❌ NEXTAUTH_SECRET is missing!')
}

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        try {
          // Validate user email
          if (!user.email) {
            console.error('Google OAuth: No email provided')
            return false
          }

          // Check if developer already exists
          const existingDeveloper = await db.query(
            'SELECT id, email, full_name, api_key, plan, provider FROM developers WHERE email = $1',
            [user.email]
          )

          if (existingDeveloper.rows.length === 0) {
            // Create new developer with Google OAuth
            const apiKey = generateAPIKey()
            await db.query(
              `INSERT INTO developers (email, full_name, api_key, plan, provider, provider_id, avatar_url, password_hash)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
              [
                user.email,
                user.name || user.email?.split('@')[0] || 'User',
                apiKey,
                'free',
                'google',
                account.providerAccountId || '',
                user.image || null,
                null, // NULL password hash for OAuth users
              ]
            )
            console.log('✅ Created new developer via Google OAuth:', user.email)
          } else {
            // Update existing developer with OAuth info if needed
            const developer = existingDeveloper.rows[0]
            if (!developer.provider || developer.provider !== 'google') {
              await db.query(
                `UPDATE developers SET provider = $1, provider_id = $2, avatar_url = $3 WHERE id = $4`,
                ['google', account.providerAccountId || '', user.image || null, developer.id]
              )
              console.log('✅ Updated developer with Google OAuth:', user.email)
            }
          }
          return true
        } catch (error: any) {
          console.error('❌ Error in signIn callback:', error.message)
          console.error('Stack:', error.stack)
          // Don't fail the sign-in, just log the error
          return true // Allow sign-in even if DB update fails
        }
      }
      return true
    },
    async jwt({ token, user, account }) {
      if (account && user && user.email) {
        try {
          // Get developer info from database
          const developerResult = await db.query(
            'SELECT id, email, full_name, api_key, plan, avatar_url FROM developers WHERE email = $1',
            [user.email]
          )

          if (developerResult.rows.length > 0) {
            const developer = developerResult.rows[0]
            token.developerId = developer.id
            token.email = developer.email
            token.fullName = developer.full_name
            token.plan = developer.plan
            token.apiKey = developer.api_key
            token.avatarUrl = developer.avatar_url
            
            // Generate access token for our system
            const { generateAccessToken } = await import('@/lib/utils/auth')
            const accessToken = generateAccessToken(developer.id, developer.id)
            token.accessToken = accessToken
          }
        } catch (error: any) {
          console.error('Error in jwt callback:', error)
        }
      }
      return token
    },
    async session({ session, token }) {
      if (token && token.developerId) {
        // Extend session type
        return {
          ...session,
          developer: {
            id: token.developerId as string,
            email: token.email as string,
            fullName: token.fullName as string,
            plan: token.plan as string,
            apiKey: token.apiKey as string,
            avatarUrl: token.avatarUrl as string,
          },
          accessToken: token.accessToken as string,
        }
      }
      return session
    },
    async redirect({ url, baseUrl }) {
      // After successful OAuth, redirect to our callback page to sync with localStorage
      if (url.startsWith('/auth/callback')) return `${baseUrl}${url}`
      if (url.startsWith('/')) return `${baseUrl}/auth/callback`
      if (new URL(url).origin === baseUrl) return `${baseUrl}/auth/callback`
      return `${baseUrl}/auth/callback`
    },
  },
  pages: {
    signIn: '/login',
  },
  debug: process.env.NODE_ENV === 'development',
  session: {
    strategy: 'jwt',
  },
}

const nextAuth = NextAuth(authOptions)

export const { handlers, auth, signIn, signOut } = nextAuth

// Export handlers for Next.js App Router
export const GET = handlers.GET
export const POST = handlers.POST

