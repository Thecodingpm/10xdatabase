'use client'

import { useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

export default function AuthCallbackPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { data: session, status } = useSession()

  useEffect(() => {
    // If we have URL params (from our custom callback), use those
    const token = searchParams.get('token')
    const developerStr = searchParams.get('developer')

    if (token && developerStr) {
      try {
        localStorage.setItem('access_token', token)
        localStorage.setItem('developer', developerStr)
        window.dispatchEvent(new Event('storage'))
        router.push('/dashboard')
        return
      } catch (error) {
        console.error('Error storing auth data:', error)
        router.push('/login')
        return
      }
    }

    // Otherwise, check NextAuth session
    if (status === 'authenticated' && session?.developer) {
      try {
        const developer = session.developer
        const accessToken = session.accessToken

        if (accessToken) {
          localStorage.setItem('access_token', accessToken)
        }

        localStorage.setItem('developer', JSON.stringify({
          id: developer.id,
          email: developer.email,
          fullName: developer.fullName,
          plan: developer.plan,
          apiKey: developer.apiKey,
          avatarUrl: developer.avatarUrl,
        }))

        window.dispatchEvent(new Event('storage'))
        router.push('/dashboard')
      } catch (error) {
        console.error('Error storing session data:', error)
        router.push('/login')
      }
    } else if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [searchParams, router, session, status])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <p className="text-muted-foreground">Completing sign in...</p>
      </div>
    </div>
  )
}

