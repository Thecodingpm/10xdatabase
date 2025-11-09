import 'next-auth'

declare module 'next-auth' {
  interface Session {
    developer?: {
      id: string
      email: string
      fullName: string
      plan: string
      apiKey: string
      avatarUrl?: string
    }
    accessToken?: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    developerId?: string
    email?: string
    fullName?: string
    plan?: string
    apiKey?: string
    avatarUrl?: string
    accessToken?: string
  }
}

